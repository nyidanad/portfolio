import { IconType } from "react-icons";
import { LuLayoutDashboard, LuUserRound, LuCodeXml, LuFileText, LuMail } from "react-icons/lu";
import { IoIosGitBranch, IoIosMail, IoLogoLinkedin } from "react-icons/io";
import { Locale, translations } from "@/config/i18n";

type NavKey = keyof typeof translations.en.nav.links;
type QuickActionKey = keyof typeof translations.en.quickActions;

export interface NavLink {
  key: NavKey;
  label: string;
  href: string;
  icon: IconType;
}

export interface QuickAction {
  key: QuickActionKey;
  label: string;
  hint: string;
  href: string;
  icon: IconType;
  external?: boolean;
}

export const navLinks: NavLink[] = [
  { key: "overview", label: "Overview", href: "#overview", icon: LuLayoutDashboard },
  { key: "about", label: "About", href: "#about", icon: LuUserRound },
  { key: "projects", label: "Projects", href: "#projects", icon: LuCodeXml },
  { key: "docs", label: "Docs", href: "#docs", icon: LuFileText },
  { key: "contact", label: "Contact", href: "#contact", icon: LuMail },
];

export const quickActions: QuickAction[] = [
  { key: "github", label: "Open GitHub", hint: "action", href: "https://github.com/nyidanad", icon: IoIosGitBranch, external: true },
  { key: "linkedin", label: "Open LinkedIn", hint: "action", href: "https://www.linkedin.com/in/dániel-nyíri-a761273a9/", icon: IoLogoLinkedin, external: true },
  { key: "email", label: "Write an email", hint: "action", href: "mailto:nyiridaniel3@gmail.com", icon: IoIosMail },
];

export function getNavLinks(locale: Locale): NavLink[] {
  return navLinks.map((link) => ({
    ...link,
    label: translations[locale].nav.links[link.key],
  }));
}

export function getQuickActions(locale: Locale): QuickAction[] {
  return quickActions.map((action) => ({
    ...action,
    ...translations[locale].quickActions[action.key],
  }));
}