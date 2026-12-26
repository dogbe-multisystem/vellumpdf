import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Loader2, Scissors } from 'lucide-react'
import { langFromPath, type Lang } from '../lib/i18n'
import { closePdfJsDoc, openPdfJsDoc, readFileBytes, renderPageToCanvas } from '../lib/pdf'

/**
 * Choix des pages à la vignette, pour les outils qui faisaient taper des
 * numéros (« 1-3, 5 ») sans rien montrer : Extraire, Supprimer, Diviser,
 * PDF vers images. Le champ de numéros reste à côté — sur un document de
 * 300 pages, « 1-200 » va plus vite que 200 clics — et les deux restent
 * synchronisés : l'outil garde son texte, `formaterPlages` le réécrit après
 * un clic, `parsePageRanges` le relit après une saisie.
 *
 * Deux modes :
 * - sélection (`selection` / `onSelection`) : un clic choisit une page,
 *   Maj+clic choisit toute la plage depuis le clic précédent ;
 * - coupes (`coupes` / `onCoupes`) : les ciseaux d'une vignette coupent le
 *   document après cette page (Diviser).
 *
 * Les vignettes ne sont rendues qu'à l'approche de l'écran, une à la fois :
 * un document de plusieurs centaines de pages ne fige pas l'onglet.
 */

