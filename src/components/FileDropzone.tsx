import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { CornerDownRight, Upload } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { ErrorNote } from './tool-ui'
import { useToolUiCopy } from './tool-ui-copy'
import { marquerDepot } from '../lib/temoin'
import { fichierEnAttente, noterDernierDepot, reprendre } from '../lib/relais'

/**
 * Extensions correspondant aux types MIME acceptés par les outils. Sert de
 * repli quand le système d'exploitation ne fournit pas de type : un PDF glissé
 * depuis Outlook ou certains gestionnaires de fichiers Windows arrive avec
 * `type: ""` et serait sinon refusé sans un mot.
 */
const EXTENSIONS_BY_TYPE: Record<string, string[]> = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  'application/msword': ['.doc'],
  'application/vnd.ms-excel': ['.xls'],
  'application/vnd.ms-powerpoint': ['.ppt'],
  'application/vnd.oasis.opendocument.text': ['.odt'],
  'application/vnd.oasis.opendocument.spreadsheet': ['.ods'],
  'application/vnd.oasis.opendocument.presentation': ['.odp'],
  'text/markdown': ['.md', '.markdown'],
  'text/plain': ['.txt'],
}

/**
 * Un fichier reçu sans type, ou avec un type générique (partage Android,
 * certains gestionnaires de fichiers), est accepté sur son extension ; on lui
 * rend alors le type correspondant. Sans cela, l'outil qui choisit entre PDF et
 * image d'après `file.type` prenait ces PDF pour des images et refusait de les
 * ouvrir (constaté le 26.12.2026 sur « Rendre un document lisible » et l'OCR).
 */
export function avecType(f: File): File {
  if (f.type !== '' && f.type !== 'application/octet-stream') return f
  const nom = f.name.toLowerCase()
  const type = Object.keys(EXTENSIONS_BY_TYPE).find((t) =>
    EXTENSIONS_BY_TYPE[t].some((ext) => nom.endsWith(ext)),
  )
  return type ? new File([f], f.name, { type, lastModified: f.lastModified }) : f
}

export interface FileDropzoneProps {
  /** Types acceptés, ex. "application/pdf" ou "image/png,image/jpeg". */
  accept: string
  multiple?: boolean
  onFiles: (files: File[]) => void
  /** Texte principal, ex. « Déposez vos PDF ici ». */
  label: string
  /** Petit texte sous le label. */
  hint?: string
  /** Zone compacte (après un premier dépôt par ex.). */
  compact?: boolean
  children?: ReactNode
}

