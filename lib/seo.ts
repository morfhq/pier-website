import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { brand } from "./brand";
import { getDownloads } from "./downloads";
import { getDictionary, isLocale, locales, type Dictionary, type Locale } from "./i18n";
import { isLegalPage, ogCard, pageOs, pagePath, type PageId, type ProductPageId } from "./pages";
import { authors, license, links, siteUrl } from "./site";

/** hreflang → caminho da mesma página em cada idioma. O x-default aponta para o inglês. */
export const languages = (page: PageId): Record<string, string> => ({
  en: pagePath("en", page),
  "pt-BR": pagePath("pt-br", page),
  "x-default": pagePath("en", page),
});

export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/**
 * URL da imagem em public/og, desenhada por `lib/ogImage.tsx` (`pnpm og`). Aumente a versão ao mudar o desenho:
 * WhatsApp, Discord e outros guardam a imagem antiga pela URL.
 */
export const ogImagePath = (locale: Locale, page: PageId) => `/og/${ogCard(locale, page)}?v=4`;

const pageMeta = (t: Dictionary, page: PageId) => {
  if (page === "home") return t.meta;
  // A imagem é a da home, então o texto alternativo também.
  if (isLegalPage(page)) return { ...t.legal[page].meta, ogAlt: t.meta.ogAlt };
  return t.platforms[pageOs[page]].meta;
};

export function buildMetadata(t: Dictionary, locale: Locale, page: PageId): Metadata {
  const path = pagePath(locale, page);
  const { title, description, ogAlt } = pageMeta(t, page);
  const image = { url: ogImagePath(locale, page), width: 1200, height: 630, alt: ogAlt };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: authors.map((a) => ({ name: a.name })),
    creator: authors.map((a) => a.name).join(", "),
    applicationName: "Pier",
    category: "technology",
    alternates: { canonical: path, languages: languages(page) },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Pier Dock",
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => getDictionary(l).ogLocale),
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: {
      index: true,
      follow: true,
      // Libera a imagem grande e o trecho completo nos resultados.
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: false },
  };
}

/** `generateMetadata` de uma página: `export const generateMetadata = pageMetadata("linux")`. */
export function pageMetadata(page: PageId) {
  return async ({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> => {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    return buildMetadata(getDictionary(lang), lang, page);
  };
}

export const viewport: Viewport = {
  themeColor: brand.page,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

type JsonLdInput = { t: Dictionary; locale: Locale; version: string; page: ProductPageId };

export function buildJsonLd({ t, locale, version, page }: JsonLdInput) {
  const org = `${siteUrl}/#organization`;
  const website = `${siteUrl}/#website`;
  const software = `${siteUrl}/#software`;
  const url = absoluteUrl(pagePath(locale, page));
  const { title, description } = pageMeta(t, page);
  const downloads = getDownloads(t.downloads, version);
  const platform = page === "home" ? null : downloads[pageOs[page]];
  const faq = page === "home" ? t.faq.items : t.platforms[pageOs[page]].faq;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": software,
        name: "Pier",
        alternateName: "Pier Dock",
        description,
        url,
        operatingSystem: platform ? platform.label : "Windows, macOS, Linux",
        applicationCategory: "UtilitiesApplication",
        softwareVersion: version,
        softwareRequirements: platform
          ? platform.req
          : Object.values(downloads)
              .map((d) => d.req)
              .join("; "),
        downloadUrl: platform ? platform.url : links.latestRelease,
        releaseNotes: links.latestRelease,
        license: license.url,
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: t.currency },
        featureList: [...new Set(Object.values(t.widgets.names))],
        screenshot: absoluteUrl("/dock-preview.png"),
        image: absoluteUrl(ogImagePath(locale, page)),
        sameAs: [links.repo],
        author: authors.map((a) => ({ "@type": "Person", name: a.name })),
        publisher: { "@id": org },
      },
      {
        "@type": "Organization",
        "@id": org,
        name: "Pier",
        url: siteUrl,
        logo: absoluteUrl("/apple-icon"),
        sameAs: [links.repo],
      },
      {
        "@type": "WebSite",
        "@id": website,
        // O Google usa este nome acima do título no resultado; só "Pier" é genérico demais.
        name: "Pier Dock",
        alternateName: ["Pier", "pierdock.dev"],
        url: `${siteUrl}/`,
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: t.lang,
        isPartOf: { "@id": website },
        about: { "@id": software },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: t.lang,
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      ...(platform
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Pier",
                  item: absoluteUrl(pagePath(locale, "home")),
                },
                { "@type": "ListItem", position: 2, name: platform.label, item: url },
              ],
            },
          ]
        : []),
    ],
  };
}
