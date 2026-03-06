"use client";

import { useTranslation } from "react-i18next";

type Props = {
  onClick: () => void;
  disabled?: boolean;
};

export default function UploadAgainButton({ onClick, disabled }: Props) {
  const { t, i18n } = useTranslation();

  const isMalayalam = (i18n.language || "").toLowerCase().startsWith("ml");

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-full sm:w-[22rem]",

        "px-6 py-3 rounded-full font-semibold shadow-lg",
        "bg-gradient-to-r from-black to-red-500 text-white",
        "disabled:opacity-50 transition-all duration-200 ease-out",
        "hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg",

        "whitespace-normal leading-tight text-center"
      ].join(" ")}
    >
      {t("common.uploadAgain")}
    </button>
  );
}