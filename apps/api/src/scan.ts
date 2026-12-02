import { getBilan } from "@immatis/core/rules"
import type { Bilan, CarCertificate } from "@immatis/core/types";

export type ScanMimeType = "image/jpeg" | "image/png" | "image/webp" | "application/pdf";

export type CertificateScans = {
  file: string | Blob;
  mimeType: ScanMimeType;
};

export type Ocr = (scans: CertificateScans[]) => Promise<CarCertificate>

export async function scanDocument(scans: CertificateScans[], ocr: Ocr): Promise<{ certificate: CarCertificate; bilan: Bilan }> {
  const certificate = await ocr(scans)
  return { certificate, bilan: getBilan(certificate) }
}
