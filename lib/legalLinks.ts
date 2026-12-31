import type { Locale } from "./i18n";
import { pagePath } from "./pages";
import { license, links } from "./site";

/** Destinos dos links `[texto](chave)` nos textos de `lib/i18n/legal.*.ts`. */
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
