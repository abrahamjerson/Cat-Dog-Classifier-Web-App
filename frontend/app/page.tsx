"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { aleo } from "./fonts";
import AppTitle from "../components/AppTitle";
import LanguageButton from "../components/LanguageButton";

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isMalayalam = (i18n.language || "").toLowerCase().startsWith("ml");

  return (
    <main
      className="min-h-[100svh] px-4 py-4 sm:px-6 sm:py-6 overflow-x-hidden flex flex-col"
      style={{
        backgroundImage: "url(/assets/bg-landing.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
        <div className="w-full flex justify-end">
        <LanguageButton />
        </div>

        <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl text-center">
          <AppTitle variant="landing" />

        <div className="mt-[clamp(6px,1vh,10px)] px-2 sm:px-4 text-center">
          <p
            className={[
              aleo.className,
              "mx-auto text-black/70 leading-relaxed",
              isMalayalam
                ? "font-medium italic text-[clamp(11px,2.4vw,16px)] text-center sm:whitespace-nowrap"
                : "text-[clamp(13px,2vw,18px)] sm:whitespace-nowrap",
            ].join(" ")}
          >
            {t("home.tagline")}
          </p>
        </div>

          <div className="mt-[clamp(14px,3vh,40px)] flex flex-col sm:flex-row items-center justify-center gap-[clamp(12px,3vw,24px)]">
            <div className="w-[clamp(180px,40vw,256px)] rounded-2xl bg-white/80 shadow-lg p-[clamp(12px,2vw,20px)] border-2 border-orange-200">
              <img
                src="/assets/dog.png"
                alt={t("home.dog")}
                className="w-full h-[clamp(90px,18svh,160px)] object-cover rounded-xl"
              />
              <div className="mt-3 text-[clamp(16px,2.2vw,20px)] font-bold text-black">
                {t("home.dog")}
              </div>
            </div>

            <div className="w-[clamp(180px,40vw,256px)] rounded-2xl bg-white/80 shadow-lg p-[clamp(12px,2vw,20px)] border-2 border-pink-200">
              <img
                src="/assets/cat.png"
                alt={t("home.cat")}
                className="w-full h-[clamp(90px,18svh,160px)] object-cover rounded-xl"
              />
              <div className="mt-3 text-[clamp(16px,2.2vw,20px)] font-bold text-black">
                {t("home.cat")}
              </div>
            </div>
          </div>

          <Link
            href="/upload"
            className="inline-flex items-center justify-center mx-auto
                      mt-[clamp(14px,3vh,40px)]
                      w-fit max-w-full
                      min-w-[220px] sm:min-w-[280px] md:min-w-[340px]
                      px-4 sm:px-6 md:px-8
                      py-3 sm:py-3.5 md:py-4
                      rounded-full
                      whitespace-nowrap
                      text-[clamp(11px,2.6vw,18px)]
                      text-center
                      text-white font-semibold shadow-lg
                      bg-gradient-to-r from-orange-500 to-pink-500
                      transition-all duration-200 ease-out
                      hover:-translate-y-0.5 hover:shadow-xl
                      active:translate-y-0 active:shadow-lg"
          >
            {t("common.startClassifying")}
          </Link>
        </div>
      </div>
    </main>
  );
}