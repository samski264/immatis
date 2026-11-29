// Certificat + bilan renvoyés par POST /scans → contenu de /result.
// Les verdicts viennent du bilan (rules.ts), les explications de bilan.explain. Le certificat ne sert qu’aux champs lus.

import cheval from "@immatis/core/json/cheval.json";

const dateFormat = new Intl.DateTimeFormat("fr-FR");
const readDateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const readTimeFormat = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
});
const numberFormat = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });

function euros(value) {
  const cents = Math.round(value * 100) % 100;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function quantity(value, unit) {
  if (value == null || value === "") return "non lu";
  const formatted = numberFormat.format(value);
  return unit ? `${formatted} ${unit}` : formatted;
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return dateFormat.format(date);
}

function formatReadAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Lecture terminée.";
  return `Lecture terminée le ${readDateFormat.format(date)} à ${readTimeFormat.format(date)}`;
}

function text(certificate, key) {
  const value = certificate?.[key];
  return value == null || value === "" ? "Non lu" : String(value);
}

const PRIX_CV = euros(cheval.prix_moyen);
const RECEPTION_RULE =
  "K vide et les 15 rubriques lues (A, B, C.1, D.1, D.2, D.3, E, F.1, G, H, I, P.1, P.2, P.3, S.1) : AVDT. Une rubrique vide : RTI. J, V.7 et V.9 ne comptent pas.";

const WORDING = {
  voie: {
    AVDT: {
      detail: "Vérification des données techniques",
      verdict: "La carte grise ne suffit pas : il faut demander une attestation AVDT.",
      reasons: ["Pas de numéro de réception (case K vide)", "Les 15 rubriques exigées sont lues"],
      rule: RECEPTION_RULE,
    },
    RTI: {
      detail: "Réception à titre isolé",
      verdict: "La carte grise ne suffit pas : le véhicule doit passer une réception.",
      reasons: ["Pas de numéro de réception (case K vide)"],
      rule: RECEPTION_RULE,
    },
    recue: {
      detail: "Réception par type déjà portée",
      verdict: "Véhicule déjà réceptionné : un certificat de conformité (COC) reste nécessaire.",
      reasons: ["Numéro de réception lu en case K", "COC à demander au constructeur"],
      rule: "K rempli : ni AVDT ni RTI.",
    },
  },
  tva: {
    due: {
      detail: "TVA française à payer",
      verdict: "6 mois ou moins : la TVA est à payer en France, montant non calculé.",
      reasons: ["6 mois ou moins écoulés depuis B"],
      rule: "Date B lue, écart en mois de calendrier de 6 ou moins : la TVA est due. Au-delà : pas de TVA. Sans date : non calculée.",
    },
    aucune: {
      detail: "Pas de TVA à l’import",
      verdict: "Le véhicule a plus de 6 mois : aucune TVA à payer en France.",
      reasons: ["Plus de 6 mois écoulés depuis B"],
      rule: "Date B lue, écart au-delà de 6 mois : pas de TVA. 6 mois ou moins : elle est due. Sans date : non calculée.",
    },
    sansDate: {
      detail: "Date de première immatriculation absente",
      verdict: "Sans la date de première immatriculation, la TVA ne peut pas être calculée.",
      reasons: ["Case B vide ou illisible", "Reprenez une photo nette de la carte grise"],
      rule: "Sans la date B, la TVA n’est pas calculée : ni due, ni nulle. Si P.2 est lu, seuls les chevaux fiscaux sortent.",
    },
  },
  chevaux: {
    calcules: {
      verdict: `Base du prix de la carte grise, à ${PRIX_CV} par CV en moyenne.`,
      rule: `Prix moyen des régions : ${PRIX_CV} par CV. Le tarif exact dépend de la région.`,
    },
    sansP2: {
      detail: "Puissance nette absente.",
      rule: "P.2 est vide. Les chevaux fiscaux restent vides, et le prix de la carte grise avec eux.",
    },
  },
  malus: {
    sansDate: {
      detail: "Date de première immatriculation absente",
      verdict: "Sans la date de première immatriculation, le malus ne peut pas être calculé.",
      reasons: ["Case B vide ou illisible", "Reprenez une photo nette de la carte grise"],
      rule: "Sans la date B, le malus n’est pas calculé, même si V.7 et G sont lus.",
    },
    exonere: {
      detail: "Exonéré de malus",
      verdict: "Plus de 180 mois depuis la première immatriculation, ou immatriculé au 1er janvier 2015 ou avant : aucun malus à payer.",
      rule: "Écart depuis B de 181 mois ou plus, ou B au 1er janvier 2015 ou avant : exonéré, quels que soient V.7 et G.",
    },
    sansMesure: {
      detail: "Ni CO₂ ni masse lus",
      verdict: "Il faut au moins le CO₂ ou la masse pour calculer le malus.",
      reasons: ["Cases V.7 et G vides", "Exonéré de toute façon au-delà de 180 mois ou avant 2015"],
      rule: "V.7 et G sont vides : non calculé. Un seul des deux suffit, l’autre compte alors pour 0. Au-delà de 180 mois, ou avec B au 1er janvier 2015 ou avant, le véhicule serait exonéré.",
    },
    calcule: {
      detail: "Malus CO₂ et masse à payer",
      verdict: "Malus calculé sur le barème de l’année d’immatriculation, décote comprise.",
      rule: "Moins de 181 mois et B après le 1er janvier 2015. V.7 et G sont lus. Le malus CO₂ suit le barème de la date B : 0 sous le seuil ou sans barème, le plafond au-delà du dernier gramme, sinon le tarif du gramme ou de la bande. La masse, arrondie au kilo, vaut 0 sous le seuil ou sans barème, sinon la somme des tranches. Avant 2022, pas de barème masse. La décote s’applique sur la somme, de 1 à 180 mois. En dessous d’un mois, elle vaut 0. Le montant est arrondi à l’euro.",
    },
    co2Seul: {
      detail: "Estimé sans la masse",
      verdict: "Le malus au poids n’est pas compté : le montant peut être plus élevé.",
      reasons: ["Masse (case G) non lue, comptée pour 0"],
      rule: "Moins de 181 mois et B après le 1er janvier 2015. G est vide, donc le malus masse vaut 0. Le malus CO₂ suit le barème de la date B : 0 sous le seuil ou si aucun barème ne couvre cette date, le plafond si V.7 le dépasse, sinon le tarif du gramme ou de la bande. Puis la décote d’ancienneté, de 1 à 180 mois. En dessous d’un mois, elle vaut 0.",
    },
    masseSeule: {
      detail: "Le CO₂ absent compte pour zéro.",
      rule: "Moins de 181 mois et B après le 1er janvier 2015. V.7 est vide, donc le malus CO₂ vaut 0. La masse est arrondie au kilo. Elle vaut 0 s’il n’y a pas de barème à la date B, ou si elle est sous le seuil. Avant 2022, il n’y a pas de barème masse. Sinon chaque tranche ajoute les kilos qu’elle contient, multipliés par leur tarif au kilo. Puis la décote d’ancienneté.",
    },
  },
  carteGrise: {
    calculee: {
      rule: `Taxe régionale moyenne : puissance fiscale × ${PRIX_CV}, arrondie au centime.`,
    },
    sansCv: {
      rule: "Sans puissance fiscale, la taxe régionale n’est pas calculée.",
    },
  },
};

