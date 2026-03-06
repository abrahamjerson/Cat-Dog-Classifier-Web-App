"use client";

import { useEffect } from "react";
import i18n from "../lib/i18n";

const SUPPORTED = ["en", "ja", "ml"] as const;

function normalize(lang?: string | null) {
  if (!lang) return null;

  
  const base = lang.toLowerCase().split("-")[0];

  return (SUPPORTED as readonly string[]).includes(base) ? base : null;
}

export default function I18nClientInit() {
  useEffect(() => {
    const saved = normalize(localStorage.getItem("i18nextLng"));

    const nav = normalize(navigator.language);

    const next = saved ?? nav ?? "en";

    if (i18n.language !== next) {
      i18n.changeLanguage(next).catch(() => {});
    }

    document.documentElement.lang = next;

    const handler = (lng: string) => {
      document.documentElement.lang = lng;
    };

    i18n.on("languageChanged", handler);

    return () => {
      i18n.off("languageChanged", handler);
    };
  }, []);

  return null;
}