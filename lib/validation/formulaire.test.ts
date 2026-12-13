import { describe, expect, it } from "vitest";
import { formulaireEnObjet } from "./formulaire";

describe("formulaireEnObjet", () => {
  it("retire les champs vides et les champs internes de Next", () => {
    const formData = new FormData();
    formData.set("eventId", "ev1");
    formData.set("quantity", "  ");
    formData.set("$ACTION_ID_abc", "x");
    expect(formulaireEnObjet(formData)).toEqual({ eventId: "ev1" });
  });
});
