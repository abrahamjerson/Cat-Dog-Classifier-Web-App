"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useAppState } from "../../lib/appState";
import { playResultSound } from "../../lib/sound";

export default function ResultPage() {
  const router = useRouter();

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
      className="min-h-[100svh] overflow-auto"
      style={{
        backgroundImage: "url(/assets/bg-main.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="p-[clamp(12px,2.5vw,24px)]">
        <Link
          href="/uploaded"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur shadow-md border border-black/10
                     text-black/80 font-semibold transition-all duration-200 ease-out
                     hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:shadow-md"
        >
          Back
        </Link>
      </div>

      <div className="flex flex-col items-center px-[clamp(12px,3vw,24px)] pt-[clamp(8px,2vh,24px)]">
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

        <h2 className="mt-[clamp(12px,3vh,40px)] text-[clamp(18px,3vw,30px)] font-extrabold bg-gradient-to-r from-purple-700 to-black bg-clip-text text-transparent">
          Classification Result
        </h2>

        <div className="mt-[clamp(12px,3vh,32px)] w-full max-w-5xl rounded-3xl bg-white/75 backdrop-blur shadow-xl p-[clamp(14px,2.5vw,32px)]">
          <div className="grid md:grid-cols-2 gap-[clamp(12px,3vw,32px)] items-center">
            <div className="rounded-2xl bg-black/5 p-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="result preview"
                  className="w-full max-h-[30svh] sm:max-h-[45svh] object-contain rounded-xl"
                />
              ) : (
                <div className="h-64 flex items-center justify-center text-black/60">
                  No image preview
                </div>
              )}
            </div>

            <div className="flex flex-col items-center md:items-start">
              <div className="w-full rounded-2xl p-[clamp(12px,2.5vw,24px)] shadow-lg border border-black/10 bg-white">
                <div className="text-[clamp(20px,3vw,30px)] font-bold text-black">
                  {isCat ? "🐱 I am a Cat!" : "🐶 I am Dog!"}
                </div>

                <div className="mt-3 text-[clamp(14px,2.2vw,18px)] font-semibold text-black/80">
                  Confidence:{" "}
                  <span className="font-extrabold">
                    {result?.confidence_percent.toFixed(2)}%
                  </span>
                </div>

                {result?.probabilities && (
                  <div className="mt-3 text-[clamp(12px,1.8vw,14px)] font-semibold text-black/90">
                    Cat:{" "}
                    {typeof result.probabilities.Cat === "number"
                      ? `${(result.probabilities.Cat * 100).toFixed(2)}%`
                      : "—"}
                    {"  "}  |  {"  "}
                    Dog:{" "}
                    {typeof result.probabilities.Dog === "number"
                      ? `${(result.probabilities.Dog * 100).toFixed(2)}%`
                      : "—"}
                  </div>
                )}

              </div>

              <button
                type="button"
                onClick={openFilePicker}
                className="mt-[clamp(12px,3vh,24px)] w-full sm:w-72 px-6 py-3 rounded-full font-semibold shadow-lg
                           bg-gradient-to-r from-black to-red-500 text-white
                           transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg"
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
          </div>
        </div>
      </div>
    </main>
  );
}