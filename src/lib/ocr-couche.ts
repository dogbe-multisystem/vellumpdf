import type { PDFDocument, PDFPage } from 'pdf-lib'

/**
 * Couche de texte invisible d'un PDF cherchable, pour toutes les écritures.
 *
 * Tesseract sait écrire lui-même une page PDF « texte seul » : chaque mot y
 * est posé en mode invisible (3 Tr) avec sa police GlyphLessFont, codée en
 * Identity-H avec une table ToUnicode identité. Le texte extrait est donc
 * l'Unicode exact reconnu, quelle que soit l'écriture (polonais, grec,
 * cyrillique, arabe, chinois…), là où une police standard WinAnsi ne savait
 * écrire que l'alphabet latin d'Europe de l'Ouest. La page est calculée sur
 * l'image même qui a été reconnue : mots et lignes tombent à leur place,
 * inclinaison du scan comprise.
 *
 * Ce module pose cette page, sous forme d'objet de formulaire (XObject), sur
 * la page de destination : la page d'origine garde son contenu intact et
 * gagne seulement la couche invisible.
 */

/** Matrice PDF [a b c d e f] : x' = a·x + c·y + e, y' = b·x + d·y + f. */
export type Matrice = [number, number, number, number, number, number]

/** Produit m1 × m2 (appliquer m1, puis m2), convention des matrices PDF. */
export function multiplier(m1: Matrice, m2: Matrice): Matrice {
  const [a1, b1, c1, d1, e1, f1] = m1
  const [a2, b2, c2, d2, e2, f2] = m2
  return [
    a1 * a2 + b1 * c2,
    a1 * b2 + b1 * d2,
    c1 * a2 + d1 * c2,
    c1 * b2 + d1 * d2,
    e1 * a2 + f1 * c2 + e2,
    e1 * b2 + f1 * d2 + f2,
  ]
}

export function inverser(m: Matrice): Matrice {
  const [a, b, c, d, e, f] = m
  const det = a * d - b * c
  return [d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det]
}

/**
 * Matrice qui envoie l'espace de l'image reconnue — pixels, origine en haut à
 * gauche, y vers le bas — dans l'espace utilisateur de la page PDF, à partir
 * de la transformation du viewport pdf.js qui a servi au rendu. Elle tient
 * compte de la rotation de la page (/Rotate) et de sa zone visible (CropBox)
 * exactement comme le rendu l'a fait.
 */
export function matriceImageVersPage(transformViewport: number[]): Matrice {
  return inverser(transformViewport.slice(0, 6) as Matrice)
}

/** Un mot de la page « texte seul » de Tesseract, lu dans son flux de contenu. */
interface Mot {
  /** Ligne du flux où il est écrit : Tesseract ouvre chaque ligne de texte par un saut de ligne. */
  ligne: number
  /** Matrice de texte du mot : son origine et son orientation dans la page. */
  m: Matrice
  police: string
  taille: number
  /** Étirement horizontal (Tz), en pour cent. */
  etirement: number
  /** Codes Identity-H du mot : UTF-16 en hexadécimal, quatre chiffres par code. */
  hex: string
}

const ESPACE = '0020'

/** Texte Unicode d'un mot (les codes Identity-H de Tesseract sont de l'UTF-16). */
function texteDuMot(hex: string): string {
  const unites: number[] = []
  for (let i = 0; i < hex.length; i += 4) unites.push(parseInt(hex.slice(i, i + 4), 16))
  return String.fromCharCode(...unites)
}

function hexDuTexte(texte: string): string {
  let hex = ''
  for (let i = 0; i < texte.length; i++) hex += texte.charCodeAt(i).toString(16).toUpperCase().padStart(4, '0')
  return hex
}

/**
 * Lit les mots du flux de contenu d'une page de Tesseract. `null` si le flux
 * n'a pas la forme attendue (opérateur inconnu, crénage, chaîne littérale) :
 * mieux vaut alors garder la page telle quelle que la réécrire de travers.
 */
