"use client";
import { useSyncExternalStore } from "react";

const nada = () => () => {};

// Ano atual no navegador (a página é estática, então o ano do build poderia ficar velho).
export default function Year() {
  const y = useSyncExternalStore(nada, () => new Date().getFullYear(), () => 2026);
  return <>{y}</>;
}