interface Copy {
  all: string
  none: string
  invert: string
  page: (n: number) => string
  cutAfter: (n: number) => string
  part: (n: number) => string
  hintSelect: string
  hintCut: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    all: 'Toutes',
    none: 'Aucune',
    invert: 'Inverser',
    page: (n) => `Page ${n}`,
    cutAfter: (n) => `Couper après la page ${n}`,
    part: (n) => `Doc. ${n}`,
    hintSelect: 'Cliquez sur une vignette pour la choisir ; Maj+clic choisit toute une plage.',
    hintCut: 'Les ciseaux d’une vignette coupent le document après cette page.',
  },
  de: {
    all: 'Alle',
    none: 'Keine',
    invert: 'Umkehren',
    page: (n) => `Seite ${n}`,
    cutAfter: (n) => `Nach Seite ${n} trennen`,
    part: (n) => `Dok. ${n}`,
    hintSelect: 'Klicken Sie auf ein Vorschaubild, um es zu wählen; Umschalt+Klick wählt einen ganzen Bereich.',
    hintCut: 'Die Schere eines Vorschaubilds trennt das Dokument nach dieser Seite.',
  },
  it: {
    all: 'Tutte',
    none: 'Nessuna',
    invert: 'Inverti',
    page: (n) => `Pagina ${n}`,
    cutAfter: (n) => `Dividi dopo la pagina ${n}`,
    part: (n) => `Doc. ${n}`,
    hintSelect: 'Clicchi su una miniatura per sceglierla; Maiusc+clic sceglie un intero intervallo.',
    hintCut: 'Le forbici di una miniatura dividono il documento dopo quella pagina.',
  },
  en: {
    all: 'All',
    none: 'None',
    invert: 'Invert',
    page: (n) => `Page ${n}`,
    cutAfter: (n) => `Split after page ${n}`,
    part: (n) => `Doc. ${n}`,
    hintSelect: 'Click a thumbnail to choose it; Shift+click chooses a whole range.',
    hintCut: 'A thumbnail’s scissors split the document after that page.',
  },
  es: {
    all: 'Todas',
    none: 'Ninguna',
    invert: 'Invertir',
    page: (n) => `Página ${n}`,
    cutAfter: (n) => `Dividir después de la página ${n}`,
    part: (n) => `Doc. ${n}`,
    hintSelect: 'Haga clic en una miniatura para elegirla; Mayús+clic elige todo un intervalo.',
    hintCut: 'Las tijeras de una miniatura dividen el documento después de esa página.',
  },
  pt: {
    all: 'Todas',
    none: 'Nenhuma',
    invert: 'Inverter',
    page: (n) => `Página ${n}`,
    cutAfter: (n) => `Dividir depois da página ${n}`,
    part: (n) => `Doc. ${n}`,
    hintSelect: 'Clique numa miniatura para escolhê-la; Shift+clique escolhe um intervalo inteiro.',
    hintCut: 'A tesoura de uma miniatura divide o documento depois dessa página.',
  },
  hi: {
    all: 'सभी',
    none: 'कोई नहीं',
    invert: 'उलटें',
    page: (n) => `पृष्ठ ${n}`,
    cutAfter: (n) => `पृष्ठ ${n} के बाद काटें`,
    part: (n) => `दस्ता. ${n}`,
    hintSelect: 'किसी थंबनेल पर क्लिक करके उसे चुनें; Shift+क्लिक से पूरा क्रम चुना जाता है।',
    hintCut: 'थंबनेल की कैंची दस्तावेज़ को उस पृष्ठ के बाद काट देती है।',
  },
  ar: {
    all: 'الكل',
    none: 'لا شيء',
    invert: 'عكس التحديد',
    page: (n) => `الصفحة ${n}`,
    cutAfter: (n) => `القص بعد الصفحة ${n}`,
    part: (n) => `مستند ${n}`,
    hintSelect: 'انقر على صورة مصغّرة لاختيارها؛ والنقر مع Shift يختار نطاقًا كاملًا.',
    hintCut: 'رمز المقص على أي صورة مصغّرة يقسم المستند بعد تلك الصفحة.',
  },
  th: {
    all: 'ทั้งหมด',
    none: 'ไม่เลือก',
    invert: 'สลับการเลือก',
    page: (n) => `หน้า ${n}`,
    cutAfter: (n) => `ตัดหลังหน้า ${n}`,
    part: (n) => `เอกสาร ${n}`,
    hintSelect: 'คลิกที่ภาพขนาดย่อเพื่อเลือก กด Shift แล้วคลิกเพื่อเลือกทั้งช่วง',
    hintCut: 'กรรไกรบนภาพขนาดย่อจะตัดเอกสารหลังหน้านั้น',
  },
  ja: {
    all: 'すべて',
    none: 'なし',
    invert: '反転',
    page: (n) => `${n}ページ`,
    cutAfter: (n) => `${n}ページの後で分割`,
    part: (n) => `文書${n}`,
    hintSelect: 'サムネイルをクリックして選択します。Shiftキーを押しながらクリックすると、範囲をまとめて選択できます。',
    hintCut: 'サムネイルのはさみアイコンで、そのページの後ろでドキュメントを分割します。',
  },
  uk: {
    all: 'Усі',
    none: 'Жодної',
    invert: 'Інвертувати',
    page: (n) => `Сторінка ${n}`,
    cutAfter: (n) => `Розділити після сторінки ${n}`,
    part: (n) => `Док. ${n}`,
    hintSelect: 'Натисніть на мініатюру, щоб вибрати її; Shift+клік вибирає цілий діапазон.',
    hintCut: 'Ножиці на мініатюрі розділяють документ після цієї сторінки.',
  },
  ko: {
    all: '모두',
    none: '없음',
    invert: '선택 반전',
    page: (n) => `${n}페이지`,
    cutAfter: (n) => `${n}페이지 뒤에서 나누기`,
    part: (n) => `문서 ${n}`,
    hintSelect: '축소판을 클릭하여 선택하세요. Shift 키를 누른 채 클릭하면 범위 전체가 선택됩니다.',
    hintCut: '축소판의 가위 아이콘은 해당 페이지 뒤에서 문서를 나눕니다.',
  },
  ru: {
    all: 'Все',
    none: 'Ни одной',
    invert: 'Инвертировать',
    page: (n) => `Страница ${n}`,
    cutAfter: (n) => `Разрезать после страницы ${n}`,
    part: (n) => `Док. ${n}`,
    hintSelect: 'Нажмите на миниатюру, чтобы выбрать её; Shift+щелчок выбирает целый диапазон.',
    hintCut: 'Ножницы на миниатюре разрезают документ после этой страницы.',
  },
  zh: {
    all: '全选',
    none: '全不选',
    invert: '反选',
    page: (n) => `第 ${n} 页`,
    cutAfter: (n) => `在第 ${n} 页之后拆开`,
    part: (n) => `文档 ${n}`,
    hintSelect: '点击缩略图即可选择；按住 Shift 点击，可选择一整段页面。',
    hintCut: '缩略图上的剪刀会在该页之后把文档拆开。',
  },
  pl: {
    all: 'Wszystkie',
    none: 'Żadna',
    invert: 'Odwróć',
    page: (n) => `Strona ${n}`,
    cutAfter: (n) => `Podziel po stronie ${n}`,
    part: (n) => `Dok. ${n}`,
    hintSelect: 'Proszę kliknąć miniaturę, aby ją wybrać; Shift+klik wybiera cały zakres.',
    hintCut: 'Nożyczki na miniaturze dzielą dokument po tej stronie.',
  },
  tr: {
    all: 'Tümü',
    none: 'Hiçbiri',
    invert: 'Tersine çevir',
    page: (n) => `Sayfa ${n}`,
    cutAfter: (n) => `${n}. sayfadan sonra böl`,
    part: (n) => `Belge ${n}`,
    hintSelect: 'Seçmek için bir küçük resme tıklayın; Shift+tıklama bütün bir aralığı seçer.',
    hintCut: 'Bir küçük resmin makası, belgeyi o sayfadan sonra böler.',
  },
  id: {
    all: 'Semua',
    none: 'Tidak ada',
    invert: 'Balikkan',
    page: (n) => `Halaman ${n}`,
    cutAfter: (n) => `Potong setelah halaman ${n}`,
    part: (n) => `Dok. ${n}`,
    hintSelect: 'Klik miniatur untuk memilihnya; Shift+klik memilih seluruh rentang.',
    hintCut: 'Gunting pada miniatur memotong dokumen setelah halaman tersebut.',
  },
  nl: {
    all: 'Alle',
    none: 'Geen',
    invert: 'Omkeren',
    page: (n) => `Pagina ${n}`,
    cutAfter: (n) => `Na pagina ${n} splitsen`,
    part: (n) => `Doc. ${n}`,
    hintSelect: 'Klik op een miniatuur om die te kiezen; Shift+klik kiest een heel bereik.',
    hintCut: 'De schaar van een miniatuur splitst het document na die pagina.',
  },
  vi: {
    all: 'Tất cả',
    none: 'Không có',
    invert: 'Đảo ngược',
    page: (n) => `Trang ${n}`,
    cutAfter: (n) => `Tách sau trang ${n}`,
    part: (n) => `Tài liệu ${n}`,
    hintSelect: 'Nhấp vào một hình thu nhỏ để chọn nó; Shift+nhấp để chọn cả một khoảng.',
    hintCut: 'Biểu tượng kéo trên một hình thu nhỏ tách tài liệu sau trang đó.',
  },
}

