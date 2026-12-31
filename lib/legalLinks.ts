import type { Locale } from "./i18n";
import { pagePath } from "./pages";
import { license, links, siteUrl } from "./site";

/** Destinos dos links `[texto](chave)` nos textos de `lib/i18n/legal.*.ts` e nos requisitos de `lib/i18n/platforms.*.ts`. */
export const legalLinks = (locale: Locale) => ({
  signpathIo: "https://signpath.io",
  signpathFoundation: "https://signpath.org",
  morf: links.morf,
  repo: links.repo,
  issues: links.issues,
  license: license.url,
  privacy: pagePath(locale, "privacy"),
  signing: pagePath(locale, "code-signing-policy"),
  github: "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement",
  openMeteo: "https://open-meteo.com/en/terms",
  webview: "https://learn.microsoft.com/microsoft-edge/webview2/concepts/data-privacy",
  vercel: "https://vercel.com/docs/analytics/privacy-policy",
});

export type LegalLink = keyof ReturnType<typeof legalLinks>;

/** Troca as chaves dos links `[texto](chave)` pelos endereços, para textos em Markdown. */
export function resolveLinks(text: string, locale: Locale) {
  const targets = legalLinks(locale);
  return text.replace(
    /\]\((\w+)\)/g,
    (_, key: LegalLink) => `](${new URL(targets[key], siteUrl).href})`,
  );
}
