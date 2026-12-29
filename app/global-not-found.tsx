import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import { apps } from "@/components/DockDemo/data";
import { fill, getDictionary, locales, type Locale } from "@/lib/i18n";
import { pagePath, platformPages, systemName } from "@/lib/pages";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

export const metadata: Metadata = { title: "404 · Pier" };

// A página é uma só para o site todo e não recebe a URL no build. O script escolhe o idioma antes
// da pintura: /pt-br/... é português, /en/... é inglês, e o resto segue o navegador.
const pickLanguage = `(function(){var p=location.pathname;if(/^\\/pt-br(\\/|$)/i.test(p)||!/^\\/en(\\/|$)/i.test(p)&&/^pt/i.test(navigator.language))document.documentElement.lang="pt-BR"})()`;

const only: Record<Locale, string> = { en: "lang-only-en", "pt-br": "lang-only-pt" };
const link =
  "text-fg-2 underline decoration-white/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg";

function Slot() {
  return (
    <span className="relative size-14">
      <span className="absolute inset-0 rounded-[14px] border border-dashed border-white/30" />
      <span className="absolute inset-0 flex slot-drop items-center justify-center rounded-[14px] bg-coral font-mono text-sm text-coral-ink">
        404
      </span>
    </span>
  );
}

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
        <main className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-clip px-6 py-16 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[-170px] -z-10 h-[320px] dither-sun"
          />
          <div
            aria-hidden="true"
            className="flex h-20 items-center gap-2.5 rounded-3xl px-3 glass-dock max-sm:[zoom:0.85]"
          >
            {apps.map((a, i) => (
              <span key={a.id} className="contents">
                {i === 2 && <Slot />}
                <Image
                  src={a.icon}
                  alt=""
                  width={56}
                  height={56}
                  loading="eager"
                  className="size-14 rounded-[14px] shadow-app-icon"
                />
              </span>
            ))}
          </div>

          {locales.map((locale) => {
            const t = getDictionary(locale);
            return (
              <section key={locale} lang={t.lang} className={`mt-32 ${only[locale]}`}>
                <h1 className="m-0 text-[clamp(34px,5vw,56px)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance">
                  {t.notFound.title}
                </h1>
                <p className="m-0 mt-4 text-[17px] text-fg-3">{t.notFound.body}</p>
                <a
                  href={pagePath(locale, "home")}
                  className="mt-8 inline-flex h-12 items-center rounded-md bg-fg px-5 text-[15px] font-semibold text-fg-inverse shadow-cta transition-opacity hover:opacity-90"
                >
                  {t.notFound.home}
                </a>
                <p className="m-0 mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
                  {platformPages.map((page) => (
                    <a key={page} href={pagePath(locale, page)} className={link}>
                      {fill(t.platformPage.linkTo, { os: systemName[page] })}
                    </a>
                  ))}
                </p>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
