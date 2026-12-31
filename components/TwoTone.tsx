import type { Lead } from "@/lib/i18n/platforms";

type TwoToneProps = { id: string; t: Lead; className?: string };

/** Título em dois tons: a primeira frase em destaque e a continuação em cinza, na linha de baixo. */
export function TwoTone({ id, t, className = "" }: TwoToneProps) {
  return (
    <h2
      id={id}
      className={`m-0 reveal text-[clamp(26px,2.8vw,34px)] leading-[1.16] font-semibold tracking-[-0.03em] text-balance ${className}`}
    >
      {t.lead} <span className="block text-fg-4">{t.rest}</span>
    </h2>
  );
}

/** Seção em duas colunas: o título acompanha a rolagem à esquerda e o conteúdo corre à direita. */
export function SplitSection({ id, t, children }: TwoToneProps & { children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line-8 px-6 py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <TwoTone id={`${id}-title`} t={t} className="lg:sticky lg:top-28" />
        </div>
        {children}
      </div>
    </section>
  );
}
