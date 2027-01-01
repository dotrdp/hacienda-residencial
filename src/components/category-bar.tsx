import { useState } from "react"
import { Filter } from "lucide-react"
import { m } from "motion/react"

import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { PropertyType } from "@/data/properties"
import { useMediaQuery } from "@/hooks/use-media-query"
import { layoutSpring } from "@/lib/motion-configs"
import { cn } from "@/lib/utils"

export type CategoryFilter = PropertyType | "todo"
export type SortOption = "relevancia" | "precio-asc" | "precio-desc" | "cercania"
export interface ExtraFilters {
  parking: boolean
  invoice: boolean
}

const categories: { value: CategoryFilter; label: string }[] = [
  { value: "todo", label: "Todo" },
  { value: "departamento", label: "Departamentos" },
  { value: "oficina", label: "Oficinas" },
]

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "relevancia", label: "Más relevantes" },
  { value: "precio-asc", label: "Menor precio" },
  { value: "precio-desc", label: "Mayor precio" },
  { value: "cercania", label: "Más cerca de mí" },
]

const extraOptions: { key: keyof ExtraFilters; label: string }[] = [
  { key: "parking", label: "Con estacionamiento" },
  { key: "invoice", label: "Facturable" },
]

interface CategoryBarProps {
  category: CategoryFilter
  onCategoryChange: (c: CategoryFilter) => void
  sort: SortOption
  onSortChange: (s: SortOption) => void
  extras: ExtraFilters
  onExtrasChange: (e: ExtraFilters) => void
}

export function CategoryBar({ category, onCategoryChange, sort, onSortChange, extras, onExtrasChange }: CategoryBarProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const [open, setOpen] = useState(false)
  const activeCount = Object.values(extras).filter(Boolean).length + (sort !== "relevancia" ? 1 : 0)

  const panel = (
    <div>
      <p className="text-sm font-semibold">Ordenar</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {sortOptions.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onSortChange(o.value)}
            className={cn(
              "rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
              sort === o.value ? "bg-[#222222] text-white" : "bg-[#F3F3F3] text-[#222222] hover:bg-[#EAEAEA]"
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="mt-6 space-y-1">
        {extraOptions.map((o) => {
          const on = extras[o.key]
          return (
            <button
              key={o.key}
              type="button"
              role="switch"
              aria-checked={on}
              onClick={() => onExtrasChange({ ...extras, [o.key]: !on })}
              className="flex w-full items-center justify-between gap-4 py-2.5 text-left text-sm"
            >
              {o.label}
              <span className={cn("relative h-6 w-10 shrink-0 rounded-full transition-colors", on ? "bg-[#222222]" : "bg-[#DDDDDD]")}>
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                    on ? "translate-x-[18px]" : "translate-x-0.5"
                  )}
                />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )

  const trigger = (
    <button
      type="button"
      aria-label="Filtros"
      title="Filtros"
      onClick={() => setOpen(true)}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#F3F3F3]"
    >
      <Filter className="h-5 w-5" strokeWidth={1.8} />
      {activeCount > 0 && <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#FF385C]" />}
    </button>
  )

  return (
    <div className="mx-auto flex max-w-[1760px] items-center justify-between gap-4 px-5 md:px-10 xl:px-20">
      <Tabs value={category} onValueChange={(v) => onCategoryChange(v as CategoryFilter)} className="min-w-0 flex-1">
        <TabsList className="no-scrollbar flex items-center gap-7 overflow-x-auto">
          {categories.map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              aria-controls={undefined}
              className="relative shrink-0 py-3 text-sm font-medium text-[#717171] transition-colors hover:text-[#222222] data-[state=active]:text-[#222222]"
            >
              {label}
              {category === value && (
                <m.span
                  layoutId="category-underline"
                  transition={layoutSpring}
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full border-b-2 border-[#222222]"
                />
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isDesktop ? (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>{trigger}</PopoverTrigger>
          <PopoverContent align="end" className="w-[290px] origin-[--radix-popover-content-transform-origin] p-5 data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in">
            {panel}
          </PopoverContent>
        </Popover>
      ) : (
        <>
          {trigger}
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerContent>
              <div className="px-6 pb-8 pt-5">
                <DrawerTitle className="sr-only">Filtros</DrawerTitle>
                <DrawerDescription className="sr-only">Ordenar y filtrar espacios</DrawerDescription>
                {panel}
              </div>
            </DrawerContent>
          </Drawer>
        </>
      )}
    </div>
  )
}
