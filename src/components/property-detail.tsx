import { useEffect, useRef, useState, type ReactNode } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { AnimatePresence, m } from "motion/react"
import { Check, Link2, X } from "lucide-react"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { HeartButton } from "@/components/heart-button"
import { WhatsAppIcon } from "@/components/icons"
import { SafeImage } from "@/components/safe-image"
import { mapsLink, typeLine, whatsappLink, type Property } from "@/data/properties"
import { backdropMotion, panelIn, reveal, revealStagger, sharedSpring, sheetRevealStagger } from "@/lib/motion-configs"
import { cn, formatMXN } from "@/lib/utils"

interface PropertyDetailProps {
  property: Property | null
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Foto del carrusel de la tarjeta; el héroe abre en la misma. */
  photoIndex: number
  onPhotoIndexChange: (index: number) => void
  /** Abrir y deslizar hasta la sección de ubicación */
  scrollToMap: boolean
  /** Distancia formateada desde el usuario / punto de referencia */
  distance?: string
  distanceFrom?: string
  isDesktop: boolean
  isFavorite: boolean
  onToggleFavorite: () => void
}

/** Máximo 3 oraciones de la descripción. */
function shortDescription(p: Property) {
  const sentences = p.description.join(" ").match(/[^.!?]+[.!?]+/g) ?? [p.description.join(" ")]
  return sentences.slice(0, 3).join("").trim()
}

function CopyLink({ property }: { property: Property }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    const url = new URL(window.location.href)
    url.searchParams.set("espacio", property.id)
    try {
      await navigator.clipboard.writeText(url.toString())
    } catch {
      /* sin permiso de portapapeles */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copiar enlace"
      title={copied ? "Enlace copiado" : "Copiar enlace"}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#222222] shadow-sm transition-colors hover:bg-white"
    >
      {copied ? <Check className="h-4 w-4" strokeWidth={2.2} /> : <Link2 className="h-4 w-4" strokeWidth={2} />}
    </button>
  )
}

interface GalleryProps {
  property: Property
  startIndex: number
  onIndexChange: (i: number) => void
  isFavorite: boolean
  onToggleFavorite: () => void
  onClose?: () => void
  /** Solo escritorio: la foto viaja desde la tarjeta. */
  shared?: boolean
}

function Gallery({ property, startIndex, onIndexChange, isFavorite, onToggleFavorite, onClose, shared }: GalleryProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [index, setIndex] = useState(startIndex)
  useEffect(() => {
    if (!api) return
    const onSelect = () => {
      setIndex(api.selectedScrollSnap())
      onIndexChange(api.selectedScrollSnap())
    }
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api, onIndexChange])

  const carousel = (
    <Carousel setApi={setApi} opts={{ startIndex, duration: 25, dragFree: false }}>
      <CarouselContent>
        {property.photos.map((src, i) => (
          <CarouselItem key={src}>
            <AspectRatio ratio={shared ? 16 / 9 : 4 / 3}>
              <SafeImage src={src} alt={`${property.title} — foto ${i + 1}`} eager={i === startIndex} />
            </AspectRatio>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )

  return (
    <div className="relative" data-vaul-no-drag>
      {shared ? (
        <m.div layoutId={`photo-${property.id}`} transition={sharedSpring} style={{ borderRadius: 14 }} className="overflow-hidden">
          {carousel}
        </m.div>
      ) : (
        <div className="overflow-hidden rounded-[14px]">{carousel}</div>
      )}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.2, delay: 0.18 } }}
        exit={{ opacity: 0, transition: { duration: 0.08 } }}
        className="pointer-events-none absolute inset-0 [&>*]:pointer-events-auto"
      >
      <div className="absolute inset-x-3 top-3 flex items-center justify-between">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-white"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-2">
          <CopyLink property={property} />
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm">
            <HeartButton active={isFavorite} onToggle={onToggleFavorite} className="h-9 w-9" />
          </span>
        </div>
      </div>
      <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white">
        {index + 1} / {property.photos.length}
      </span>
      </m.div>
    </div>
  )
}

function Reveal({ i, base, step, className, children }: { i: number; base: number; step: number; className?: string; children: ReactNode }) {
  return (
    <m.div {...reveal(i, base, step)} className={className}>
      {children}
    </m.div>
  )
}

