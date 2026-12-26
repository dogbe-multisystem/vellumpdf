import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Plus, X } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath } from '../../lib/i18n'
import { downloadBlob } from '../../lib/pdf'
import {
  estQrIban,
  genererReferenceCreancier,
  genererReferenceQr,
  ibanValide,
  validerQrFacture,
  type Adresse,
  type DonneesQrFacture,
  type Monnaie,
} from '../../lib/qrfacture'
import type { LangueFacture } from '../../lib/qrfacture-pdf'
import {
  TAUX_TVA,
  calculerTotaux,
  formaterChf,
  formaterTaux,
  validerFacture,
  type ErreurFacture,
  type LigneFacture,
} from '../../lib/facture'
import { ToolShell } from '../../components/ToolShell'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl, TextField } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import {
  ADRESSE_VIDE,
  BlocAdresse,
  CHAMPS_ADRESSE,
  COPY as COPY_QR,
  STOCKAGE_CREANCIER,
  langueParDefaut,
  type ChampAdresse,
} from './QrFacture'
import { COPY_FACTURE } from './creer-facture-copy'

const tool = getTool('creer-facture')!

/** Coordonnées de l'émetteur gardées sur cet appareil, si la personne le demande. */
const STOCKAGE_EMETTEUR = 'vellumpdf:creer-facture:emetteur'

const LIGNE_VIDE: LigneFacture = { description: '', quantite: '1', prix: '', tva: 8.1 }
const MOT_FACTURE: Record<LangueFacture, string> = { fr: 'Facture', de: 'Rechnung', it: 'Fattura', en: 'Invoice' }

