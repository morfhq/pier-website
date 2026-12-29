import type { OS } from "../os";
import type { PlatformPageId } from "../pages";

/** Frase de abertura em destaque e a continuação em cinza. */
export type Lead = { lead: string; rest: string };
export type Question = {
  q: string;
  a: string;
  /** Páginas de sistema oferecidas logo abaixo da resposta. */
  pages?: PlatformPageId[];
  /** Âncora nessas páginas, como `install`. */
  hash?: string;
};
export type Step = { title: string; body: string; code?: string };
export type Fact = { term: string; detail: string };

export type PlatformCopy = {
  meta: { title: string; description: string; ogAlt: string };
  title: string;
  subtitle: string;
  /** Nome da barra do sistema no seletor da demonstração. */
  nativeBar: string;
  stageCaption: string;
  changesTitle: Lead;
  changes: Lead[];
  installTitle: Lead;
  steps: Step[];
  factsTitle: Lead;
  facts: Fact[];
  faq: Question[];
};

export type Platforms = Record<OS, PlatformCopy>;
