import { getDownloads } from "./downloads";
import { getDictionary } from "./i18n";
import { resolveLinks } from "./legalLinks";
import { osList } from "./os";
import { osPage, pagePath, platformPages, pageOs } from "./pages";
import { absoluteUrl } from "./seo";
import { license, links } from "./site";

/** Resumo do Pier em Markdown (llmstxt.org), montado dos mesmos textos das páginas. */
export function buildLlmsTxt(version: string) {
  const t = getDictionary("en");
  const downloads = getDownloads(t.downloads, version);
  const link = (label: string, url: string, note: string) => `- [${label}](${url}): ${note}`;

  const systems = osList.map((os) => {
    const copy = t.platforms[os];
    return [
      `## Pier for ${downloads[os].label}`,
      copy.subtitle,
      copy.changes.map((c) => `- ${c.lead} ${c.rest}`).join("\n"),
      "Requirements and limits:",
      copy.facts.map((f) => `- ${f.term}: ${resolveLinks(f.detail, "en")}`).join("\n"),
      "Install:",
      copy.steps
        .map((s, i) => `${i + 1}. ${s.title}. ${s.body}${s.code ? ` \`${s.code}\`` : ""}`)
        .join("\n"),
      `Download: ${downloads[os].url}`,
      `Page: ${absoluteUrl(pagePath("en", osPage[os]))}`,
    ].join("\n\n");
  });

  return [
    "# Pier",
    `> ${t.meta.description}`,
    `Current version: ${version}. License: ${license.id}. Price: free.`,
    ...systems,
    "## Questions",
    t.faq.items.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n"),
    "## Links",
    [
      link("Website", absoluteUrl("/"), "home page, with an interactive demo"),
      link(
        "Website in Portuguese",
        absoluteUrl("/pt-br"),
        "the same content in Brazilian Portuguese",
      ),
      ...platformPages.map((p) =>
        link(
          `Pier for ${downloads[pageOs[p]].label}`,
          absoluteUrl(pagePath("en", p)),
          t.platforms[pageOs[p]].meta.description,
        ),
      ),
      link("User guide", links.guide, "every feature, setting, and platform note"),
      link("Source code", links.repo, "GitHub repository"),
      link("Releases", links.releases, "downloads and release notes"),
    ].join("\n"),
    "",
  ].join("\n\n");
}
