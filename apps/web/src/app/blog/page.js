import Link from "next/link";
import CardScene from "@/components/card/CardScene";
import BlogFilter from "@/components/blog/BlogFilter";
import styles from "./blog.module.css";

export const metadata = {
  title: { absolute: "Blog — Immatis" },
  description:
    "Vos questions avant d'acheter, répondues champ par champ. Chaque article part d'un champ du certificat d'immatriculation et finit sur la règle appliquée.",
};

const NEUTRAL = { ink: "#3A3A3A", bg: "#E7E7E7" };
const LIME = { ink: "#273E00", bg: "#C8F57A" };
const SKY = { ink: "#0E3A4F", bg: "#D9F3FF" };

export default function BlogPage() {
  return (
    <>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Blog</p>
        <h1 className={styles.title}>Vos questions avant d&apos;acheter, répondues champ par champ.</h1>
        <p className={styles.intro}>
          Trois dossiers, un par réponse que l&apos;administration donnera à votre dossier. Chaque
          article part d&apos;un champ du certificat d&apos;immatriculation et finit sur la règle
          appliquée.
        </p>
      </header>
      <BlogFilter>
        <Link className={`${styles.card} ${styles.neutral}`} href="/blog/rti-avdt" data-dossier="rti-avdt">
          <div className={styles.scene} style={{ background: NEUTRAL.bg }}>
            <CardScene scene={1} ink={NEUTRAL.ink} bg={NEUTRAL.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>
              RTI ou AVDT : qu&apos;est-ce qui décide de la voie de mon dossier ?
            </h2>
            <p className={styles.cardMeta}>RTI ou AVDT · 14 oct. 2026 · 9 min</p>
          </div>
        </Link>
        <article className={`${styles.card} ${styles.lime}`} data-dossier="malus">
          <div className={styles.scene} style={{ background: LIME.bg }}>
            <CardScene scene={3} ink={LIME.ink} bg={LIME.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>Combien de malus vais-je payer sur une voiture importée ?</h2>
            <p className={styles.cardMeta}>Malus et abattement · 12 oct. 2026 · 11 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.sky}`} data-dossier="tva">
          <div className={styles.scene} style={{ background: SKY.bg }}>
            <CardScene scene={4} ink={SKY.ink} bg={SKY.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>Vais-je payer la TVA sur une voiture achetée dans l&apos;UE ?</h2>
            <p className={styles.cardMeta}>TVA et quitus fiscal · 9 oct. 2026 · 10 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.neutral}`} data-dossier="rti-avdt">
          <div className={styles.scene} style={{ background: NEUTRAL.bg }}>
            <CardScene scene={0} ink={NEUTRAL.ink} bg={NEUTRAL.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>AVDT, c&apos;est quoi ?</h2>
            <p className={styles.cardMeta}>RTI ou AVDT · 7 oct. 2026 · 4 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.lime}`} data-dossier="malus">
          <div className={styles.scene} style={{ background: LIME.bg }}>
            <CardScene scene={3} ink={LIME.ink} bg={LIME.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>
              L&apos;abattement du malus, c&apos;est quoi et comment le calculer ?
            </h2>
            <p className={styles.cardMeta}>Malus et abattement · 5 oct. 2026 · 5 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.sky}`} data-dossier="tva">
          <div className={styles.scene} style={{ background: SKY.bg }}>
            <CardScene scene={4} ink={SKY.ink} bg={SKY.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>Le quitus fiscal, c&apos;est quoi et où l&apos;obtenir ?</h2>
            <p className={styles.cardMeta}>TVA et quitus fiscal · 2 oct. 2026 · 5 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.neutral}`} data-dossier="rti-avdt">
          <div className={styles.scene} style={{ background: NEUTRAL.bg }}>
            <CardScene scene={2} ink={NEUTRAL.ink} bg={NEUTRAL.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>RTI, c&apos;est quoi ?</h2>
            <p className={styles.cardMeta}>RTI ou AVDT · 29 sept. 2026 · 5 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.lime}`} data-dossier="malus">
          <div className={styles.scene} style={{ background: LIME.bg }}>
            <CardScene scene={3} ink={LIME.ink} bg={LIME.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>Le malus au poids, c&apos;est quoi ?</h2>
            <p className={styles.cardMeta}>Malus et abattement · 26 sept. 2026 · 6 min</p>
          </div>
        </article>
        <article className={`${styles.card} ${styles.sky}`} data-dossier="tva">
          <div className={styles.scene} style={{ background: SKY.bg }}>
            <CardScene scene={4} ink={SKY.ink} bg={SKY.bg} />
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.cardTitle}>
              6 mois et 6 000 km : ma voiture est neuve ou d&apos;occasion pour le fisc ?
            </h2>
            <p className={styles.cardMeta}>TVA et quitus fiscal · 23 sept. 2026 · 5 min</p>
          </div>
        </article>
      </BlogFilter>
    </>
  );
}
