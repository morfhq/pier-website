import { localePath, locales, type Locale } from "./i18n";
import type { OS } from "./os";

/** Todas as páginas do site. Rotas, sitemap, hreflang, imagens OG e llms.txt saem daqui. */
export const pages = ["home", "windows", "macos", "linux"] as const;
export type PageId = (typeof pages)[number];
export type PlatformPageId = Exclude<PageId, "home">;

/**
 * Dia da última mudança de conteúdo de cada página, para o sitemap. Atualize ao mudar o texto dela:
 * é o que faz a workflow `IndexNow` avisar os buscadores.
 */
export const lastModified: Record<PageId, string> = {
  home: "2026-12-30",
  windows: "2026-12-30",
  macos: "2026-12-30",
  linux: "2026-12-30",
};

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
  page === "home" ? `${locale}.png` : `${locale}-${page}.png`;

export const allPages = locales.flatMap((locale) => pages.map((page) => ({ locale, page })));
