"use client";

import { useEffect, useState } from "react";
import "./loading.css";
import { isLocale, Locale, translations } from "@/config/i18n";

export default function DefaultPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const t = translations[locale].loading;

  useEffect(() => {
    const languages = navigator.languages.length
      ? navigator.languages
      : [navigator.language];

    const detectedLocale =
      languages
        .map((language) => language.split("-")[0])
        .find(isLocale) ?? "en";

    setLocale(detectedLocale);

    const timeoutId = window.setTimeout(() => {
      window.location.replace(`${basePath}/portfolio/${detectedLocale}`);
    }, 650);

    return () => window.clearTimeout(timeoutId);
  }, [basePath]);

  return (
    <main className="root-loading" aria-busy="true">
      <div className="root-loading__panel" role="status" aria-live="polite">
        <span aria-hidden="true" className="root-loading__spinner" />
        <p className="root-loading__eyebrow">{t.eyebrow}</p>
        <h1 className="root-loading__title">{t.title}</h1>
        <p className="root-loading__message">{t.message}</p>
        <div aria-hidden="true" className="root-loading__progress">
          <span />
        </div>
        <a className="root-loading__link">
          {t.link}
        </a>
      </div>
    </main>
  );
}
