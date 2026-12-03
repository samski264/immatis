import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../../guide.module.css";

export const metadata = {
  title: "TVA sur une voiture importée : neuve ou d'occasion",
  description:
    "Un véhicule neuf au sens du fisc, moins de 6 mois ou moins de 6 000 km, est soumis à la TVA française de 20 %. Pour l'occasion, tout dépend de la facture.",
  alternates: { canonical: "/guide-import/taxes/tva" },
};

export default function TvaPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Taxes", href: "/guide-import/taxes" },
          { label: "TVA" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Taxes</p>
        <h1 className={blog.articleTitle}>
          TVA sur une voiture importée : neuve ou d'occasion pour le fisc
        </h1>
        <p className={blog.lede}>
          La TVA, taxe sur la valeur ajoutée, dépend de l'état du véhicule au sens du fisc : neuf ou
          d'occasion. Un véhicule neuf est soumis à la TVA française de 20 % sur le prix facturé.
          Pour un véhicule d'occasion, tout dépend de la facture.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-12-02">Mis à jour le 2 décembre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Quand une voiture est-elle neuve pour le fisc ?</h2>
          <p className={blog.prose}>
            Un véhicule est neuf au sens de la TVA s'il remplit l'une des deux conditions à la
            livraison : moins de 6 mois, ou moins de 6 000 km. Il est alors soumis à la TVA
            française de 20 % sur le prix facturé, quel que soit le régime du vendeur.
          </p>
          <h2 className={blog.h2}>Et pour une voiture d'occasion ?</h2>
          <p className={blog.prose}>
            Pour un véhicule d'occasion, la TVA française dépend de la facture du vendeur :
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
                <td>Occasion, régime de la marge</td>
                <td>Rien</td>
              </tr>
            </tbody>
          </table>
          <h2 className={blog.h2}>Où se lisent ces informations ?</h2>
          <p className={blog.prose}>
            Le kilométrage, la date de livraison et le régime du vendeur ne sont pas sur la carte
            grise : ils sont sur la facture. La carte grise porte seulement la date de première
            immatriculation, rubrique B.
          </p>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>B</p>
              <div>
                <p className={blog.fieldName}>Date de première immatriculation</p>
                <p className={blog.fieldExample}>
                  Donne l'âge du véhicule. Ne dit rien du kilométrage ni de la facture.
                </p>
              </div>
            </div>
          </aside>
          <h2 className={blog.h2}>Ce que cette page ne couvre pas</h2>
          <p className={blog.prose}>Le montant de la TVA à payer et la démarche pour la déclarer.</p>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis lit la rubrique B. Première immatriculation à 6 mois ou moins : la TVA est
            signalée, sans montant calculé. Au-delà : pas de TVA. L'outil ne lit ni la facture ni le
            kilométrage, et ne vérifie pas la condition des 6 000 km.
          </p>
          <nav className={styles.suite} aria-label="Suite">
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/taxes">
              <span className={blog.eyebrow}>Page pilier · Taxes</span>
              <span>Voiture importée : TVA, malus et carte grise</span>
            </Link>
            <hr className={blog.filet} />
          </nav>
        </article>
        <aside className={styles.aside}>
          <SortieCard
            label="TVA"
            status="Attention requise"
            tone="attention"
            value="Due"
            detail="TVA française à payer"
            verdict="Moins de 6 mois : la TVA est à payer en France, montant non calculé."
            reasons={["Première immatriculation (B) : 12/07/2026", "4 mois écoulés, sous le seuil de 6 mois"]}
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
              <Link href="/guide-import/taxes">TVA, malus et carte grise</Link>
              <Link href="/guide-import/taxes/malus">Malus d'une voiture d'occasion</Link>
              <span className={styles.here}>TVA d'une voiture importée</span>
              <Link href="/guide-import/taxes/carte-grise">Coût de la carte grise</Link>
            </div>
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Papiers</p>
              <Link href="/guide-import/papiers">Les volets et la radiation</Link>
            </div>
          </nav>
        </aside>
      </div>
      <section className={blog.closing} aria-labelledby="appel-tva">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-tva" className={blog.bannerTitle}>
              Moins de 6 mois ? Immatis lit la rubrique B pour vous.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
