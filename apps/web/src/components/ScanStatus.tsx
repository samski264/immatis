"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { onScanStatus, setScanStatus } from "@/components/stage/routeFlight";
import styles from "./css/ScanStatus.module.css";

// Les deux temps lisibles pendant le vol, calés sur les événements SSE.
export const SCAN_PHASE = {
  upload: {
    title: "Upload OK",
    detail: "Le document est reçu.",
  },
  analyse: {
    title: "Analyse en cours",
    detail: "Les champs sont extraits un par un.",
  },
};

export type ScanPhase = keyof typeof SCAN_PHASE;

function Mark({ status }: { status: ScanPhase }) {
  if (status === "analyse") return <span className={styles.dot} aria-hidden="true" />;
  return (
    <svg className={styles.mark} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3.2 8.2 6.4 11.4 12.8 4.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ScanStatus() {
  const pathname = usePathname();
  const [status, setStatus] = useState<ScanPhase | null>(null);

  useLayoutEffect(() => {
    const unsubscribe = onScanStatus(setStatus);
    return () => {
      unsubscribe();
    };
  }, []);

  useLayoutEffect(() => {
    if (pathname === "/result") setScanStatus(null);
  }, [pathname]);

  const copy = status ? SCAN_PHASE[status] : null;
  const show = status !== null && copy !== null && pathname !== "/result";

  return (
    <div className={show ? styles.anchor : styles.rest} role="status" aria-live="polite">
      {show ? (
        <div key={status} className={styles.card} data-frost="">
          <div className={styles.row}>
            <Mark status={status} />
            <p className={styles.title}>{copy.title}</p>
          </div>
          <p className={styles.detail}>{copy.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
