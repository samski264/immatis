import Link from "next/link";
import { Crumb, DepositLink } from "@/components/blog/BlogChrome";
import SortieCard from "@/components/SortieCard";
import blog from "@/app/blog/blog.module.css";
import styles from "../../guide.module.css";

export const metadata = {
  title: "Malus sur une voiture importée d'occasion",
  description:
    "Le malus se lit sur V.7 et G, au barème de l'année de la rubrique B, puis une décote selon l'âge.",
  alternates: { canonical: "/guide-import/taxes/malus" },
};

export default function MalusPage() {
  return (
    <>
      <Crumb
        items={[
          { label: "Guide de l'import", href: "/guide-import" },
          { label: "Taxes", href: "/guide-import/taxes" },
          { label: "Malus" },
        ]}
      />
      <header className={blog.articleHeader}>
        <p className={blog.eyebrow}>Taxes</p>
        <h1 className={blog.articleTitle}>Malus sur une voiture importée d'occasion</h1>
        <p className={blog.lede}>
          Le malus se lit sur deux rubriques de la carte grise : V.7 (CO2 en g/km) et G (masse en
          service en kg). L'année du barème est celle de la rubrique B, date de première
          immatriculation.
        </p>
        <p className={blog.meta}>
          <time dateTime="2026-10-28">Mis à jour le 28 octobre 2026</time>
        </p>
      </header>
      <div className={styles.corps}>
        <article className={styles.copy}>
          <h2 className={blog.h2}>Le barème de l'année de première immatriculation</h2>
          <p className={blog.prose}>
            Le malus CO2 applique le barème en vigueur l'année de la première immatriculation, pas
            celui de l'année de l'import. Première immatriculation à partir du 1er mars 2020 :
            barème WLTP. Avant : barème NEDC.
          </p>
          <h2 className={blog.h2}>Le malus poids</h2>
          <p className={blog.prose}>
            Le malus poids existe depuis 2022, au barème de l'année de première immatriculation :
          </p>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Année de B</th>
                <th scope="col">Seuil</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2022-2023</td>
                <td>1 800 kg</td>
              </tr>
              <tr>
                <td>2024-2025</td>
                <td>1 600 kg</td>
              </tr>
              <tr>
                <td>2026 et après</td>
                <td>1 500 kg</td>
              </tr>
            </tbody>
          </table>
          <p className={blog.prose}>
            Au-dessus du seuil, chaque kilo est taxé par fraction. Avant 2022 : pas de malus poids.
          </p>
          <h2 className={blog.h2}>Le plafond</h2>
          <p className={blog.prose}>
            La somme CO2 + poids est plafonnée au plafond du barème CO2 de l'année.
          </p>
          <h2 className={blog.h2}>La décote selon l'âge</h2>
          <p className={blog.prose}>
            Le montant est réduit selon l'âge du véhicule en mois, compté depuis la rubrique B :
          </p>
          <table className={blog.compare}>
            <thead>
              <tr>
                <th scope="col">Âge (mois)</th>
                <th scope="col">Décote</th>
                <th scope="col">Âge (mois)</th>
                <th scope="col">Décote</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1-3</td>
                <td>3 %</td>
                <td>61-72</td>
                <td>43 %</td>
              </tr>
              <tr>
                <td>4-6</td>
                <td>6 %</td>
                <td>73-84</td>
                <td>48 %</td>
              </tr>
              <tr>
                <td>7-9</td>
                <td>9 %</td>
                <td>85-96</td>
                <td>53 %</td>
              </tr>
              <tr>
                <td>10-12</td>
                <td>12 %</td>
                <td>97-108</td>
                <td>58 %</td>
              </tr>
              <tr>
                <td>13-18</td>
                <td>16 %</td>
                <td>109-120</td>
                <td>64 %</td>
              </tr>
              <tr>
                <td>19-24</td>
                <td>20 %</td>
                <td>121-132</td>
                <td>70 %</td>
              </tr>
              <tr>
                <td>25-36</td>
                <td>28 %</td>
                <td>133-144</td>
                <td>76 %</td>
              </tr>
              <tr>
                <td>37-48</td>
                <td>33 %</td>
                <td>145-156</td>
                <td>82 %</td>
              </tr>
              <tr>
                <td>49-60</td>
                <td>38 %</td>
                <td>157-168</td>
                <td>88 %</td>
              </tr>
              <tr>
                <td />
                <td />
                <td>169-180</td>
                <td>94 %</td>
              </tr>
            </tbody>
          </table>
          <h2 className={blog.h2}>Exonérations</h2>
          <p className={blog.prose}>
            Aucun malus si la première immatriculation est antérieure au 1er janvier 2015, ou si le
            véhicule a 181 mois ou plus.
          </p>
          <h2 className={blog.h2}>Sans CO2 sur la carte grise</h2>
          <p className={blog.prose}>
            Un véhicule sans CO2 homologué relève du barème en chevaux fiscaux de l'année de B. Les
            cartes grises néerlandaises ne portent pas le CO2 ; il est disponible auprès du registre
            RDW.
          </p>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>V.7</p>
              <div>
                <p className={blog.fieldName}>CO2 (g/km)</p>
                <p className={blog.fieldExample}>
                  Vide : malus CO2 compté 0 par Immatis. Absent des cartes grises néerlandaises,
                  disponible auprès du registre RDW.
                </p>
              </div>
            </div>
          </aside>
          <aside className={blog.field}>
            <p className={blog.fieldLabel}>Rubrique lue sur la carte grise</p>
            <div className={blog.fieldRow}>
              <p className={blog.fieldCode}>G</p>
              <div>
                <p className={blog.fieldName}>Masse du véhicule en service (kg)</p>
                <p className={blog.fieldExample}>Vide : malus poids compté 0 par Immatis.</p>
              </div>
            </div>
          </aside>
          <h2 className={blog.h2}>Immatis</h2>
          <p className={blog.prose}>
            Immatis lit V.7 et G. V.7 vide : malus CO2 compté 0 ; G vide : malus poids compté 0. Le
            plafond et l'exonération par énergie ne sont pas appliqués.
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
            label="Malus"
            status="Concluant"
            tone="ok"
            value="0 €"
            detail="Vérification des données techniques"
            verdict="Aucun malus à payer."
            reasons={[
              "Première immatriculation (case B) : 12/03/2014",
              "Avant le 1er janvier 2015 : pas de malus",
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
              <span className={styles.here}>Malus d'une voiture d'occasion</span>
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
      <section className={blog.closing} aria-labelledby="appel-malus">
        <div className={blog.banner}>
          <div className={blog.bannerText}>
            <h2 id="appel-malus" className={blog.bannerTitle}>
              Quel malus pour cette voiture ? Immatis lit V.7, G et B.
            </h2>
            <p>Une photo, un à trois volets. La rubrique lue et la règle appliquée, en dix secondes.</p>
          </div>
          <DepositLink />
        </div>
      </section>
    </>
  );
}
