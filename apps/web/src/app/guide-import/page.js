import Link from "next/link";
import blog from "@/app/blog/blog.module.css";
import styles from "./guide.module.css";

export const metadata = {
  title: { absolute: "Guide de l'import — Immatis" },
  description:
    "Homologation, taxes et papiers d'une voiture achetée dans l'Union. Chaque page part d'une rubrique de la carte grise étrangère.",
  alternates: { canonical: "/guide-import" },
};

export default function GuidePage() {
  return (
    <>
      <header className={blog.header}>
        <p className={blog.eyebrow}>Guide de l'import</p>
        <h1 className={blog.title}>Vos questions avant d'acheter, répondues rubrique par rubrique.</h1>
        <p className={blog.intro}>
          Trois dossiers. La voie d'immatriculation, les taxes, les papiers. Chaque page part d'une
          rubrique de la carte grise étrangère et finit sur la règle appliquée.
        </p>
      </header>
      <div className={styles.index}>
        <hr className={blog.filet} />
        <section className={styles.dossier} aria-labelledby="dossier-homologation">
          <div className={styles.dossierHead}>
            <div>
              <h2 id="dossier-homologation" className={styles.dossierTitle}>
                Homologation
              </h2>
              <p className={styles.dossierText}>
                Pour obtenir une carte grise française, une voiture achetée en Allemagne, en Belgique
                ou aux Pays-Bas suit l'une de trois voies : aucune démarche préalable, une AVDT, ou
                une RTI.
              </p>
            </div>
            <Link className={styles.open} href="/guide-import/homologation">
              Ouvrir le dossier
            </Link>
          </div>
          <div className={styles.questions}>
            <Link className={styles.question} href="/guide-import/homologation">
              <span className={styles.questionNum}>01</span>
              <span className={styles.questionTitle}>
                Voiture importée : AVDT, RTI ou rien, ce que la carte grise étrangère décide
              </span>
              <span className={styles.questionDate}>27 oct. 2026</span>
            </Link>
            <Link className={styles.question} href="/guide-import/homologation/avdt">
              <span className={styles.questionNum}>02</span>
              <span className={styles.questionTitle}>
                AVDT : ce que c'est, qui est concerné, ce qu'il faut sur la carte grise
              </span>
              <span className={styles.questionDate}>28 oct. 2026</span>
            </Link>
            <Link className={styles.question} href="/guide-import/homologation/rti">
              <span className={styles.questionNum}>03</span>
              <span className={styles.questionTitle}>RTI : réception à titre isolé, dans quels cas</span>
              <span className={styles.questionDate}>28 oct. 2026</span>
            </Link>
          </div>
        </section>
        <hr className={blog.filet} />
        <section className={styles.dossier} aria-labelledby="dossier-taxes">
          <div className={styles.dossierHead}>
            <div>
              <h2 id="dossier-taxes" className={styles.dossierTitle}>
                Taxes
              </h2>
              <p className={styles.dossierText}>
                Trois montants peuvent s'ajouter au prix d'une voiture achetée dans l'Union. Chacun
                se calcule à partir d'une rubrique de la carte grise étrangère.
              </p>
            </div>
            <Link className={styles.open} href="/guide-import/taxes">
              Ouvrir le dossier
            </Link>
          </div>
          <div className={styles.questions}>
            <Link className={styles.question} href="/guide-import/taxes">
              <span className={styles.questionNum}>01</span>
              <span className={styles.questionTitle}>
                Voiture importée : TVA, malus, coût de la carte grise
              </span>
              <span className={styles.questionDate}>28 oct. 2026</span>
            </Link>
            <Link className={styles.question} href="/guide-import/taxes/malus">
              <span className={styles.questionNum}>02</span>
              <span className={styles.questionTitle}>Malus sur une voiture importée d'occasion</span>
              <span className={styles.questionDate}>28 oct. 2026</span>
            </Link>
            <Link className={styles.question} href="/guide-import/taxes/tva">
              <span className={styles.questionNum}>03</span>
              <span className={styles.questionTitle}>
                TVA sur une voiture importée : neuve ou d'occasion pour le fisc
              </span>
              <span className={styles.questionDate}>2 déc. 2026</span>
            </Link>
            <Link className={styles.question} href="/guide-import/taxes/carte-grise">
              <span className={styles.questionNum}>04</span>
              <span className={styles.questionTitle}>
                Coût de la carte grise d'une voiture importée : la puissance fiscale
              </span>
              <span className={styles.questionDate}>2 déc. 2026</span>
            </Link>
          </div>
        </section>
        <hr className={blog.filet} />
        <section className={styles.dossier} aria-labelledby="dossier-papiers">
          <div className={styles.dossierHead}>
            <div>
              <h2 id="dossier-papiers" className={styles.dossierTitle}>
                Papiers
              </h2>
              <p className={styles.dossierText}>
                Une carte grise étrangère tient sur un à trois volets. Tout se lit sur l'ensemble des
                volets, pas sur un seul.
              </p>
            </div>
            <Link className={styles.open} href="/guide-import/papiers">
              Ouvrir le dossier
            </Link>
          </div>
          <div className={styles.questions}>
            <Link className={styles.question} href="/guide-import/papiers">
              <span className={styles.questionNum}>01</span>
              <span className={styles.questionTitle}>
                Les volets de la carte grise étrangère et la radiation
              </span>
              <span className={styles.questionDate}>28 oct. 2026</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
