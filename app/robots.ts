import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Robôs de IA, de busca e de treino: todos liberados de propósito, para o Pier ser conhecido e
 * citado. O "*" já os cobre; a lista deixa a escolha explícita.
 */
export const aiCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
