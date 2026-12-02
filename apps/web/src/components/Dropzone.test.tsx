import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Dropzone from "./Dropzone";

const file = (name: string, type: string) => new File(["x"], name, { type });

// Sans `applyAccept: false`, user-event filtre lui-même selon l'attribut `accept` de l'input,
// et le filtre du composant ne serait jamais exercé.
const setup = () => userEvent.setup({ applyAccept: false });

const fileInput = () => document.getElementById("carte-grise") as HTMLInputElement;

describe("Dropzone", () => {
  it("ne transmet que les images et les PDF", async () => {
    const user = setup();
    const onFiles = vi.fn();
    render(<Dropzone inputId="carte-grise" onFiles={onFiles} />);

    await user.upload(fileInput(), file("notes.txt", "text/plain"));
    expect(onFiles).not.toHaveBeenCalled();

    await user.upload(fileInput(), [
      file("volet-1.jpg", "image/jpeg"),
      file("notes.txt", "text/plain"),
      file("volet-2.pdf", "application/pdf"),
    ]);
    expect(onFiles).toHaveBeenCalledOnce();
    expect(onFiles.mock.calls[0][0].map((f: File) => f.name)).toEqual(["volet-1.jpg", "volet-2.pdf"]);
  });

  it("s'arrête à trois fichiers", async () => {
    const user = setup();
    const onFiles = vi.fn();
    render(<Dropzone inputId="carte-grise" onFiles={onFiles} />);

    await user.upload(fileInput(), [1, 2, 3, 4].map((n) => file(`volet-${n}.pdf`, "application/pdf")));

    expect(onFiles.mock.calls[0][0]).toHaveLength(3);
  });

  it("ouvre le sélecteur avec la touche Entrée", async () => {
    const user = setup();
    render(<Dropzone inputId="carte-grise" />);
    const click = vi.spyOn(fileInput(), "click");

    screen.getByRole("button", { name: "Déposez le certificat d'immatriculation" }).focus();
    await user.keyboard("{Enter}");

    expect(click).toHaveBeenCalled();
  });

  it("bloque l'exemple pendant la lecture, et le lance sinon", async () => {
    const user = setup();
    const onExample = vi.fn();
    const { rerender } = render(<Dropzone inputId="carte-grise" onExample={onExample} reading />);
    const example = screen.getByRole("button", { name: "Essayer avec un certificat d'exemple" });

    expect(example).toHaveProperty("disabled", true);

    rerender(<Dropzone inputId="carte-grise" onExample={onExample} />);
    await user.click(example);

    expect(onExample).toHaveBeenCalledOnce();
  });
});
