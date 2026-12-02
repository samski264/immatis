import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SortieCard from "./SortieCard";

describe("SortieCard", () => {
  it("affiche le poste en titre, son statut et sa valeur", () => {
    render(<SortieCard label="TVA" status="Concluant" value="0 €" />);

    expect(screen.getByRole("heading", { name: "TVA" })).toBeDefined();
    expect(screen.getByText("Concluant")).toBeDefined();
    expect(screen.getByText("0 €")).toBeDefined();
  });

  it("affiche le détail et le verdict quand ils sont fournis", () => {
    render(
      <SortieCard
        label="Homologation"
        status="Attention requise"
        value="AVDT"
        detail="Vérification des données techniques"
        verdict="Il faut demander une attestation AVDT."
      />,
    );

    expect(screen.getByText("Vérification des données techniques")).toBeDefined();
    expect(screen.getByText("Il faut demander une attestation AVDT.")).toBeDefined();
  });

  it("n'affiche pas « Pourquoi » sans raisons", () => {
    render(<SortieCard label="TVA" status="Concluant" value="0 €" />);

    expect(screen.queryByText("Pourquoi")).toBeNull();
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("liste les raisons, qu'elles soient du texte ou des objets", () => {
    render(
      <SortieCard
        label="Chevaux fiscaux"
        status="Estimé"
        value="5 CV"
        reasons={["Puissance lue (case P.2) : 67 kW", { text: "Tarif moyen des régions", alert: true }]}
      />,
    );

    expect(screen.getByText("Pourquoi")).toBeDefined();
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual([
      "Puissance lue (case P.2) : 67 kW",
      "Tarif moyen des régions",
    ]);
  });
});
