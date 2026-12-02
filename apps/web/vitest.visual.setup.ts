import { beforeAll } from "vitest";
import "./src/app/globals.css";
import "./vitest.visual.css";

// Une police chargée après la capture donnerait une image différente à chaque passage.
beforeAll(async () => {
  await Promise.all([...document.fonts].map((font) => font.load()));
});
