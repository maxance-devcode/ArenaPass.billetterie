"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

function lireTheme(): Theme {
  const choisi = document.documentElement.dataset.theme;
  if (choisi === "light" || choisi === "dark") return choisi;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ecouter(notifier: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", notifier);
  window.addEventListener("themechange", notifier);
  return () => {
    media.removeEventListener("change", notifier);
    window.removeEventListener("themechange", notifier);
  };
}

export function BoutonTheme() {
  const theme = useSyncExternalStore(ecouter, lireTheme, () => "dark" as Theme);
  const suivant: Theme = theme === "dark" ? "light" : "dark";

  function changer() {
    document.documentElement.dataset.theme = suivant;
    try {
      localStorage.setItem("theme", suivant);
    } catch {}
    window.dispatchEvent(new Event("themechange"));
  }

  return (
    <button type="button" className="btn secondary" onClick={changer}>
      {suivant === "light" ? "Mode jour" : "Mode nuit"}
    </button>
  );
}