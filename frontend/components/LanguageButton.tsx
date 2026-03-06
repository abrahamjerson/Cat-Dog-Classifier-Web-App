"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Globe, ChevronDown } from "lucide-react";

const LANGS = [
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "ml", label: "മലയാളം" },
] as const;

export default function LanguageButton() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const activeCode = useMemo(() => {
    return (i18n.resolvedLanguage || i18n.language || "en")
      .toLowerCase()
      .split("-")[0];
  }, [i18n.language, i18n.resolvedLanguage]);

  const current =
    LANGS.find((lang) => lang.code === activeCode)?.label ?? "English";

  useEffect(() => {
    document.documentElement.lang = activeCode;
  }, [activeCode]);

  useEffect(() => {
    function handleMouseDown(e: MouseEvent) {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function changeLanguage(code: string) {
    i18n.changeLanguage(code);
    localStorage.setItem("i18nextLng", code);
    setOpen(false);
  }

  return (
    <div ref={boxRef} className="relative inline-block z-50">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t("common.language")}
        title={t("common.language")}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center justify-between
                   w-28 sm:w-32 md:w-36
                   h-10 sm:h-11
                   px-3 sm:px-4
                   rounded-full
                   bg-white/80 backdrop-blur
                   border border-black/10 shadow-md
                   text-black/80 font-semibold
                   text-xs sm:text-sm
                   hover:shadow-lg transition
                   focus:outline-none focus:ring-2 focus:ring-black/20"
      >
        <Globe className="w-4 h-4 shrink-0 opacity-80" />

        <span className="flex-1 text-center whitespace-nowrap overflow-hidden text-ellipsis leading-tight">
          {current}
        </span>

        <ChevronDown
          className={`w-4 h-4 shrink-0 opacity-70 transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2
                     w-28 sm:w-32 md:w-36
                     rounded-2xl bg-white/95 backdrop-blur
                     shadow-xl border border-black/10 overflow-hidden"
        >
          {LANGS.map((lang) => {
            const isActive = lang.code === activeCode;

            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => changeLanguage(lang.code)}
                className={`w-full px-4 py-2.5 text-left font-semibold transition text-xs sm:text-sm ${
                  isActive
                    ? "bg-black/5 text-black"
                    : "text-black/80 hover:bg-black/5"
                }`}
              >
                {lang.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}