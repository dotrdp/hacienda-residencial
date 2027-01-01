import { useCallback, useEffect, useState } from "react"

const KEY = "catalogo-depas:favoritos"

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : []
  } catch {
    return []
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(favorites))
    } catch {
      /* almacenamiento no disponible */
    }
  }, [favorites])

  // Sincroniza entre pestañas
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setFavorites(read())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])

  /** Devuelve true si quedó guardado */
  const toggle = useCallback(
    (id: string) => {
      const added = !favorites.includes(id)
      setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
      return added
    },
    [favorites]
  )

  return { favorites, isFavorite, toggle }
}
