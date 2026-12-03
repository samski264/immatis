import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../../guide.module.css";

export const metadata = {
  title: "AVDT : ce que c'est, qui est concerné",
  description:
    "L'AVDT s'applique à une voiture déjà immatriculée dans l'Union, dont la rubrique K est vide et dont quinze rubriques sont renseignées. Elle coûte 67,38 €.",
  alternates: { canonical: "/guide-import/homologation/avdt" },
};

export default function AvdtPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Homologation", href: "/guide-import/homologation" },
          { label: "AVDT" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Homologation</p>
        <h1 className={blog.articleTitle}>
          AVDT : ce que c'est, qui est concerné, ce qu'il faut sur la carte grise
        </h1>
        <p className={blog.lede}>
          L'AVDT est l'attestation de vérification des données techniques. Elle s'applique à une
          voiture déjà immatriculée dans un pays de l'Union, dont la carte grise ne porte pas de
          numéro de réception par type (rubrique K). Elle coûte 67,38 €.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-10-28">Mis à jour le 28 octobre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Qui est concerné</h2>
          <p className={blog.prose}>Quatre conditions, toutes nécessaires :</p>
          <ol className={styles.steps}>
            <li className={styles.step}>
              <span className={styles.stepNum}>01</span>
              <span>Une voiture particulière (catégorie M1) ou un utilitaire léger (catégorie N1).</span>
            </li>
            <li className={styles.step}>
              <span className={styles.stepNum}>02</span>
              <span>
                Un certificat d'immatriculation définitif et harmonisé d'un pays de l'Union : ni
                provisoire, ni d'export.
              </span>
            </li>
            <li className={styles.step}>
              <span className={styles.stepNum}>03</span>
              <span>La rubrique K vide.</span>
            </li>
            <li className={styles.step}>
              <span className={styles.stepNum}>04</span>
              <span>Les quinze rubriques ci-dessous renseignées.</span>
            </li>
          </ol>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Condition lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>K</p>
              <div>
                <p className={blog.fieldName}>Numéro de réception par type</p>
                <p className={blog.fieldExample}>
                  Doit être vide pour l'AVDT. Renseignée, elle règle la voie : aucune démarche
                  d'homologation.
                </p>
              </div>
            </div>
          </aside>
          <h2 className={blog.h2}>Les quinze rubriques</h2>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Rubrique</th>
                <th scope="col">Contenu</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A</td>
                <td>Numéro d'immatriculation</td>
              </tr>
              <tr>
                <td>B</td>
                <td>Date de première immatriculation</td>
              </tr>
              <tr>
                <td>C.1</td>
                <td>Titulaire du certificat</td>
              </tr>
              <tr>
                <td>D.1</td>
                <td>Marque</td>
              </tr>
              <tr>
                <td>D.2</td>
                <td>Type, variante, version</td>
              </tr>
              <tr>
                <td>D.3</td>
                <td>Dénomination commerciale</td>
              </tr>
              <tr>
                <td>E</td>
                <td>Numéro d'identification du véhicule (VIN)</td>
              </tr>
              <tr>
                <td>F.1</td>
                <td>Masse en charge maximale techniquement admissible (kg)</td>
              </tr>
              <tr>
                <td>G</td>
                <td>Masse du véhicule en service (kg)</td>
              </tr>
              <tr>
                <td>H</td>
                <td>Période de validité</td>
              </tr>
              <tr>
                <td>I</td>
                <td>Date de l'immatriculation à laquelle se réfère le certificat</td>
              </tr>
              <tr>
                <td>P.1</td>
                <td>Cylindrée (cm³)</td>
              </tr>
              <tr>
                <td>P.2</td>
                <td>Puissance nette maximale (kW)</td>
              </tr>
              <tr>
                <td>P.3</td>
                <td>Type de carburant ou source d'énergie</td>
              </tr>
              <tr>
                <td>S.1</td>
                <td>Nombre de places assises, conducteur inclus</td>
              </tr>
            </tbody>
          </table>
          <h2 className={blog.h2}>Ce qui fait rejeter la demande</h2>
          <ul className={styles.steps}>
            <li className={styles.step}>
              <span className={styles.stepNum}>—</span>
              <span>Une rubrique obligatoire manquante.</span>
            </li>
            <li className={styles.step}>
              <span className={styles.stepNum}>—</span>
              <span>Une donnée du certificat qui ne correspond pas au véhicule.</span>
            </li>
          </ul>
          <p className={blog.prose}>
            Dans les deux cas, la demande est rejetée et le véhicule passe en réception à titre
            isolé. La rubrique D.2 vide conduit directement à la RTI.
          </p>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis lit K et les quinze rubriques sur la carte grise déposée, et indique AVDT, RTI
            ou aucune voie. La catégorie M1/N1 et le caractère définitif du certificat ne sont pas
            vérifiés par l'outil.
          </p>
          <nav className={styles.suite} aria-label="Suite">
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/homologation">
              <span className={blog.eyebrow}>Page pilier · Homologation</span>
              <span>Voiture importée : AVDT, RTI ou rien, ce que la carte grise décide</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/homologation/rti">
              <span className={blog.eyebrow}>En détail · RTI</span>
              <span>RTI : quand la carte grise étrangère ne suffit pas</span>
            </Link>
            <hr className={blog.filet} />
          </nav>
        </article>
        <aside className={styles.aside}>
          <SortieCard
            label="Voie d'immatriculation"
            status="Attention requise"
            tone="attention"
            value="AVDT"
            detail="Vérification des données techniques"
            verdict="La carte grise ne suffit pas : il faut demander une attestation AVDT (67,38 €)."
            reasons={[
              "Pas de numéro de réception (case K vide)",
              "Les 15 rubriques exigées sont lues",
            ]}
          />
          <nav className={styles.sommaire} aria-label="Dans ce dossier">
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Homologation</p>
              <Link href="/guide-import/homologation">Voiture importée : AVDT, RTI ou rien</Link>
              <span className={styles.here}>AVDT : vérification des données techniques</span>
              <Link href="/guide-import/homologation/rti">RTI : réception à titre isolé</Link>
            </div>
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Taxes</p>
              <Link href="/guide-import/taxes">TVA, malus et carte grise</Link>
              <Link href="/guide-import/taxes/malus">Malus d'une voiture d'occasion</Link>
              <Link href="/guide-import/taxes/tva">TVA d'une voiture importée</Link>
              <Link href="/guide-import/taxes/carte-grise">Coût de la carte grise</Link>
            </div>
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Papiers</p>
              <Link href="/guide-import/papiers">Les volets et la radiation</Link>
            </div>
          </nav>
        </aside>
      </div>
      <section className={blog.closing} aria-labelledby="appel-avdt">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-avdt" className={blog.bannerTitle}>
              La rubrique K est vide ? Immatis lit les quinze autres pour vous.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
