import type { Dictionary } from "@/lib/i18n";
import type { OS } from "@/lib/os";
import { StageAutoSwap } from "./StageAutoSwap";
import { SunDots } from "./SunDots";
import { NativeBar, PierBar } from "./SystemBars";

type PlatformStageProps = { os: OS; t: Dictionary };

const optionClass =
  "relative flex h-8 cursor-pointer items-center rounded-[9px] px-3.5 text-[13px] font-medium text-fg-3 transition-colors hover:text-fg has-checked:bg-white/14 has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-coral-soft";

/**
 * A base de uma tela em que a barra do sistema dá lugar à dock. A troca roda uma vez,
 * quando ela aparece na tela, e depois responde ao seletor (bar-native e bar-pier em globals.css).
 */
export function PlatformStage({ os, t }: PlatformStageProps) {
  const copy = t.platforms[os];
  return (
    <figure className="bar-stage mx-auto mt-[clamp(28px,5vh,56px)] flex w-full max-w-[1100px] flex-col items-center">
      <fieldset className="m-0 mb-5 flex rounded-md border border-line-8 bg-white/4 p-1">
        <legend className="sr-only">{t.platformPage.stageLabel}</legend>
        <label className={optionClass}>
          <input
            type="radio"
            name="bar"
            value="native"
            defaultChecked
            className="absolute inset-0 opacity-0"
          />
          {copy.nativeBar}
        </label>
        <label className={optionClass}>
          <input type="radio" name="bar" value="pier" className="absolute inset-0 opacity-0" />
          {t.platformPage.withPier}
        </label>
      </fieldset>

      {/* Só a base da tela: o topo da moldura se perde no fundo da página. */}
      <div
        aria-hidden="true"
        className="relative h-[clamp(240px,34vw,380px)] w-full [mask-image:linear-gradient(transparent,black_45%)]"
      >
        <div className="absolute inset-x-0 -top-10 bottom-0 rounded-3xl border border-line-14 bg-page p-2">
          <div className="relative h-full overflow-hidden rounded-[17px] border border-line-8 stage-wall">
            <div className="absolute inset-0 sun-rise">
              <SunDots />
            </div>
            <StageAutoSwap />
            <div className="absolute inset-x-0 bottom-0 bar-native">
              <NativeBar os={os} demo={t.demo} />
            </div>
            <div className="absolute inset-x-0 bottom-5 flex bar-pier justify-center">
              <PierBar t={t} />
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 max-w-[60ch] text-center text-[13px] leading-[1.6] text-balance text-fg-4">
        {copy.stageCaption}
      </figcaption>
    </figure>
  );
}
