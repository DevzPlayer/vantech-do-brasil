"use client";
import { useSyncExternalStore } from "react";

// true quando o sistema pede menos animação (prefers-reduced-motion).
const QUERY = "(prefers-reduced-motion: reduce)";

function assinar(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
