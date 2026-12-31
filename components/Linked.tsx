import type { Locale } from "@/lib/i18n";
import { legalLinks, type LegalLink } from "@/lib/legalLinks";

/** Texto com links `[texto](chave)`; as chaves estão em `lib/legalLinks.ts`. */
export function Linked({ text, locale }: { text: string; locale: Locale }) {
  const targets = legalLinks(locale);
  // Com dois grupos no separador, o split alterna: texto, rótulo, chave, texto...
  const parts = text.split(/\[([^\]]+)\]\((\w+)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return part;
    return (
      <a
        key={i}
        href={targets[parts[i + 1] as LegalLink]}
        className="text-fg-2 underline decoration-white/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
      >
        {part}
      </a>
    );
  });
}
