import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../../guide.module.css";

export const metadata = {
  title: "RTI : réception à titre isolé, dans quels cas",
  description:
    "La RTI s'applique quand la carte grise étrangère ne permet ni l'immatriculation directe, ni l'AVDT.",
  alternates: { canonical: "/guide-import/homologation/rti" },
};

export default function RtiPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Homologation", href: "/guide-import/homologation" },
          { label: "RTI" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Homologation</p>
        <h1 className={blog.articleTitle}>RTI : réception à titre isolé, dans quels cas</h1>
        <p className={blog.lede}>
          La RTI est la réception à titre isolé. Elle s'applique quand la carte grise étrangère ne
          permet ni l'immatriculation directe, ni l'AVDT.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-10-28">Mis à jour le 28 octobre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Les cas qui conduisent à la RTI</h2>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Situation sur la carte grise</th>
                <th scope="col">Résultat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Rubrique K vide et rubrique D.2 vide</td>
                <td>RTI directe</td>
              </tr>
              <tr>
                <td>Rubrique K vide et une autre des quinze rubriques AVDT vide</td>
                <td>RTI</td>
              </tr>
              <tr>
                <td>AVDT rejetée : une donnée du certificat ne correspond pas au véhicule</td>
                <td>RTI</td>
              </tr>
            </tbody>
          </table>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>D.2</p>
              <div>
                <p className={blog.fieldName}>Type, variante, version</p>
                <p className={blog.fieldExample}>
                  Vide, K étant vide : RTI directe, sans étape intermédiaire.
                </p>
              </div>
            </div>
          </aside>
          <p className={blog.prose}>
            Les quinze rubriques sont listées dans la{" "}
            <Link href="/guide-import/homologation/avdt">page AVDT</Link>.
          </p>
          <h2 className={blog.h2}>Ce que cette page ne couvre pas</h2>
          <p className={blog.prose}>Le déroulé et le coût de la RTI ne sont pas traités ici.</p>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis indique RTI dès que K est vide et qu'une des quinze rubriques manque sur la
            carte grise déposée.
          </p>
          <nav className={styles.suite} aria-label="Suite">
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/homologation">
              <span className={blog.eyebrow}>Page pilier · Homologation</span>
              <span>Voiture importée : AVDT, RTI ou rien, ce que la carte grise décide</span>
            </Link>
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/homologation/avdt">
              <span className={blog.eyebrow}>En détail · AVDT</span>
              <span>AVDT : la vérification des données techniques, expliquée simplement</span>
            </Link>
            <hr className={blog.filet} />
          </nav>
        </article>
        <aside className={styles.aside}>
          <SortieCard
            label="Voie d'immatriculation"
            status="Attention requise"
            tone="attention"
            value="RTI"
            detail="Réception à titre isolé"
            verdict="La carte grise ne suffit pas : le véhicule doit passer une réception."
            reasons={[
              "Pas de numéro de réception (case K vide)",
              "Rubrique manquante : D.2 (type, variante, version)",
            ]}
          />
          <nav className={styles.sommaire} aria-label="Dans ce dossier">
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Homologation</p>
              <Link href="/guide-import/homologation">Voiture importée : AVDT, RTI ou rien</Link>
              <Link href="/guide-import/homologation/avdt">AVDT : vérification des données techniques</Link>
              <span className={styles.here}>RTI : réception à titre isolé</span>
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
      <section className={blog.closing} aria-labelledby="appel-rti">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-rti" className={blog.bannerTitle}>
              Une rubrique manque-t-elle ? Immatis le voit avant l'achat.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
