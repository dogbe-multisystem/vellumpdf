import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Copy, Download, RefreshCw } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { baseName, closePdfJsDoc, downloadBlob, openPdfJsDoc, readFileBytes } from '../../lib/pdf'
import { confierDernierDepot } from '../../lib/relais'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, NumberField } from '../../components/tool-ui'
import { LANGS, langFromPath, withLang } from '../../lib/i18n'
import {
  compterPage,
  decompteCsv,
  minutes,
  MOTS_LECTURE,
  MOTS_ORAL,
  texteDePage,
  totaliser,
  type ComptePage,
  type FragmentTexte,
} from '../../lib/compter-mots'
import { COPY_MOTS } from './compter-mots-copy'

const tool = getTool('compter-mots')!

export default function CompterMots() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY_MOTS[lang]
  const locale = LANGS.find((l) => l.code === lang)?.htmlLang ?? 'fr-CH'
  const nombre = (n: number) => n.toLocaleString(locale === 'ar' ? 'en-US' : locale)

  const [file, setFile] = useState<File | null>(null)
  const [pages, setPages] = useState<ComptePage[]>([])
  const [de, setDe] = useState('1')
  const [a, setA] = useState('1')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const addFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    setBusy(true)
    try {
      const doc = await openPdfJsDoc(await readFileBytes(f))
      const comptes: ComptePage[] = []
      try {
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i)
          const contenu = await page.getTextContent()
          comptes.push(compterPage(texteDePage(contenu.items.filter((it: object) => 'str' in it) as FragmentTexte[])))
          page.cleanup()
        }
      } finally {
        await closePdfJsDoc(doc)
      }
      if (comptes.every((p) => p.caracteres === 0)) {
        setError(t.errorNoText)
        return
      }
      setFile(f)
      setPages(comptes)
      setDe('1')
      setA(String(comptes.length))
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      setError(name === 'PasswordException' || /password|encrypt/i.test(message) ? t.errorPassword : t.errorGeneric)
    } finally {
      setBusy(false)
    }
  }

  const total = useMemo(() => (pages.length ? totaliser(pages, Number(de), Number(a)) : null), [pages, de, a])
  const debut = total ? Math.min(Math.max(1, Math.floor(Number(de)) || 1), pages.length) : 1
  const fin = total ? debut + total.pages - 1 : 1

  const duree = (mots: number, parMinute: number) => {
    const m = minutes(mots, parMinute)
    if (m < 60) return `${nombre(m)} ${t.min}`
    return `${nombre(Math.floor(m / 60))} ${t.h} ${String(m % 60).padStart(2, '0')} ${t.min}`
  }

  const reset = () => {
    setFile(null)
    setPages([])
    setError('')
    setCopied(false)
  }

  if (busy) {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busy} />
      </ToolShell>
    )
  }

  if (file && total) {
    const cartes: [string, string][] = [
      [t.mots, nombre(total.mots)],
      [t.caracteres, nombre(total.caracteres)],
      [t.caracteresSansEspaces, nombre(total.caracteresSansEspaces)],
      [t.pages, nombre(total.pages)],
      [t.lecture, duree(total.mots, MOTS_LECTURE)],
      [t.oral, duree(total.mots, MOTS_ORAL)],
    ]
    const resume = [`${file.name} — ${t.pages} ${debut}–${fin}`, ...cartes.map(([l, v]) => `${l} : ${v}`)].join('\n')
    const copier = async () => {
      try {
        await navigator.clipboard.writeText(resume)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        setError(t.copyError)
      }
    }
    const telecharger = () =>
      downloadBlob(
        decompteCsv(pages, [t.colPage, t.colMots, t.colCaracteres, t.colSansEspaces], debut, fin),
        `${baseName(file.name)}-${t.suffixeCsv}.csv`,
        'text/csv;charset=utf-8',
      )

    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-6">
          <p className="truncate font-display text-lg font-semibold text-ink-900">{file.name}</p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-live="polite">
            {cartes.map(([label, valeur], i) => (
              <div
                key={label}
                className={`rounded-2xl border px-4 py-4 ${i === 0 ? 'border-gold-400/50 bg-gold-400/10' : 'border-ink-900/10 bg-white'}`}
              >
                <p className={`font-display font-semibold text-ink-900 ${i === 0 ? 'text-3xl' : 'text-2xl'}`}>{valeur}</p>
                <p className="mt-1 text-xs text-ink-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-ink-900/10 bg-vellum-100/60 px-4 py-4">
            <p className="text-sm font-semibold text-ink-900">{t.plageTitre}</p>
            <p className="mt-0.5 text-xs text-ink-500">{t.plageHint}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-700">
              <label className="flex items-center gap-2">
                {t.de}
                <NumberField min={1} max={pages.length} value={de} onChange={(e) => setDe(e.target.value)} />
              </label>
              <label className="flex items-center gap-2">
                {t.a}
                <NumberField min={1} max={pages.length} value={a} onChange={(e) => setA(e.target.value)} />
              </label>
            </div>
          </div>

          {total.pagesSansTexte.length > 0 && (
            <div className="rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-3 text-sm text-ink-700">
              <p>
                <span className="font-semibold">{t.sansTexte}</span> {total.pagesSansTexte.join(', ')}
              </p>
              <p className="mt-1">
                {t.sansTexteHint}{' '}
                <Link
                  to={withLang('/outils/ocr', lang)}
                  onClick={() => confierDernierDepot(withLang('/outils/ocr', lang))}
                  className="font-semibold underline underline-offset-4"
                >
                  {t.lienOcr}
                </Link>
              </p>
            </div>
          )}

          <div>
            <p className="mb-2 text-sm font-semibold text-ink-900">{t.detailTitre}</p>
            <div className="max-h-80 overflow-auto rounded-2xl border border-ink-900/10 bg-white">
              <table className="w-full text-sm tabular-nums">
                <thead className="sticky top-0 bg-vellum-100 text-xs text-ink-500">
                  <tr>
                    <th className="px-3 py-2 text-start font-medium">{t.colPage}</th>
                    <th className="px-3 py-2 text-end font-medium">{t.colMots}</th>
                    <th className="px-3 py-2 text-end font-medium">{t.colCaracteres}</th>
                    <th className="px-3 py-2 text-end font-medium">{t.colSansEspaces}</th>
                  </tr>
                </thead>
                <tbody>
                  {pages.map((p, i) => {
                    const dedans = i + 1 >= debut && i + 1 <= fin
                    return (
                      <tr key={i} className={`border-t border-ink-900/5 ${dedans ? 'text-ink-900' : 'text-ink-400'}`}>
                        <td className="px-3 py-1.5">{i + 1}</td>
                        <td className="px-3 py-1.5 text-end">{nombre(p.mots)}</td>
                        <td className="px-3 py-1.5 text-end">{nombre(p.caracteres)}</td>
                        <td className="px-3 py-1.5 text-end">{nombre(p.caracteresSansEspaces)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {error && <ErrorNote message={error} />}

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="gold" onClick={telecharger}>
              <Download className="size-4" />
              {t.telechargerCsv}
            </Button>
            <Button variant="ghost" onClick={copier}>
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? t.copie : t.copierResume}
            </Button>
            <button
              onClick={reset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink-500 transition hover:text-ink-900"
            >
              <RefreshCw className="size-4" />
              {t.recommencer}
            </button>
          </div>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone accept="application/pdf" onFiles={addFile} label={t.dropLabel} hint={t.dropHint} />
        {error && <ErrorNote message={error} />}
      </div>
    </ToolShell>
  )
}
