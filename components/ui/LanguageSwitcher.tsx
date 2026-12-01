"use client";

import { useEffect, useRef } from "react";
import { Locale, translations } from "@/config/i18n";
import "./LanguageSwitcher.component.css";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const labels = translations[locale].language;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !detailsRef.current?.contains(event.target)) {
        detailsRef.current?.removeAttribute("open");
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") detailsRef.current?.removeAttribute("open");
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const changeLanguage = (nextLocale: Locale) => {
    detailsRef.current?.removeAttribute("open");
    if (nextLocale !== locale) {
      window.location.assign(`${basePath}/portfolio/${nextLocale}${window.location.hash}`);
    }
  };

  return (
    <details className="language-switcher" ref={detailsRef}>
      <summary
        className="language-switcher__trigger"
        aria-label={labels.label}
        title={labels.label}
      >
        {locale.toUpperCase()}
      </summary>
      <div className="language-switcher__menu">
        <button
          type="button"
          onClick={() => changeLanguage("en")}
          aria-current={locale === "en" ? "true" : undefined}
          className="language-switcher__option"
        >
          {labels.english}
          <span className="language-switcher__code">EN</span>
        </button>
        <button
          type="button"
          onClick={() => changeLanguage("hu")}
          aria-current={locale === "hu" ? "true" : undefined}
          className="language-switcher__option"
        >
          {labels.hungarian}
          <span className="language-switcher__code">HU</span>
        </button>
      </div>
    </details>
  );
}
