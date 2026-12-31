import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import robots, { aiCrawlers } from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getDictionary, locales } from "@/lib/i18n";
import { legalLinks } from "@/lib/legalLinks";
import { buildLlmsTxt } from "@/lib/llms";
import {
  allPages,
  lastModified,
  legalPages,
  pageOs,
  pagePath,
  platformPages,
  productPages,
} from "@/lib/pages";
import { absoluteUrl, buildJsonLd, buildMetadata, languages, ogImagePath } from "@/lib/seo";
import { indexNowKey } from "@/scripts/indexnow.mjs";

const version = "1.4.0";
type Node = { "@type": string } & Record<string, unknown>;

describe.each(allPages)("SEO de $page em $locale", ({ locale, page }) => {
  const t = getDictionary(locale);
  const meta = buildMetadata(t, locale, page);

  it("mantém título e description num tamanho que o Google mostra inteiro", () => {
    expect(String(meta.title).length).toBeLessThanOrEqual(60);
    expect(meta.description?.length).toBeLessThanOrEqual(155);
  });

  it("aponta canonical, hreflang e imagem para a própria página", () => {
    expect(meta.alternates).toEqual({
      canonical: pagePath(locale, page),
      languages: languages(page),
    });
    expect(meta.openGraph?.images).toMatchObject([{ url: ogImagePath(locale, page) }]);
  });
});

describe.each(productPages)("JSON-LD de $page em $locale", ({ locale, page }) => {
  const t = getDictionary(locale);
  const graph = buildJsonLd({ t, locale, version, page })["@graph"] as Node[];
  const node = (type: string) => graph.find((n) => n["@type"] === type);

  it("descreve o app como gratuito, com a licença e a versão", () => {
    expect(node("SoftwareApplication")).toMatchObject({
      applicationCategory: "UtilitiesApplication",
      offers: { price: 0, priceCurrency: t.currency },
      softwareVersion: version,
      license: expect.stringContaining("GPL-3.0"),
      operatingSystem: page === "home" ? "Windows, macOS, Linux" : expect.any(String),
    });
  });

  it("publica no FAQPage as mesmas perguntas da página", () => {
    const items = page === "home" ? t.faq.items : t.platforms[pageOs[page]].faq;
    expect(node("FAQPage")?.mainEntity).toEqual(
      items.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    );
  });

  it("só tem trilha de navegação fora da home", () => {
    expect(Boolean(node("BreadcrumbList"))).toBe(page !== "home");
  });
});

it("nenhuma página repete título ou description", () => {
  const metas = allPages.map(({ locale, page }) =>
    buildMetadata(getDictionary(locale), locale, page),
  );
  expect(new Set(metas.map((m) => m.title)).size).toBe(allPages.length);
  expect(new Set(metas.map((m) => m.description)).size).toBe(allPages.length);
});

describe("hreflang", () => {
  it("serve o inglês na raiz e o português em /pt-br", () => {
    expect(languages("home")).toEqual({ en: "/", "pt-BR": "/pt-br", "x-default": "/" });
    expect(languages("linux")).toEqual({
      en: "/linux",
      "pt-BR": "/pt-br/linux",
      "x-default": "/linux",
    });
  });
});

it("o sitemap lista todas as páginas nos dois idiomas", () => {
  const urls = sitemap().map((entry) => entry.url);
  expect(urls).toHaveLength(12);
  expect(urls).toContain(absoluteUrl("/pt-br/windows"));
});

it("o sitemap informa a data da última mudança de cada página", () => {
  for (const [i, { page }] of allPages.entries()) {
    expect(sitemap()[i]?.lastModified).toBe(lastModified[page]);
    expect(lastModified[page]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
});

it.each(allPages)("$page em $locale traz o nome Pier Dock no título", ({ locale, page }) => {
  expect(buildMetadata(getDictionary(locale), locale, page).title).toContain("Pier Dock");
});

it.each([
  ["windows", "Windows"],
  ["macos", "Mac"],
  ["linux", "Linux"],
] as const)('a página %s diz "dock for %s" no título e no H1', (page, system) => {
  for (const [locale, phrase] of [
    ["en", `dock for ${system}`],
    ["pt-br", `dock para ${system}`],
  ] as const) {
    const { meta, title } = getDictionary(locale).platforms[pageOs[page]];
    expect(meta.title.toLowerCase()).toContain(phrase.toLowerCase());
    expect(title.toLowerCase()).toContain(phrase.toLowerCase());
  }
});

it("o nome do site é Pier Dock no JSON-LD e no Open Graph", () => {
  for (const { locale, page } of productPages) {
    const t = getDictionary(locale);
    const graph = buildJsonLd({ t, locale, version, page })["@graph"] as Node[];
    expect(graph.find((n) => n["@type"] === "WebSite")?.name).toBe("Pier Dock");
    expect(buildMetadata(t, locale, page).openGraph?.siteName).toBe("Pier Dock");
  }
});

it("a chave do IndexNow está publicada na raiz", () => {
  expect(readFileSync(`public/${indexNowKey}.txt`, "utf8").trim()).toBe(indexNowKey);
});

it("o robots.txt não bloqueia ninguém e cita os robôs de IA", () => {
  const { rules } = robots();
  expect(rules).toEqual([
    { userAgent: "*", allow: "/" },
    { userAgent: aiCrawlers, allow: "/" },
  ]);
});

it("o llms.txt traz a versão, a licença, a FAQ e o link de cada sistema", () => {
  const text = buildLlmsTxt(version);
  expect(text.startsWith("# Pier\n")).toBe(true);
  expect(text).toContain(`Current version: ${version}`);
  expect(text).toContain("GPL-3.0-or-later");
  for (const page of platformPages) expect(text).toContain(absoluteUrl(pagePath("en", page)));
  for (const { q } of getDictionary("en").faq.items) expect(text).toContain(q);
  // Todo link tem endereço completo; nenhuma chave de `lib/legalLinks.ts` sobra no texto.
  for (const [, url] of text.matchAll(/\]\(([^)]*)\)/g)) expect(url).toMatch(/^https?:\/\//);
});

describe("política de assinatura", () => {
  const text = (locale: "en" | "pt-br") =>
    JSON.stringify(getDictionary(locale).legal["code-signing-policy"]);

  // Texto exigido pela SignPath Foundation: https://signpath.org/terms.html
  it("traz o crédito exigido, em inglês, nos dois idiomas", () => {
    for (const locale of locales) {
      expect(text(locale)).toContain(
        "Free code signing provided by [SignPath.io](signpathIo), certificate by [SignPath Foundation](signpathFoundation)",
      );
    }
  });

  it("usa o termo Code signing policy no link do rodapé em inglês", () => {
    expect(getDictionary("en").legal["code-signing-policy"].title).toBe("Code signing policy");
  });

  it("só usa links que existem", () => {
    for (const locale of locales) {
      const targets = legalLinks(locale);
      for (const page of legalPages) {
        const copy = JSON.stringify(getDictionary(locale).legal[page]);
        for (const [, key] of copy.matchAll(/\]\((\w+)\)/g)) {
          expect(Object.keys(targets)).toContain(key);
        }
      }
    }
  });
});
