import { fill, type Dictionary, type Locale } from "@/lib/i18n";
import { legalPages, pagePath, platformPages, systemName } from "@/lib/pages";
import { license, links } from "@/lib/site";
import { FooterMark } from "./FooterMark";
import { Motion } from "./Motion";

type FooterProps = {
  t: Dictionary["footer"];
  platform: Dictionary["platformPage"];
  legal: Dictionary["legal"];
  locale: Locale;
};

/** As colunas sobem uma depois da outra. */
const steps = ["", "reveal-step-1", "reveal-step-2", "reveal-step-3"];

type FooterLink = { label: string; href: string };

export function Footer({ t, platform, legal, locale }: FooterProps) {
  const home = pagePath(locale, "home");
  const columns: { title: string; items: FooterLink[] }[] = [
    {
      title: t.product,
      items: [
        ...platformPages.map((page) => ({
          label: fill(platform.linkTo, { os: systemName[page] }),
          href: pagePath(locale, page),
        })),
        { label: t.widgets, href: `${home}#widgets` },
      ],
    },
    {
      title: t.resources,
      items: [
        { label: t.guide, href: locale === "pt-br" ? links.guidePt : links.guide },
        { label: t.faq, href: `${home}#faq` },
        { label: t.releases, href: links.releases },
      ],
    },
    {
      title: t.project,
      items: [
        { label: t.github, href: links.repo },
        { label: t.issues, href: links.issues },
        { label: t.morf, href: links.morf },
      ],
    },
    {
      title: t.legal,
      items: [
        ...legalPages.map((page) => ({
          label: legal[page].title,
          href: pagePath(locale, page),
        })),
        { label: t.license, href: license.url },
      ],
    },
  ];

  return (
    <footer className="overflow-clip border-t border-line-8 px-6 pt-20">
      <div className="mx-auto max-w-[1112px] text-[15px]">
        <nav aria-label={t.label} className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {columns.map((column, i) => (
            <div key={column.title} className={`reveal ${steps[i]}`}>
              <h2 className="m-0 text-[length:inherit] font-normal text-fg-4">{column.title}</h2>
              <ul className="m-0 mt-3.5 flex list-none flex-col gap-3.5 p-0">
                {column.items.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
                      className="font-medium text-fg transition-colors hover:text-fg-3"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="m-0 mt-14 flex items-center gap-2.5 text-fg-4">
          © 2026
          <span aria-hidden="true" className="h-3.5 w-px bg-line-18" />
          {t.madeBy}
        </p>
      </div>
      <div className="mt-20">
        <FooterMark />
      </div>
      {/* Aqui, e não no layout: o GSAP só pode mexer na página depois que ela hidratou. */}
      <Motion />
    </footer>
  );
}
