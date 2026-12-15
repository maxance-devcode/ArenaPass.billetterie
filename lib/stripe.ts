import "server-only";
import Stripe from "stripe";

export function obtenirStripe(): Stripe {
  const cle = process.env.STRIPE_SECRET_KEY;

  if (!cle || !cle.startsWith("sk_test_")) {
    throw new Error("Une clé Stripe de test est obligatoire");
  }

  return new Stripe(cle, {
    apiVersion: "2026-11-18.endive",
  });
}