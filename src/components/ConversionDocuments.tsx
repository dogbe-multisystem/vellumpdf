import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileDown, Trash2 } from 'lucide-react'
import type { ToolDef } from '../lib/tools'
import { baseName, downloadBlob, formatBytes, readFileBytes } from '../lib/pdf'
import { isOfficeFile, messagesAvertissements, officeToPdf } from '../lib/officeToPdf'
import { chargerJszip } from '../lib/bibliotheques'
import { langFromPath } from '../lib/i18n'
import { ToolShell } from './ToolShell'
import { FileDropzone } from './FileDropzone'
import { Button } from './ui'
import { BusyPanel, ErrorNote, ResultPanel } from './tool-ui'
import { AnnoncePolices } from './AnnoncePolices'
import { messageTelechargementPolice, useBesoinsPolices } from '../lib/annonce-polices'
import type { JobState } from './tool-ui'

/**
 * Conversion de documents vers PDF, partagée par « Office vers PDF » et
 * « ODT vers PDF » : même moteur (lib/officeToPdf.ts), mêmes gestes —
 * plusieurs fichiers, un PDF chacun, une archive ZIP au-delà d'un seul — et
 * seuls les textes et les formats mis en avant changent d'une page à l'autre.
 */

export interface CopyConversion {
  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  removeAll: string
  remove: string
  fileCount: (n: number, taille: string) => string
  convert: (n: number) => string
  busy: (index: number, total: number, nom: string) => string
  disclaimer: string
  warningsHeading: string
  failuresHeading: (n: number) => string
  successLabel: (n: number) => string
  downloadOne: string
  bookmarksLabel: string
  bookmarksHint: string
  errorLegacy: string
  errorUnreadable: string
  errorUnknown: string
  errorNone: string
}

interface Item {
  id: number
  file: File
}

interface Sortie {
  nom: string
  octets: Uint8Array
  avertissements: string[]
}

interface Echec {
  nom: string
  raison: string
}

let prochainId = 1

/**
 * Deux fichiers déposés depuis des dossiers différents peuvent porter le même
 * nom : sans distinction, l'un écraserait l'autre dans l'archive ZIP.
 */
function nomLibre(souhaite: string, pris: Set<string>): string {
  if (!pris.has(souhaite)) {
    pris.add(souhaite)
    return souhaite
  }
  const base = baseName(souhaite)
  let n = 2
  while (pris.has(`${base}-${n}.pdf`)) n++
  const nom = `${base}-${n}.pdf`
  pris.add(nom)
  return nom
}

/** Message d'échec propre à un fichier, d'après le code porté par l'erreur. */
function raisonDe(e: unknown, t: CopyConversion): string {
  const code = (e as { code?: string } | null)?.code
  if (code === 'ancien-format') return t.errorLegacy
  if (code === 'fichier-illisible') return t.errorUnreadable
  return t.errorUnknown
}

