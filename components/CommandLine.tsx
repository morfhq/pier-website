"use client";

import { CheckIcon } from "./icons";
import { useCopy } from "./useCopy";

type CommandLineProps = { code: string; copyLabel: string; copiedLabel: string };

export function CommandLine({ code, copyLabel, copiedLabel }: CommandLineProps) {
  const { copied, copy } = useCopy();
  return (
    <div className="mt-4 flex items-center gap-2 rounded-md border border-line-10 bg-ink pl-4">
      <code className="min-w-0 flex-1 scrollbar-none overflow-x-auto py-3.5 font-mono text-[13px] whitespace-nowrap text-fg-soft">
        <span aria-hidden="true" className="text-coral select-none">
          ${" "}
        </span>
        {code}
      </code>
      <button
        type="button"
        onClick={() => copy(code)}
        aria-label={copied ? copiedLabel : copyLabel}
        className="mr-1.5 flex size-9 shrink-0 items-center justify-center rounded-sm text-fg-3 transition-colors hover:bg-white/8 hover:text-fg"
      >
        {copied ? (
          <CheckIcon size={15} />
        ) : (
          <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
            <path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" />
          </svg>
        )}
      </button>
    </div>
  );
}
