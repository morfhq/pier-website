import { fill, type Locale } from "@/lib/i18n";
import type { Lead, Question } from "@/lib/i18n/platforms";
import { pagePath, systemName } from "@/lib/pages";
import { SplitSection } from "./TwoTone";

type FaqProps = { title: Lead; items: Question[]; linkTo: string; locale: Locale };

/** `<details>` nativo: a resposta está sempre no HTML e abre sem JavaScript. */
export function Faq({ title, items, linkTo, locale }: FaqProps) {
  return (
    <SplitSection id="faq" t={title}>
      <div className="border-b border-line-8">
        {items.map((item) => (
          <details key={item.q} className="group faq-item border-t border-line-8 row-light">
            <summary className="flex cursor-pointer list-none items-center gap-6 py-5 text-[17px] font-medium tracking-[-0.01em] text-fg-2 transition-colors group-open:text-fg hover:text-fg [&::-webkit-details-marker]:hidden">
              <h3 className="m-0 flex-1 font-[inherit] text-[length:inherit]">{item.q}</h3>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                className="shrink-0 stroke-current text-fg-4 transition-transform duration-300 ease-out group-open:rotate-45"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M7 1v12M1 7h12" />
              </svg>
            </summary>
            <p className="m-0 max-w-[58ch] pr-10 pb-6 text-[15px] leading-[1.65] text-fg-3">
              {item.a}
              {item.pages && (
                <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                  {item.pages.map((page) => (
                    <a
                      key={page}
                      href={`${pagePath(locale, page)}${item.hash ? `#${item.hash}` : ""}`}
                      className="text-fg-2 underline decoration-white/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
                    >
                      {fill(linkTo, { os: systemName[page] })}
                    </a>
                  ))}
                </span>
              )}
            </p>
          </details>
        ))}
      </div>
    </SplitSection>
  );
}
