import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { reviews } from "@/lib/reviews";
import { SplitSection } from "./TwoTone";

export function Reviews({ t, locale }: { t: Dictionary["reviews"]; locale: Locale }) {
  return (
    <SplitSection id="reviews" t={t.title}>
      <div>
        <ul className="m-0 flex list-none flex-col gap-12 p-0">
          {reviews.map(({ login, avatar, text }) => (
            <li key={login} className="row-light">
              <figure className="m-0">
                <blockquote className="m-0 text-[clamp(21px,2.4vw,28px)] leading-[1.35] font-medium tracking-[-0.02em] text-balance">
                  {text[locale]}
                </blockquote>
                <figcaption className="mt-5">
                  <a
                    href={`https://github.com/${login}`}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-3 text-[15px] text-fg-3 transition-colors hover:text-fg"
                  >
                    <Image
                      src={avatar}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8 rounded-full"
                    />
                    @{login}
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-12 text-[13px] text-fg-4">{t.source}</p>
      </div>
    </SplitSection>
  );
}
