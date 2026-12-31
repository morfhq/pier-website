import { notFound } from "next/navigation";
import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Manifesto } from "@/components/Manifesto";
import { OSProvider } from "@/components/OSProvider";
import { Reviews } from "@/components/Reviews";
import { SkipLink } from "@/components/SkipLink";
import { SystemsSection } from "@/components/SystemsSection";
import { WidgetsGallery } from "@/components/WidgetsGallery";
import { getDownloads } from "@/lib/downloads";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getLatestVersion } from "@/lib/release";
import { buildJsonLd, pageMetadata } from "@/lib/seo";

export const generateMetadata = pageMetadata("home");

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const version = await getLatestVersion();

  return (
    <>
      <SkipLink label={t.skip} />
      <OSProvider downloads={getDownloads(t.downloads, version)}>
        <Header t={t.nav} notes={t.systems.notes} locale={lang} page="home" />
        <main id="content" className="overflow-x-clip">
          <Hero t={t.hero} demo={t.demo} community={t.community} locale={lang} />
          <Manifesto text={t.manifesto} />
          <Features t={t.features} />
          <WidgetsGallery t={t.widgets} demo={t.demo} />
          <SystemsSection t={t} locale={lang} />
          <Reviews t={t.reviews} locale={lang} />
          <Faq
            title={t.faq.title}
            items={t.faq.items}
            linkTo={t.platformPage.linkTo}
            locale={lang}
          />
          <Download t={t} locale={lang} />
        </main>
      </OSProvider>
      <Footer t={t.footer} platform={t.platformPage} legal={t.legal} locale={lang} />
      <JsonLd data={buildJsonLd({ t, locale: lang, version, page: "home" })} />
    </>
  );
}
