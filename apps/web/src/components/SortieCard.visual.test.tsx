import { render } from "vitest-browser-react";
import { describe, expect, it } from "vitest";
import SortieCard from "./SortieCard";

describe("SortieCard, rendu", () => {
  it("ton ok", async () => {
    const screen = await render(
      <SortieCard
        label="TVA"
        status="Concluant"
        tone="ok"
        value="0 €"
        verdict="Pas de TVA à l’import."
        reasons={["Première immatriculation (case B) : 14/05/2021", "64 mois écoulés, au-delà du seuil de 6 mois"]}
      />,
    );

    await expect.element(screen.getByRole("article")).toMatchScreenshot("ok");
  });

  it("ton attention", async () => {
    const screen = await render(
      <SortieCard
        label="Homologation"
        status="Attention requise"
        tone="attention"
        value="AVDT"
        detail="Vérification des données techniques"
        verdict="La carte grise ne suffit pas : il faut demander une attestation AVDT (67,38 €)."
        reasons={["Pas de numéro de réception (case K vide)", "Les 15 rubriques exigées sont lues"]}
      />,
    );

    await expect.element(screen.getByRole("article")).toMatchScreenshot("attention");
  });

  it("ton estimé, avec une raison en alerte", async () => {
    const screen = await render(
      <SortieCard
        label="Chevaux fiscaux"
        status="Estimé"
        tone="estimate"
        value="5 CV"
        verdict="Base du prix de la carte grise, à 53,50 € par CV en moyenne."
        reasons={[
          "Puissance lue (case P.2) : 67 kW, soit 5 CV",
          { text: "Tarif moyen des régions : le prix exact dépend de la vôtre", alert: true },
        ]}
      />,
    );

    await expect.element(screen.getByRole("article")).toMatchScreenshot("estimate");
  });
});
