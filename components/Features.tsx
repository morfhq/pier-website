import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { ClawdIcon, ClawdWalker } from "./Clawd";
import { ContributionGrid } from "./ContributionGrid";
import { apps } from "./DockDemo/data";
import { BatteryIcon, VolumeIcon, WifiIcon } from "./icons";
import { PokemonTile, PokemonWalker } from "./PokemonBuddy";
import { SettingsTrip } from "./SettingsTrip";
import { ShortcutsContent } from "./ShortcutsList";

const cardBody = "relative m-0 text-[15px] leading-[1.55] text-fg-2";

type FeatureCardProps = {
  id: string;
  title: string;
  className: string;
  /** Sem corte: para enfeites que passam da borda, como o Clawd andando em cima do card. */
  clip?: boolean;
  children: React.ReactNode;
};

function FeatureCard({ id, title, className, clip = true, children }: FeatureCardProps) {
  const titleId = `feature-${id}`;
  return (
    <article
      className={`group spot-card relative flex flex-col gap-3 ${clip ? "overflow-hidden" : ""} rounded-xl border border-line-8 bg-surface p-8 transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:[transform:translateY(-4px)] hover:border-line-16 hover:bg-surface-hover hover:shadow-card-hover ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(340px_circle_at_var(--px,50%)_var(--py,0%),var(--color-line-10),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <h3 id={titleId} className="relative m-0 text-[22px] font-semibold tracking-[-0.02em]">
        {title}
      </h3>
      {children}
    </article>
  );
}

export function Features({ t }: { t: Dictionary["features"] }) {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="border-t border-line-8 px-6 py-28"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
        <div className="flex max-w-[640px] reveal flex-col gap-3.5">
          <p className="m-0 text-[13px] font-semibold tracking-[0.08em] text-coral-soft uppercase">
            {t.eyebrow}
          </p>
          <h2
            id="features-title"
            className="m-0 text-[clamp(32px,4.4vw,52px)] leading-[1.04] font-bold tracking-[-0.045em]"
          >
            {t.title}
          </h2>
        </div>

        {/*
          O Clawd e o Pokémon do card de buddies sobem ~25px acima da borda. A partir do lg o card
          fica na 1ª linha, sob o título da seção; antes disso ele pode cair sob outro card, então
          as linhas ficam mais afastadas para eles não encostarem.
        */}
        <div className="flex flex-wrap gap-x-4 gap-y-8 lg:gap-y-4">
          <FeatureCard
            id="github"
            title={t.github.title}
            className="min-h-[300px] flex-[2_1_586px] reveal"
          >
            <p className={`${cardBody} max-w-[420px]`}>{t.github.body}</p>
            <ContributionGrid
              count={364}
              cell={11}
              gap={3}
              radius={2.5}
              sweep
              label={t.github.mapLabel}
              className="relative mt-auto transition-[filter] duration-500 group-hover:brightness-150 group-hover:saturate-150"
            />
          </FeatureCard>

          <FeatureCard
            id="claude"
            title={t.claude.title}
            clip={false}
            className="min-h-[300px] flex-[1_1_360px] reveal reveal-step-1"
          >
            <ClawdWalker
              size={32}
              sprite={24}
              className="top-0 right-[calc(50%+6px)] left-6 [--clawd-duration:7s] sm:[--clawd-duration:13s] lg:[--clawd-duration:23s]"
            />
            <PokemonWalker
              size={32}
              className="top-0 right-6 left-[calc(50%+6px)] [--clawd-duration:9s] sm:[--clawd-duration:17s] lg:[--clawd-duration:30s]"
            />
            <p className={`${cardBody} max-w-[460px]`}>{t.claude.body}</p>
            <div aria-hidden="true" className="relative mt-auto flex justify-center pt-12">
              <div className="dock-stage relative flex h-14 items-center gap-1 rounded-xl px-2 glass-dock sm:h-16">
                {apps.map((a, i) => (
                  <span
                    key={a.id}
                    className="flex h-12 w-10 dock-pop flex-col items-center justify-center gap-1 sm:h-14 sm:w-12"
                  >
                    <Image
                      src={a.icon}
                      alt=""
                      width={44}
                      height={44}
                      className="size-9 rounded-[9px] shadow-app-icon sm:size-11 sm:rounded-[11px]"
                    />
                    <span
                      className={`h-1 rounded-[2px] ${i === 0 ? "w-3.5 bg-coral" : "w-1 bg-white/55"}`}
                    />
                  </span>
                ))}
                <span className="mx-1.5 h-7 w-px shrink-0 bg-white/12" />
                <span className="relative flex size-10 items-center justify-center rounded-[10px] bg-white/6 text-clawd sm:size-11">
                  <ClawdIcon size={18} className="clawd-wobble" />
                  <span className="absolute right-1 bottom-1 size-[5px] animate-pulse rounded-full bg-clawd" />
                </span>
                <PokemonTile />
                <span className="hidden items-center gap-2.5 px-2.5 text-fg xl:flex">
                  <WifiIcon size={17} />
                  <VolumeIcon level={60} size={17} />
                  <BatteryIcon size={17} />
                </span>
                <ClawdWalker
                  size={26}
                  sprite={18}
                  className="top-0 right-[calc(50%+4px)] left-2.5 [--clawd-duration:5s] sm:[--clawd-duration:7.5s]"
                />
                <PokemonWalker
                  size={26}
                  className="top-0 right-2.5 left-[calc(50%+4px)] [--clawd-duration:6.5s] sm:[--clawd-duration:10s]"
                />
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            id="glass"
            title={t.glass.title}
            className="scroll-drift min-h-[280px] flex-[1_1_300px] reveal"
          >
            <div
              aria-hidden="true"
              className="absolute -right-[60px] -bottom-20 size-[260px] [translate:calc(var(--drift,0)*70px)_calc(var(--drift,0)*50px)] rounded-full bg-wall-blue opacity-90 blur-[60px] transition-[transform] duration-700 ease-out group-hover:[transform:translate(-90px,-30px)]"
            />
            <div
              aria-hidden="true"
              className="absolute right-20 -bottom-10 size-[200px] [translate:calc(var(--drift,0)*-90px)_calc(var(--drift,0)*40px)] rounded-full bg-wall-rose opacity-90 blur-[50px] transition-[transform] duration-700 ease-out group-hover:[transform:translate(110px,-20px)]"
            />
            <p className={cardBody}>{t.glass.body}</p>
            <div
              aria-hidden="true"
              className="relative mt-auto h-14 rounded-[16px] border border-line-18 bg-glass/40 shadow-glass-sample backdrop-blur-[24px] backdrop-saturate-[1.8] transition-transform duration-500 group-hover:[transform:translateY(-6px)]"
            />
          </FeatureCard>

          <FeatureCard
            id="shortcuts"
            title={t.shortcuts.title}
            className="min-h-[280px] flex-[1_1_300px] reveal reveal-step-1"
          >
            <ShortcutsContent body={t.shortcuts.body} bodyClassName={cardBody} />
          </FeatureCard>

          <FeatureCard
            id="platforms"
            title={t.platforms.title}
            className="min-h-[280px] flex-[1_1_300px] reveal reveal-step-2"
          >
            <p className={cardBody}>{t.platforms.body}</p>
            <SettingsTrip />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
