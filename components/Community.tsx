import Image from "next/image";
import { getCommunity } from "@/lib/community";
import { fill, localeInfo, type Dictionary, type Locale } from "@/lib/i18n";
import { links } from "@/lib/site";

/** Quantas vezes o Pier foi baixado (o número sobe em Motion.tsx) e quem deu estrela no GitHub. */
export async function Community({ t, locale }: { t: Dictionary["community"]; locale: Locale }) {
  const { downloads, stars, people } = await getCommunity();
  const lang = localeInfo[locale].htmlLang;
  const total = downloads.toLocaleString(lang);

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 text-[15px] text-fg-3">
      <p className="m-0">
        <span className="sr-only">{fill(t.downloads, { n: total })}</span>
        <span aria-hidden="true">
          {t.downloads.split("{n}")[0]}
          <span
            data-count={downloads}
            data-lang={lang}
            className="font-semibold text-fg tabular-nums"
          >
            {total}
          </span>
          {t.downloads.split("{n}")[1]}
        </span>
      </p>
      <a
        href={links.stargazers}
        target="_blank"
        rel="noopener"
        className="flex items-center gap-3 transition-colors hover:text-fg"
      >
        <span aria-hidden="true" className="dock-stage flex pl-2">
          {people.map(({ login, avatar }) => (
            <span key={login} className="-ml-2 dock-pop">
              <Image
                src={avatar}
                alt=""
                title={`@${login}`}
                width={32}
                height={32}
                className="size-8 rounded-full border-2 border-page bg-surface"
              />
            </span>
          ))}
        </span>
        <span>
          <span className="font-semibold text-fg tabular-nums">{stars.toLocaleString(lang)}</span>{" "}
          {t.stars}
        </span>
      </a>
    </div>
  );
}