// rules.ts teste l’exonération avant de lire V.7 et G : malus null avec une mesure lue, c’est une exonération.
function malusKey(certificate, fiscal) {
  if (certificate.B == null) return "sansDate";
  const co2 = certificate["V.7"] != null;
  const masse = certificate.G != null;
  if (fiscal.malus == null) return co2 || masse ? "exonere" : "sansMesure";
  if (co2 && masse) return "calcule";
  return co2 ? "co2Seul" : "masseSeule";
}

function tvaKey(certificate, fiscal) {
  if (certificate.B == null) return "sansDate";
  return fiscal.TVA === "TVA" ? "due" : "aucune";
}

const TVA_VALUE = { sansDate: "Non calculée", due: "Due", aucune: "0 €" };

function malusValue({ fiscal, malus }) {
  if (typeof fiscal?.malus === "number") return euros(fiscal.malus);
  return malus === "exonere" ? "Exonéré" : "Non calculé";
}

function receptionCard({ certificate, bilan, reception }) {
  const card = { label: "Homologation", value: reception, ...WORDING.voie[reception] };

  if (reception === "recue") {
    return { ...card, status: "Concluant", value: "Déjà reçue", field: `K · ${certificate.K}` };
  }

  if (reception === "RTI") {
    const missing = bilan.explain?.emptyReception;
    return {
      ...card,
      status: "Attention requise",
      warn: true,
      reasons: [...card.reasons, `Rubrique manquante : ${missing}`],
      field: `K absent · manque ${missing}`,
    };
  }

  return { ...card, status: "Attention requise", warn: true, field: "K absent · 15 rubriques lues" };
}

