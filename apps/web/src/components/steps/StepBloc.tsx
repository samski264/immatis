import type { ReactNode } from "react";
import StepParticles from "./StepParticles";
import type { SCENES } from "./stepScenes";
import styles from "./StepBloc.module.css";

type StepBlocProps = {
  tone?: "neutral" | "lime" | "sky";
  scene: keyof typeof SCENES;
  title: string;
  children: ReactNode;
};

// Carte d'étape. `tone` : neutral | lime | sky, couleurs du design system.
export default function StepBloc({ tone = "lime", scene, title, children }: StepBlocProps) {
  return (
    <article className={`${styles.bloc} ${styles[tone]}`}>
      <StepParticles scene={scene} className={styles.picture} />
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.body}>{children}</p>
      </div>
    </article>
  );
}
