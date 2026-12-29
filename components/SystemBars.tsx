import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import type { OS } from "@/lib/os";
import { Clock } from "./DockDemo/Clock";
import { apps } from "./DockDemo/data";
import { BatteryIcon, VolumeIcon, WifiIcon, WindowsIcon } from "./icons";
import { MediaTile } from "./widgets/MediaTile";
import { UsageTile } from "./widgets/UsageTile";
import { WeatherTile } from "./widgets/WeatherTile";

function AppIcons({ size }: { size: string }) {
  return apps.map((a) => (
    <Image
      key={a.id}
      src={a.icon}
      alt=""
      width={44}
      height={44}
      loading="eager"
      className={`${size} shadow-app-icon`}
    />
  ));
}

type NativeBarProps = {
  demo: Dictionary["demo"];
  /** Para molduras estreitas: só os apps. */
  compact?: boolean;
};

function Taskbar({ demo, compact }: NativeBarProps) {
  return (
    <div className="flex h-14 w-full items-center border-t border-line-10 bg-graphite px-4">
      <span className="flex-1" />
      <span className="flex items-center gap-4">
        <WindowsIcon size={22} className="text-blue" />
        <AppIcons size="size-7 rounded-[6px]" />
      </span>
      <span className="flex flex-1 items-center justify-end gap-2.5 text-fg-2">
        <span className={compact ? "hidden" : "hidden items-center gap-2.5 sm:flex"}>
          <WifiIcon size={15} />
          <VolumeIcon level={60} size={15} />
          <BatteryIcon size={15} />
          <Clock t={demo} />
        </span>
      </span>
    </div>
  );
}

function MacDock() {
  return (
    <div className="mx-auto mb-2 flex h-[68px] w-fit items-center gap-2.5 rounded-3xl border border-line-16 bg-white/14 px-3">
      <AppIcons size="size-12 rounded-[12px]" />
    </div>
  );
}

function GnomeDash() {
  return (
    <div className="mx-auto mb-3 flex h-[72px] w-fit items-center gap-3 rounded-3xl bg-graphite px-4">
      <AppIcons size="size-11 rounded-[11px]" />
      <span className="grid size-11 grid-cols-3 place-content-center gap-1.5">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-fg-2" />
        ))}
      </span>
    </div>
  );
}

/** A barra de cada sistema, simplificada: a de tarefas, o Dock ou o Dash. */
export function NativeBar({ os, ...props }: NativeBarProps & { os: OS }) {
  if (os === "win") return <Taskbar {...props} />;
  return os === "mac" ? <MacDock /> : <GnomeDash />;
}

/** A dock do Pier parada, com os widgets reais. */
export function PierBar({ t, compact = false }: { t: Dictionary; compact?: boolean }) {
  const icons = compact
    ? "size-9 rounded-[9px]"
    : "size-10 rounded-[10px] sm:size-11 sm:rounded-[11px]";
  return (
    <div className="flex h-[68px] items-center gap-2 rounded-xl px-2.5 whitespace-nowrap glass-dock">
      <AppIcons size={icons} />
      {compact ? (
        <>
          <span className="ml-1 h-7 w-px bg-white/12" />
          <Clock t={t.demo} />
        </>
      ) : (
        <>
          <span className="mx-1 hidden h-7 w-px bg-white/12 sm:block" />
          <span className="hidden sm:block">
            <MediaTile />
          </span>
          <span className="hidden md:block">
            <WeatherTile copy={t.widgets.weather} />
          </span>
          <span className="hidden lg:block">
            <UsageTile />
          </span>
          <span className="hidden lg:block">
            <Clock t={t.demo} />
          </span>
        </>
      )}
    </div>
  );
}
