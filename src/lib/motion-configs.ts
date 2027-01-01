import type { Transition } from "motion/react"

/* ── Curvas ─────────────────────────────────────────────── */
export const smoothEase = [0.32, 0.72, 0, 1] as const // drawer iOS
export const easeOutQuint = [0.23, 1, 0.32, 1] as const // entradas / salidas de UI
export const zoomEase = [0.25, 1, 0.5, 1] as const // zoom de imagen

/* ── Resortes (sin rebote visible) ──────────────────────── */
/** Indicadores y pills con layoutId. */
export const layoutSpring: Transition = { type: "spring", stiffness: 380, damping: 30, mass: 0.9 }
/** Foto compartida tarjeta → detalle. */
export const sharedSpring: Transition = { type: "spring", stiffness: 320, damping: 34, mass: 0.9 }
/** Badge del contador de favoritos (pequeño, con un toque de resorte). */
export const badgeSpring: Transition = { type: "spring", stiffness: 520, damping: 26, mass: 0.7 }

/* ── Tweens ─────────────────────────────────────────────── */
export const fadeTransition: Transition = { duration: 0.25, ease: smoothEase }

/** Panel del detalle (escritorio): aparece y sube 8px. */
export const panelIn = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: easeOutQuint } },
  exit: { opacity: 0, y: 4, transition: { duration: 0.15, ease: easeOutQuint } },
} as const

export const backdropMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: "easeOut" } },
} as const

/** Contenido del detalle: pequeño escalonado. */
export const revealStagger = 0.04
export const sheetRevealStagger = 0.03
export const reveal = (i: number, base: number, step: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: easeOutQuint, delay: base + i * step } },
})

/** Tarjetas del grid. */
export const CARD_STAGGER = 0.03
export const CARD_STAGGER_CAP = 8
export const cardEnter = (i: number): Transition => ({
  duration: 0.25,
  ease: easeOutQuint,
  delay: Math.min(i, CARD_STAGGER_CAP) * CARD_STAGGER,
})
export const cardExit: Transition = { duration: 0.15, ease: easeOutQuint }
export const cardHidden = { opacity: 0, scale: 0.97 }
export const cardShown = { opacity: 1, scale: 1 }

/** Corazón. */
export const heartAdd = { scale: [1, 1.25, 0.95, 1] }
export const heartRemove = { scale: [0.9, 1] }
export const burstAngles = [0, 60, 120, 180, 240, 300]
