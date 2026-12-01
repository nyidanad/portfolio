import { contact } from "@/config/contact";
import CopyButton from "@/components/ui/CopyButton";
import ContactForm from "@/components/ui/ContactForm";
import { Locale, translations } from "@/config/i18n";
import "./Contact.component.css";

export default function Contact({ locale }: { locale: Locale }) {
  const t = translations[locale].contact;

  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <h2 className="contact__title">
          <span className="contact__title-accent">&gt; </span>
          {t.title}
        </h2>

        <div className="contact__grid">
          {/* Infos */}
          <div className="contact__info">
            <p className="contact__text">
              {t.message}
            </p>

            <a href={`mailto:${contact.email}`} className="contact__email">
              {contact.email}
            </a>

            <div className="contact__actions">
              <CopyButton
                text={contact.email}
                label={t.copyEmail}
                locale={locale}
                className="contact__btn"
              />
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__btn"
              >
                GitHub
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__btn"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}