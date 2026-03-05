"use client";

import React, { useRef } from "react";

type UploadPanelProps = {
  onFileSelected: (file: File) => void;
};

export default function UploadPanel({ onFileSelected }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  function openFilePicker() {
    inputRef.current?.click();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    onFileSelected(file);

    e.target.value = "";
  }

  return (
    <div className="w-full max-w-3xl rounded-3xl bg-white/70 backdrop-blur shadow-xl p-10">
      <button
        type="button"
        onClick={openFilePicker}
        className="w-full rounded-2xl border-2 border-purple-200 bg-white p-10 text-center hover:bg-purple-50"
      >
        <img
        src="/assets/uploadicon.svg"
        alt="upload icon"
        className="mx-auto mb-4 w-16 h-16"
        />

        <div className="text-lg font-semibold text-black/70">
          Click to upload an image
        </div>

        <div className="text-sm text-black/50 mt-1">
          PNG, JPG up to 10MB
        </div>
      </button>


      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}