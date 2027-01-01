import { cn } from "@/lib/utils"

/** Solo texto: "hacienda" + "residencial" un poco más abajo, sin ícono. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Hacienda Residencial" className={cn("inline-flex items-baseline whitespace-nowrap leading-none tracking-[-0.04em]", className)}>
      <span aria-hidden="true" className="inline-block font-bold text-[#222222]">
        hacienda
      </span>
      <span aria-hidden="true" className="ml-px inline-block translate-y-[0.12em] font-semibold text-primary">
        residencial
      </span>
    </span>
  )
}
