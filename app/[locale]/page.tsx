import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SpotlightCursor from "@/components/layout/SpotlightCursor";
import Hero from "@/components/layout/sections/Hero";
import About from "@/components/layout/sections/About";
import Projects from "@/components/layout/sections/Projects";
import Docs from "@/components/layout/sections/Docs";
import Contact from "@/components/layout/sections/Contact";
import { isLocale } from "@/config/i18n";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <SpotlightCursor />
      <Navbar locale={locale} />
      <main>
        <Hero locale={locale} />
        <About locale={locale} />
        <Projects locale={locale} />
        <Docs locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
