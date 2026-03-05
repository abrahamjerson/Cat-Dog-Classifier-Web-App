"use client";

import React, { createContext, useContext, useState } from "react";
import type { PredictResponse } from "./api";

type AppState = {
  file: File | null;
  setFile: (f: File | null) => void;

  result: PredictResponse | null;
  setResult: (r: PredictResponse | null) => void;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<PredictResponse | null>(null);

  return (
    <AppStateContext.Provider value={{ file, setFile, result, setResult }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside <AppStateProvider>");
  return ctx;
}