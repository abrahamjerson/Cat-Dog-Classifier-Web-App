"use client";

import { useRouter } from "next/navigation";
import UploadPanel from "../../components/UploadPanel";
import { useAppState } from "../../lib/appState";
import AppTitle from "../../components/AppTitle";
import BackButton from "../../components/BackButton";
import LanguageButton from "../../components/LanguageButton";

export default function UploadPage() {
  const router = useRouter();
  const { setFile } = useAppState();

  function handleFileSelected(file: File) {
    setFile(file);
    router.push("/uploaded");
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
        <BackButton href="/" />
        <LanguageButton />
      </div>

      <div className="flex flex-col items-center px-[clamp(12px,3vw,24px)] pt-[clamp(8px,2vh,24px)]">
        <AppTitle variant="main" />

        <div className="mt-[clamp(16px,6vh,60px)] w-full flex justify-center">
          <div className="w-full max-w-3xl">
            <UploadPanel onFileSelected={handleFileSelected} />
          </div>
        </div>
      </div>
    </main>
  );
}