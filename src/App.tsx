import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react"

import { AnimatePresence, m } from "motion/react"

import { CategoryBar, type CategoryFilter, type ExtraFilters, type SortOption } from "@/components/category-bar"
import { EmptyState } from "@/components/empty-state"
import { FavoritesPanel } from "@/components/favorites-panel"
import { Header, type ZoneFilter } from "@/components/header"
import { ListingCard } from "@/components/listing-card"
import { FaqSection } from "@/components/faq-section"
import { SiteFooter } from "@/components/site-footer"
import { properties, type Property } from "@/data/properties"
import { useFavorites } from "@/hooks/use-favorites"
import { useMediaQuery } from "@/hooks/use-media-query"
import NumberFlow from "@number-flow/react"
import { fadeTransition } from "@/lib/motion-configs"
import { NearMe } from "@/components/near-me"
import { formatDistance, haversineKm, loadOrigin, locateUser, saveOrigin, type Origin } from "@/lib/geo"

const PropertyDetail = lazy(() => import("@/components/property-detail").then((m) => ({ default: m.PropertyDetail })))

const zoneParam: Record<string, ZoneFilter> = { centro: "centro", cholula: "cholula" }
const typeParam: Record<string, CategoryFilter> = { departamentos: "departamento", oficinas: "oficina" }

function readUrlFilters() {
  const q = new URLSearchParams(window.location.search)
  return { zone: zoneParam[q.get("zona") ?? ""] ?? "todas", category: typeParam[q.get("tipo") ?? ""] ?? "todo" }
}

const noExtras: ExtraFilters = { parking: false, invoice: false }

function headline(count: number, category: CategoryFilter, zone: ZoneFilter) {
  const noun =
    category === "departamento"
      ? count === 1 ? "departamento" : "departamentos"
      : category === "oficina"
        ? count === 1 ? "oficina" : "oficinas"
        : count === 1 ? "espacio" : "espacios"
  const where = zone === "centro" ? "en el Centro de Puebla" : zone === "cholula" ? "en Cholula" : "en Puebla y Cholula"
  return { noun, where }
}

