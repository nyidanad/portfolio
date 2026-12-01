import "./Footer.component.css";
import { Locale, translations } from "@/config/i18n";

const Footer = ({ locale }: { locale: Locale }) => {
  return (
    <footer className="footer">
      <p className="footer__text">
        &copy; 2026 Dániel Nyíri · {translations[locale].footer}
      </p>
    </footer>
  );
};

export default Footer;