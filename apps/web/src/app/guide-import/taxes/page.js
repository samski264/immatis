import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../guide.module.css";

export const metadata = {
  title: "Voiture importée : TVA, malus, coût de la carte grise",
  description:
    "Trois montants peuvent s'ajouter au prix. Chacun se calcule à partir d'une rubrique : B, V.7 et G pour le malus, P.2 pour la carte grise.",
  alternates: { canonical: "/guide-import/taxes" },
};

export default function TaxesPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Taxes" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Taxes</p>
        <h1 className={blog.articleTitle}>Voiture importée : TVA, malus, coût de la carte grise</h1>
        <p className={blog.lede}>
          Trois montants peuvent s'ajouter au prix d'une voiture achetée dans l'Union. Chacun se
          calcule à partir d'une rubrique de la carte grise étrangère : B, V.7 et G pour le malus,
          P.2 pour la carte grise.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-10-28">Mis à jour le 28 octobre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>La TVA</h2>
          <p className={blog.prose}>
            Un véhicule est neuf au sens de la TVA s'il remplit l'une des deux conditions à la
            livraison : moins de 6 mois, ou moins de 6 000 km. Un véhicule neuf est soumis à la TVA
            française de 20 % sur le prix facturé, quel que soit le régime du vendeur.
          </p>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Véhicule et facture</th>
                <th scope="col">TVA française</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Neuf : moins de 6 mois ou moins de 6 000 km</td>
                <td>20 % sur le prix facturé</td>
              </tr>
              <tr>
                <td>Occasion, facture exonérée de TVA (livraison intracommunautaire)</td>
                <td>Due</td>
              </tr>
              <tr>
                <td>Occasion, facture avec TVA allemande à 19 %</td>
                <td>Rien</td>
              </tr>
              <tr>
                <td>Occasion, régime de la marge (§25a)</td>
                <td>Rien</td>
              </tr>
            </tbody>
          </table>
          <p className={blog.prose}>
            Le kilométrage, la date de livraison et le régime du vendeur ne sont pas sur la carte
            grise : ils sont sur la facture.
          </p>
          <h2 className={blog.h2}>Le malus</h2>
          <p className={blog.prose}>
            Le malus additionne un malus CO2 et un malus poids, au barème de l'année de première
            immatriculation (rubrique B), puis applique une décote selon l'âge du véhicule. Il est
            nul si la première immatriculation est antérieure au 1er janvier 2015, ou si le véhicule
            a 181 mois ou plus. Le malus poids n'existe pas avant 2022. Détail dans la{" "}
            <Link href="/guide-import/taxes/malus">page malus</Link>.
          </p>
          <h2 className={blog.h2}>Le coût de la carte grise</h2>
          <p className={blog.prose}>
            La puissance fiscale (CV) se calcule à partir de la puissance nette en kW, rubrique P.2.
          </p>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>P.2</p>
              <div>
                <p className={blog.fieldName}>Puissance nette maximale (kW)</p>
                <p className={blog.fieldExample}>Seule rubrique lue pour la puissance fiscale.</p>
              </div>
            </div>
          </aside>
          <div className={styles.formula}>
            <p className={blog.eyebrow}>Puissance fiscale</p>
            <p className={styles.expression}>CV = 1,8 × (P.2/100)² + 3,87 × (P.2/100) + 1,34</p>
            <p className={styles.note}>
              Arrondi à l'entier. La taxe régionale est CV × tarif de la région, réduite de moitié
              au-delà de 10 ans.
            </p>
          </div>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis lit B, V.7, G et P.2. TVA : première immatriculation à 6 mois ou moins, TVA
            signalée ; au-delà, pas de TVA, sans lecture de la facture. Carte grise : tarif moyen de
            53,5 € par CV, sans réduction d'âge.
          </p>
          <nav className={styles.suite} aria-label="Suite">
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/taxes/malus">
              <span className={blog.eyebrow}>En détail · Malus</span>
              <span>Malus sur une voiture importée d'occasion : barème, poids, décote</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/taxes/tva">
              <span className={blog.eyebrow}>En détail · TVA</span>
              <span>TVA sur une voiture importée : neuve ou d'occasion pour le fisc</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/taxes/carte-grise">
              <span className={blog.eyebrow}>En détail · Carte grise</span>
              <span>Coût de la carte grise d'une voiture importée : la puissance fiscale</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/papiers">
              <span className={blog.eyebrow}>Dossier suivant · Papiers</span>
              <span>Carte grise étrangère : les volets et le tampon de radiation</span>
            </Link>
            <hr className={blog.filet} />
          </nav>
        </article>
        <aside className={styles.aside}>
          <SortieCard
            label="Coût de la carte grise"
            status="Concluant"
            tone="ok"
            value="428 €"
            detail="Vérification des données techniques"
            verdict="8 CV × 53,50 € de tarif moyen."
            reasons={["Puissance lue (case P.2) : 110 kW", "Soit 7,78 CV, arrondi à 8 CV"]}
          />
          <nav className={styles.sommaire} aria-label="Dans ce dossier">
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Homologation</p>
              <Link href="/guide-import/homologation">Voiture importée : AVDT, RTI ou rien</Link>
              <Link href="/guide-import/homologation/avdt">AVDT : vérification des données techniques</Link>
              <Link href="/guide-import/homologation/rti">RTI : réception à titre isolé</Link>
            </div>
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Taxes</p>
              <span className={styles.here}>TVA, malus et carte grise</span>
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
      <section className={blog.closing} aria-labelledby="appel-taxes">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-taxes" className={blog.bannerTitle}>
              Combien coûtera la carte grise ? Immatis lit B, V.7, G et P.2.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
