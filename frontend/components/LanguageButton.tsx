"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Globe, ChevronDown } from "lucide-react";

const LANGS = [
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "ml", label: "മലയാളം" }
] as const;

export default function LanguageButton() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = i18n.language || "en";
  }, [i18n.language]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const current =
    LANGS.find((l) => l.code === i18n.language)?.label ?? "English";

  return (
    <div ref={boxRef} className="fixed top-4 right-4 z-50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-between w-36 px-3 py-2 rounded-full
                  bg-white/80 backdrop-blur shadow-md border border-black/10
                  text-black/80 font-semibold text-sm
                  hover:shadow-lg transition"
        aria-label={t("common.language")}
        title={t("common.language")}
      >
        <Globe className="w-4 h-4 opacity-80 shrink-0" />

        <span className="flex-1 text-center whitespace-nowrap overflow-hidden text-ellipsis">
          {current}
        </span>

        <ChevronDown
          className={`w-4 h-4 opacity-70 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {open && (
        <div className="mt-2 w-30 rounded-2xl bg-white/90 backdrop-blur shadow-xl border border-black/10 overflow-hidden">
          {LANGS.map((lng) => (
            <button
              key={lng.code}
              type="button"
              onClick={() => {
                i18n.changeLanguage(lng.code);
                localStorage.setItem("i18nextLng", lng.code);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm font-semibold text-black/80
                         hover:bg-black/5 transition"
            >
              {lng.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}