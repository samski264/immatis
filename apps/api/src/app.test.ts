import { expect, test, vi } from "vitest"
import type { CarCertificate } from "@immatis/core/types"
import { createApp } from "./app.js"

const certificatDeTest: CarCertificate = {
  A: "AB-123-CD",
  B: new Date("2020-06-15"),
  "C.1": "MARTIN",
  "D.1": "RENAULT",
  "D.2": "RJA",
  "D.3": "CLIO",
  E: "VF1RJA00012345678",
  "F.1": 1620,
  G: 1200,
  H: null,
  I: new Date("2024-01-10"),
  J: "M1",
  K: "e2*2007/46*0001*00",
  "P.1": 999,
  "P.2": 74,
  "P.3": "ES",
  "S.1": 5,
  "V.7": 120,
  "V.9": "EURO 6",
}

function formWithFile() {
  const form = new FormData()
  form.append("file", new File(["recto"], "recto.jpeg", { type: "image/jpeg" }))
  return form
}

test("POST /scans renvoie upload, certificate et bilan", async () => {
  const ocr = vi.fn(async () => certificatDeTest)

  const res = await createApp(ocr).request("/scans", { method: "POST", body: formWithFile() })
  const text = await res.text()

  expect(res.status).toBe(200)
  expect(text).toContain("event: upload")
  expect(text).toContain("event: certificate")
  expect(text).toContain("event: bilan")
  expect(ocr).toHaveBeenCalledTimes(1)
})

test("POST /scans sans fichier renvoie 400", async () => {
  const ocr = vi.fn(async () => certificatDeTest)

  const res = await createApp(ocr).request("/scans", { method: "POST", body: new FormData() })

  expect(res.status).toBe(400)
})

test("POST /scans renvoie event: error si l'OCR échoue", async () => {
  const ocr = vi.fn(async (): Promise<CarCertificate> => { throw new Error("quota") })

  const res = await createApp(ocr).request("/scans", { method: "POST", body: formWithFile() })

  expect(await res.text()).toContain("event: error")
})
