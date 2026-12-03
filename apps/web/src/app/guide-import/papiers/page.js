import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../guide.module.css";

export const metadata = {
  title: "Les volets de la carte grise étrangère et la radiation",
  description:
    "Une carte grise étrangère tient sur un à trois volets. La voie et les taxes se lisent seulement sur un certificat définitif et harmonisé.",
  alternates: { canonical: "/guide-import/papiers" },
};

export default function PapiersPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Papiers" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Papiers</p>
        <h1 className={blog.articleTitle}>Les volets de la carte grise étrangère et la radiation</h1>
        <p className={blog.lede}>
          Une carte grise étrangère tient sur un à trois volets. Tout se lit sur l'ensemble des
          volets, pas sur un seul.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-10-28">Mis à jour le 28 octobre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Les volets</h2>
          <p className={blog.prose}>
            Les rubriques sont réparties entre les volets. Le volet technique est celui qui porte le
            numéro d'identification (E), la catégorie (J), la masse maximale (F.1) et la cylindrée
            (P.1). Quand deux volets donnent une valeur différente pour la même rubrique, c'est le
            volet technique qui fait foi.
          </p>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique qui désigne le volet technique</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>E</p>
              <div>
                <p className={blog.fieldName}>Numéro d'identification du véhicule (VIN)</p>
                <p className={blog.fieldExample}>
                  Avec J, F.1 et P.1, il désigne le volet technique.
                </p>
              </div>
            </div>
          </aside>
          <h2 className={blog.h2}>Définitif, provisoire, export</h2>
          <p className={blog.prose}>
            Seul un certificat d'immatriculation définitif et harmonisé d'un pays de l'Union permet
            de lire la voie d'homologation et les taxes. Un certificat provisoire ou d'export ne le
            permet pas.
          </p>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Certificat</th>
                <th scope="col">Voie et taxes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Définitif et harmonisé</td>
                <td>Lisibles</td>
              </tr>
              <tr>
                <td>Provisoire</td>
                <td>Non lisibles</td>
              </tr>
              <tr>
                <td>Export</td>
                <td>Non lisibles</td>
              </tr>
            </tbody>
          </table>
          <h2 className={blog.h2}>La radiation</h2>
          <p className={blog.prose}>
            En Allemagne, la radiation est un tampon au verso du Teil I. Elle ne se déduit d'aucune
            rubrique : seul le tampon la montre.
          </p>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis accepte un à trois volets et les lit ensemble. La radiation n'est pas lue par
            l'outil aujourd'hui.
          </p>
          <nav className={styles.suite} aria-label="Suite">
            <hr className={blog.filet} />
            <Link className={styles.suiteLink} href="/guide-import/taxes">
              <span className={blog.eyebrow}>Dossier précédent · Taxes</span>
              <span>Voiture importée : TVA, malus et carte grise</span>
            </Link>
            <hr className={blog.filet} />
          </nav>
        </article>
        <aside className={styles.aside}>
          <SortieCard
            label="Volets lus"
            status="Concluant"
            tone="ok"
            value="3 / 3"
            detail="Vérification des données techniques"
            verdict="Les trois volets sont lus comme un seul certificat."
            reasons={[
              "E, J, F.1 et P.1 lus sur le volet technique",
              "Deux valeurs pour une rubrique : le volet technique fait foi",
            ]}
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
              <Link href="/guide-import/taxes/tva">TVA d'une voiture importée</Link>
              <Link href="/guide-import/taxes/carte-grise">Coût de la carte grise</Link>
            </div>
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Papiers</p>
              <span className={styles.here}>Les volets et la radiation</span>
            </div>
          </nav>
        </aside>
      </div>
      <section className={blog.closing} aria-labelledby="appel-papiers">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-papiers" className={blog.bannerTitle}>
              Un, deux ou trois volets ? Immatis les lit ensemble.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
