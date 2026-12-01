"use client";

import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";
import { Locale, translations } from "@/config/i18n";
import "./ThemeButton.component.css";

type Theme = "dark" | "light";

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
    }
  };

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={translations[locale].themeToggle}
      title={translations[locale].themeToggle}
    >
      {theme === "dark" ? (
        <LuMoon size={18} className="theme-toggle__icon" />
      ) : (
        <LuSun size={18} className="theme-toggle__icon" />
      )}
    </button>
  );
}