export default function App() {
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const { favorites, isFavorite, toggle } = useFavorites()

  const [zone, setZone] = useState<ZoneFilter>(() => readUrlFilters().zone)
  const [category, setCategory] = useState<CategoryFilter>(() => readUrlFilters().category)
  const [sort, setSort] = useState<SortOption>(() => (loadOrigin() ? "cercania" : "relevancia"))
  const [extras, setExtras] = useState<ExtraFilters>(noExtras)

  const [selected, setSelected] = useState<Property | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [favoritesOpen, setFavoritesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [scrollToMap, setScrollToMap] = useState(false)
  const [origin, setOrigin] = useState<Origin | null>(() => loadOrigin())
  const [locating, setLocating] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [geoMessage, setGeoMessage] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Precarga el detalle cuando el navegador está libre (el morph no espera la descarga)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200))
    idle(() => void import("@/components/property-detail"))
  }, [])

  // Filtros ↔ URL (?zona=centro|cholula&tipo=departamentos|oficinas)
  useEffect(() => {
    const url = new URL(window.location.href)
    if (zone === "todas") url.searchParams.delete("zona")
    else url.searchParams.set("zona", zone)
    if (category === "todo") url.searchParams.delete("tipo")
    else url.searchParams.set("tipo", category === "departamento" ? "departamentos" : "oficinas")
    if (url.href !== window.location.href) window.history.replaceState(null, "", url)
  }, [zone, category])

  // Enlace directo: ?espacio=<id>
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("espacio")
    const match = id ? properties.find((p) => p.id === id) : undefined
    if (match) {
      setSelected(match)
      setDetailOpen(true)
    }
  }, [])

  const filtered = useMemo(() => {
    const list = properties.filter((p) => {
      if (!p.available) return false
      if (zone !== "todas" && p.zone !== zone) return false
      if (category !== "todo" && p.type !== category) return false
      if (extras.parking && !p.specs.parking) return false
      if (extras.invoice && !p.invoice) return false
      return true
    })
    if (sort === "cercania" && origin) {
      return [...list].sort((a, b) => haversineKm(origin, a.location) - haversineKm(origin, b.location))
    }
    if (sort === "precio-asc") return [...list].sort((a, b) => a.price - b.price)
    if (sort === "precio-desc") return [...list].sort((a, b) => b.price - a.price)
    return [...list].sort((a, b) => b.rating - a.rating)
  }, [zone, category, sort, extras, origin])

  const favoriteItems = useMemo(
    () => favorites.map((id) => properties.find((p) => p.id === id)).filter((p): p is Property => Boolean(p)),
    [favorites]
  )

  const openProperty = useCallback((p: Property, index = 0, toMap = false) => {
    setSelected(p)
    setScrollToMap(toMap)
    setPhotoIndex(index)
    setDetailOpen(true)
    const url = new URL(window.location.href)
    url.searchParams.set("espacio", p.id)
    window.history.replaceState(null, "", url)
  }, [])

  const onDetailOpenChange = useCallback((open: boolean) => {
    setDetailOpen(open)
    if (!open) {
      const url = new URL(window.location.href)
      url.searchParams.delete("espacio")
      window.history.replaceState(null, "", url)
    }
  }, [])

  const toggleFavorite = useCallback((p: Property) => toggle(p.id), [toggle])

  const distanceOf = (p: Property) => (origin ? formatDistance(haversineKm(origin, p.location)) : undefined)

  const applyOrigin = (o: Origin) => {
    setOrigin(o)
    saveOrigin(o)
    setSort("cercania")
    setPickerOpen(false)
  }

  const activateNearMe = async () => {
    if (locating) return
    setLocating(true)
    const res = await locateUser()
    setLocating(false)
    if (res.ok) return applyOrigin(res.origin)
    setGeoMessage(
      res.reason === "denied"
        ? "No pudimos acceder a tu ubicación. Elige un punto de referencia y ordenamos por cercanía."
        : "Tu navegador no permite ubicarte aquí. Elige un punto de referencia y ordenamos por cercanía."
    )
    setPickerOpen(true)
  }

  const deactivateNearMe = () => {
    setSort("relevancia")
    setOrigin(null)
    saveOrigin(null)
  }

  const onSortChange = (s: SortOption) => {
    if (s === "cercania") void activateNearMe()
    else setSort(s)
  }

  const resetFilters = () => {
    if (origin) deactivateNearMe()
    setZone("todas")
    setCategory("todo")
    setSort("relevancia")
    setExtras(noExtras)
  }

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <div className="min-h-screen bg-white" data-vaul-drawer-wrapper="">
        <header
          data-scrolled={scrolled}
          className="sticky top-0 z-30 bg-white after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-black/10 after:opacity-0 after:transition-opacity after:duration-300 data-[scrolled=true]:after:opacity-100"
        >
          <Header
            zone={zone}
            onZoneChange={setZone}
            favoritesCount={favorites.length}
            onOpenFavorites={() => setFavoritesOpen(true)}
            onLogoClick={() => {
              resetFilters()
              goTop()
            }}
          />
          <CategoryBar
            category={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={onSortChange}
            extras={extras}
            onExtrasChange={setExtras}
          />
        </header>

        <main className="mx-auto max-w-[1760px] px-5 pt-5 md:px-10 md:pt-6 xl:px-20">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-4">
            <h1 className="text-base font-medium text-[#222222]" aria-live="polite">
              <NumberFlow value={filtered.length} /> {headline(filtered.length, category, zone).noun}{" "}
              {headline(filtered.length, category, zone).where}
              {sort === "cercania" && origin && ` · ordenados por cercanía${origin.label ? ` a ${origin.label}` : ""}`}
            </h1>
            <div className="flex shrink-0 items-center justify-between gap-4 md:justify-end">
            <NearMe
              active={sort === "cercania" && Boolean(origin)}
              pending={locating}
              onToggle={() => (sort === "cercania" && origin ? deactivateNearMe() : void activateNearMe())}
              pickerOpen={pickerOpen}
              onPickerOpenChange={setPickerOpen}
              message={geoMessage || "Elige un punto de referencia y ordenamos por cercanía."}
              onPick={applyOrigin}
            />
            {(zone !== "todas" || category !== "todo" || sort !== "relevancia" || Object.values(extras).some(Boolean)) && (
              <button type="button" onClick={resetFilters} className="text-sm font-medium text-[#717171] underline underline-offset-4 hover:text-[#222222]">
                Limpiar
              </button>
            )}
            </div>
          </div>

          <div className="relative grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ListingCard
                  key={p.id}
                  property={p}
                  index={i}
                  priority={i < 4}
                  isFavorite={isFavorite(p.id)}
                  isSelected={detailOpen && selected?.id === p.id}
                  syncIndex={selected?.id === p.id ? photoIndex : undefined}
                  onToggleFavorite={() => toggleFavorite(p)}
                  distance={distanceOf(p)}
                  onOpen={(idx, toMap) => openProperty(p, idx, toMap)}
                />
              ))}
            </AnimatePresence>
          </div>
          <AnimatePresence>
            {filtered.length === 0 && (
              <m.div key="empty" exit={{ opacity: 0, transition: fadeTransition }}>
                <EmptyState onReset={resetFilters} />
              </m.div>
            )}
          </AnimatePresence>
        </main>

        <div className="mx-auto max-w-[1760px] px-5 md:px-10 xl:px-20">
          <FaqSection />
        </div>

        <SiteFooter
          onExplore={(z, c) => {
            setZone(z)
            setCategory(c)
            goTop()
          }}
        />

        <Suspense fallback={null}>
          <PropertyDetail
            property={selected}
            open={detailOpen}
            onOpenChange={onDetailOpenChange}
            photoIndex={photoIndex}
            scrollToMap={scrollToMap}
            distance={selected ? distanceOf(selected) : undefined}
            distanceFrom={origin?.label}
            onPhotoIndexChange={setPhotoIndex}
            isDesktop={isDesktop}
            isFavorite={selected ? isFavorite(selected.id) : false}
            onToggleFavorite={() => selected && toggleFavorite(selected)}
          />
        </Suspense>

        <FavoritesPanel
          open={favoritesOpen}
          onOpenChange={setFavoritesOpen}
          isDesktop={isDesktop}
          items={favoriteItems}
          onSelect={(p) => {
            setFavoritesOpen(false)
            setTimeout(() => openProperty(p), 280)
          }}
          onRemove={(id) => {
            const p = properties.find((x) => x.id === id)
            if (p) toggleFavorite(p)
          }}
        />
      </div>
    </>
  )
}
