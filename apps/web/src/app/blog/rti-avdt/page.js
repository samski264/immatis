import Link from "next/link";
import { Crumb } from "@/components/blog/BlogChrome";
import DecisionRail from "@/components/blog/DecisionRail";
import styles from "../blog.module.css";

const PATH = "/blog/rti-avdt";

export const metadata = {
  title: "RTI ou AVDT : qu'est-ce qui décide de la voie de mon dossier ?",
  description:
    "Quinze champs, la catégorie et un titre définitif décident entre l'AVDT et la réception à titre isolé. Ce que la carte grise tranche.",
  alternates: { canonical: PATH },
};

function SourceIcon() {
  return (
    <svg className={styles.sourceIcon} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3.5 2.5h6.2L12.5 5.3V13.5h-9z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M9.2 2.7V5.4h2.7" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

const SOURCES = [
  "Fiche de constitution de dossier AVDT, DREAL Nouvelle-Aquitaine (2024) : conditions, catégories M1 et N1, coût de 67,38 €",
  "Fiche AVDT, DREAL Grand Est : titre définitif et harmonisé CE, pièces du dossier",
  "Directive 1999/37/CE du Conseil : codes harmonisés des certificats d'immatriculation",
  "Réception à titre isolé (art. R.321-15 du Code de la route) : plaquette usagers, DREAL Centre-Val de Loire",
];

export default function RtiAvdtPage() {
  return (
    <>
      <Crumb items={[{ label: "Blog", href: "/blog" }, { label: "RTI ou AVDT" }]} />
      <header className={styles.articleHeader}>
        <p className={styles.eyebrow}>Dossier 01 · voie d'immatriculation</p>
        <h1 className={styles.title}>RTI ou AVDT : qu'est-ce qui décide de la voie de mon dossier ?</h1>
        <p className={styles.intro}>
          La DREAL ne lit pas votre dossier, elle lit la carte grise. Quinze champs harmonisés, la
          catégorie et le caractère définitif du document décident entre l'attestation de
          vérification des données techniques et la réception à titre isolé.
        </p>
      </header>
      <section className={styles.split} aria-labelledby="regle-titre">
        <div className={styles.side}>
          <p className={styles.eyebrow}>En bref</p>
          <h2 id="regle-titre" className={styles.heading}>
            Qu'est-ce qui envoie mon dossier en AVDT plutôt qu'en RTI ?
          </h2>
          <p className={styles.ruleText}>
            Trois conditions, toutes lues sur le certificat d'immatriculation étranger. Les trois
            sont vraies : AVDT. Une seule manque : RTI.
          </p>
        </div>
        <div className={styles.recap}>
          <DecisionRail />
          <div className={styles.sources}>
            <p className={styles.eyebrow}>Sources</p>
            {SOURCES.map((source) => (
              <p key={source} className={styles.source}>
                <SourceIcon />
                <span>{source}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.split} ${styles.articles}`} aria-labelledby="articles-titre">
        <div className={styles.side}>
          <p className={styles.eyebrow}>Les articles du dossier</p>
          <h2 id="articles-titre" className={styles.heading}>
            Six questions, du cas général au cas qui bloque.
          </h2>
        </div>
        <div className={styles.list}>
          <hr className={styles.filet} />
          <div className={styles.row}>
            <p className={styles.rowNum}>01</p>
            <p className={styles.rowTitle}>
              RTI ou AVDT : qu'est-ce qui décide de la voie de mon dossier ?
            </p>
            <p className={styles.rowMeta}>Pilier · 9 min</p>
          </div>
          <hr className={styles.filet} />
          <div className={styles.row}>
            <p className={styles.rowNum}>02</p>
            <p className={styles.rowTitle}>AVDT, c'est quoi ?</p>
            <p className={styles.rowMeta}>4 min</p>
          </div>
          <hr className={styles.filet} />
          <div className={styles.row}>
            <p className={styles.rowNum}>03</p>
            <p className={styles.rowTitle}>RTI, c'est quoi ?</p>
            <p className={styles.rowMeta}>5 min</p>
          </div>
          <hr className={styles.filet} />
          <div className={styles.row}>
            <p className={styles.rowNum}>04</p>
            <p className={styles.rowTitle}>Un COC, c'est quoi, et en ai-je besoin ?</p>
            <p className={styles.rowMeta}>4 min</p>
          </div>
          <hr className={styles.filet} />
          <Link className={styles.rowLink} href="/blog/rti-avdt/pourquoi-mon-dossier-part-en-rti">
            <p className={styles.rowNum}>05</p>
            <p className={styles.rowTitle}>
              Pourquoi mon dossier part en RTI alors que la voiture est européenne ?
            </p>
            <p className={styles.rowMeta}>5 min</p>
          </Link>
          <hr className={styles.filet} />
          <div className={styles.row}>
            <p className={styles.rowNum}>06</p>
            <p className={styles.rowTitle}>Combien coûte une RTI et combien de temps ça prend ?</p>
            <p className={styles.rowMeta}>5 min</p>
          </div>
          <hr className={styles.filet} />
        </div>
      </section>
    </>
  );
}