function lireMots(flux: string): Mot[] | null {
  const mots: Mot[] = []
  let ligne: Matrice = [1, 0, 0, 1, 0, 0]
  let police = ''
  let taille = 0
  let etirement = 100
  let pile: (number | string)[] = []
  let dansTableau: string[] | null = null

  const nombres = (n: number): number[] | null => {
    if (pile.length !== n || pile.some((v) => typeof v !== 'number')) return null
    return pile as number[]
  }

  const lignesFlux = flux.split('\n')
  for (let numeroLigne = 0; numeroLigne < lignesFlux.length; numeroLigne++) {
    const jetons = lignesFlux[numeroLigne].match(/<[0-9A-Fa-f\s]*>|\[|\]|\/[^\s/[\]<>()]+|[^\s/[\]<>()]+|[()]/g) ?? []
    for (const jeton of jetons) {
      if (jeton === '(' || jeton === ')') return null
      if (dansTableau) {
        if (jeton === ']') {
          pile.push(dansTableau.join(''))
          dansTableau = null
        } else if (jeton.startsWith('<')) {
          dansTableau.push(jeton)
        } else {
          return null
        }
        continue
      }
      if (jeton === '[') {
        dansTableau = []
        continue
      }
      if (jeton.startsWith('/')) {
        pile.push(jeton)
        continue
      }
      const valeur = Number(jeton)
      if (Number.isFinite(valeur)) {
        pile.push(valeur)
        continue
      }
      switch (jeton) {
        case 'q':
        case 'Q':
        case 'cm':
        case 'Tr':
        case 'ET':
          // Le « q … cm Q » vide de Tesseract et le mode invisible, réécrits à la sortie.
          break
        case 'BT':
          ligne = [1, 0, 0, 1, 0, 0]
          break
        case 'Tm': {
          const v = nombres(6)
          if (!v) return null
          ligne = [v[0], v[1], v[2], v[3], v[4], v[5]]
          break
        }
        case 'Td': {
          // Td déplace la matrice de ligne dans son propre repère.
          const v = nombres(2)
          if (!v) return null
          const [a, b, c, d, e, f] = ligne
          ligne = [a, b, c, d, e + v[0] * a + v[1] * c, f + v[0] * b + v[1] * d]
          break
        }
        case 'Tf':
          if (pile.length !== 2 || typeof pile[0] !== 'string' || typeof pile[1] !== 'number') return null
          police = pile[0]
          taille = pile[1]
          break
        case 'Tz': {
          const v = nombres(1)
          if (!v) return null
          etirement = v[0]
          break
        }
        case 'TJ': {
          if (pile.length !== 1 || typeof pile[0] !== 'string' || !police) return null
          const hex = pile[0].replace(/[<>\s]/g, '').toUpperCase()
          if (hex.length === 0 || hex.length % 4 !== 0) return null
          mots.push({ ligne: numeroLigne, m: [...ligne], police, taille, etirement, hex })
          break
        }
        default:
          return null
      }
      pile = []
    }
  }
  return dansTableau ? null : mots
}

/**
 * Pour chaque mot, dit si le texte reconnu par Tesseract met une espace après
 * lui. Le moteur de PDF de Tesseract en ajoute une après chaque mot, même là
 * où la langue n'en met pas : le chinois, le japonais ou le thaï copiés depuis
 * la couche devenaient « 光学 字符 识别 ». Son texte brut, lui, est juste. On
 * aligne les deux, caractère par caractère ; `null` s'ils divergent.
 */
function espacesDuTexte(mots: Mot[], texteReconnu: string): boolean[] | null {
  const caracteres: string[] = []
  const suiviDEspace: boolean[] = []
  for (const ch of texteReconnu) {
    if (/\s/u.test(ch)) {
      if (caracteres.length > 0) suiviDEspace[caracteres.length - 1] = true
    } else {
      caracteres.push(ch)
      suiviDEspace.push(false)
    }
  }
  const resultat: boolean[] = []
  let i = 0
  for (const mot of mots) {
    const propres = Array.from(texteDuMot(mot.hex)).filter((ch) => !/\s/u.test(ch))
    for (const ch of propres) {
      if (caracteres[i] !== ch) return null
      i++
    }
    resultat.push(propres.length === 0 || suiviDEspace[i - 1])
  }
  return i === caracteres.length ? resultat : null
}