function tvaCard({ date, dateField, tva }) {
  const wording = WORDING.tva[tva];
  return {
    label: "TVA",
    status: tva === "aucune" ? "Concluant" : "Attention requise",
    warn: tva !== "aucune",
    value: TVA_VALUE[tva],
    ...wording,
    reasons: tva === "sansDate" ? wording.reasons : [`Première immatriculation (B) : ${date}`, ...wording.reasons],
    field: dateField,
  };
}

function chevauxCard({ certificate, fiscal }) {
  const chevaux = fiscal?.chevaux ?? null;
  const kw = quantity(certificate["P.2"], "kW");
  const field = `P.2 · ${kw}`;

  if (!chevaux) {
    return {
      label: "Chevaux fiscaux",
      status: "Incomplet",
      warn: true,
      value: "—",
      ...WORDING.chevaux.sansP2,
      field,
    };
  }

  return {
    label: "Chevaux fiscaux",
    status: "Estimé",
    tone: "estimate",
    value: `${chevaux.cv} CV`,
    ...WORDING.chevaux.calcules,
    reasons: [
      `Puissance lue (case P.2) : ${kw}, soit ${chevaux.cv} CV`,
      { text: "Tarif moyen des régions : le prix exact dépend de la vôtre", alert: true },
    ],
    field,
  };
}

function malusCard(context) {
  const { certificate, bilan, date, dateField, mesures, malus } = context;
  const wording = WORDING.malus[malus];
  const decote = bilan.explain?.abattementMalus;
  const lecture = `Première immatriculation (B) : ${date}`;

  const co2 = quantity(certificate["V.7"], "g/km");
  const masse = quantity(certificate.G, "kg");
  let reasons;
  switch (malus) {
    case "sansDate":
      reasons = wording.reasons;
      break;
    case "exonere":
      reasons = [lecture];
      break;
    case "sansMesure":
      reasons = [lecture, ...wording.reasons];
      break;
    case "calcule":
      reasons = [`CO₂ : ${co2} · masse : ${masse}`];
      break;
    case "co2Seul":
      reasons = [`CO₂ (V.7) : ${co2}`, ...wording.reasons];
      break;
    default:
      reasons = [`Masse (G) : ${masse}`];
  }
  if (decote != null) reasons = [...reasons, `Décote d’ancienneté : ${decote} %`];

  const warn = malus === "sansDate" || malus === "sansMesure" || malus === "co2Seul";
  return {
    label: "Malus",
    status: warn ? "Attention requise" : "Concluant",
    warn,
    value: malusValue(context),
    ...wording,
    reasons,
    field: `${dateField} · ${mesures}`,
  };
}

function verdictOf(context) {
  const { fiscal, reception, tva, malus } = context;
  const clauses = [
    { AVDT: "Voie AVDT", RTI: "Voie RTI", recue: "Réception déjà portée au certificat" }[reception],
  ];

  if (tva === "sansDate") {
    clauses.push("TVA et malus non calculés");
  } else {
    clauses.push(tva === "due" ? "TVA à régler" : "pas de TVA");
    clauses.push(fiscal.malus === 0 ? "pas de malus à régler" : `malus ${malusValue(context).toLowerCase()}`);
  }

  const sentence = `${clauses[0]}, ${clauses.slice(1).join(", ")}.`;
  const cv = fiscal?.chevaux?.cv;
  const text =
    cv == null ? `${sentence} Puissance fiscale non calculée.` : `${sentence} Puissance fiscale : ${cv} CV.`;

  let title = "Dossier a priori recevable";
  if (reception === "RTI") title = "Dossier a priori incomplet";
  else if (tva === "due" || fiscal?.malus > 0) title = "Montants à prévoir";
  else if (tva === "sansDate" || malus === "sansMesure") title = "Instruction incomplète";

  return { title, text };
}

function fiscalRows(context) {
  const { certificate, fiscal, dateField, mesures, tva, malus } = context;
  const chevaux = fiscal?.chevaux ?? null;
  const malusMuted = malus === "sansDate" || malus === "sansMesure";

  return [
    {
      poste: "TVA",
      field: dateField,
      amount: TVA_VALUE[tva],
      tone: tva === "sansDate" ? "muted" : undefined,
      rule: WORDING.tva[tva].rule,
    },
    {
      poste: "Malus",
      field: mesures,
      amount: malusValue(context),
      tone: malusMuted ? "muted" : undefined,
      rule: WORDING.malus[malus].rule,
    },
    chevaux
      ? {
          poste: "Puissance fiscale",
          field: `P.2 · ${quantity(certificate["P.2"], "kW")}`,
          rule: WORDING.chevaux.calcules.rule,
          amount: `${chevaux.cv} CV`,
        }
      : {
          poste: "Puissance fiscale",
          field: `P.2 · ${quantity(certificate["P.2"], "kW")}`,
          rule: WORDING.chevaux.sansP2.rule,
          amount: "Non calculée",
          tone: "muted",
        },
    chevaux
      ? {
          poste: "Carte grise",
          field: `${chevaux.cv} CV · tarif moyen`,
          rule: WORDING.carteGrise.calculee.rule,
          amount: euros(chevaux.prix),
          tone: "estimate",
        }
      : {
          poste: "Carte grise",
          field: "CV · non lu",
          rule: WORDING.carteGrise.sansCv.rule,
          amount: "Non calculée",
          tone: "muted",
        },
  ];
}

