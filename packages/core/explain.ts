import type { CarCertificate, Explain } from './types.ts'

// Reçoit ce que rules.ts a regardé et garde ce qui intéresse le client.

export class Explainer {
    explain: Explain = { emptyReception: null, abattementMalus: null }

    reception(champ: keyof CarCertificate) {
        this.explain.emptyReception = champ
    }

    abattement(decote: number | null) {
        this.explain.abattementMalus = decote
    }
}
