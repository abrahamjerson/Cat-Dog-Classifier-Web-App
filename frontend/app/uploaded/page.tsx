"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "../../lib/appState";
import { playResultSound } from "../../lib/sound";
import { predictImage } from "../../lib/api";

export default function UploadedPage() {
  const router = useRouter();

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
      setErrMsg(e?.message ?? "Something went wrong while classifying.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main
      className="min-h-[100svh] overflow-auto"
      style={{
        backgroundImage: "url(/assets/bg-main.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Back to previous */}
      <div className="p-[clamp(12px,2.5vw,24px)]">
        <Link
          href="/upload"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur shadow-md border border-black/10
                     text-black/80 font-semibold transition-all duration-200 ease-out
                     hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-md"
        >
          Back
        </Link>
      </div>

      {/* Page content */}
      <div className="flex flex-col items-center px-[clamp(12px,3vw,24px)] pt-[clamp(8px,2vh,24px)] pb-[clamp(12px,3vh,24px)]">
        <div className="flex items-center justify-center gap-[clamp(12px,4vw,40px)]">
          <img
            src="/assets/paw2-left.svg"
            alt="paw left"
            className="w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]"
          />

          <h1 className="text-[clamp(22px,4vw,40px)] font-semibold bg-gradient-to-r from-purple-700 to-black bg-clip-text text-transparent">
            Cat vs Dog Classifier
          </h1>

          <img
            src="/assets/paw2-right.svg"
            alt="paw right"
            className="w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]"
          />
        </div>

        <h2 className="mt-[clamp(12px,3vh,40px)] text-[clamp(18px,3vw,30px)] font-extrabold bg-gradient-to-r from-red-600 to-black bg-clip-text text-transparent">
          Preview Image
        </h2>

        {/* Main card */}
        <div className="mt-[clamp(12px,3vh,32px)] w-full max-w-4xl rounded-3xl bg-white/75 backdrop-blur shadow-xl p-[clamp(14px,2.5vw,32px)]">
          <div className="grid md:grid-cols-2 gap-[clamp(12px,3vw,32px)] items-center">
            {/* Left: Preview */}
            <div className="rounded-2xl bg-black/5 p-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="uploaded preview"
                  className="w-full max-h-[30svh] sm:max-h-[45svh] object-contain rounded-xl"
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-black/60">
                  No image preview
                </div>
              )}
            </div>

            {/* Right: Info + Buttons */}
            <div className="text-center md:text-left">
              <p className="text-[clamp(14px,2vw,18px)] font-semibold text-green-700">
                Image uploaded successfully...
              </p>

              {/* Buttons */}
              <div className="mt-[clamp(12px,3vh,32px)] flex flex-col gap-4 items-center md:items-start">
                <button
                  type="button"
                  onClick={goToClassify}
                  disabled={isLoading}
                  className="w-full sm:w-72 px-6 py-3 rounded-full font-semibold shadow-lg
                             bg-gradient-to-r from-blue-800 to-purple-600 text-white
                             disabled:opacity-50 transition-all duration-200 ease-out
                             hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg"
                >
                  {isLoading ? "Classifying..." : "Classify Image"}
                </button>

                <button
                  type="button"
                  onClick={openFilePicker}
                  disabled={isLoading}
                  className="w-full sm:w-72 px-6 py-3 rounded-full font-semibold shadow-lg
                             bg-gradient-to-r from-black to-red-500 text-white
                             disabled:opacity-50 transition-all duration-200 ease-out
                             hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg"
                >
                  Upload Again
                </button>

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