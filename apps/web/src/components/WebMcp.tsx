"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const text = (value: string) => ({ content: [{ type: "text", text: value }] });

// WebMCP est expérimental : `document.modelContext` n'est pas encore dans les types du DOM.
type ModelContext = { registerTool: (tool: object, options: { signal: AbortSignal }) => unknown };

export function registerTools(tools: object[]) {
  const context = (document as Document & { modelContext?: ModelContext }).modelContext;
  if (!context?.registerTool) return () => {};

  const controller = new AbortController();
  for (const tool of tools) {
    Promise.resolve()
      .then(() => context.registerTool(tool, { signal: controller.signal }))
      .catch(() => {});
  }
  return () => controller.abort();
}

export default function WebMcp() {
  const router = useRouter();

  useEffect(() => {
    return registerTools([
      {
        name: "open_scan",
        description:
          "Ouvre la page d'accueil d'Immatis sur la zone de dépôt de la carte grise. Les outils scan_carte_grise et scan_example y deviennent disponibles.",
        inputSchema: { type: "object", properties: {} },
        execute: () => {
          router.push("/#depot");
          return text("Zone de dépôt ouverte. Appeler scan_carte_grise pour lire une carte grise.");
        },
      },
    ]);
  }, [router]);

  return null;
}
