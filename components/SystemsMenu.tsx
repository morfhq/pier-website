import type { Dictionary, Locale } from "@/lib/i18n";
import { pageOs, pagePath, platformPages, systemName, type PageId } from "@/lib/pages";
import { osIcon } from "./icons";

type SystemsMenuProps = {
  t: Dictionary["nav"];
  notes: Dictionary["systems"]["notes"];
  locale: Locale;
  page: PageId;
  className: string;
};

/** Menu em popover nativo: abre, fecha com Esc e fecha ao clicar fora, sem JavaScript. */
export function SystemsMenu({ t, notes, locale, page, className }: SystemsMenuProps) {
  return (
    <>
      <button
        type="button"
        popoverTarget="systems-menu"
        className={`${className} gap-1.5 [anchor-name:--systems]`}
      >
        {t.systems}
        <svg
          aria-hidden="true"
          width="9"
          height="9"
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="m2 3.5 3 3 3-3" />
        </svg>
      </button>
      <div
        id="systems-menu"
        popover="auto"
        className="systems-menu w-[340px] rounded-[16px] p-1.5 text-fg glass-nav"
      >
        <ul className="m-0 list-none p-0">
          {platformPages.map((p) => {
            const Icon = osIcon[pageOs[p]];
            return (
              <li key={p}>
                <a
                  href={pagePath(locale, p)}
                  aria-current={p === page ? "page" : undefined}
                  className="flex gap-3.5 rounded-[11px] p-3 transition-colors hover:bg-white/8 aria-[current]:bg-white/6"
                >
                  <Icon size={18} className="mt-0.5 shrink-0 self-start" />
                  <span>
                    <span className="block text-sm font-medium">{systemName[p]}</span>
                    <span className="mt-0.5 block text-[13px] leading-[1.45] text-fg-3">
                      {notes[pageOs[p]]}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
