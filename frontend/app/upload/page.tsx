"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import UploadPanel from "../../components/UploadPanel";
import { useAppState } from "../../lib/appState";

export default function UploadPage() {
  const router = useRouter();
  const { setFile } = useAppState();

  function handleFileSelected(file: File) {
    setFile(file);
    router.push("/uploaded");
  }

  return (
    <main
      className="h-[100svh] overflow-hidden"
      style={{
        backgroundImage: "url(/assets/bg-main.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="p-[clamp(12px,2.5vw,24px)]">
        <Link
          href="/"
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

        <div className="mt-[clamp(16px,6vh,60px)] w-full flex justify-center">
          <div className="w-full max-w-3xl">
            <UploadPanel onFileSelected={handleFileSelected} />
          </div>
        </div>
      </div>
    </main>
  );
}