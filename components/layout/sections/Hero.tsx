import Image from "next/image";
import Link from "next/link";
import { Locale, translations } from "@/config/i18n";
import "./Hero.component.css";

export default function Hero({ locale }: { locale: Locale }) {
  const t = translations[locale].hero;

  return (
    <section id="overview" className="hero">
      {/* Glow */}
      <div aria-hidden="true" className="hero__glow">
        <div className="hero__glow-circle" />
      </div>

      <div className="hero__inner">
        {/* Title */}
        <div className="hero__intro">
          <h1 className="hero__name">{t.name}</h1>
          <p className="hero__role">{">"} {t.role}</p>
          <p className="hero__text">{t.description}</p>
          <div className="hero__actions">
            <Link href="#projects" className="hero__btn hero__btn--primary">
              {t.viewProjects}
            </Link>
            <Link href="#contact" className="hero__btn hero__btn--outline">
              {t.contactMe}
            </Link>
          </div>
        </div>

        {/* Card */}
        <div className="hero__id-card">
          <div className="hero__photo">
            <Image
              alt={t.profileAlt}
              src="/portfolio/images/CV-profile-2026.jpg"
              width={1000}
              height={1000}
              sizes="320px"
              priority
              className="hero__photo-img"
            />
          </div>
          <p className="hero__id-name">{t.name}</p>
          <p className="hero__id-role">{t.sector}</p>
          <div className="hero__id-meta">
            <p>{t.id}: dev-8080</p>
            <p>{t.access}: root</p>
          </div>

          {/* Barcode */}
          <div aria-hidden="true" className="hero__barcode" />
        </div>
      </div>
    </section>
  )
}