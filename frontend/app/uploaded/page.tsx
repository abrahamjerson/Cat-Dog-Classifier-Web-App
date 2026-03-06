"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

import { useAppState } from "../../lib/appState";
import { playResultSound } from "../../lib/sound";
import { predictImage } from "../../lib/api";

import AppTitle from "../../components/AppTitle";
import BackButton from "../../components/BackButton";
import UploadAgainButton from "../../components/UploadAgainButton";
import LanguageButton from "../../components/LanguageButton";

export default function UploadedPage() {
  const router = useRouter();
  const { t } = useTranslation();

  const { file, setFile, setResult } = useAppState();

  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!file) {
      router.replace("/upload");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file, router]);

  function openFilePicker() {
    inputRef.current?.click();
  }

  function onFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const newFile = e.target.files?.[0] ?? null;
    setResult(null);
    if (!newFile) return;

    setErrMsg(null);
    setFile(newFile);

    e.target.value = "";
  }

  async function goToClassify() {
    if (!file) return;

    setIsLoading(true);
    setErrMsg(null);

    try {
      const data = await predictImage(file);
      setResult(data);
      playResultSound(data.predicted_class);
      router.push("/result");
    } catch (e: any) {
      setErrMsg(e?.message ?? t("errors.classifyFailed"));
    } finally {
      setIsLoading(false);
    }
  }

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
        <BackButton href="/upload" />
        <LanguageButton />
      </div>

      <div className="flex flex-col items-center px-[clamp(12px,3vw,24px)] pt-[clamp(8px,2vh,24px)] pb-[clamp(12px,3vh,24px)]">
        <AppTitle variant="main" />

        <h2 className="mt-[clamp(12px,3vh,40px)] text-[clamp(18px,3vw,30px)] font-extrabold bg-gradient-to-r from-red-600 to-black bg-clip-text text-transparent">
          {t("uploaded.previewTitle")}
        </h2>

        <div className="mt-[clamp(12px,3vh,32px)] w-full max-w-5xl rounded-3xl bg-white/75 backdrop-blur shadow-xl p-[clamp(14px,2.5vw,32px)]">
          <div className="grid md:grid-cols-2 gap-[clamp(12px,3vw,32px)] items-center">
            <div className="rounded-2xl bg-black/5 p-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="uploaded preview"
                  className="w-full max-h-[30svh] sm:max-h-[45svh] object-contain rounded-xl"
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-black/60">
                  {t("common.noImagePreview")}
                </div>
              )}
            </div>

            <div className="text-center md:text-left">
              <p className="text-[clamp(14px,2vw,18px)] font-semibold text-green-700">
                {t("uploaded.success")}
              </p>

              <div className="mt-[clamp(12px,3vh,32px)] flex flex-col gap-4 items-center md:items-start">
                <button
                  type="button"
                  onClick={goToClassify}
                  disabled={isLoading}
                  className="w-full sm:w-87 px-6 py-3 rounded-full font-semibold shadow-lg
                             bg-gradient-to-r from-blue-800 to-purple-600 text-white
                             disabled:opacity-50 transition-all duration-200 ease-out
                             hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg"
                >
                  {isLoading ? t("uploaded.classifying") : t("uploaded.classifyImage")}
                </button>

                <UploadAgainButton onClick={openFilePicker} disabled={isLoading} />

                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onFileChosen}
                />
              </div>

              {errMsg && (
                <p className="mt-3 text-sm font-semibold text-red-600">
                  {errMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}