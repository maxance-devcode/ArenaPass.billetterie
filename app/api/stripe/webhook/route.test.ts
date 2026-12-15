import { beforeEach, describe, expect, it, vi } from "vitest";

const { constructEvent, tx, transaction } = vi.hoisted(() => {
  const tx = {
    webhookEvent: { findUnique: vi.fn(), create: vi.fn() },
    order: { findUnique: vi.fn(), updateMany: vi.fn() },
    ticket: { createMany: vi.fn() },
    event: { update: vi.fn() },
  };
  return {
    constructEvent: vi.fn(),
    tx,
    transaction: vi.fn(async (fn: (t: typeof tx) => unknown) => fn(tx)),
  };
});

vi.mock("@prisma/client", () => ({
  Prisma: { TransactionIsolationLevel: { Serializable: "Serializable" } },
}));
vi.mock("@/lib/prisma", () => ({ prisma: { $transaction: transaction } }));
vi.mock("@/lib/stripe", () => ({
  obtenirStripe: () => ({ webhooks: { constructEvent } }),
}));

import { POST } from "./route";

function requete(signature: string | null = "t=1,v1=abc") {
  const headers: Record<string, string> = signature ? { "stripe-signature": signature } : {};
  return new Request("http://localhost/api/stripe/webhook", { method: "POST", body: "{}", headers });
}

function evenement(type: string, session: Record<string, unknown> = {}, livemode = false) {
  return {
    id: "evt_1",
    type,
    livemode,
    data: {
      object: {
        id: "cs_test_1",
        payment_status: "paid",
        amount_total: 12952,
        currency: "cad",
        payment_intent: "pi_1",
        metadata: { orderId: "cmd1" },
        ...session,
      },
    },
  };
}

const commande = {
  id: "cmd1",
  status: "PENDING",
  stripeSessionId: "cs_test_1",
  totalCents: 12952,
  items: [
    { id: "it1", eventId: "ev1", quantity: 2 },
    { id: "it2", eventId: "ev2", quantity: 1 },
  ],
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
  tx.webhookEvent.findUnique.mockResolvedValue(null);
  tx.order.findUnique.mockResolvedValue({ ...commande });
  tx.order.updateMany.mockResolvedValue({ count: 1 });
});

describe("webhook Stripe : signature", () => {
  it("répond 500 si le secret du webhook est absent", async () => {
    delete process.env.STRIPE_WEBHOOK_SECRET;
    expect((await POST(requete())).status).toBe(500);
  });

  it("répond 400 sans en-tête stripe-signature", async () => {
    expect((await POST(requete(null))).status).toBe(400);
    expect(transaction).not.toHaveBeenCalled();
  });

  it("répond 400 si la signature est invalide et ne touche pas à la base", async () => {
    constructEvent.mockImplementation(() => {
      throw new Error("No signatures found");
    });
    expect((await POST(requete())).status).toBe(400);
    expect(transaction).not.toHaveBeenCalled();
  });

  it("refuse un événement du mode production", async () => {
    constructEvent.mockReturnValue(evenement("checkout.session.completed", {}, true));
    expect((await POST(requete())).status).toBe(400);
  });
});

describe("webhook Stripe : événements ignorés", () => {
  it("répond 200 sans traitement pour un type inconnu", async () => {
    constructEvent.mockReturnValue(evenement("customer.created"));
    expect((await POST(requete())).status).toBe(200);
    expect(transaction).not.toHaveBeenCalled();
  });

  it("ignore une session sans orderId", async () => {
    constructEvent.mockReturnValue(evenement("checkout.session.completed", { metadata: {} }));
    expect((await POST(requete())).status).toBe(200);
    expect(transaction).not.toHaveBeenCalled();
  });

  it("ne marque pas payée une session non payée", async () => {
    constructEvent.mockReturnValue(evenement("checkout.session.completed", { payment_status: "unpaid" }));
    expect((await POST(requete())).status).toBe(200);
    expect(transaction).not.toHaveBeenCalled();
  });
});

describe("webhook Stripe : paiement réussi", () => {
  it("passe la commande à PAID et crée un billet unique par place", async () => {
    constructEvent.mockReturnValue(evenement("checkout.session.completed"));
    expect((await POST(requete())).status).toBe(200);

    expect(tx.order.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: { status: "PAID", stripePaymentIntentId: "pi_1" } }),
    );
    const lots = tx.ticket.createMany.mock.calls.map((appel) => appel[0].data);
    expect(lots.map((lot: unknown[]) => lot.length)).toEqual([2, 1]);
    const codes = lots.flat().map((billet: { qrCode: string }) => billet.qrCode);
    expect(new Set(codes).size).toBe(3);
    expect(tx.webhookEvent.create).toHaveBeenCalledWith({ data: { id: "evt_1", type: "checkout.session.completed" } });
  });

  it("ne traite pas deux fois le même événement (idempotence)", async () => {
    tx.webhookEvent.findUnique.mockResolvedValue({ id: "evt_1" });
    constructEvent.mockReturnValue(evenement("checkout.session.completed"));
    expect((await POST(requete())).status).toBe(200);

    expect(tx.order.updateMany).not.toHaveBeenCalled();
    expect(tx.ticket.createMany).not.toHaveBeenCalled();
    expect(tx.webhookEvent.create).not.toHaveBeenCalled();
  });

  it("ne crée pas de nouveaux billets pour une commande déjà payée", async () => {
    tx.order.findUnique.mockResolvedValue({ ...commande, status: "PAID" });
    constructEvent.mockReturnValue(evenement("checkout.session.completed"));
    expect((await POST(requete())).status).toBe(200);

    expect(tx.ticket.createMany).not.toHaveBeenCalled();
  });
});

describe("webhook Stripe : expiration", () => {
  it("annule la commande et rend les places", async () => {
    constructEvent.mockReturnValue(evenement("checkout.session.expired", { payment_status: "unpaid" }));
    expect((await POST(requete())).status).toBe(200);

    expect(tx.order.updateMany).toHaveBeenCalledWith(expect.objectContaining({ data: { status: "CANCELED" } }));
    expect(tx.event.update).toHaveBeenCalledWith({ where: { id: "ev1" }, data: { placesRestantes: { increment: 2 } } });
    expect(tx.event.update).toHaveBeenCalledWith({ where: { id: "ev2" }, data: { placesRestantes: { increment: 1 } } });
  });
});