/** Zone de dépôt premium : drag & drop + clic. Filtre les fichiers selon `accept`. */
export function FileDropzone({
  accept,
  multiple = false,
  onFiles,
  label,
  hint,
  compact = false,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  // Vrai quand un dépôt vient d'être refusé en entier : la zone doit le dire,
  // sinon elle paraît simplement morte.
  const [rejected, setRejected] = useState(false)
  const copy = useToolUiCopy()
  // Aucun aria-label : le nom accessible du bouton est calculé depuis son
  // contenu, donc exactement le texte affiché (libellé + indication). Un nom
  // distinct faisait échouer la règle « label-content-name-mismatch » et
  // privait les commandes vocales du texte qu'elles voient à l'écran.

  const acceptList = accept.split(',').map((s) => s.trim().toLowerCase())
  const matches = useCallback(
    (f: File) =>
      // « * » (pas de sous-type) : dropzone à fichiers quelconques — pièces
      // jointes d'un PDF, notamment, où le type importe peu.
      accept === '*' ||
      acceptList.some((a) => {
        if (a.endsWith('/*')) return f.type.startsWith(a.slice(0, -1))
        // Extension écrite en toutes lettres (« .md ») : reconnue quel que soit
        // le type annoncé, un .md arrivant selon le système en text/plain,
        // text/x-markdown ou sans type.
        if (a.startsWith('.')) return f.name.toLowerCase().endsWith(a)
        // Type absent ou générique : on se rabat sur l'extension du nom.
        if (f.type === '' || f.type === 'application/octet-stream') {
          const extensions = a.startsWith('.') ? [a] : (EXTENSIONS_BY_TYPE[a] ?? [])
          const name = f.name.toLowerCase()
          return extensions.some((ext) => name.endsWith(ext))
        }
        return f.type === a
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [accept],
  )

  const handle = useCallback(
    (list: FileList | File[] | null) => {
      if (!list || list.length === 0) return
      const files = [...list].filter(matches).map(avecType)
      if (files.length > 0) {
        setRejected(false)
        // Point de départ du témoin réseau : tout ce que la page émet à partir
        // d'ici sera compté et affiché dans le panneau de résultat.
        marquerDepot()
        noterDernierDepot(files[0])
        onFiles(multiple ? files : files.slice(0, 1))
      } else {
        // Des fichiers ont bien été déposés, mais aucun n'est accepté :
        // sans ce message, l'utilisateur n'a aucun retour.
        setRejected(true)
      }
    },
    [matches, multiple, onFiles],
  )

  // Résultat de l'outil précédent (« continuer avec ce document », voir
  // lib/relais.ts) : repris d'office quand ce sont les pas de la personne
  // qui l'ont mené ici, sinon proposé d'un clic sous la zone.
  const { pathname } = useLocation()
  const zoneRef = useRef<HTMLDivElement>(null)
  const [aReprendre, setAReprendre] = useState<string | null>(null)
  useEffect(() => {
    const attente = fichierEnAttente()
    if (!attente || !matches(attente.file)) return
    const ici = (c: string) => c.replace(/\/$/, '')
    if (attente.cible && ici(attente.cible) === ici(pathname)) {
      const f = reprendre()
      if (f) handle([f])
    } else if (!attente.cible) {
      setAReprendre(attente.file.name)
    }
    // Une seule fois, au montage de la zone.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Coller un fichier copié (Ctrl+V, ⌘V). Seule la première zone de la page
  // répond, et jamais pendant la saisie dans un champ.
  useEffect(() => {
    const coller = (e: ClipboardEvent) => {
      const cible = e.target
      if (cible instanceof Element && cible.closest('input, textarea, [contenteditable="true"]')) return
      if (document.querySelector('[data-zone-depot]') !== zoneRef.current) return
      const fichiers = [...(e.clipboardData?.files ?? [])]
      if (fichiers.length === 0) return
      e.preventDefault()
      handle(fichiers)
    }
    window.addEventListener('paste', coller)
    return () => window.removeEventListener('paste', coller)
  }, [handle])

  const rejectedMessage = acceptList.includes('application/pdf')
    ? copy.rejectedPdf
    : copy.rejectedImage

  return (
    <>
      <div
        ref={zoneRef}
        data-zone-depot=""
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click()
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handle(e.dataTransfer.files)
        }}
        className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition-all duration-200 ${
          compact ? 'gap-2 px-6 py-6' : 'gap-4 px-8 py-16'
        } ${
          dragging
            ? 'border-gold-400 bg-gold-400/10 scale-[1.01]'
            : 'border-ink-900/15 bg-vellum-100/60 hover:border-gold-400/60 hover:bg-vellum-100'
        }`}
      >
        <span
          className={`flex items-center justify-center rounded-full bg-ink-900 text-vellum-50 transition-transform duration-200 group-hover:scale-105 ${
            compact ? 'size-10' : 'size-16'
          }`}
        >
          <Upload className={compact ? 'size-4' : 'size-6'} />
        </span>
        <div>
          <p className={`font-semibold text-ink-900 ${compact ? 'text-sm' : 'text-lg'}`}>
            {label}
          </p>
          <p className="mt-1 text-sm text-ink-500">
            {hint ?? copy.browse}
            {/* Coller n'a de sens qu'avec un clavier : masqué sur écran tactile. */}
            {!hint && <span className="hidden pointer-fine:inline"> · {copy.paste}</span>}
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            handle(e.target.files)
            e.target.value = ''
          }}
        />
      </div>
      {rejected && (
        <div className="mt-3">
          <ErrorNote message={rejectedMessage} />
        </div>
      )}
      {aReprendre && (
        <button
          onClick={() => {
            setAReprendre(null)
            const f = reprendre()
            if (f) handle([f])
          }}
          className="mt-3 inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-gold-400/50 bg-gold-400/10 px-4 py-2 text-left text-sm font-medium text-ink-900 transition hover:bg-gold-400/20"
        >
          <CornerDownRight className="size-4 shrink-0 text-gold-700" aria-hidden />
          {copy.reuse(aReprendre)}
        </button>
      )}
    </>
  )
}
