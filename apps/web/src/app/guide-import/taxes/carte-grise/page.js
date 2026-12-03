import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../../guide.module.css";

export const metadata = {
  title: "Coût de la carte grise d'une voiture importée",
  description:
    "La puissance fiscale se calcule à partir de la rubrique P.2. La taxe régionale est ce nombre de CV multiplié par le tarif de la région.",
  alternates: { canonical: "/guide-import/taxes/carte-grise" },
};

export default function CarteGrisePage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Taxes", href: "/guide-import/taxes" },
          { label: "Carte grise" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Taxes</p>
        <h1 className={blog.articleTitle}>
          Coût de la carte grise d'une voiture importée : la puissance fiscale
        </h1>
        <p className={blog.lede}>
          Le coût de la carte grise dépend de la puissance fiscale, exprimée en chevaux fiscaux
          (CV), et du tarif de la région. La puissance fiscale se calcule à partir d'une seule
          rubrique de la carte grise étrangère : P.2.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-12-02">Mis à jour le 2 décembre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Comment se calcule la puissance fiscale ?</h2>
          <p className={blog.prose}>
            La puissance fiscale se calcule à partir de la puissance nette maximale, en kilowatts
            (kW), portée par la rubrique P.2. Le résultat est arrondi à l'entier.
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
            <p className={styles.note}>Arrondi à l'entier.</p>
          </div>
          <p className={blog.prose}>Exemple : une rubrique P.2 à 110 kW donne 7,78, arrondi à 8 CV.</p>
          <h2 className={blog.h2}>Combien coûte la carte grise ?</h2>
          <p className={blog.prose}>
            La taxe régionale vaut la puissance fiscale multipliée par le tarif de la région, par
            cheval fiscal. Il existe dix-huit tarifs régionaux. La taxe est réduite de moitié pour
            un véhicule de plus de 10 ans.
          </p>
          <h2 className={blog.h2}>Ce que cette page ne couvre pas</h2>
          <p className={blog.prose}>Le tarif de chaque région.</p>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis lit la rubrique P.2 et calcule la puissance fiscale. Le coût affiché applique un
            tarif moyen de 53,50 € par CV, moyenne des dix-huit tarifs régionaux. Ni le tarif de la
            région ni la réduction pour un véhicule de plus de 10 ans ne sont appliqués.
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
              <Link href="/guide-import/taxes">TVA, malus et carte grise</Link>
              <Link href="/guide-import/taxes/malus">Malus d'une voiture d'occasion</Link>
              <Link href="/guide-import/taxes/tva">TVA d'une voiture importée</Link>
              <span className={styles.here}>Coût de la carte grise</span>
            </div>
            <div className={styles.silo}>
              <p className={blog.eyebrow}>Papiers</p>
              <Link href="/guide-import/papiers">Les volets et la radiation</Link>
            </div>
          </nav>
        </aside>
      </div>
      <section className={blog.closing} aria-labelledby="appel-carte">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-carte" className={blog.bannerTitle}>
              Combien de CV ? Immatis lit la rubrique P.2 pour vous.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
