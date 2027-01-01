export interface Origin {
  lat: number
  lng: number
  /** Nombre del punto de referencia; sin nombre = ubicación del usuario */
  label?: string
}

export const REFERENCE_POINTS: (Required<Origin> & { id: string })[] = [
  { id: "zocalo", label: "Zócalo de Puebla", lat: 19.0433, lng: -98.1981 },
  { id: "udlap", label: "UDLAP", lat: 19.0545, lng: -98.2829 },
  { id: "angelopolis", label: "Angelópolis", lat: 19.029, lng: -98.233 },
  { id: "capu", label: "CAPU", lat: 19.0555, lng: -98.2152 },
  { id: "estrella", label: "Estrella de Puebla", lat: 19.0179, lng: -98.2361 },
  { id: "piramide", label: "Pirámide de Cholula", lat: 19.0578, lng: -98.302 },
]

/** Distancia en km entre dos puntos (Haversine). */
export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371
  const rad = (d: number) => (d * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

const oneDecimal = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** "a 850 m" bajo 1 km; "a 2.4 km" en adelante. */
export function formatDistance(km: number) {
  if (km < 1) return `a ${Math.round(km * 100) * 10} m`
  return `a ${oneDecimal.format(km)} km`
}

const KEY = "hr-origin"
export function loadOrigin(): Origin | null {
  try {
    const raw = sessionStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Origin) : null
  } catch {
    return null
  }
}
export function saveOrigin(o: Origin | null) {
  try {
    if (o) sessionStorage.setItem(KEY, JSON.stringify(o))
    else sessionStorage.removeItem(KEY)
  } catch {
    /* sin sessionStorage */
  }
}

export type GeoResult = { ok: true; origin: Origin } | { ok: false; reason: "denied" | "unavailable" }

export function locateUser(): Promise<GeoResult> {
  return new Promise((resolve) => {
    if (!window.isSecureContext || !navigator.geolocation) return resolve({ ok: false, reason: "unavailable" })
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ ok: true, origin: { lat: pos.coords.latitude, lng: pos.coords.longitude } }),
      (err) => resolve({ ok: false, reason: err.code === err.PERMISSION_DENIED ? "denied" : "unavailable" }),
      { timeout: 8000, maximumAge: 5 * 60 * 1000 }
    )
  })
}
