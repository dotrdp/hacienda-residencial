import { Heart } from "lucide-react"

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { HeartButton } from "@/components/heart-button"
import { SafeImage } from "@/components/safe-image"
import { typeLine, type Property } from "@/data/properties"
import { formatMXN } from "@/lib/utils"

interface FavoritesPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  isDesktop: boolean
  items: Property[]
  onSelect: (p: Property) => void
  onRemove: (id: string) => void
}

export function FavoritesPanel({ open, onOpenChange, isDesktop, items, onSelect, onRemove }: FavoritesPanelProps) {
  const title = "Favoritos"
  const description =
    items.length > 0
      ? `${items.length} ${items.length === 1 ? "espacio guardado" : "espacios guardados"} en este dispositivo`
      : "Aquí aparecerán los espacios que guardes"

  const body = (
    <div className="px-6 pb-8">
      {items.length === 0 ? (
        <div className="flex flex-col items-center py-12 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F7F7]">
            <Heart className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <p className="mt-5 text-lg font-semibold">Aún no guardas ningún espacio</p>
          <p className="mt-1.5 max-w-[300px] text-[15px] text-[#717171]">
            Toca el corazón en cualquier departamento u oficina para tenerlo a la mano y compararlo después.
          </p>
          <Button variant="default" className="mt-6" onClick={() => onOpenChange(false)}>
            Explorar espacios
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-hairline">
          {items.map((p) => (
            <li key={p.id} className="flex items-center gap-4 py-4">
              <button
                type="button"
                onClick={() => onSelect(p)}
                className="flex min-w-0 flex-1 items-center gap-4 text-left"
              >
                <div className="h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[12px]">
                  <SafeImage src={p.photos[0]} alt={p.title} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-[15px] font-medium">{p.title}</p>
                  <p className="line-clamp-1 text-sm text-[#717171]">{typeLine(p)}</p>
                  <p className="mt-0.5 text-sm">
                    <span className="font-semibold">{formatMXN(p.price)}</span> MXN / mes
                  </p>
                </div>
              </button>
              <HeartButton active onToggle={() => onRemove(p.id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[85vh] max-w-[520px] gap-0 overflow-y-auto p-0">
          <div className="border-b border-hairline px-6 py-5 text-center">
            <DialogTitle className="text-base font-semibold">{title}</DialogTitle>
          </div>
          <DialogDescription className="px-6 pb-1 pt-5 text-sm">{description}</DialogDescription>
          {body}
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[85dvh]">
        <div className="overflow-y-auto">
          <div className="px-6 pb-2 pt-5">
            <DrawerTitle className="text-[22px] font-semibold tracking-[-0.02em]">{title}</DrawerTitle>
            <DrawerDescription className="mt-1">{description}</DrawerDescription>
          </div>
          {body}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
