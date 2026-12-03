import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../guide.module.css";

export const metadata = {
  title: "Voiture importée : AVDT, RTI ou rien",
  description:
    "Aucune démarche, AVDT ou RTI : la voie se lit sur la carte grise étrangère, la rubrique K d'abord, quinze rubriques ensuite.",
  alternates: { canonical: "/guide-import/homologation" },
};

export default function HomologationPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Homologation" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Homologation</p>
        <h1 className={blog.articleTitle}>
          Voiture importée : AVDT, RTI ou rien, ce que la carte grise étrangère décide
        </h1>
        <p className={blog.lede}>
          Pour obtenir une carte grise française, une voiture achetée en Allemagne, en Belgique ou
          aux Pays-Bas suit l'une de trois voies : aucune démarche préalable, une AVDT, ou une RTI.
          La voie se lit sur la carte grise étrangère, en deux temps : une rubrique d'abord, quinze
          ensuite.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-10-27">Mis à jour le 27 octobre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Une carte grise de l'Union se lit par rubriques</h2>
          <p className={blog.prose}>
            Les cartes grises des pays de l'Union sont harmonisées : chaque information occupe une
            rubrique désignée par un code, le même dans tous les pays. Seul le libellé change de
            langue. Une carte grise peut tenir sur un à trois volets ; la lecture porte sur
            l'ensemble des volets, rassemblés en un seul certificat.
          </p>
          <h2 className={blog.h2}>Premier temps : la rubrique K</h2>
          <p className={blog.prose}>
            La rubrique K porte le numéro de réception par type. Si elle est renseignée, aucune
            démarche d'homologation n'est à prévoir : la voie est réglée. Si K est vide, la voie
            dépend de quinze autres rubriques.
          </p>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>K</p>
              <div>
                <p className={blog.fieldName}>Numéro de réception par type</p>
                <p className={blog.fieldExample}>
                  Exemple de valeur : e1*2007/46*0458*11. Une case absente, vide ou illisible est
                  comptée vide.
                </p>
              </div>
            </div>
          </aside>
          <h2 className={blog.h2}>Second temps : les quinze rubriques</h2>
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
          <p className={blog.prose}>
            Les quinze renseignées : AVDT. Une seule vide : RTI. Les rubriques J (catégorie), V.7
            (CO2) et V.9 (classe environnementale) ne comptent pas pour la voie.
          </p>
          <h2 className={blog.h2}>Les trois voies</h2>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Ce que porte la carte grise</th>
                <th scope="col">Voie</th>
                <th scope="col">Coût</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>K renseigné</td>
                <td>Aucune démarche d'homologation</td>
                <td>—</td>
              </tr>
              <tr>
                <td>K vide, les quinze rubriques renseignées</td>
                <td>AVDT</td>
                <td>67,38 €</td>
              </tr>
              <tr>
                <td>K vide, au moins une des quinze rubriques vide</td>
                <td>RTI</td>
                <td>Non couvert ici</td>
              </tr>
            </tbody>
          </table>
          <h3 className={styles.h3}>AVDT</h3>
          <p className={blog.prose}>
            L'attestation de vérification des données techniques s'applique à une voiture
            particulière ou à un utilitaire léger, catégories M1 et N1, muni d'un certificat
            d'immatriculation définitif et harmonisé d'un pays de l'Union, dont les quinze rubriques
            sont renseignées. Elle coûte 67,38 €.
          </p>
          <h3 className={styles.h3}>RTI</h3>
          <p className={blog.prose}>
            La réception à titre isolé s'applique dès qu'une des quinze rubriques manque sur la carte
            grise, K étant vide. D.2 vide conduit directement à la RTI, sans étape intermédiaire.
          </p>
          <h2 className={blog.h2}>Lire la carte grise avant l'achat</h2>
          <ol className={styles.steps}>
            <li className={styles.step}>
              <span className={styles.stepNum}>01</span>
              <span>K renseigné : aucune voie.</span>
            </li>
            <li className={styles.step}>
              <span className={styles.stepNum}>02</span>
              <span>K vide, les quinze rubriques renseignées : AVDT.</span>
            </li>
            <li className={styles.step}>
              <span className={styles.stepNum}>03</span>
              <span>K vide, une rubrique vide parmi les quinze : RTI.</span>
            </li>
          </ol>
          <p className={blog.prose}>
            Une rubrique absente, vide ou illisible est comptée vide. Un document provisoire,
            d'export ou non harmonisé ne permet pas la lecture : la voie est indéterminable.
          </p>
          <h2 className={blog.h2}>Lexique</h2>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Terme</th>
                <th scope="col">Définition</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Rubrique</td>
                <td>Case codée d'une carte grise de l'Union ; même code dans tous les pays</td>
              </tr>
              <tr>
                <td>Numéro de réception par type</td>
                <td>Rubrique K</td>
              </tr>
              <tr>
                <td>Type, variante, version</td>
                <td>Rubrique D.2</td>
              </tr>
              <tr>
                <td>Certificat définitif et harmonisé</td>
                <td>Carte grise définitive d'un pays de l'Union, ni provisoire ni d'export</td>
              </tr>
              <tr>
                <td>M1, N1</td>
                <td>Catégories des voitures particulières et des utilitaires légers</td>
              </tr>
              <tr>
                <td>AVDT</td>
                <td>Attestation de vérification des données techniques</td>
              </tr>
              <tr>
                <td>RTI</td>
                <td>Réception à titre isolé</td>
              </tr>
            </tbody>
          </table>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis lit la carte grise étrangère seule, un à trois volets, sans compte ni champ à
            remplir, et indique la voie. Chaque verdict affiche la rubrique lue et la règle
            appliquée. Une donnée absente du document rend le verdict indéterminable.
          </p>
          <nav className={styles.suite} aria-label="Suite">
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/homologation/avdt">
              <span className={blog.eyebrow}>En détail · AVDT</span>
              <span>AVDT : la vérification des données techniques, expliquée simplement</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/homologation/rti">
              <span className={blog.eyebrow}>En détail · RTI</span>
              <span>RTI : quand la carte grise étrangère ne suffit pas</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/taxes">
              <span className={blog.eyebrow}>Dossier suivant · Taxes</span>
              <span>Voiture importée : TVA, malus et carte grise</span>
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
              <span className={styles.here}>Voiture importée : AVDT, RTI ou rien</span>
              <Link href="/guide-import/homologation/avdt">AVDT : vérification des données techniques</Link>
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
      <section className={blog.closing} aria-labelledby="appel-homologation">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-homologation" className={blog.bannerTitle}>
              Quelle voie pour votre voiture ? Immatis lit la carte grise pour vous.
            </h2>
            <p>Une photo, un à trois volets. La voie, la rubrique lue et la règle appliquée.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
