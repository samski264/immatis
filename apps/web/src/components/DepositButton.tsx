"use client";

import type { ReactNode } from "react";

type DepositButtonProps = {
  className?: string;
  inputId: string;
  children: ReactNode;
};

// Le bandeau final renvoie au dépôt et ouvre le sélecteur, dans le même geste.
export default function DepositButton({ className, inputId, children }: DepositButtonProps) {
  return (
    <a
      className={className}
      href="#depot"
      onClick={() => {
        document.getElementById(inputId)?.click();
      }}
    >
      {children}
    </a>
  );
}
