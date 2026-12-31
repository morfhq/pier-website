import { notFound } from "next/navigation";
import { getDownloads } from "@/lib/downloads";
import { fill, getDictionary, isLocale } from "@/lib/i18n";
import { pageOs, pagePath, platformPages, type PlatformPageId } from "@/lib/pages";
import { getLatestVersion } from "@/lib/release";
import { buildJsonLd } from "@/lib/seo";
import { CommandLine } from "./CommandLine";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroCta } from "./HeroCta";
import { ArrowIcon, osIcon, TuxIcon } from "./icons";
import { JsonLd } from "./JsonLd";
import { Linked } from "./Linked";
import { OSProvider } from "./OSProvider";
import { PlatformStage } from "./PlatformStage";
import { SkipLink } from "./SkipLink";
import { SplitSection, TwoTone } from "./TwoTone";

type PlatformPageProps = { params: Promise<{ lang: string }>; page: PlatformPageId };

export async function PlatformPage({ params, page }: PlatformPageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const version = await getLatestVersion();
  const downloads = getDownloads(t.downloads, version);
  const os = pageOs[page];
  const copy = t.platforms[os];
  const download = downloads[os];
  const others = platformPages.filter((p) => p !== page);

  return (
    // Sem a intro da home: zera a espera das animações intro-* do menu e do botão.
    <div className="[--intro-reveal:-300ms]">
      <SkipLink label={t.skip} />
      <OSProvider downloads={downloads}>
        <Header t={t.nav} notes={t.systems.notes} locale={lang} page={page} />
        <main id="content" className="overflow-x-clip">
          <section
            aria-labelledby="platform-title"
            className="px-6 pt-[clamp(40px,9vh,112px)] pb-24"
          >
            <div className="mx-auto flex max-w-[820px] flex-col items-center gap-5 text-center">
              <h1
                id="platform-title"
                className="m-0 text-[clamp(40px,6vw,72px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance"
              >
                {copy.title}
              </h1>
              <p className="m-0 max-w-[58ch] text-[clamp(16px,1.6vw,18px)] leading-[1.55] text-balance text-fg-3">
                {copy.subtitle}
              </p>
              <HeroCta t={t.hero} only={os} />
              <p className="m-0 font-mono text-xs leading-[1.7] text-fg-faint">
                v{version} · {download.req} · {download.fileNote}
              </p>
            </div>
            <PlatformStage os={os} t={t} />
          </section>

          <SplitSection id="changes" t={copy.changesTitle}>
            <ul className="m-0 flex list-none flex-col gap-10 p-0">
              {copy.changes.map((item) => (
                <li key={item.lead} className="row-light">
                  <h3 className="m-0 inline text-[clamp(19px,2vw,23px)] leading-[1.4] font-medium tracking-[-0.02em]">
                    {item.lead}
                  </h3>{" "}
                  <p className="m-0 inline text-[clamp(19px,2vw,23px)] leading-[1.4] font-medium tracking-[-0.02em] text-fg-4">
                    {item.rest}
                  </p>
                </li>
              ))}
            </ul>
          </SplitSection>

          <SplitSection id="install" t={copy.installTitle}>
            <div className="relative min-w-0 pl-9">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-0 left-[5px] w-px bg-line-10"
              >
                <div className="h-full w-full rail-fill bg-coral" />
              </div>
              <ol className="m-0 flex list-none flex-col gap-12 p-0">
                {copy.steps.map((step) => (
                  <li key={step.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-[7px] -left-9 size-[11px] rounded-full border-2 border-coral bg-page"
                    />
                    <h3 className="m-0 text-[17px] font-semibold tracking-[-0.01em]">
                      {step.title}
                    </h3>
                    <p className="m-0 mt-2 max-w-[58ch] text-[15px] leading-[1.65] text-fg-3">
                      {step.body}
                    </p>
                    {step.code && (
                      <CommandLine
                        code={step.code}
                        copyLabel={t.platformPage.copy}
                        copiedLabel={t.platformPage.copied}
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </SplitSection>

          <SplitSection id="requirements" t={copy.factsTitle}>
            <dl className="m-0 border-b border-line-8">
              {copy.facts.map((fact) => (
                <div
                  key={fact.term}
                  className="grid gap-1 border-t border-line-8 py-5 text-[15px] leading-[1.6] row-light sm:grid-cols-[180px_1fr] sm:gap-6"
                >
                  <dt className="font-medium">{fact.term}</dt>
                  <dd className="m-0 min-w-0 wrap-anywhere text-fg-3">
                    <Linked text={fact.detail} locale={lang} />
                  </dd>
                </div>
              ))}
            </dl>
          </SplitSection>

          <Faq title={t.faq.title} items={copy.faq} linkTo={t.platformPage.linkTo} locale={lang} />

          <nav aria-label={t.platformPage.navLabel} className="border-t border-line-8 px-6 py-24">
            <div className="mx-auto max-w-[1100px]">
              <TwoTone id="others-title" t={t.platformPage.others} />
              <ul className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2">
                {others.map((p) => {
                  const Icon = p === "linux" ? TuxIcon : osIcon[pageOs[p]];
                  return (
                    <li key={p}>
                      <a
                        href={pagePath(lang, p)}
                        className="group scroll-drift relative flex h-44 items-end gap-3 overflow-hidden rounded-3xl border border-line-10 p-6 text-xl font-semibold tracking-[-0.02em] transition-colors hover:border-line-18 hover:bg-surface"
                      >
                        <Icon
                          size={200}
                          className={`absolute -top-3 right-2 [translate:0_calc(var(--drift,0)*36px)] text-fg-3 transition-colors duration-300 dither-light group-hover:text-coral ${p === "linux" ? "max-sm:-right-10" : "max-sm:-right-24"}`}
                        />
                        <span className="relative">
                          {fill(t.platformPage.linkTo, { os: downloads[pageOs[p]].label })}
                        </span>
                        <ArrowIcon className="relative text-fg transition-[translate,color] duration-300 ease-out group-hover:translate-x-1 group-hover:text-coral" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </main>
      </OSProvider>
      <Footer t={t.footer} platform={t.platformPage} legal={t.legal} locale={lang} />
      <JsonLd data={buildJsonLd({ t, locale: lang, version, page })} />
    </div>
  );
}
