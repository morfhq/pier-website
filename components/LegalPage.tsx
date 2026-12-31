import { notFound } from "next/navigation";
import { getDownloads } from "@/lib/downloads";
import { fill, getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { legalLinks, type LegalLink } from "@/lib/legalLinks";
import { lastModified, type LegalPageId } from "@/lib/pages";
import { getLatestVersion } from "@/lib/release";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OSProvider } from "./OSProvider";
import { SkipLink } from "./SkipLink";

type LegalPageProps = { params: Promise<{ lang: string }>; page: LegalPageId };

/** Texto com links `[texto](chave)`. */
function Linked({ text, locale }: { text: string; locale: Locale }) {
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

export async function LegalPage({ params, page }: LegalPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const copy = t.legal[page];
  const downloads = getDownloads(t.downloads, await getLatestVersion());
  const updated = new Intl.DateTimeFormat(t.lang, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(lastModified[page]),
  );

  return (
    // Sem a intro da home: zera a espera da animação do menu.
    <div className="[--intro-reveal:-300ms]">
      <SkipLink label={t.skip} />
      <OSProvider downloads={downloads}>
        <Header t={t.nav} notes={t.systems.notes} locale={lang} page={page} />
      </OSProvider>
      <main id="content" className="px-6 pt-[clamp(40px,9vh,112px)] pb-24">
        <article className="mx-auto max-w-[720px]">
          <h1 className="m-0 text-[clamp(32px,4.4vw,48px)] leading-[1.08] font-semibold tracking-[-0.04em] text-balance">
            {copy.title}
          </h1>
          <p className="m-0 mt-5 text-[17px] leading-[1.6] text-fg-3">{copy.intro}</p>
          <p className="m-0 mt-4 font-mono text-xs text-fg-4">
            {fill(t.legal.updated, { date: updated })}
          </p>
          {copy.sections.map((section) => (
            <section key={section.title} className="mt-14">
              <h2 className="m-0 text-xl font-semibold tracking-[-0.02em]">{section.title}</h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className="m-0 mt-4 text-[15px] leading-[1.7] text-fg-3">
                  <Linked text={text} locale={lang} />
                </p>
              ))}
              {section.facts && (
                <dl className="m-0 mt-6 border-b border-line-8">
                  {section.facts.map((fact) => (
                    <div
                      key={fact.term}
                      className="grid gap-1 border-t border-line-8 py-4 text-[15px] leading-[1.6] sm:grid-cols-[160px_1fr] sm:gap-6"
                    >
                      <dt className="font-medium">{fact.term}</dt>
                      <dd className="m-0 min-w-0 text-fg-3">
                        <Linked text={fact.detail} locale={lang} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer t={t.footer} platform={t.platformPage} legal={t.legal} locale={lang} />
    </div>
  );
}
