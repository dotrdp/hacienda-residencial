import { Wordmark } from "@/components/wordmark"
import { OWNER, whatsappLink } from "@/data/properties"
import { SITE } from "@/data/site"
import type { CategoryFilter } from "@/components/category-bar"
import type { ZoneFilter } from "@/components/header"

const explore: { label: string; zone: ZoneFilter; category: CategoryFilter; href: string }[] = [
  { label: "Departamentos en renta en el Centro de Puebla", zone: "centro", category: "departamento", href: "/?zona=centro&tipo=departamentos" },
  { label: "Departamentos en renta en Cholula", zone: "cholula", category: "departamento", href: "/?zona=cholula&tipo=departamentos" },
  { label: "Oficinas en renta en el Centro de Puebla", zone: "centro", category: "oficina", href: "/?zona=centro&tipo=oficinas" },
  { label: "Oficinas en renta en Cholula", zone: "cholula", category: "oficina", href: "/?zona=cholula&tipo=oficinas" },
]

const linkClass = "text-[#717171] transition-colors hover:text-[#222222]"

export function SiteFooter({ onExplore }: { onExplore: (zone: ZoneFilter, category: CategoryFilter) => void }) {
  return (
    <footer className="mt-20 bg-[#F7F7F7] px-5 py-12 text-sm md:px-10 xl:px-20">
      <div className="mx-auto max-w-[1760px]">
        <div className="grid gap-10 md:grid-cols-3">
          <nav aria-label="Explora">
            <h2 className="font-semibold text-[#222222]">Explora</h2>
            <ul className="mt-4 space-y-3">
              {explore.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={linkClass}
                    onClick={(e) => {
                      e.preventDefault()
                      onExplore(l.zone, l.category)
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold text-[#222222]">Contacto</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className={linkClass}>
                  Agenda una visita
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={linkClass}>
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Legal">
            <h2 className="font-semibold text-[#222222]">Legal</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="/aviso-de-privacidad.html" className={linkClass}>
                  Aviso de privacidad
                </a>
              </li>
              <li>
                <a href="/terminos-de-renta.html" className={linkClass}>
                  Términos de renta
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-6 text-[#717171] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {OWNER.brand} · Puebla, México
          </p>
          <Wordmark className="text-2xl" />
        </div>
      </div>
    </footer>
  )
}
