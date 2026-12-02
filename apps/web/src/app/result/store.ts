import type { Bilan, CarCertificate } from "@immatis/core/types";

const KEY = "immatis.result";

const asDate = (value: unknown): Date | null => (typeof value === "string" ? new Date(value) : null);

export function saveScan(certificate: CarCertificate, bilan: Bilan): void {
  sessionStorage.setItem(KEY, JSON.stringify({ certificate, bilan }));
}

// JSON.stringify a écrit les Date en chaînes ISO : on les restitue avant de rendre le certificat au domaine.
export function loadScan(): { certificate: CarCertificate; bilan: Bilan } | null {
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  const json = JSON.parse(raw);
  if (!json?.certificate || !json?.bilan) return null;
  const certificate: CarCertificate = { ...json.certificate, B: asDate(json.certificate.B), I: asDate(json.certificate.I) };
  const bilan: Bilan = json.bilan;
  return { certificate, bilan };
}
