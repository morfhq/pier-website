import { fill, type Dictionary, type Locale } from "@/lib/i18n";
import { pageOs, pagePath, platformPages, systemName } from "@/lib/pages";
import { ArrowIcon } from "./icons";
import { NativeBar, PierBar } from "./SystemBars";
import { TwoTone } from "./TwoTone";

/**
 * Um painel por sistema, cada um levando à sua página. A barra do sistema dá lugar à dock com a
 * rolagem, um painel de cada vez (Motion.tsx); sem o GSAP, no hover e no foco.
 */
export function SystemsSection({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section
      id="systems"
      aria-labelledby="systems-title"
      className="border-t border-line-8 px-6 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <TwoTone id="systems-title" t={t.systems.title} />
        <ul className="m-0 mt-12 grid list-none gap-4 p-0 lg:grid-cols-3">
          {platformPages.map((page) => {
            const os = pageOs[page];
            return (
              <li key={page}>
                <a
                  href={pagePath(locale, page)}
                  className="group bar-panel flex h-full flex-col rounded-3xl border border-line-10 p-2 transition-colors duration-300 hover:border-line-18 hover:bg-surface"
                >
                  <span
                    aria-hidden="true"
                    className="relative block h-[230px] overflow-hidden rounded-[17px] stage-wall"
                  >
                    <span className="absolute inset-0 panel-sun dither-sun-small" />
                    <span className="absolute inset-x-0 bottom-0 block panel-native">
                      <NativeBar os={os} demo={t.demo} compact />
                    </span>
                    <span className="absolute inset-x-0 bottom-4 flex panel-pier justify-center">
                      <PierBar t={t} compact />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col gap-2 px-4 pt-6 pb-5">
                    <span className="flex items-center justify-between text-xl font-semibold tracking-[-0.02em]">
                      {fill(t.platformPage.linkTo, { os: systemName[page] })}
                      <ArrowIcon
                        size={18}
                        className="text-fg-4 transition-[translate,color] duration-300 ease-out group-hover:translate-x-1 group-hover:text-coral"
                      />
                    </span>
                    <span className="text-[15px] leading-[1.55] text-fg-3">
                      {t.systems.notes[os]}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
