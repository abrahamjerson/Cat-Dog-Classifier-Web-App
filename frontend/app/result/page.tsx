"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

import { useAppState } from "../../lib/appState";

import AppTitle from "../../components/AppTitle";
import BackButton from "../../components/BackButton";
import UploadAgainButton from "../../components/UploadAgainButton";
import LanguageButton from "../../components/LanguageButton";

export default function ResultPage() {
  const router = useRouter();
  const { t } = useTranslation();

  const { file, setFile, result, setResult } = useAppState();
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!file) {
      router.replace("/upload");
      return;
    }

    if (!result) {
      router.replace("/uploaded");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file, result, router]);

  function openFilePicker() {
    inputRef.current?.click();
  }

  function onFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const newFile = e.target.files?.[0] ?? null;
    if (!newFile) return;

    setResult(null);
    setFile(newFile);
    router.push("/uploaded");
    e.target.value = "";
  }

  const predictedClass = result?.predicted_class ?? "";
  const isCat = predictedClass.toLowerCase().includes("cat");

  return (
    <main
      className="min-h-[100svh] overflow-x-hidden py-4 sm:py-6"
      style={{
        backgroundImage: "url(/assets/bg-main.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex items-start justify-between px-[clamp(12px,2.5vw,24px)] pt-[clamp(12px,2.5vw,24px)]">
        <BackButton href="/uploaded" />
        <LanguageButton />
      </div>

      <div className="flex flex-col items-center px-[clamp(12px,3vw,24px)] pt-[clamp(8px,2vh,24px)]">
        <AppTitle variant="main" />

        <h2 className="mt-[clamp(12px,3vh,40px)] text-[clamp(18px,3vw,30px)] font-extrabold bg-gradient-to-r from-purple-700 to-black bg-clip-text text-transparent">
          {t("result.title")}
        </h2>

        <div className="mt-[clamp(12px,3vh,32px)] w-full max-w-5xl rounded-3xl bg-white/75 backdrop-blur shadow-xl p-[clamp(14px,2.5vw,32px)]">
          <div className="grid md:grid-cols-2 gap-[clamp(12px,3vw,32px)] items-center">
            <div className="rounded-2xl bg-black/5 p-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={t("result.title")}
                  className="w-full max-h-[30svh] sm:max-h-[45svh] object-contain rounded-xl"
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-black/60">
                  {t("common.noImagePreview")}
                </div>
              )}
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-full rounded-2xl p-[clamp(12px,2.5vw,24px)] shadow-lg border border-black/10 bg-white">
                <div className="text-[clamp(20px,3vw,30px)] font-bold text-black">
                  {isCat ? t("result.iAmCat") : t("result.iAmDog")}
                </div>

                <div className="mt-3 text-[clamp(14px,2.2vw,18px)] font-semibold text-black/80">
                  {t("common.confidence")}:{" "}
                  <span className="font-extrabold">
                    {result?.confidence_percent.toFixed(2)}%
                  </span>
                </div>

                {result?.probabilities && (
                  <div className="mt-3 text-[clamp(12px,1.8vw,14px)] font-semibold text-black/90">
                    {t("home.cat")}:{" "}
                    {typeof result.probabilities.Cat === "number"
                      ? `${(result.probabilities.Cat * 100).toFixed(2)}%`
                      : "—"}
                    {"  "} | {"  "}
                    {t("home.dog")}:{" "}
                    {typeof result.probabilities.Dog === "number"
                      ? `${(result.probabilities.Dog * 100).toFixed(2)}%`
                      : "—"}
                  </div>
                )}
              </div>

              <div className="mt-[clamp(12px,3vh,24px)] w-full flex justify-center md:justify-start">
                <UploadAgainButton onClick={openFilePicker} />
              </div>

              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onFileChosen}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}