function totalOf(context) {
  const { fiscal, tva, malus } = context;
  const amount = fiscal?.malus;
  const prix = fiscal?.chevaux?.prix;
  const malusKnown = typeof amount === "number" || malus === "exonere";
  const prixKnown = typeof prix === "number";

  const parts = [
    `Malus ${malusValue(context).toLowerCase()}`,
    prixKnown ? `carte grise ${euros(prix)}` : "carte grise non calculée",
  ];
  if (tva === "due") parts.push("TVA due, non chiffrée");

  return {
    detail: parts.join(" · "),
    amount: malusKnown && prixKnown ? euros((amount ?? 0) + prix) : "—",
  };
}

function puissance(certificate, fiscal) {
  const kw = certificate?.["P.2"];
  const cv = fiscal?.chevaux?.cv;
  if (kw == null && cv == null) return "Non lu";
  const parts = [];
  if (kw != null) parts.push(quantity(kw, "kW"));
  if (cv != null) parts.push(`${cv} CV`);
  return parts.join(" · ");
}

function extracted(certificate, fiscal) {
  return [
    {
      title: "Données principales",
      cards: [
        {
          title: "Le véhicule",
          rows: [
            ["Marque", text(certificate, "D.1")],
            ["Dénomination", text(certificate, "D.3")],
            ["Type", text(certificate, "D.2")],
            ["N° de série (VIN)", text(certificate, "E")],
            ["1re mise en circulation", formatDate(certificate?.B) ?? "Non lu"],
            ["Énergie", text(certificate, "P.3")],
            ["Puissance", puissance(certificate, fiscal)],
          ],
        },
        {
          title: "Données techniques",
          rows: [
            ["Catégorie", text(certificate, "J")],
            ["Cylindrée", certificate?.["P.1"] == null ? "Non lu" : quantity(certificate["P.1"], "cm³")],
            ["CO₂", certificate?.["V.7"] == null ? "Non lu" : quantity(certificate["V.7"], "g/km")],
            ["Masse en service", certificate?.G == null ? "Non lu" : quantity(certificate.G, "kg")],
            ["Masse max.", certificate?.["F.1"] == null ? "Non lu" : quantity(certificate["F.1"], "kg")],
            ["Places", certificate?.["S.1"] == null ? "Non lu" : String(certificate["S.1"])],
            ["Classe environnementale", text(certificate, "V.9")],
            ["Réception", text(certificate, "K")],
          ],
        },
      ],
    },
    {
      title: "Données administratives",
      cards: [
        {
          title: "Le titulaire",
          rows: [["Nom", text(certificate, "C.1")]],
        },
        {
          title: "Le certificat",
          rows: [
            ["Immatriculation", text(certificate, "A")],
            ["Date d’immatriculation", formatDate(certificate?.I) ?? "Non lu"],
            ["Validité", text(certificate, "H")],
          ],
        },
      ],
    },
  ];
}

export function conformResult(payload) {
  const certificate = payload?.certificate ?? {};
  const bilan = payload?.bilan ?? {};
  const fiscal = bilan.fiscal ?? null;
  const date = formatDate(certificate.B);

  const context = {
    certificate,
    bilan,
    fiscal,
    date,
    dateField: date ? `B · ${date}` : "B · non lu",
    mesures: `V.7 · ${quantity(certificate["V.7"], "g/km")} · G · ${quantity(certificate.G, "kg")}`,
    reception: bilan.reception ?? "recue",
    tva: tvaKey(certificate, fiscal),
    malus: malusKey(certificate, fiscal),
  };

  return {
    readAt: formatReadAt(payload?.scannedAt),
    verdict: verdictOf(context),
    cards: [receptionCard(context), tvaCard(context), chevauxCard(context), malusCard(context)],
    fiscalContext: date ? `1re immatriculation ${date}` : "Date B non lue",
    rows: fiscalRows(context),
    total: totalOf(context),
    columns: extracted(certificate, fiscal),
  };
}
