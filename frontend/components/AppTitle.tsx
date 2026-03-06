"use client";

import { useTranslation } from "react-i18next";

type Props = {
  variant?: "landing" | "main";
};

export default function AppTitle({ variant = "main" }: Props) {
  const { t } = useTranslation();
  const title = t("common.appTitle");

  const isLanding = variant === "landing";
  const leftPaw = isLanding ? "/assets/paw-left.svg" : "/assets/paw2-left.svg";
  const rightPaw = isLanding ? "/assets/paw-right.svg" : "/assets/paw2-right.svg";

  const titleClass = isLanding
    ? "text-[clamp(22px,4vw,40px)] font-semibold text-orange-600"
    : "text-[clamp(22px,4vw,40px)] font-semibold bg-gradient-to-r from-purple-700 to-black bg-clip-text text-transparent";

  return (
    <div className="flex items-center justify-center gap-[clamp(12px,4vw,40px)]">
      <img src={leftPaw} alt="" aria-hidden="true" className="w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]" />
      <h1 className={titleClass}>{title}</h1>
      <img src={rightPaw} alt="" aria-hidden="true" className="w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]" />
    </div>
  );
}