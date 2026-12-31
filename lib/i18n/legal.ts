import type { LegalPageId } from "../pages";
import type { Fact } from "./platforms";

/** Os textos aceitam links `[texto](chave)`, com as chaves de `lib/legalLinks.ts`. */
export type LegalSection = { title: string; paragraphs?: string[]; facts?: Fact[] };

export type LegalCopy = {
  meta: { title: string; description: string };
  title: string;
  intro: string;
  sections: LegalSection[];
};

export type Legal = Record<LegalPageId, LegalCopy> & {
  /** "{date}" recebe a data de `lastModified`. */
  updated: string;
};
