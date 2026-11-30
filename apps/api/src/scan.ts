import { getBilan } from "@immatis/core/rules"
import type { CarCertificate } from "@immatis/core/types";

export type ScanMimeType = "image/jpeg" | "image/png" | "image/webp" | "application/pdf";

export type certificateScan = {
  file: string | Blob;
  mimeType: ScanMimeType;
};

export type Ocr = (scans: certificateScan[]) => Promise<CarCertificate>

export async function scanDocument(scans: certificateScan[], ocr: Ocr) {
  const certificate = await ocr(scans)
  return { certificate, bilan: getBilan(certificate) }
}
