"use client";

import { useState, type ReactNode } from "react";
import styles from "@/app/blog/blog.module.css";

export default function BlogFilter({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("tous");

  const chip = (id: string, label: string) => (
    <button
      type="button"
      className={filter === id ? `${styles.chip} ${styles.chipOn}` : styles.chip}
      aria-pressed={filter === id}
      onClick={() => setFilter(id)}
    >
      {label}
    </button>
  );

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Dossiers">
        {chip("tous", "Tous")}
        {chip("rti-avdt", "RTI ou AVDT")}
        {chip("malus", "Malus et abattement")}
        {chip("tva", "TVA et quitus fiscal")}
      </div>
      <div className={styles.grid} data-filter={filter}>
        {children}
      </div>
    </>
  );
}
