import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en/translation.json";
import ja from "../locales/ja/translation.json";
import ml from "../locales/ml/translation.json";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ja: { translation: ja },
      ml: { translation: ml }
    },

    
    lng: "en",
    fallbackLng: "en",
    supportedLngs: ["en", "ja", "ml"],

    interpolation: { escapeValue: false },
    react: { useSuspense: false }
  });
}

export default i18n;