"use client";

import { fill, type Dictionary, type Locale } from "@/lib/i18n";
import { osPage, pagePath } from "@/lib/pages";
import { HeroCta } from "./HeroCta";
import { useOS } from "./OSProvider";

const link = "text-fg-3 transition-colors hover:text-fg";

type DownloadPanelProps = {
  t: Dictionary["download"];
  hero: Dictionary["hero"];
  locale: Locale;
};

/** O botão do sistema detectado, o requisito e os outros caminhos, em três linhas curtas. */
export function DownloadPanel({ t, hero, locale }: DownloadPanelProps) {
  const { os, downloads } = useOS();
  const d = downloads[os];

  return (
    <div className="relative mt-8 flex flex-col items-center [--intro-reveal:-450ms]">
      <HeroCta t={hero} />
      <p className="m-0 mt-8 font-mono text-xs text-fg-4">{d.req}</p>
      <ul
        aria-label={t.alts}
        className="m-0 mt-3 flex list-none flex-wrap justify-center gap-y-2 divide-x divide-white/20 p-0 font-mono text-xs"
      >
        <li className="px-3">
          <a href={`${pagePath(locale, osPage[os])}#install`} className={link}>
            {fill(t.howTo, { os: d.label })}
          </a>
        </li>
        {d.alts.map((a) => (
          <li key={a.url} className="px-3">
            <a
              href={a.url}
              {...(a.newTab && { target: "_blank", rel: "noopener" })}
              className={link}
            >
              {a.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
