import type { Dictionary, Locale } from "@/lib/i18n";
import { Community } from "./Community";
import { DownloadPanel } from "./DownloadPanel";
import { LogoSpin } from "./LogoSpin";
import { TwoTone } from "./TwoTone";

/** O fim da página: título, botão, quem já usa e o símbolo do Pier girando. */
export function Download({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="relative flex flex-col items-center overflow-clip border-t border-line-8 px-6 pt-28 text-center lg:pt-36"
    >
      <TwoTone id="download-title" t={{ lead: t.download.title, rest: t.download.subtitle }} />
      <DownloadPanel t={t.download} hero={t.hero} locale={locale} />
      <Community t={t.community} locale={locale} />

      <div className="mt-4 mb-6 flex w-full logo-rise justify-center">
        <LogoSpin className="h-[clamp(260px,30vw,390px)] w-full max-w-[640px]" />
      </div>
    </section>
  );
}
