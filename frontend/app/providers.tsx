"use client";

import React from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "../lib/i18n";
import { AppStateProvider } from "../lib/appState";
import I18nClientInit from "../components/i18nclientinit";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <I18nClientInit />
      <AppStateProvider>{children}</AppStateProvider>
    </I18nextProvider>
  );
}