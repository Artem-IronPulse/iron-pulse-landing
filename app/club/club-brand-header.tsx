import { PulseMark } from "@/components/pulse-mark";

export function ClubBrandHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070708]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-2.5 px-5 sm:px-6 lg:px-8">
        <PulseMark className="size-9 shrink-0 drop-shadow-[0_0_10px_rgba(61,255,138,0.45)]" />
        <div className="min-w-0 leading-tight">
          <p className="truncate font-heading text-[13px] tracking-tight text-white sm:text-[15px]">
            Железный Пульс
          </p>
          <p className="truncate text-[11px] text-zinc-500 sm:text-xs">Артём Ходжоян</p>
        </div>
      </div>
    </header>
  );
}