export function ConversionDocuments({
  tool,
  t,
  accept,
  nomArchive,
}: {
  tool: ToolDef
  t: CopyConversion
  accept: string
  nomArchive: string
}) {
  const lang = langFromPath(useLocation().pathname)
  const [items, setItems] = useState<Item[]>([])
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progress, setProgress] = useState('')
  const [sorties, setSorties] = useState<Sortie[]>([])
  const [echecs, setEchecs] = useState<Echec[]>([])
  const [archive, setArchive] = useState<Blob | null>(null)
  const [signets, setSignets] = useState(true)
  const besoinsPolices = useBesoinsPolices(items.map((it) => it.file))

  const ajouter = (files: File[]) => {
    setItems((prev) => [...prev, ...files.map((file) => ({ id: prochainId++, file }))])
    setError('')
    setState('ready')
  }

  const retirer = (id: number) => {
    setItems((prev) => {
      const suite = prev.filter((it) => it.id !== id)
      if (suite.length === 0) setState('idle')
      return suite
    })
  }

  const reset = () => {
    setItems([])
    setSorties([])
    setEchecs([])
    setArchive(null)
    setProgress('')
    setError('')
    setState('idle')
  }

  const convertir = async () => {
    if (items.length === 0) return
    setState('working')
    setError('')

    const reussites: Sortie[] = []
    const rates: Echec[] = []
    const nomsPris = new Set<string>()

    for (let i = 0; i < items.length; i++) {
      const { file } = items[i]
      setProgress(t.busy(i + 1, items.length, file.name))
      try {
        // Les anciens formats binaires sont refusés avant toute lecture :
        // inutile de dérouler une conversion qui ne peut pas aboutir.
        if (!isOfficeFile(file.name)) {
          rates.push({ nom: file.name, raison: /\.(doc|xls|ppt)$/i.test(file.name) ? t.errorLegacy : t.errorUnknown })
          continue
        }
        const bytes = await readFileBytes(file)
        const attente = t.busy(i + 1, items.length, file.name)
        const { pdf, avertissements } = await officeToPdf(
          { name: file.name, bytes },
          { signets, onPolice: (v, recus, total) => setProgress(recus >= total ? attente : messageTelechargementPolice(lang, v, recus, total)) },
        )
        reussites.push({
          nom: nomLibre(`${baseName(file.name)}.pdf`, nomsPris),
          octets: pdf,
          avertissements,
        })
      } catch (e) {
        rates.push({ nom: file.name, raison: raisonDe(e, t) })
      }
    }

    if (reussites.length === 0) {
      setError(rates[0]?.raison ?? t.errorNone)
      setEchecs(rates)
      setState('ready')
      return
    }

    if (reussites.length > 1) {
      const JSZip = await chargerJszip()
      const zip = new JSZip()
      reussites.forEach((s) => zip.file(s.nom, s.octets))
      setArchive(await zip.generateAsync({ type: 'blob' }))
    } else {
      setArchive(null)
    }

    setSorties(reussites)
    setEchecs(rates)
    setState('done')
  }

  const tailleTotale = items.reduce((somme, it) => somme + it.file.size, 0)

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progress} />
      </ToolShell>
    )
  }

  if (state === 'done' && sorties.length > 0) {
    const multiple = sorties.length > 1
    const principal = sorties[0]
    const codes = [...new Set(sorties.flatMap((s) => s.avertissements))]
    const avertissements = messagesAvertissements(codes, lang)
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <ResultPanel
            filename={multiple ? nomArchive : principal.nom}
            size={multiple ? (archive?.size ?? 0) : principal.octets.byteLength}
            onDownload={() =>
              multiple && archive
                ? downloadBlob(archive, nomArchive, 'application/zip')
                : downloadBlob(principal.octets.slice(), principal.nom)
            }
            onReset={reset}
            extra={
              <div className="flex w-full max-w-md flex-col items-center gap-3">
                <p className="text-sm text-vellum-300">{t.successLabel(sorties.length)}</p>
                {multiple && (
                  <ul className="flex w-full flex-col gap-1.5">
                    {sorties.map((s, i) => (
                      <li
                        key={`${s.nom}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2 text-left"
                      >
                        <span className="truncate text-xs text-vellum-200">{s.nom}</span>
                        <button
                          onClick={() => downloadBlob(s.octets.slice(), s.nom)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-gold-300 transition hover:text-gold-200"
                        >
                          <FileDown className="size-3.5" />
                          {t.downloadOne}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {echecs.length > 0 && (
                  <div className="w-full rounded-xl border border-gold-400/40 bg-white/5 px-4 py-3 text-left">
                    <p className="mb-1.5 text-xs font-semibold text-gold-300">
                      {t.failuresHeading(echecs.length)}
                    </p>
                    <ul className="flex flex-col gap-1">
                      {echecs.map((f, i) => (
                        <li key={`${f.nom}-${i}`} className="text-xs text-vellum-300">
                          <span className="font-medium">{f.nom}</span> — {f.raison}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            }
          />

          {avertissements.length > 0 && (
            <div className="rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
              <p className="text-sm font-semibold text-ink-900">{t.warningsHeading}</p>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
                {avertissements.map((a) => (
                  <li key={a} className="text-xs leading-relaxed text-ink-500">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept={accept}
          multiple
          onFiles={ajouter}
          label={items.length === 0 ? t.dropLabelInitial : t.dropLabelMore}
          hint={t.dropHint}
          compact={items.length > 0}
        />

        {error && <ErrorNote message={error} />}

        {echecs.length > 0 && state === 'ready' && (
          <ul className="flex flex-col gap-1">
            {echecs.slice(1).map((f, i) => (
              <li key={`${f.nom}-${i}`} className="text-xs text-ink-500">
                <span className="font-medium text-ink-700">{f.nom}</span> — {f.raison}
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-900">
                {t.fileCount(items.length, formatBytes(tailleTotale, lang))}
              </p>
              <button
                onClick={reset}
                className="cursor-pointer text-xs font-medium text-ink-500 transition hover:text-red-700"
              >
                {t.removeAll}
              </button>
            </div>

            <ul className="flex flex-col gap-2">
              {items.map((it) => (
                <li
                  key={it.id}
                  className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-900">{it.file.name}</p>
                    <p className="text-xs text-ink-500">{formatBytes(it.file.size, lang)}</p>
                  </div>
                  <button
                    onClick={() => retirer(it.id)}
                    aria-label={t.remove}
                    className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>

            <label className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
              <input
                type="checkbox"
                checked={signets}
                onChange={(e) => setSignets(e.target.checked)}
                className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
              />
              <span>
                <span className="text-sm font-semibold text-ink-900">{t.bookmarksLabel}</span>
                <span className="mt-0.5 block text-xs text-ink-500">{t.bookmarksHint}</span>
              </span>
            </label>

            <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>
            <AnnoncePolices besoins={besoinsPolices} lang={lang} />

            <Button onClick={convertir} className="bouton-final self-center">
              {t.convert(items.length)}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
