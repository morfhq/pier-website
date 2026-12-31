import { localePath, locales, type Locale } from "./i18n";
import type { OS } from "./os";

/** Todas as páginas do site. Rotas, sitemap, hreflang, imagens OG e llms.txt saem daqui. */
export const pages = [
  "home",
  "windows",
  "macos",
  "linux",
  "code-signing-policy",
  "privacy",
] as const;
export type PageId = (typeof pages)[number];
/** Páginas só de texto: não descrevem o app no JSON-LD e usam a imagem de compartilhamento da home. */
export type LegalPageId = "code-signing-policy" | "privacy";
export type ProductPageId = Exclude<PageId, LegalPageId>;
export type PlatformPageId = Exclude<ProductPageId, "home">;

/**
 * Dia da última mudança de conteúdo de cada página, para o sitemap. Atualize ao mudar o texto dela:
 * é o que faz a workflow `IndexNow` avisar os buscadores.
 */
export const lastModified: Record<PageId, string> = {
  home: "2026-12-30",
  windows: "2026-12-30",
  macos: "2026-12-30",
  linux: "2026-12-30",
  "code-signing-policy": "2026-12-31",
  privacy: "2026-12-31",
};

export const legalPages: readonly LegalPageId[] = ["code-signing-policy", "privacy"];

export const isLegalPage = (page: PageId): page is LegalPageId =>
  (legalPages as readonly PageId[]).includes(page);

export const platformPages: readonly PlatformPageId[] = ["windows", "macos", "linux"];

export const pageOs: Record<PlatformPageId, OS> = { windows: "win", macos: "mac", linux: "linux" };
export const osPage: Record<OS, PlatformPageId> = { win: "windows", mac: "macos", linux: "linux" };

export const systemName: Record<PlatformPageId, string> = {
  windows: "Windows",
  macos: "macOS",
  linux: "Linux",
};

/** `("en", "linux")` → `/linux`; `("pt-br", "linux")` → `/pt-br/linux`. */
export function pagePath(locale: Locale, page: PageId) {
  const base = localePath[locale];
  if (page === "home") return base;
  return `${base === "/" ? "" : base}/${page}`;
}

/** Nome do arquivo da imagem de compartilhamento: `en.png`, `pt-br-linux.png`. */
export const ogCard = (locale: Locale, page: PageId) =>
  page === "home" || isLegalPage(page) ? `${locale}.png` : `${locale}-${page}.png`;

export const allPages = locales.flatMap((locale) => pages.map((page) => ({ locale, page })));

/** A home e as páginas de sistema, nos dois idiomas. */
export const productPages = allPages.filter(
  (target): target is { locale: Locale; page: ProductPageId } => !isLegalPage(target.page),
);