function LocationMap({ property, ready, distance, distanceFrom }: { property: Property; ready: boolean; distance?: string; distanceFrom?: string }) {
  const [loaded, setLoaded] = useState(false)
  const { lat, lng } = property.location
  return (
    <div className="mt-3">
      <div className="img-fallback relative aspect-video overflow-hidden rounded-[14px]" data-vaul-no-drag>
        {ready && (
          <iframe
            title={`Mapa de ${property.title}`}
            src={`https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setLoaded(true)}
            className={cn("absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ease-out", loaded ? "opacity-100" : "opacity-0")}
          />
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <a
          href={mapsLink(property)}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#F3F3F3] px-4 py-2 font-medium text-[#222222] transition-colors hover:bg-[#EAEAEA]"
        >
          Abrir en Google Maps
        </a>
        {distance && (
          <span className="ml-auto whitespace-nowrap text-right text-[#717171]">
            {`A ${distance.replace(/^a /, "")} de ${distanceFrom ?? "ti"}`}
          </span>
        )}
      </div>
    </div>
  )
}

interface BodyProps {
  property: Property
  Title: typeof DialogPrimitive.Title
  Description: typeof DialogPrimitive.Description
  base: number
  step: number
  mapReady: boolean
  distance?: string
  distanceFrom?: string
  locationRef: React.RefObject<HTMLDivElement>
}

function Body({ property, Title, Description, base, step, mapReady, distance, distanceFrom, locationRef }: BodyProps) {
  return (
    <div className="space-y-8 pb-8 pt-6">
      <Reveal i={0} base={base} step={step}>
        <Title className="text-2xl font-semibold leading-tight tracking-[-0.02em]">{property.title}</Title>
        <Description className="mt-1 text-[15px] text-[#717171]">{typeLine(property)}</Description>
        <p className="mt-4 text-[15px] leading-relaxed text-[#222222]">{shortDescription(property)}</p>
      </Reveal>

      <Reveal i={1} base={base} step={step}>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
          {property.amenities.slice(0, 6).map((a) => (
            <li key={a.key}>{a.label}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal i={2} base={base} step={step}>
        <div ref={locationRef} className="scroll-mt-4" />
        <h3 className="text-base font-semibold">Ubicación</h3>
        <LocationMap property={property} ready={mapReady} distance={distance} distanceFrom={distanceFrom} />
        <ul className="mt-5 space-y-2 text-[15px]">
          {property.nearby.slice(0, 3).map((n) => (
            <li key={n.place} className="flex justify-between gap-4">
              <span>{n.place}</span>
              <span className="text-[#717171]">{n.time}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal i={3} base={base} step={step}>
        <dl className="space-y-2 rounded-2xl bg-[#F7F7F7] p-5 text-[15px]">
          <div className="flex justify-between gap-4">
            <dt className="text-[#717171]">Renta mensual</dt>
            <dd className="font-semibold">{formatMXN(property.price)} MXN</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#717171]">Depósito</dt>
            <dd>{formatMXN(property.deposit)} MXN</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#717171]">Incluye</dt>
            <dd className="text-right">{property.includedServices.length ? property.includedServices.join(", ") : "Mantenimiento"}</dd>
          </div>
        </dl>
      </Reveal>
    </div>
  )
}

function Cta({ property, className }: { property: Property; className?: string }) {
  return (
    <div className={cn(className)}>
      <a
        href={whatsappLink(property)}
        target="_blank"
        rel="noreferrer"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[15px] font-semibold text-white transition-[background-color,transform] hover:bg-primary-hover active:scale-[0.99]"
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" />
        Agendar visita por WhatsApp
      </a>
    </div>
  )
}

export function PropertyDetail({
  property,
  open,
  onOpenChange,
  photoIndex,
  onPhotoIndexChange,
  scrollToMap,
  distance,
  distanceFrom,
  isDesktop,
  isFavorite,
  onToggleFavorite,
}: PropertyDetailProps) {
  const [mapReady, setMapReady] = useState(false)
  const locationRef = useRef<HTMLDivElement>(null)
  const propertyId = property?.id

  // El mapa se monta cuando el detalle ya terminó de abrirse (no estorba al morph / al sheet)
  useEffect(() => {
    if (!open) {
      setMapReady(false)
      return
    }
    const t = setTimeout(() => setMapReady(true), isDesktop ? 650 : 750)
    const s = scrollToMap ? setTimeout(() => locationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), isDesktop ? 700 : 800) : undefined
    return () => {
      clearTimeout(t)
      if (s) clearTimeout(s)
    }
  }, [open, propertyId, isDesktop, scrollToMap])

  if (!property) return null

  const mapProps = { mapReady, distance, distanceFrom, locationRef }

  if (isDesktop) {
    return (
      <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <AnimatePresence>
          {open && (
            <DialogPrimitive.Portal forceMount key="detail">
              <DialogPrimitive.Overlay forceMount asChild>
                <m.div {...backdropMotion} className="fixed inset-0 z-50 bg-black/40" />
              </DialogPrimitive.Overlay>
              <DialogPrimitive.Content
                forceMount
                aria-describedby={undefined}
                className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-6 outline-none"
              >
                <div className="pointer-events-auto relative flex max-h-[92vh] w-full max-w-[720px] flex-col">
                  {/* Fondo del panel: aparece y sube; la foto viaja por separado */}
                  <m.div {...panelIn} className="absolute inset-0 rounded-2xl bg-white shadow-float" />
                  <div className="relative p-6 pb-0">
                    <Gallery
                      shared
                      property={property}
                      startIndex={photoIndex}
                      onIndexChange={onPhotoIndexChange}
                      isFavorite={isFavorite}
                      onToggleFavorite={onToggleFavorite}
                      onClose={() => onOpenChange(false)}
                    />
                  </div>
                  <m.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    className="relative min-h-0 flex-1 overflow-y-auto px-6"
                  >
                    <Body
                      property={property}
                      Title={DialogPrimitive.Title}
                      Description={DialogPrimitive.Description}
                      base={0.12}
                      step={revealStagger}
                      {...mapProps}
                    />
                  </m.div>
                  <m.div
                    {...reveal(4, 0.12, revealStagger)}
                    exit={{ opacity: 0, transition: { duration: 0.08 } }}
                    className="relative border-t border-hairline px-6 py-4"
                  >
                    <Cta property={property} />
                  </m.div>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          )}
        </AnimatePresence>
      </DialogPrimitive.Root>
    )
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-[94dvh]">
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="px-4 pt-3">
            <Gallery
              property={property}
              startIndex={photoIndex}
              onIndexChange={onPhotoIndexChange}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
          <div className="px-6">
            <Body
              property={property}
              Title={DrawerTitle as typeof DialogPrimitive.Title}
              Description={DrawerDescription as typeof DialogPrimitive.Description}
              base={0.2}
              step={sheetRevealStagger}
              {...mapProps}
            />
          </div>
        </div>
        <Cta property={property} className="border-t border-hairline px-6 py-3 pb-safe" />
      </DrawerContent>
    </Drawer>
  )
}
