import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  eager?: boolean
}

/**
 * Imagen con fondo cálido de respaldo: mientras carga se ve un tono
 * neutro y, si el enlace falla, nunca aparece el ícono de imagen rota.
 */
export function SafeImage({ src, alt, className, eager }: SafeImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const ref = useRef<HTMLImageElement>(null)
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <div className={cn("img-fallback relative h-full w-full overflow-hidden", className)}>
      {!failed && (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          width={800}
          height={600}
          fetchPriority={eager ? "high" : "auto"}
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full select-none object-cover transition-[opacity,transform] [transition-duration:400ms] ease-out",
            loaded ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
          )}
        />
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 32 32" className="h-8 w-8 text-[#c9c2b8]" aria-hidden="true">
            <path d="M7 24V13.5L16 7l9 6.5V24a1 1 0 0 1-1 1h-5v-7h-6v7H8a1 1 0 0 1-1-1Z" fill="currentColor" />
          </svg>
        </div>
      )}
    </div>
  )
}
