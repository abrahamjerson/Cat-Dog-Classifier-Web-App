"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { aleo } from "./fonts";
import AppTitle from "../components/AppTitle";

export default function HomePage() {
  const { t, i18n } = useTranslation();
  
  const isMalayalam = (i18n.language || "").toLowerCase().startsWith("ml");

  return (
    <main
      className="h-[100svh] overflow-hidden flex items-center justify-center px-4"
      style={{
        backgroundImage: "url(/assets/bg-landing.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-4xl text-center">
        <AppTitle variant="landing" />

        <p className={[`${aleo.className} mt-[clamp(6px,1vh,10px)] text-[clamp(14px,2vw,18px)] isMalayalam ? font-medium italic text-black/70`, isMalayalam ? "text-left w-300" : "text-center",
          ].join(" ") }
          >
          {t("home.tagline")}
        </p>

        <div className="mt-[clamp(14px,3vh,40px)] flex flex-col sm:flex-row items-center justify-center gap-[clamp(12px,3vw,24px)]">
          <div className="w-[clamp(180px,40vw,256px)] rounded-2xl bg-white/80 shadow-lg p-[clamp(12px,2vw,20px)] border-2 border-orange-200">
            <img src="/assets/dog.png" alt={t("home.dog")} className="w-full h-[clamp(90px,18svh,160px)] object-cover rounded-xl" />
            <div className="mt-3 text-[clamp(16px,2.2vw,20px)] font-bold text-black">{t("home.dog")}</div>
          </div>

          <div className="w-[clamp(180px,40vw,256px)] rounded-2xl bg-white/80 shadow-lg p-[clamp(12px,2vw,20px)] border-2 border-pink-200">
            <img src="/assets/cat.png" alt={t("home.cat")} className="w-full h-[clamp(90px,18svh,160px)] object-cover rounded-xl" />
            <div className="mt-3 text-[clamp(16px,2.2vw,20px)] font-bold text-black">{t("home.cat")}</div>
          </div>
        </div>

        <Link
          href="/upload"
          className="inline-flex items-center justify-center mt-[clamp(14px,3vh,40px)] px-[clamp(18px,4vw,32px)] py-[clamp(10px,2vh,16px)] w-100 rounded-full
                     text-white font-semibold shadow-lg bg-gradient-to-r
                     from-orange-500 to-pink-500 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg"
        >
          {t("common.startClassifying")}
        </Link>
      </div>
    </main>
  );
}