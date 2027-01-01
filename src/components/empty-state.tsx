import { m } from "motion/react"

import { Button } from "@/components/ui/button"
import { fadeTransition } from "@/lib/motion-configs"

export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={fadeTransition}
      className="mx-auto flex max-w-md flex-col items-center py-20 text-center"
    >
      <svg viewBox="0 0 64 64" className="h-14 w-14 text-[#DDDDDD]" aria-hidden="true">
        <path
          d="M32 8 10 24.5V54a2 2 0 0 0 2 2h14V40h12v16h14a2 2 0 0 0 2-2V24.5L32 8Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <h2 className="mt-6 text-[22px] font-semibold tracking-[-0.02em]">No encontramos espacios con esos filtros</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[#717171]">
        Prueba con otra zona o quita algún filtro. Y si buscas algo muy específico, escríbenos: a veces tenemos
        espacios por liberarse que todavía no aparecen aquí.
      </p>
      <Button variant="outline" className="mt-7" onClick={onReset}>
        Quitar todos los filtros
      </Button>
    </m.div>
  )
}
