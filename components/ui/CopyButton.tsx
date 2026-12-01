"use client";

import { useState } from "react";
import { Locale, translations } from "@/config/i18n";
import "./CopyButton.component.css";

type CopyButtonProps = {
  text: string;
  label: string;
  locale: Locale;
  className?: string;
}

export default function CopyButton({ text, label, locale, className }: CopyButtonProps) {
  const t = translations[locale].copy;
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  };

  return (
    <button type="button" onClick={copy} className={`copy-button ${className ?? ""}`}>
      {state === "copied" ? t.copied : state === "failed" ? t.failed : label}
    </button>
  );
}