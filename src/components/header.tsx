import { AnimatePresence, m } from "motion/react"
import { Heart } from "lucide-react"
import NumberFlow from "@number-flow/react"

import { Wordmark } from "@/components/wordmark"
import { type Zone } from "@/data/properties"
import { badgeSpring, layoutSpring } from "@/lib/motion-configs"
import { cn } from "@/lib/utils"

export type ZoneFilter = Zone | "todas"

const zoneOptions: { value: ZoneFilter; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "centro", label: "Centro de Puebla" },
  { value: "cholula", label: "Cholula" },
]

interface HeaderProps {
  zone: ZoneFilter
  onZoneChange: (zone: ZoneFilter) => void
  favoritesCount: number
  onOpenFavorites: () => void
  onLogoClick: () => void
}

export function Header({ zone, onZoneChange, favoritesCount, onOpenFavorites, onLogoClick }: HeaderProps) {
  return (
    <div className="mx-auto grid max-w-[1760px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-5 pb-3 pt-4 md:grid-cols-[1fr_auto_1fr] md:px-10 md:py-5 xl:px-20">
      <button type="button" onClick={onLogoClick} className="justify-self-start" title="Inicio">
        <Wordmark className="text-[26px]" />
      </button>

      <nav
        aria-label="Zona"
        className="col-span-2 row-start-2 flex w-full rounded-full bg-[#F3F3F3] p-1 md:col-span-1 md:row-start-auto md:w-auto"
      >
        {zoneOptions.map((opt) => {
          const active = zone === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onZoneChange(opt.value)}
              aria-pressed={active}
              className={cn(
                "relative isolate flex-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] transition-colors duration-200 md:flex-none md:px-5 md:text-sm",
                active ? "font-semibold text-[#222222]" : "font-medium text-[#666666] hover:text-[#222222]"
              )}
            >
              {active && (
                <m.span
                  layoutId="zone-pill"
                  transition={layoutSpring}
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                />
              )}
              {opt.label}
            </button>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={onOpenFavorites}
        aria-label="Favoritos"
        className="relative flex h-10 w-10 items-center justify-center justify-self-end rounded-full transition-colors hover:bg-[#F3F3F3]"
      >
        <Heart className="h-[22px] w-[22px]" strokeWidth={1.8} />
        <AnimatePresence initial={false}>
          {favoritesCount > 0 && (
            <m.span
              key="count"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={badgeSpring}
              className="absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-white"
            >
              <NumberFlow value={favoritesCount} />
            </m.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}
