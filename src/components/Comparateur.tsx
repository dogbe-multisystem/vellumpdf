import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { MoveHorizontal, ZoomIn, ZoomOut } from 'lucide-react'

/** Largeur de l'image agrandie : à peu près la taille réelle d'une page à l'écran. */
const LARGEUR_ZOOM = 1100
/** Déplacement du curseur par appui sur une flèche, en pour cent. */
const PAS_CLAVIER = 5

/**
 * Comparaison avant/après superposée : un curseur vertical découvre l'une ou
 * l'autre version au même endroit de la page. Deux vignettes côte à côte ne
 * laissent pas juger la netteté d'un texte ; ici l'image s'agrandit d'un clic,
 * là où l'on a cliqué.
 *
 * Toujours de gauche à droite, y compris sur les pages en arabe : la position
 * du curseur se calcule depuis le bord gauche.
 */
export function Comparateur({
  avant,
  apres,
  ratio,
  labelAvant,
  labelApres,
  labelCurseur,
  labelAgrandir,
  labelReduire,
  altAvant = '',
  altApres = '',
}: {
  avant: string
  apres: string
  /** Largeur / hauteur de l'image : réserve la place avant son chargement. */
  ratio: number
  labelAvant: string
  labelApres: string
  labelCurseur: string
  labelAgrandir: string
  labelReduire: string
  altAvant?: string
  altApres?: string
}) {
  const [position, setPosition] = useState(50)
  const [zoom, setZoom] = useState(false)
  const [cadre, setCadre] = useState({ x: 0, largeur: 0 })
  const cadreRef = useRef<HTMLDivElement>(null)
  /** Point de l'image à garder sous les yeux quand le zoom change (0 à 1). */
  const ancre = useRef({ x: 0, y: 0 })

  const mesurer = () => {
    const el = cadreRef.current
    if (el) setCadre({ x: el.scrollLeft, largeur: el.clientWidth })
  }

  useLayoutEffect(() => {
    const el = cadreRef.current
    if (!el) return
    el.scrollLeft = zoom ? ancre.current.x * el.scrollWidth - el.clientWidth / 2 : 0
    el.scrollTop = zoom ? ancre.current.y * el.scrollHeight - el.clientHeight / 2 : 0
    mesurer()
    const observateur = new ResizeObserver(mesurer)
    observateur.observe(el)
    return () => observateur.disconnect()
  }, [zoom])

  const basculerZoom = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    ancre.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
    setZoom(!zoom)
  }

  const deplacer = (e: PointerEvent<HTMLDivElement>) => {
    const r = cadreRef.current?.getBoundingClientRect()
    if (!r || !e.currentTarget.hasPointerCapture(e.pointerId)) return
    setPosition(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }

  const auClavier = (e: KeyboardEvent) => {
    const pas = { ArrowLeft: -PAS_CLAVIER, ArrowRight: PAS_CLAVIER, Home: -100, End: 100 }[e.key]
    if (pas === undefined) return
    e.preventDefault()
    setPosition((p) => Math.min(100, Math.max(0, p + pas)))
  }

  // Avant la première mesure (page prérendue), l'image tient dans le cadre :
  // un pourcentage donne la même coupe qu'une valeur en pixels.
  const coupe = cadre.largeur > 0 ? `${cadre.x + (position / 100) * cadre.largeur}px` : `${position}%`
  const etiquette =
    'pointer-events-none absolute bottom-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-semibold text-vellum-50'

  return (
    <div dir="ltr" className={`mx-auto flex w-full flex-col items-center gap-3 ${zoom ? '' : 'max-w-lg'}`}>
      <div className="relative w-full overflow-hidden rounded-xl border border-ink-900/15 bg-white">
        <div
          ref={cadreRef}
          onScroll={mesurer}
          className={zoom ? 'h-[70vh] overflow-auto' : 'overflow-hidden'}
        >
          <div
            onClick={basculerZoom}
            className={`relative ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            style={{ width: zoom ? LARGEUR_ZOOM : '100%', aspectRatio: ratio }}
          >
            <img src={avant} alt={altAvant} className="absolute inset-0 size-full max-w-none" />
            <img
              src={apres}
              alt={altApres}
              className="absolute inset-0 size-full max-w-none"
              style={{ clipPath: `inset(0 0 0 ${coupe})` }}
            />
          </div>
        </div>
        {position > 18 && <span className={`${etiquette} left-3`}>{labelAvant}</span>}
        {position < 82 && <span className={`${etiquette} right-3`}>{labelApres}</span>}
        <div
          role="slider"
          tabIndex={0}
          aria-label={labelCurseur}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onKeyDown={auClavier}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={deplacer}
          className="group absolute inset-y-0 z-10 flex w-11 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center outline-none"
          style={{ left: `${position}%` }}
        >
          <span className="absolute inset-y-0 w-0.5 bg-gold-500" />
          <span className="relative flex size-11 items-center justify-center rounded-full border-2 border-white bg-gold-500 text-ink-900 shadow-lg ring-gold-400/50 group-focus-visible:ring-4">
            <MoveHorizontal className="size-5" aria-hidden="true" />
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          ancre.current = { x: 0, y: 0 }
          setZoom(!zoom)
        }}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink-900/15 bg-white px-4 py-2 text-sm font-medium text-ink-900 transition hover:border-gold-400"
      >
        {zoom ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
        {zoom ? labelReduire : labelAgrandir}
      </button>
    </div>
  )
}
