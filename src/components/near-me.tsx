import { LocateFixed } from "lucide-react"

import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover"
import { useMediaQuery } from "@/hooks/use-media-query"
import { REFERENCE_POINTS, type Origin } from "@/lib/geo"
import { cn } from "@/lib/utils"

interface NearMeProps {
  active: boolean
  pending: boolean
  onToggle: () => void
  pickerOpen: boolean
  onPickerOpenChange: (open: boolean) => void
  /** Explicación amable de por qué se muestra el selector */
  message: string
  onPick: (origin: Origin) => void
}

export function NearMe({ active, pending, onToggle, pickerOpen, onPickerOpenChange, message, onPick }: NearMeProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  const list = (
    <div>
      <p className="text-base font-semibold">¿Desde dónde buscas?</p>
      <p className="mt-1 text-sm text-[#717171]">{message}</p>
      <ul className="mt-4 grid grid-cols-1 gap-1">
        {REFERENCE_POINTS.map((pt) => (
          <li key={pt.id}>
            <button
              type="button"
              onClick={() => onPick({ lat: pt.lat, lng: pt.lng, label: pt.label })}
              className="w-full rounded-xl px-3 py-2.5 text-left text-[15px] transition-colors hover:bg-[#F3F3F3]"
            >
              {pt.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )

  const pill = (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      disabled={pending}
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
        active ? "bg-[#222222] text-white" : "bg-[#F3F3F3] text-[#222222] hover:bg-[#EAEAEA]"
      )}
    >
      <LocateFixed className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      {pending ? "Buscando…" : "Cerca de mí"}
    </button>
  )

  return (
    <>
      {isDesktop ? (
        <Popover open={pickerOpen} onOpenChange={onPickerOpenChange}>
          <PopoverAnchor asChild>{pill}</PopoverAnchor>
          <PopoverContent
            align="end"
            className="w-[290px] origin-[--radix-popover-content-transform-origin] p-5 data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in"
          >
            {list}
          </PopoverContent>
        </Popover>
      ) : (
        <>
          {pill}
          <Drawer open={pickerOpen} onOpenChange={onPickerOpenChange}>
            <DrawerContent>
              <div className="px-6 pb-8 pt-5">
                <DrawerTitle className="sr-only">¿Desde dónde buscas?</DrawerTitle>
                <DrawerDescription className="sr-only">{message}</DrawerDescription>
                {list}
              </div>
            </DrawerContent>
          </Drawer>
        </>
      )}
    </>
  )
}
