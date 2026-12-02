import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import styles from "../../blog.module.css";

const PATH = "/blog/rti-avdt/pourquoi-mon-dossier-part-en-rti";

export const metadata = {
  title: "Pourquoi mon dossier part en RTI alors que la voiture est européenne ?",
  description:
    "Sans numéro de réception par type imprimé sur la carte grise, l'AVDT se ferme avant l'examen du dossier. Pas d'étape COC : la voie est la RTI.",
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    publishedTime: "2026-10-14",
  },
};

export default function PourquoiMonDossierPartEnRti() {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Pourquoi mon dossier part en RTI alors que la voiture est européenne ?",
    description:
      "Sans numéro de réception par type imprimé sur la carte grise, l'AVDT se ferme avant l'examen du dossier. Pas d'étape COC : la voie est la RTI.",
    datePublished: "2026-10-14",
    inLanguage: "fr-FR",
    mainEntityOfPage: `https://www.immatis.com${PATH}`,
    author: { "@type": "Organization", name: "Immatis", url: "https://www.immatis.com" },
    publisher: { "@type": "Organization", name: "Immatis", url: "https://www.immatis.com" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd).replace(/</g, "\\u003c") }}
      />
      <Crumb
        items={[
          { label: "Blog", href: "/blog" },
          { label: "RTI ou AVDT", href: "/blog/rti-avdt" },
          { label: "Pourquoi mon dossier part en RTI ?" },
        ]}
      />
      <header className={styles.articleHeader}>
        <p className={styles.eyebrow}>Dossier 01 · voie d'immatriculation</p>
        <h1 className={styles.articleTitle}>
          Pourquoi mon dossier part en RTI alors que la voiture est européenne ?
        </h1>
        <p className={styles.lede}>
          Le numéro de réception par type est l'un des quinze champs que la DREAL exige pour une
          AVDT. Quand il n'est pas imprimé, la voie se ferme avant même l'examen du dossier : pas
          d'étape COC, un rendez-vous de réception à titre isolé.
        </p>
        <p className={styles.meta}>
          <time dateTime="2026-10-14">Publié le 14 octobre 2026</time>
          <span>5 min de lecture</span>
        </p>
      </header>
      <article className={styles.article}>
        <h2 className={styles.h2}>Le champ D.2, c'est quoi ?</h2>
        <p className={styles.prose}>
          Sur un certificat d'immatriculation harmonisé, le champ D.2 porte le numéro de réception
          par type du véhicule, souvent libellé e1*2007/46*0123*04. Il signifie qu'un État membre a
          homologué ce modèle pour toute l'Union. En Allemagne, il figure sur le Teil I sous
          l'intitulé « Typgenehmigungsnummer » ; en Belgique et aux Pays-Bas, le code D.2 apparaît
          tel quel.
        </p>
        <aside className={styles.field}>
          <p className={styles.fieldLabel}>Champ lu sur le certificat</p>
          <div className={styles.fieldRow}>
            <p className={styles.fieldCode}>D.2</p>
            <div>
              <p className={styles.fieldName}>Numéro de réception par type · Typgenehmigungsnummer</p>
              <p className={styles.fieldExample}>
                Exemple de valeur attendue : e1*2007/46*0458*11. Une case vide, un tiret ou « – » :
                le champ est absent.
              </p>
            </div>
          </div>
        </aside>
        <h2 className={styles.h2}>Pourquoi l'AVDT se ferme-t-elle ?</h2>
        <p className={styles.prose}>
          L'attestation de vérification des données techniques repose sur un principe simple : la
          DREAL ne contrôle pas le véhicule, elle vérifie que les quinze champs harmonisés du
          certificat correspondent aux plaques. Sans numéro de réception par type, l'administration
          ne peut rattacher la voiture à aucune homologation européenne. Le dossier ne passe pas
          l'étape de recevabilité.
        </p>
        <p className={styles.prose}>
          Cela ne dépend ni du pays de fabrication, ni de l'état du véhicule. Une Golf allemande au
          champ D.2 vide part en RTI ; une Mustang immatriculée aux Pays-Bas avec un D.2 rempli
          reste éligible à l'AVDT.
        </p>
        <h2 className={styles.h2}>Que se passe-t-il en RTI directe ?</h2>
        <p className={styles.prose}>
          Le dossier de réception à titre isolé se dépose auprès de la DREAL, de la DRIEAT en
          Île-de-France ou de la DEAL outre-mer. Il ne comporte aucune étape de certificat de
          conformité : la voie COC est réservée aux véhicules dont l'homologation européenne est
          connue. Comptez un dossier technique, la présentation du véhicule et, selon les cas, des
          essais complémentaires.
        </p>
        <h2 className={styles.h2}>AVDT ou RTI : quelle différence pour moi ?</h2>
        <table className={styles.compare}>
          <thead>
            <tr>
              <th scope="col">Critère</th>
              <th scope="col">AVDT</th>
              <th scope="col">RTI directe</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Condition d'entrée</td>
              <td>15 champs, M1/N1, titre définitif</td>
              <td>Un champ manquant, dont D.2</td>
            </tr>
            <tr>
              <td>Certificat de conformité</td>
              <td>Non requis</td>
              <td>Non requis, pas d'étape COC</td>
            </tr>
            <tr>
              <td>Examen du véhicule</td>
              <td>Plaques et données, sans essai</td>
              <td>Dossier technique, essais possibles</td>
            </tr>
            <tr>
              <td>Coût DREAL</td>
              <td>67,38 € l'attestation</td>
              <td>Variable, souvent plusieurs centaines d'euros</td>
            </tr>
            <tr>
              <td>Pièce remise</td>
              <td>Attestation AVDT</td>
              <td>Procès-verbal de RTI</td>
            </tr>
          </tbody>
        </table>
      </article>
      <section className={styles.closing} aria-labelledby="appel-titre">
        <div className={styles.banner}>
          <div className={styles.bannerText}>
            <h2 id="appel-titre" className={styles.bannerTitle}>
              Votre carte grise a-t-elle un champ D.2 ? Immatis le lit pour vous.
            </h2>
            <p>Une photo. Dix secondes. La voie, le champ lu et la règle appliquée.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
