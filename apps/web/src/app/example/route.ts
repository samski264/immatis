import { getBilan } from "@immatis/core/rules";
import type { Bilan, CarCertificate } from "@immatis/core/types";

export const dynamic = "force-dynamic";

function asDate(day: string): Date {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
}

// Certificat synthétique, calé sur l'exemple de l'accueil. Pas de photo, pas d'identité.
const CERTIFICATE: CarCertificate = {
  A: "AB-123-CD",
  B: asDate("2021-05-14"),
  "C.1": "Exemple",
  "D.1": "VOLKSWAGEN",
  "D.2": "GOLF",
  "D.3": "CL",
  E: "WVWZZZAUZMP000000",
  "F.1": 1390,
  G: 1361,
  H: "4",
  I: asDate("2021-05-14"),
  J: "M1",
  K: "e1*2007/46*0458*11",
  "P.1": 1395,
  "P.2": 67,
  "P.3": "GO",
  "S.1": 5,
  "V.7": 128,
  "V.9": null,
};

export function GET() {
  const bilan: Bilan = getBilan(CERTIFICATE);
  return Response.json({ certificate: CERTIFICATE, bilan });
}