const aujourdhui = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function CreerFacture() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY_FACTURE[lang]
  const q = COPY_QR[lang]
  const [emetteur, setEmetteur] = useState<Adresse>(ADRESSE_VIDE)
  const [iban, setIban] = useState('')
  const [client, setClient] = useState<Adresse>(ADRESSE_VIDE)
  const [numero, setNumero] = useState('')
  // Date du jour posée après le premier rendu : le prérendu n'a pas la date de la personne.
  const [date, setDate] = useState('')
  const [delai, setDelai] = useState('30')
  const [lignes, setLignes] = useState<LigneFacture[]>([{ ...LIGNE_VIDE }])
  const [assujetti, setAssujetti] = useState(true)
  const [numeroTva, setNumeroTva] = useState('')
  const [monnaie, setMonnaie] = useState<Monnaie>('CHF')
  const [arrondi5, setArrondi5] = useState(true)
  const [notes, setNotes] = useState('')
  const [memoriser, setMemoriser] = useState(false)
  const [langue, setLangue] = useState<LangueFacture>(langueParDefaut(lang))
  const [decoupe, setDecoupe] = useState(true)
  const [tente, setTente] = useState(false)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  useEffect(() => {
    setDate(aujourdhui())
    try {
      const brut = window.localStorage.getItem(STOCKAGE_EMETTEUR)
      if (brut) {
        const m = JSON.parse(brut) as { iban: string; emetteur: Adresse; assujetti: boolean; numeroTva: string }
        setIban(m.iban ?? '')
        setEmetteur({ ...ADRESSE_VIDE, ...m.emetteur })
        setAssujetti(m.assujetti ?? true)
        setNumeroTva(m.numeroTva ?? '')
        setMemoriser(true)
        return
      }
      // Coordonnées déjà mémorisées dans l'outil QR-facture : même personne, même compte.
      const qr = window.localStorage.getItem(STOCKAGE_CREANCIER)
      if (qr) {
        const m = JSON.parse(qr) as { iban: string; creancier: Adresse }
        setIban(m.iban ?? '')
        setEmetteur({ ...ADRESSE_VIDE, ...m.creancier })
      }
    } catch {
      // Stockage indisponible ou illisible : formulaire vide.
    }
  }, [])

  const qrIban = ibanValide(iban) && estQrIban(iban)
  const totaux = calculerTotaux(lignes, assujetti, arrondi5 && monnaie === 'CHF')
  const reference = qrIban ? genererReferenceQr(numero) : genererReferenceCreancier(numero)
  const clientRempli = Object.entries(client).some(([k, v]) => k !== 'pays' && v.trim())
  const donneesQr: DonneesQrFacture = {
    iban,
    creancier: emetteur,
    montant: totaux ? totaux.total.toFixed(2) : '',
    monnaie,
    debiteur: clientRempli ? client : null,
    typeReference: qrIban ? 'QRR' : reference ? 'SCOR' : 'NON',
    reference: reference ?? '',
    message: numero.trim() ? `${MOT_FACTURE[langue]} ${numero.trim()}`.slice(0, 140) : '',
    informationsFacture: '',
  }
  const erreursFacture: ErreurFacture[] = validerFacture({
    numero,
    date,
    clientNom: client.nom,
    lignes,
    notes,
    assujetti,
    arrondi5,
    numeroTva,
  })
  if (qrIban && numero.trim() !== '' && !reference) erreursFacture.push({ code: 'numero-qr' })
  // La référence QR manquante est déjà signalée par « numero-qr » ou « numero-manquant ».
  const erreursQr = validerQrFacture(donneesQr).filter(
    (e) => !(qrIban && (e.code === 'iban-qr-sans-qrr' || e.code === 'reference-qr')) && !(e.code === 'montant' && !totaux),
  )

  const nomChamp = (champ: string): string => {
    const [groupe, cle] = champ.split('.')
    if (cle) {
      const titre = groupe === 'creancier' ? t.emetteurTitre : t.clientTitre
      return `${titre} — ${q.champs[cle as ChampAdresse]}`
    }
    return { iban: q.iban, montant: t.total, reference: t.numero, message: t.numero }[groupe] ?? groupe
  }

  const changerLigne = (i: number, l: Partial<LigneFacture>) =>
    setLignes(lignes.map((x, k) => (k === i ? { ...x, ...l } : x)))

  const reset = () => {
    setResult(null)
    setError('')
    setTente(false)
    setState('idle')
  }

  const creer = async () => {
    setTente(true)
    if (erreursFacture.length > 0 || erreursQr.length > 0 || !totaux) return
    try {
      if (memoriser) window.localStorage.setItem(STOCKAGE_EMETTEUR, JSON.stringify({ iban, emetteur, assujetti, numeroTva }))
      else window.localStorage.removeItem(STOCKAGE_EMETTEUR)
    } catch {
      // Sans stockage, la facture se crée quand même.
    }
    setState('working')
    setError('')
    try {
      const { creerFacture } = await import('../../lib/facture-pdf')
      const jours = Math.max(0, Math.min(365, Math.round(Number(delai) || 0)))
      const pdf = await creerFacture(
        { emetteur, client, numero, date, delaiJours: jours, lignes, totaux, assujetti, numeroTva, notes, monnaie },
        donneesQr,
        langue,
        decoupe,
      )
      setResult(pdf)
      setState('done')
    } catch {
      setError(q.errorPdf)
      setState('idle')
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busy} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && totaux) {
    const filename = `${t.suffixe}-${numero.trim().replace(/[^\p{L}\p{N}._-]+/gu, '-') || '1'}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={<p className="max-w-md text-sm text-vellum-300">{t.bilan(`${monnaie} ${formaterChf(totaux.total)}`)}</p>}
        />
      </ToolShell>
    )
  }

  const erreursAffichees = [
    ...erreursFacture.map((e) => t.erreurs[e.code](e.detail)),
    ...erreursQr.map((e) => q.erreurs[e.code](nomChamp(e.champ), e.detail)),
  ]

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <fieldset className="flex flex-col gap-3 rounded-2xl border border-ink-900/10 p-4">
          <legend className="px-1 text-sm font-semibold text-ink-900">{t.emetteurTitre}</legend>
          <p className="text-xs text-ink-500">{t.emetteurHint}</p>
          <div className="grid grid-cols-6 gap-2">
            {CHAMPS_ADRESSE.map((c) => (
              <label
                key={c}
                className={`flex flex-col gap-1 text-xs text-ink-500 ${
                  c === 'nom' ? 'col-span-6' : c === 'rue' ? 'col-span-4' : c === 'numero' ? 'col-span-2' : c === 'localite' ? 'col-span-3' : c === 'pays' ? 'col-span-1' : 'col-span-2'
                }`}
              >
                {q.champs[c]}
                <TextField
                  name={`emetteur-${c}`}
                  value={emetteur[c]}
                  maxLength={c === 'pays' ? 2 : undefined}
                  onChange={(e) => setEmetteur({ ...emetteur, [c]: c === 'pays' ? e.target.value.toUpperCase() : e.target.value })}
                  className="w-full"
                />
              </label>
            ))}
          </div>
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {q.iban}
            <TextField
              name="iban"
              value={iban}
              onChange={(e) => setIban(e.target.value.toUpperCase())}
              placeholder="CH44 3199 9123 0008 8901 2"
              className="w-full font-mono"
              autoComplete="off"
            />
            <span>{q.ibanHint}</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-ink-700">
            <input
              type="checkbox"
              checked={assujetti}
              onChange={(e) => setAssujetti(e.target.checked)}
              className="size-4 rounded border-ink-900/30 accent-gold-500"
            />
            {t.assujetti}
          </label>
          <span className="-mt-2 text-xs text-ink-500">{t.assujettiHint}</span>
          {assujetti && (
            <label className="flex flex-col gap-1 text-xs text-ink-500">
              {t.numeroTva}
              <TextField name="numero-tva" value={numeroTva} onChange={(e) => setNumeroTva(e.target.value)} className="w-full sm:w-72" />
              <span>{t.numeroTvaHint}</span>
            </label>
          )}
          <label className="flex items-center gap-2 text-xs text-ink-700">
            <input
              type="checkbox"
              checked={memoriser}
              onChange={(e) => setMemoriser(e.target.checked)}
              className="size-4 rounded border-ink-900/30 accent-gold-500"
            />
            {q.memoriser}
          </label>
        </fieldset>

        <BlocAdresse titre={t.clientTitre} hint={t.clientHint} valeur={client} onChange={setClient} noms={q.champs} prefixe="client" />

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {t.numero}
            <TextField name="numero" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="2026-114" className="w-full" />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {t.date}
            <input
              type="date"
              name="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {t.delai}
            <TextField name="delai" value={delai} onChange={(e) => setDelai(e.target.value.replace(/\D/g, ''))} inputMode="numeric" className="w-full" />
          </label>
        </div>

        <fieldset className="flex flex-col gap-2 rounded-2xl border border-ink-900/10 p-4">
          <legend className="px-1 text-sm font-semibold text-ink-900">{t.lignesTitre}</legend>
          {lignes.map((l, i) => (
            <div key={i} className="grid grid-cols-12 items-end gap-2 border-b border-ink-900/8 pb-2 last:border-b-0">
              <label className="col-span-12 flex flex-col gap-1 text-xs text-ink-500 sm:col-span-5">
                {t.colDescription}
                <TextField name={`ligne-${i}-description`} value={l.description} onChange={(e) => changerLigne(i, { description: e.target.value })} className="w-full" />
              </label>
              <label className="col-span-3 flex flex-col gap-1 text-xs text-ink-500 sm:col-span-2">
                {t.colQuantite}
                <TextField name={`ligne-${i}-quantite`} value={l.quantite} inputMode="decimal" onChange={(e) => changerLigne(i, { quantite: e.target.value })} className="w-full" />
              </label>
              <label className="col-span-4 flex flex-col gap-1 text-xs text-ink-500 sm:col-span-2">
                {t.colPrix}
                <TextField name={`ligne-${i}-prix`} value={l.prix} inputMode="decimal" placeholder="0.00" onChange={(e) => changerLigne(i, { prix: e.target.value })} className="w-full" />
              </label>
              {assujetti && (
                <label className="col-span-3 flex flex-col gap-1 text-xs text-ink-500 sm:col-span-2">
                  {t.colTva}
                  <select
                    name={`ligne-${i}-tva`}
                    value={String(l.tva)}
                    onChange={(e) => changerLigne(i, { tva: Number(e.target.value) })}
                    className="rounded-lg border border-ink-900/15 bg-white px-2 py-2 text-sm text-ink-900"
                  >
                    {TAUX_TVA.map((taux) => (
                      <option key={taux} value={String(taux)}>
                        {formaterTaux(taux)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <button
                type="button"
                onClick={() => setLignes(lignes.length > 1 ? lignes.filter((_, k) => k !== i) : [{ ...LIGNE_VIDE }])}
                aria-label={`${t.retirerLigne} ${i + 1}`}
                className="col-span-2 mb-1 inline-flex size-8 cursor-pointer items-center justify-center justify-self-end rounded-full text-ink-500 hover:bg-ink-900/5 sm:col-span-1"
              >
                <X className="size-4" />
              </button>
            </div>
          ))}
          <Button variant="ghost" onClick={() => setLignes([...lignes, { ...LIGNE_VIDE, tva: lignes[lignes.length - 1]?.tva ?? 8.1 }])} className="self-start">
            <Plus className="size-4" /> {t.ajouterLigne}
          </Button>
          {totaux && (
            <dl className="ml-auto grid w-full max-w-xs grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <dt className="text-ink-500">{t.sousTotal}</dt>
              <dd className="text-right tabular-nums">{formaterChf(totaux.sousTotal)}</dd>
              {totaux.tva.map((v) => (
                <div key={v.taux} className="contents">
                  <dt className="text-ink-500">
                    {t.tva} {formaterTaux(v.taux)}
                  </dt>
                  <dd className="text-right tabular-nums">{formaterChf(v.montant)}</dd>
                </div>
              ))}
              <dt className="font-semibold text-ink-900">
                {t.total} {monnaie}
              </dt>
              <dd className="text-right font-semibold tabular-nums text-ink-900">{formaterChf(totaux.total)}</dd>
            </dl>
          )}
        </fieldset>

        <label className="flex flex-col gap-1 text-xs text-ink-500">
          {t.notes}
          <textarea
            name="notes"
            value={notes}
            rows={3}
            onChange={(e) => setNotes(e.target.value)}
            className="rounded-lg border border-ink-900/15 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/30"
          />
          <span>{t.notesHint}</span>
        </label>

        <div>
          <OptionRow label={q.monnaie}>
            <SegmentedControl
              value={monnaie}
              onChange={setMonnaie}
              options={[
                { value: 'CHF', label: 'CHF' },
                { value: 'EUR', label: 'EUR' },
              ]}
            />
          </OptionRow>
          {monnaie === 'CHF' && (
            <OptionRow label={t.arrondi} hint={t.arrondiHint}>
              <input type="checkbox" checked={arrondi5} onChange={(e) => setArrondi5(e.target.checked)} className="size-4 rounded border-ink-900/30 accent-gold-500" />
            </OptionRow>
          )}
          <OptionRow label={t.langueLabel} hint={q.langueHint}>
            <SegmentedControl
              value={langue}
              onChange={setLangue}
              options={[
                { value: 'fr', label: 'FR' },
                { value: 'de', label: 'DE' },
                { value: 'it', label: 'IT' },
                { value: 'en', label: 'EN' },
              ]}
            />
          </OptionRow>
          <OptionRow label={q.decoupeLabel} hint={q.decoupeHint}>
            <input type="checkbox" checked={decoupe} onChange={(e) => setDecoupe(e.target.checked)} className="size-4 rounded border-ink-900/30 accent-gold-500" />
          </OptionRow>
        </div>

        {tente && erreursAffichees.length > 0 && (
          <div role="alert" className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3">
            <ul className="list-disc pl-5 text-sm text-red-800">
              {erreursAffichees.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        )}
        {error && <ErrorNote message={error} />}

        <Button onClick={creer} className="self-center">
          {t.createButton}
        </Button>
      </div>
    </ToolShell>
  )
}