/**
 * Remet dans l'ordre visuel les lignes écrites de droite à gauche.
 *
 * Tesseract écrit ces mots dans l'ordre logique, avec une matrice de texte
 * retournée en miroir (a < 0) pour que les glyphes avancent vers la gauche.
 * Les lecteurs PDF, eux, supposent que les glyphes sont rangés de gauche à
 * droite et inversent les passages de droite à gauche à l'extraction : pdf.js
 * comme l'Aperçu de macOS rendaient chaque mot à l'envers au copier-coller.
 * On réécrit la ligne comme le ferait un logiciel de mise en page : chaque
 * mot en miroir reçoit ses caractères dans l'ordre visuel, une matrice non
 * retournée et son origine à son extrémité gauche, puis les mots de la ligne
 * sont rangés de gauche à droite — chiffres et noms latins compris, qui
 * gardent leur propre sens.
 */
function lignePourLecteur(groupe: Mot[]): Mot[] {
  const enMiroir = (mot: Mot) => mot.m[0] * mot.m[3] - mot.m[1] * mot.m[2] < 0
  if (!groupe.some(enMiroir)) return groupe
  const redresse = groupe.map((mot) => {
    if (!enMiroir(mot)) return mot
    const [a, b, c, d, e, f] = mot.m
    // GlyphLessFont donne 500/1000 em à chaque code de deux octets.
    const largeur = (mot.hex.length / 4) * 0.5 * mot.taille * (mot.etirement / 100)
    // Inversion par point de code : une paire de substitution reste entière.
    const inverse = Array.from(texteDuMot(mot.hex)).reverse().join('')
    return { ...mot, m: [-a, -b, c, d, e + largeur * a, f + largeur * b] as Matrice, hex: hexDuTexte(inverse) }
  })
  const [a, b] = redresse[0].m
  return redresse.sort((x, y) => x.m[4] * a + x.m[5] * b - (y.m[4] * a + y.m[5] * b))
}

/**
 * Réécrit le flux de contenu d'une page « texte seul » de Tesseract pour que
 * le texte copié ou cherché dans le PDF soit celui que Tesseract a reconnu :
 * espaces seulement là où le texte en a (`texteReconnu`, facultatif), lignes
 * de droite à gauche dans l'ordre que les lecteurs attendent. Renvoie `null`
 * quand il n'y a rien à corriger ou que le flux n'a pas la forme attendue :
 * la page de Tesseract est alors gardée telle quelle.
 */
