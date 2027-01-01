import { useRef } from "react"
import { m } from "motion/react"

import { burstAngles, easeOutQuint, heartAdd, heartRemove } from "@/lib/motion-configs"
import { cn } from "@/lib/utils"

interface HeartButtonProps {
  active: boolean
  onToggle: () => void
  className?: string
  label?: string
}

export function HeartButton({ active, onToggle, className, label }: HeartButtonProps) {
  // Sube cuando se agrega, para remontar la ráfaga de partículas.
  const burst = useRef(0)
  const prev = useRef(active)
  if (active && !prev.current) burst.current += 1
  prev.current = active

  return (
    <m.button
      type="button"
      whileTap={{ scale: 0.88 }}
      aria-pressed={active}
      aria-label={active ? "Quitar de favoritos" : label ?? "Guardar en favoritos"}
      onClick={(e) => {
        e.stopPropagation()
        onToggle()
      }}
      className={cn("group/heart relative flex h-9 w-9 items-center justify-center", className)}
    >
      {burst.current > 0 && active && (
        <span key={burst.current} className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          {burstAngles.map((deg) => {
            const r = (deg * Math.PI) / 180
            return (
              <m.span
                key={deg}
                className="absolute h-1 w-1 rounded-full bg-primary"
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                animate={{ x: Math.cos(r) * 15, y: Math.sin(r) * 15, opacity: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: easeOutQuint }}
              />
            )
          })}
        </span>
      )}
      <m.svg
        initial={false}
        animate={active ? heartAdd : heartRemove}
        transition={{ duration: 0.3, ease: "easeOut" }}
        viewBox="0 0 32 32"
        className={cn("h-6 w-6 transition-colors duration-200", active ? "fill-primary" : "fill-black/50")}
        stroke="white"
        strokeWidth={2.2}
        aria-hidden="true"
      >
        <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z" />
      </m.svg>
    </m.button>
  )
}
