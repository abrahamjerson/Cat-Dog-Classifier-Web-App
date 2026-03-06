"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = {
  href: string;
  className?: string;
};

export default function BackButton({ href, className = "" }: Props) {
  const { t } = useTranslation();

  return (
    <Link
      href={href}
      aria-label={t("common.back")}
      title={t("common.back")}
      className={
        "inline-flex items-center justify-center w-11 h-11 rounded-full " +
        "bg-white/80 backdrop-blur shadow-md border border-black/10 " +
        "text-black/80 transition-all duration-200 ease-out " +
        "hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-md " +
        className
      }
    >
      <ArrowLeft className="w-5 h-5" />
    </Link>
  );
}