const LARGEUR_VIGNETTE = 120
/** Vignettes rendues sans attendre l'observateur : la première rangée visible, et plus. */
const DEMANDEES_D_OFFICE = 24

export function SelecteurPages({
  file,
  pageCount,
  selection,
  onSelection,
  ton = 'garder',
  coupes,
  onCoupes,
}: {
  file: File
  pageCount: number
  selection?: number[]
  onSelection?: (indices: number[]) => void
  /** Pages choisies : à garder (bordure or) ou à retirer (grisées, barrées). */
  ton?: 'garder' | 'retirer'
  coupes?: number[]
  onCoupes?: (apres: number[]) => void
}) {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [vignettes, setVignettes] = useState<Record<number, string>>({})
  const dernierClic = useRef<number | null>(null)
  const modeCoupe = !!onCoupes

  // Rendu à la demande : une file d'indices demandés par l'observateur,
  // traitée une page à la fois sur un seul document pdf.js.
  const demandes = useRef<number[]>([])
  const reveil = useRef<() => void>(() => {})
  useEffect(() => {
    let fini = false
    let doc: Awaited<ReturnType<typeof openPdfJsDoc>> | null = null
    const faits = new Set<number>()
    void (async () => {
      try {
        doc = await openPdfJsDoc(await readFileBytes(file))
      } catch {
        return
      }
      while (!fini) {
        const i = demandes.current.shift()
        if (i === undefined) {
          await new Promise<void>((ok) => (reveil.current = ok))
          continue
        }
        if (faits.has(i)) continue
        faits.add(i)
        try {
          const page = await doc.getPage(i + 1)
          const echelle = LARGEUR_VIGNETTE / page.getViewport({ scale: 1 }).width
          const { canvas } = await renderPageToCanvas(doc, i, echelle)
          if (!fini) setVignettes((v) => ({ ...v, [i]: canvas.toDataURL('image/png') }))
        } catch {
          // Page illisible : la vignette reste en attente, le choix reste possible.
        }
      }
    })()
    return () => {
      fini = true
      reveil.current()
      if (doc) void closePdfJsDoc(doc)
    }
  }, [file])

  const grille = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const racine = grille.current
    if (!racine) return
    const obs = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (!e.isIntersecting) continue
          const i = Number((e.target as HTMLElement).dataset.page)
          demandes.current.push(i)
          obs.unobserve(e.target)
        }
        reveil.current()
      },
      { root: racine, rootMargin: '200px' },
    )
    // Les premières vignettes sont demandées d'office : elles sont visibles
    // à l'ouverture, et un onglet en arrière-plan ne déclenche pas
    // l'observateur. Il ne gère que la suite, au défilement.
    const premieres = Math.min(DEMANDEES_D_OFFICE, pageCount)
    for (let i = 0; i < premieres; i++) demandes.current.push(i)
    reveil.current()
    racine.querySelectorAll('[data-page]').forEach((el) => {
      if (Number((el as HTMLElement).dataset.page) >= premieres) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [pageCount])

  const choisies = new Set(selection ?? [])
  const coupe = new Set(coupes ?? [])

  const cliquer = (i: number, plage: boolean) => {
    if (!onSelection) return
    const suivant = new Set(choisies)
    if (plage && dernierClic.current !== null) {
      const [a, b] = [Math.min(dernierClic.current, i), Math.max(dernierClic.current, i)]
      for (let p = a; p <= b; p++) suivant.add(p)
    } else if (suivant.has(i)) {
      suivant.delete(i)
    } else {
      suivant.add(i)
    }
    dernierClic.current = i
    onSelection([...suivant].sort((x, y) => x - y))
  }

  const basculerCoupe = (i: number) => {
    if (!onCoupes) return
    const suivant = new Set(coupe)
    if (suivant.has(i)) suivant.delete(i)
    else suivant.add(i)
    onCoupes([...suivant].sort((x, y) => x - y))
  }

  // Numéro du document produit, pour chaque page, en mode coupes.
  const partie: number[] = []
  for (let i = 0, n = 1; i < pageCount; i++) {
    partie.push(n)
    if (coupe.has(i)) n++
  }

  const toutes = Array.from({ length: pageCount }, (_, i) => i)
  const boutonAction =
    'cursor-pointer rounded-full border border-ink-900/15 px-3 py-1 text-xs font-medium text-ink-700 transition hover:border-ink-900/40'

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-500">{modeCoupe ? t.hintCut : t.hintSelect}</p>
        {!modeCoupe && (
          <div className="flex gap-1.5">
            <button type="button" className={boutonAction} onClick={() => onSelection?.(toutes)}>
              {t.all}
            </button>
            <button type="button" className={boutonAction} onClick={() => onSelection?.([])}>
              {t.none}
            </button>
            <button
              type="button"
              className={boutonAction}
              onClick={() => onSelection?.(toutes.filter((i) => !choisies.has(i)))}
            >
              {t.invert}
            </button>
          </div>
        )}
      </div>
      <ol
        ref={grille}
        className="grid max-h-[480px] grid-cols-3 gap-2.5 overflow-y-auto rounded-xl bg-vellum-100/50 p-2 sm:grid-cols-4 md:grid-cols-6"
      >
        {toutes.map((i) => {
          const choisie = choisies.has(i)
          const retiree = choisie && ton === 'retirer'
          const vignette = vignettes[i]
          const contenu = (
            <>
              <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-md bg-white">
                {vignette ? (
                  <img src={vignette} alt="" className={`h-full w-full object-contain ${retiree ? 'opacity-35 grayscale' : ''}`} />
                ) : (
                  <span className="flex h-full w-full items-center justify-center">
                    <Loader2 className="size-4 animate-spin text-ink-500/40" />
                  </span>
                )}
                {retiree && (
                  <span aria-hidden className="absolute inset-0 m-auto h-0.5 w-3/4 rotate-[-35deg] bg-red-700/70" />
                )}
              </span>
              <span className="mt-1 block text-center text-[11px] font-medium text-ink-700">
                {modeCoupe ? `${i + 1} · ${t.part(partie[i])}` : i + 1}
              </span>
            </>
          )
          return (
            <li key={i} data-page={i} className="relative">
              {modeCoupe ? (
                <div
                  className={`rounded-lg border-2 p-1 ${partie[i] % 2 ? 'border-ink-900/10 bg-white/60' : 'border-gold-400/40 bg-gold-400/10'}`}
                >
                  {contenu}
                  {i < pageCount - 1 && (
                    <button
                      type="button"
                      onClick={() => basculerCoupe(i)}
                      aria-label={t.cutAfter(i + 1)}
                      aria-pressed={coupe.has(i)}
                      title={t.cutAfter(i + 1)}
                      className={`absolute -right-2 top-1/3 z-10 flex size-7 cursor-pointer items-center justify-center rounded-full border shadow-card transition ${
                        coupe.has(i)
                          ? 'border-ink-900 bg-ink-900 text-gold-300'
                          : 'border-ink-900/15 bg-white text-ink-500 hover:text-ink-900'
                      }`}
                    >
                      <Scissors className="size-3.5" />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => cliquer(i, e.shiftKey)}
                  aria-pressed={choisie}
                  aria-label={t.page(i + 1)}
                  className={`block w-full cursor-pointer rounded-lg border-2 p-1 transition ${
                    choisie
                      ? ton === 'retirer'
                        ? 'border-red-700/60 bg-red-50'
                        : 'border-gold-400 bg-gold-400/15'
                      : 'border-transparent hover:border-ink-900/20'
                  }`}
                >
                  {contenu}
                </button>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
