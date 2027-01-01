import { forwardRef, useEffect, useState } from "react"
import { MapPin } from "lucide-react"
import { m } from "motion/react"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { HeartButton } from "@/components/heart-button"
import { SafeImage } from "@/components/safe-image"
import { typeLine, type Property } from "@/data/properties"
import { cardEnter, cardExit, cardHidden, cardShown, sharedSpring } from "@/lib/motion-configs"
import { cn, formatMXN } from "@/lib/utils"

interface ListingCardProps {
  property: Property
  index: number
  isFavorite: boolean
  /** El detalle de esta tarjeta está abierto: se oculta lo que no debe viajar con la foto. */
  isSelected: boolean
  /** Foto que el detalle muestra ahora; mantiene el carrusel alineado al cerrar. */
  syncIndex?: number
  onToggleFavorite: () => void
  /** Distancia ya formateada ("a 2.4 km") cuando se conoce la ubicación del usuario */
  distance?: string
  onOpen: (photoIndex: number, toMap?: boolean) => void
  priority?: boolean
}

export const ListingCard = forwardRef<HTMLElement, ListingCardProps>(function ListingCard(
  { property: p, index, isFavorite, isSelected, syncIndex, onToggleFavorite, onOpen, distance, priority },
  ref
) {
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    if (api && syncIndex !== undefined && api.selectedScrollSnap() !== syncIndex) api.scrollTo(syncIndex, true)
  }, [api, syncIndex])

  const open = () => onOpen(api?.selectedScrollSnap() ?? 0)
  const openMap = () => onOpen(api?.selectedScrollSnap() ?? 0, true)

  return (
    <m.article
      ref={ref}
      layout="position"
      initial={cardHidden}
      animate={{ ...cardShown, transition: cardEnter(index) }}
      exit={{ ...cardHidden, transition: cardExit }}
      whileTap={{ scale: 0.985 }}
      className="group cursor-pointer"
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter") open()
      }}
      tabIndex={0}
      aria-label={`${p.title}, ${p.neighborhood}`}
    >
      <div className="relative">
        <m.div
          layoutId={`photo-${p.id}`}
          transition={sharedSpring}
          style={{ borderRadius: 14 }}
          className="relative overflow-hidden"
        >
          <Carousel opts={{ loop: false, align: "start", duration: 25, dragFree: false }} setApi={setApi}>
            <div className="transition-transform [transition-duration:500ms] [transition-timing-function:cubic-bezier(0.25,1,0.5,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]">
              <CarouselContent>
                {p.photos.map((src, i) => (
                  <CarouselItem key={src}>
                    <AspectRatio ratio={1}>
                      <SafeImage src={src} alt={`${p.title} — foto ${i + 1}`} eager={priority && i === 0} />
                    </AspectRatio>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </div>
            <div className={cn("transition-opacity duration-150", isSelected && "opacity-0")}>
              <CarouselPrevious className="hidden -translate-x-1 opacity-0 transition-[opacity,transform] duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 md:flex" />
              <CarouselNext className="hidden translate-x-1 opacity-0 transition-[opacity,transform] duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 md:flex" />
              <CarouselDots />
            </div>
          </Carousel>
        </m.div>
        <m.button
          type="button"
          whileTap={{ scale: 0.88 }}
          aria-label="Ver ubicación en el mapa"
          title="Ver ubicación en el mapa"
          onClick={(e) => {
            e.stopPropagation()
            openMap()
          }}
          className="absolute bottom-2 left-2 flex h-9 w-9 items-center justify-center"
        >
          <MapPin className="h-[22px] w-[22px] fill-black/50 stroke-white" strokeWidth={2} aria-hidden="true" />
        </m.button>
        <HeartButton active={isFavorite} onToggle={onToggleFavorite} className="absolute right-2 top-2" />
      </div>

      <div className="mt-3 space-y-0.5">
        <h2 className="line-clamp-1 text-[15px] font-medium text-[#222222]">{p.title}</h2>
        <p className="line-clamp-1 text-sm text-[#717171]">{typeLine(p, distance)}</p>
        <p className="pt-1 text-[15px] text-[#222222]">
          <span className="font-semibold">{formatMXN(p.price)}</span> MXN / mes
        </p>
      </div>
    </m.article>
  )
})