export function corrigerCoucheTesseract(flux: string, texteReconnu?: string): string | null {
  const mots = lireMots(flux)
  if (!mots || mots.length === 0) return null
  let modifie = false

  const espaces = texteReconnu ? espacesDuTexte(mots, texteReconnu) : null
  if (espaces) {
    mots.forEach((mot, i) => {
      const n = mot.hex.length / 4
      if (espaces[i] || n < 2 || !mot.hex.endsWith(ESPACE)) return
      const [a, b, c, d] = mot.m
      // Un glyphe de moins ; le mot s'étire jusqu'au suivant de la même ligne,
      // sans quoi le lecteur verrait un blanc entre les deux et y remettrait
      // une espace. Un mot en miroir (droite à gauche) garde sa largeur.
      let largeur = n * 0.5 * mot.taille * (mot.etirement / 100)
      const suivant = mots[i + 1]
      if (suivant && suivant.ligne === mot.ligne && a * d - b * c > 0) {
        const ecart = (suivant.m[4] - mot.m[4]) * a + (suivant.m[5] - mot.m[5]) * b
        if (ecart > 0 && ecart < largeur * 3) largeur = ecart
      }
      const etirement = (largeur / ((n - 1) * 0.5 * mot.taille)) * 100
      mots[i] = { ...mot, hex: mot.hex.slice(0, -4), etirement }
      modifie = true
    })
  }

  // Ligne presque horizontale (scan légèrement de travers) : pdf.js coupait
  // alors la ligne après chaque mot au copier-coller. Chaque mot garde son
  // origine exacte ; seule l'inclinaison à l'intérieur du mot, sous deux
  // degrés, est ramenée à zéro.
  mots.forEach((mot, i) => {
    const [a, b, c, d, e, f] = mot.m
    if (b === 0 && c === 0) return
    if (Math.abs(b) < 0.035 && Math.abs(c) < 0.035 && Math.abs(Math.abs(a) - 1) < 0.01 && Math.abs(Math.abs(d) - 1) < 0.01) {
      mots[i] = { ...mot, m: [Math.sign(a), 0, 0, Math.sign(d), e, f] }
      modifie = true
    }
  })

  const sortie: string[] = ['BT', '3 Tr']
  const nb = (v: number) => String(Math.round(v * 1000) / 1000)
  for (let debut = 0; debut < mots.length; ) {
    let fin = debut
    while (fin < mots.length && mots[fin].ligne === mots[debut].ligne) fin++
    const groupe = mots.slice(debut, fin)
    const pourLecteur = lignePourLecteur(groupe)
    if (pourLecteur !== groupe) modifie = true
    for (const mot of pourLecteur) {
      sortie.push(
        `${mot.m.map(nb).join(' ')} Tm ${mot.police} ${nb(mot.taille)} Tf ${nb(mot.etirement)} Tz [ <${mot.hex}> ] TJ`,
      )
    }
    debut = fin
  }
  sortie.push('ET')
  return modifie ? sortie.join('\n') : null
}

/**
 * Pose la page « texte seul » de Tesseract sur `page`. `imageVersPage` envoie
 * l'espace de l'image reconnue (pixels, y vers le bas) dans l'espace de
 * `page` ; `largeurImage` et `hauteurImage` sont les dimensions en pixels de
 * cette image ; `texteReconnu`, le texte brut du même appel à Tesseract.
 */
export async function poserCoucheTexte(
  lib: typeof import('pdf-lib'),
  doc: PDFDocument,
  page: PDFPage,
  pdfTesseract: Uint8Array,
  largeurImage: number,
  hauteurImage: number,
  imageVersPage: Matrice,
  texteReconnu?: string,
): Promise<void> {
  const { PDFDocument: Doc, PDFName, PDFRawStream, PDFArray, decodePDFRawStream } = lib
  const source = await Doc.load(pdfTesseract, { updateMetadata: false })
  const pageTexte = source.getPage(0)

  // Espaces et lignes de droite à gauche corrigés, si la page en a besoin.
  const contenus = pageTexte.node.Contents()
  const flux =
    contenus instanceof PDFArray
      ? contenus.size() === 1
        ? source.context.lookup(contenus.get(0))
        : null
      : contenus
  if (flux instanceof PDFRawStream) {
    const texte = new TextDecoder('latin1').decode(decodePDFRawStream(flux).decode())
    const corrige = corrigerCoucheTesseract(texte, texteReconnu)
    if (corrige) {
      const ref = source.context.register(source.context.flateStream(corrige))
      pageTexte.node.set(PDFName.of('Contents'), ref)
    }
  }

  const [incorporee] = await doc.embedPdf(source, [0])
  // Espace de la page Tesseract (points, y vers le haut) → pixels de l'image
  // (y vers le bas) → espace de la page de destination.
  const versImage: Matrice = [
    largeurImage / incorporee.width,
    0,
    0,
    -hauteurImage / incorporee.height,
    0,
    hauteurImage,
  ]
  const [a, b, c, d, e, f] = multiplier(versImage, imageVersPage)
  const nom = page.node.newXObject('CoucheOcr', incorporee.ref)
  page.pushOperators(
    lib.pushGraphicsState(),
    lib.concatTransformationMatrix(a, b, c, d, e, f),
    lib.drawObject(nom),
    lib.popGraphicsState(),
  )
}
