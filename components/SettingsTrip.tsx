import { AppleIcon, LinuxIcon, WindowsIcon } from "./icons";

const stops = [AppleIcon, WindowsIcon, LinuxIcon];

/** O arquivo de configurações indo de um sistema ao outro (trip em globals.css). */
export function SettingsTrip() {
  return (
    <div aria-hidden="true" className="relative mt-auto pt-12">
      <div className="absolute inset-x-6 top-[70px] h-px bg-line-16" />
      <div className="relative flex justify-between">
        {stops.map((Icon, i) => (
          <span
            key={i}
            className="flex size-11 items-center justify-center rounded-full border border-line-16 bg-graphite text-fg-2"
          >
            <Icon size={19} />
          </span>
        ))}
      </div>
      <div className="trip-track absolute inset-x-0 top-1">
        <span className="block w-[92px] trip rounded-sm bg-fg py-1 text-center font-mono text-[11px] text-fg-inverse">
          config.json
        </span>
      </div>
    </div>
  );
}
