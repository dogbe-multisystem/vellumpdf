/**
 * Nettoyage d'un texte copié depuis un assistant conversationnel (ChatGPT,
 * Claude, Gemini, Copilot), entièrement local.
 *
 * Deux volets qui ne se mélangent pas :
 * - `analyser` relève des corrections TECHNIQUES et déterministes (caractères
 *   invisibles, espaces, lettres sosies, restes de Markdown, renvois de
 *   citation, traceurs de liens, phrases d'accueil et de fin du chatbot).
 *   Chacune garde ses positions dans le texte d'origine : `appliquer` en
 *   rejoue n'importe quel sous-ensemble, si bien que chaque correction
 *   s'annule seule ;
 * - `reperer` signale des INDICES de style (tournures fréquentes chez les IA,
 *   tirets cadratins en série, énumérations en trois, émojis en tête de
 *   ligne). Ce ne sont que des surlignages : aucun score, aucun verdict. Les
 *   détecteurs « écrit par une IA à X % » se trompent trop souvent, surtout
 *   sur les textes de personnes qui écrivent dans une langue apprise, pour
 *   qu'un outil VellumPDF en affiche un.
 *
 * Les listes de formules et de tournures couvrent le français, l'allemand,
 * l'italien et l'anglais (`LANGUES_COUVERTES`), appliquées ensemble : un
 * texte n'a pas à déclarer sa langue.
 */

export type Famille =
  | 'interface'
  | 'formules'
  | 'citations'
  | 'liens'
  | 'markdown'
  | 'homoglyphes'
  | 'espaces'
  | 'invisibles'

/** Ordre d'affichage et de priorité : une famille plus haut l'emporte en cas de chevauchement. */
export const FAMILLES: Famille[] = [
  'interface',
  'formules',
  'citations',
  'liens',
  'markdown',
  'homoglyphes',
  'espaces',
  'invisibles',
]

/** Langues dont les formules de chatbot et les tournures sont reconnues. */
export const LANGUES_COUVERTES = ['fr', 'de', 'it', 'en'] as const

/** Sous-type d'une correction, pour son libellé dans l'interface. */
export type CodeCorrection =
  | 'interface'
  | 'ouverture'
  | 'cloture'
  | 'reference'
  | 'traceur'
  | 'titre'
  | 'gras'
  | 'italique'
  | 'code'
  | 'bloc-code'
  | 'puce'
  | 'citation-bloc'
  | 'separateur'
  | 'lien'
  | 'homoglyphe'
  | 'espace'
  | 'saut'
  | 'invisible'

/** Remplacement d'une plage [debut, fin[ du texte d'origine. */
export interface Morceau {
  debut: number
  fin: number
  remplacement: string
}

export interface Correction {
  id: number
  famille: Famille
  code: CodeCorrection
  /** Plages touchées : plusieurs pour un gras (`**` ouvrant et fermant). */
  morceaux: Morceau[]
  /** Texte d'origine concerné, de la première à la dernière plage. */
  avant: string
  /** Même passage une fois corrigé. */
  apres: string
  /** Précision affichable : point de code (« U+200B »), lettre (« а → a »)… */
  detail?: string
}

/** Fins de ligne Windows et anciennes Mac ramenées à `\n` (avant toute analyse). */
export function normaliserFinsDeLigne(texte: string): string {
  return texte.replace(/\r\n?/g, '\n')
}

/* ------------------------------------------------------------------------ */
/* Outils internes                                                          */
/* ------------------------------------------------------------------------ */

interface Candidat {
  famille: Famille
  code: CodeCorrection
  morceaux: Morceau[]
  detail?: string
}

const pointDeCode = (c: string) => `U+${c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`

/** Début de chaque ligne et fin (sans le `\n`). */
function lignes(texte: string): { debut: number; fin: number }[] {
  const res: { debut: number; fin: number }[] = []
  let debut = 0
  for (;;) {
    const i = texte.indexOf('\n', debut)
    if (i === -1) {
      res.push({ debut, fin: texte.length })
      return res
    }
    res.push({ debut, fin: i })
    debut = i + 1
  }
}

const estVide = (s: string) => /^[\s\u200B-\u200D\u2060\uFEFF]*$/.test(s)

/** Préfixe toléré devant une formule : décorations Markdown, invisibles, émojis. */
const DECOR = String.raw`[\s*_#>\u200B-\u200D\u2060\uFEFF\p{Extended_Pictographic}\uFE0F]*`
const APO = `['’]`

/** Rend `'` souple (apostrophe droite ou typographique) dans une source de regex. */
const souple = (source: string) => source.replace(/'/g, APO)

/* ------------------------------------------------------------------------ */
/* Restes de l'interface du chatbot                                          */
/* ------------------------------------------------------------------------ */

/** Lignes ajoutées par l'interface quand on copie une conversation ou un bloc de code. */
const LIGNE_INTERFACE = new RegExp(
  souple(
    String.raw`^\s*(?:copier le code|copy code|code kopieren|copia codice|` +
      String.raw`chatgpt a dit|chatgpt said|chatgpt hat gesagt|chatgpt ha detto|` +
      String.raw`vous avez dit|you said|du hast gesagt|sie haben gesagt|hai detto|` +
      String.raw`(?:thought|reasoned) for [^\n]{1,20}|réfléchi pendant [^\n]{1,20}|réflexion (?:pendant|durant) [^\n]{1,20}|` +
      String.raw`nachgedacht für [^\n]{1,20}|ha ragionato per [^\n]{1,20}|ragionato per [^\n]{1,20})\s*:?\s*$`,
  ),
  'iu',
)

/** En-tête du bloc d'écriture de ChatGPT, copié en première ligne (« Écriture »). */
const ENTETE_BLOC = /^\s*(?:écriture|writing|schreiben|scrittura)\s*$/iu

/** Compteur d'une pastille de sources de ChatGPT : « +1 », « +2 ». */
const COMPTEUR_SOURCES = /^\s*\+\d{1,2}\s*$/

/** Ligne qui n'est qu'un nom de domaine (« bk.admin.ch ») : pastille de source. */
const DOMAINE_SEUL = /^\s*(?:[\w-]+\.)+[a-z]{2,}\s*$/iu

/**
 * Plage qui retire les lignes i…j sans laisser de trou : collée au texte
 * précédent quand la ligne d'avant est pleine, sinon avec les lignes vides
 * qui suivent.
 */
function plageLignes(texte: string, ls: { debut: number; fin: number }[], i: number, j: number): Morceau {
  const prec = ls[i - 1]
  if (prec && !estVide(texte.slice(prec.debut, prec.fin))) {
    return { debut: prec.fin, fin: ls[j].fin, remplacement: '' }
  }
  let k = j + 1
  while (k < ls.length && estVide(texte.slice(ls[k].debut, ls[k].fin))) k++
  return { debut: ls[i].debut, fin: k < ls.length ? ls[k].debut : texte.length, remplacement: '' }
}

function trouverInterface(texte: string): Candidat[] {
  const res: Candidat[] = []
  const ls = lignes(texte)
  const contenu = (k: number) => texte.slice(ls[k].debut, ls[k].fin)
  const pleine = (k: number) => k >= 0 && k < ls.length && !estVide(contenu(k))
  const retirer = (i: number, j: number) =>
    res.push({ famille: 'interface', code: 'interface', morceaux: [plageLignes(texte, ls, i, j)] })

  // « Écriture » seul en tête, suivi d'une ligne vide.
  const premiere = ls.findIndex((_, k) => pleine(k))
  if (premiere !== -1 && ENTETE_BLOC.test(contenu(premiere)) && !pleine(premiere + 1) && premiere + 1 < ls.length) {
    retirer(premiere, premiere)
  }

  // Pastilles de sources : un nom (« Portail PME de l'SECO ») puis « +1 ».
  const pastilles = new Set<string>()
  const prises = new Set<number>()
  ls.forEach((_, k) => {
    if (!COMPTEUR_SOURCES.test(contenu(k))) return
    let n = k - 1
    while (n >= 0 && !pleine(n)) n--
    const nom = n >= 0 ? contenu(n).trim() : ''
    const estNom = nom.length > 0 && nom.length <= 60 && !/[.!?:;]$/.test(nom) && !/^[-*+•#>]/.test(nom)
    if (estNom) pastilles.add(nom)
    const i = estNom ? n : k
    for (let x = i; x <= k; x++) prises.add(x)
    retirer(i, k)
  })
  ls.forEach((_, k) => {
    if (prises.has(k) || !pleine(k)) return
    const ligne = contenu(k).trim()
    if (k === premiere && ENTETE_BLOC.test(ligne)) return
    if (pastilles.has(ligne) || DOMAINE_SEUL.test(ligne)) {
      prises.add(k)
      retirer(k, k)
    }
  })

  ls.forEach((_, k) => {
    if (prises.has(k) || !LIGNE_INTERFACE.test(contenu(k))) return
    // « python » ou « bash » juste au-dessus de « Copier le code » : l'étiquette
    // de langage du bloc, copiée avec lui.
    const i = /cop/i.test(contenu(k)) && pleine(k - 1) && /^[a-z0-9+#.-]{1,15}$/.test(contenu(k - 1).trim()) ? k - 1 : k
    retirer(i, k)
  })
  return res
}

/* ------------------------------------------------------------------------ */
/* Formules d'ouverture et de clôture                                       */
/* ------------------------------------------------------------------------ */

const INTERJECTIONS = [
  // fr
  'bien sûr', 'bien entendu', 'absolument', 'certainement', 'avec plaisir', 'parfait', 'tout à fait', 'volontiers',
  'excellente question', 'très bonne question', 'bonne question', 'super question', 'entendu',
  // de
  'gerne', 'sehr gerne', 'aber gerne', 'natürlich', 'selbstverständlich', 'klar', 'gute frage', 'sehr gute frage', 'absolut',
  // it
  'certo', 'certamente', 'assolutamente', 'ottima domanda', 'bella domanda', 'volentieri', 'con piacere', 'ma certo',
  // en
  'sure', 'certainly', 'absolutely', 'of course', 'great question', 'good question', 'happy to help', 'no problem',
  'definitely', 'got it', 'great idea',
]

/** « Bien sûr ! », « Gerne, », « Great question — » en tête de texte (jusqu'à la ponctuation). */
const OUVERTURE_INTERJECTION = new RegExp(
  '^' +
    DECOR +
    souple(String.raw`(?:(?:oui|ok|okay|yes|ja|sì|d'accord)[ ,!]+)?`) +
    `(?:${INTERJECTIONS.map(souple).join('|')})` +
    // Ponctuation juste après (« Bien sûr ! »), virgule devant une annonce
    // (« Bien sûr, voici … : ») ou court vocatif (« Avec plaisir, Léa ! »).
    // Jamais au-delà : « Certainement, la Révolution… » est du contenu.
    String.raw`(?![\p{L}])(?:[ \t]*[!.:…—–]+|[ \t]*,[ \t]*(?=(?:voici|voilà|ci-dessous|here|below|hier|nachfolgend|ecco|di seguito)(?![\p{L}]))|,[ \t]*[^.!?\n:,]{1,20}?[ \t]*!+)[*_]*[ \t]*`,
  'iu',
)

/** « Voici une version corrigée : », « Hier ist … : », « Ecco … : », « Here's … : » seuls sur leur ligne. */
const OUVERTURE_ANNONCE = new RegExp(
  '^' +
    DECOR +
    String.raw`(?:(?:oui|ok|okay|yes|ja|sì)[ ,!]+)?` +
    souple(String.raw`(?:voici|voilà|ci-dessous|hier (?:ist|sind|eine?|der|die|das|mein|meine|ihr|ihre|dein|deine)|nachfolgend|ecco|di seguito|here(?:'s| is| are)|below is)`) +
    String.raw`(?![\p{L}])[^\n]{0,200}?[:：][*_]*[ \t]*$`,
  'iu',
)

/** Phrases où l'assistant propose la suite ou souhaite bonne chance : jamais du contenu. */
const CLOTURE = new RegExp(
  souple(
    '^' +
      DECOR +
      '(?:' +
      [
        // fr
        String.raw`j'espère que (?:cela|ça|ceci|cette \S+) (?:vous|t')(?:aide|aidera|a aidé|sera utile|soit utile|convient|conviendra)`,
        String.raw`(?:souhaitez|voulez|aimeriez|veux|souhaites|aimerais|préférez|préfères)[- ](?:vous|tu) que je`,
        String.raw`(?:vous|tu) (?:voulez|veux|souhaitez|souhaites|aimeriez|aimerais) que je`,
        String.raw`si (?:vous|tu) (?:le )?(?:souhaitez|voulez|veux|souhaites|préférez|préfères|désirez|le souhaitez|en avez besoin|as besoin)[^.!?\n]{0,60}?je (?:peux|pourrais|pourrai)`,
        String.raw`je (?:peux|pourrais) (?:aussi|également|volontiers|ensuite|maintenant)`,
        String.raw`(?:dites|dis)-moi si`,
        String.raw`n'hésite[sz]? pas à (?:me (?:le )?(?:demander|dire|solliciter|redemander)|demander|revenir vers moi)`,
        String.raw`(?:as|avez)-(?:tu|vous) besoin d'autre chose`,
        String.raw`besoin d'autre chose`,
        String.raw`bonne (?:rédaction|révision|chance)`,
        // de
        String.raw`ich hoffe,? (?:das|dies|es) hilft`,
        String.raw`(?:möchtest du|möchten sie|willst du|wollen sie),? dass ich`,
        String.raw`soll ich`,
        String.raw`wenn (?:du|sie) (?:möchtest|möchten|willst|wollen)[^.!?\n]{0,60}?kann ich`,
        String.raw`ich kann (?:dir|ihnen)? ?(?:auch|gerne|gern)`,
        String.raw`(?:lass|lassen sie) (?:mich|es mich) wissen`,
        String.raw`(?:sag|sagen sie) (?:mir )?(?:gerne )?bescheid`,
        String.raw`viel erfolg`,
        // it
        String.raw`spero che (?:questo|ciò|ti|le|possa)`,
        String.raw`(?:vuoi|desideri|preferisci|vuole|desidera) che (?:io )?(?:ti|le|lo|la|ne)?`,
        String.raw`se (?:vuoi|desideri|preferisci|vuole|desidera)[^.!?\n]{0,60}?posso`,
        String.raw`posso (?:anche|inoltre)`,
        String.raw`(?:fammi|mi faccia) sapere`,
        String.raw`buona fortuna`,
        // en
        String.raw`(?:i )?hope (?:this|that|it) helps`,
        String.raw`let me know`,
        String.raw`(?:would|do) you (?:like|want) me to`,
        String.raw`want me to`,
        String.raw`if you(?:'d| would)? (?:like|want|prefer)[^.!?\n]{0,60}?i can`,
        String.raw`i can also`,
        String.raw`feel free to (?:ask|let me know|reach out)`,
        String.raw`(?:is there )?anything else (?:i can|you)`,
        String.raw`shall i`,
        String.raw`good luck`,
      ].join('|') +
      ')',
  ),
  'iu',
)

function trouverFormules(texte: string): Candidat[] {
  const res: Candidat[] = []
  const ls = lignes(texte)

  // Ouverture : la première ligne non vide, puis la suivante si la première
  // a disparu en entier (« Bien sûr ! » puis « Voici … : »).
  let i = ls.findIndex((l) => !estVide(texte.slice(l.debut, l.fin)))
  for (let tour = 0; tour < 2 && i !== -1 && i < ls.length; tour++) {
    const l = ls[i]
    const ligne = texte.slice(l.debut, l.fin)
    let fin = l.debut
    const inter = OUVERTURE_INTERJECTION.exec(ligne)
    if (inter) fin = l.debut + inter[0].length
    const reste = texte.slice(fin, l.fin)
    if (OUVERTURE_ANNONCE.test(reste)) fin = l.fin
    // « Bien sûr, voici la réponse. » sans deux-points : rien à retirer, sinon
    // la phrase commencerait par « voici » en minuscule.
    else if (inter && inter[0].trimEnd().endsWith(',')) fin = l.debut
    if (fin === l.debut) break
    const entiere = estVide(texte.slice(fin, l.fin))
    if (entiere) {
      // Ligne entière : on emporte aussi les lignes vides qui suivent.
      let j = i + 1
      while (j < ls.length && estVide(texte.slice(ls[j].debut, ls[j].fin))) j++
      fin = j < ls.length ? ls[j].debut : texte.length
      res.push({ famille: 'formules', code: 'ouverture', morceaux: [{ debut: l.debut, fin, remplacement: '' }] })
      i = j
    } else {
      res.push({ famille: 'formules', code: 'ouverture', morceaux: [{ debut: l.debut, fin, remplacement: '' }] })
      break
    }
  }

  // Clôture : on remonte les derniers paragraphes. Un paragraphe court qui
  // commence par une offre de l'assistant part en entier ; sinon seule sa
  // dernière phrase est examinée.
  const paragraphes: { debut: number; fin: number }[] = []
  {
    let p: { debut: number; fin: number } | null = null
    for (const l of ls) {
      if (estVide(texte.slice(l.debut, l.fin))) {
        if (p) paragraphes.push(p)
        p = null
      } else if (p) p.fin = l.fin
      else p = { debut: l.debut, fin: l.fin }
    }
    if (p) paragraphes.push(p)
  }
  const dejaPris = (d: number) => res.some((c) => c.morceaux.some((m) => d >= m.debut && d < m.fin))
  for (let k = paragraphes.length - 1, tour = 0; k >= 0 && tour < 3; k--, tour++) {
    const p = paragraphes[k]
    if (dejaPris(p.debut)) break
    const contenu = texte.slice(p.debut, p.fin)
    // Début du morceau : fin du paragraphe précédent, pour emporter la ligne
    // vide qui les sépare.
    // Un séparateur « --- » juste au-dessus part avec la clôture.
    const sep = (q: { debut: number; fin: number }) => /^[ \t]*([-*_])(?:[ \t]*\1){2,}[ \t]*$/.test(texte.slice(q.debut, q.fin))
    const avant =
      k > 1 && sep(paragraphes[k - 1]) ? paragraphes[k - 2].fin : k > 0 ? paragraphes[k - 1].fin : p.debut
    if (CLOTURE.test(contenu) && contenu.length <= 400) {
      res.push({ famille: 'formules', code: 'cloture', morceaux: [{ debut: avant, fin: p.fin, remplacement: '' }] })
      continue
    }
    // Dernière phrase du paragraphe : « … fin du texte. Voulez-vous que je … ? »
    const phrases = [...contenu.matchAll(/[.!?…:](?:[*_]*)[ \t\n]+(?=\S)/g)]
    const derniere = phrases.at(-1)
    if (derniere) {
      const debutPhrase = derniere.index + derniere[0].length
      const phrase = contenu.slice(debutPhrase)
      if (CLOTURE.test(phrase) && phrase.length <= 300) {
        const debut = p.debut + derniere.index + derniere[0].length - derniere[0].replace(/^[.!?…*_]+/, '').length
        res.push({ famille: 'formules', code: 'cloture', morceaux: [{ debut, fin: p.fin, remplacement: '' }] })
      }
    }
    break
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Renvois de citation                                                      */
/* ------------------------------------------------------------------------ */

function trouverCitations(texte: string): Candidat[] {
  const res: Candidat[] = []
  const ajouter = (debut: number, fin: number, detail?: string) => {
    // L'espace qui précède part avec le renvoi : « mot [1]. » → « mot. »
    while (debut > 0 && (texte[debut - 1] === ' ' || texte[debut - 1] === '\t')) debut--
    res.push({ famille: 'citations', code: 'reference', morceaux: [{ debut, fin, remplacement: '' }], detail })
  }
  // Recherche de fichiers des assistants OpenAI : 【4:0†source】
  for (const m of texte.matchAll(/【[^】\n]{1,60}】/g)) ajouter(m.index, m.index + m[0].length)
  // ChatGPT récent : jetons entre caractères à usage privé U+E200…U+E201.
  for (const m of texte.matchAll(/\uE200[^\uE201\n]{0,200}\uE201/g)) ajouter(m.index, m.index + m[0].length)
  for (const m of texte.matchAll(/[\uE200-\uE206]/g)) ajouter(m.index, m.index + 1)
  // Les mêmes jetons quand le collage a perdu les caractères privés.
  for (const m of texte.matchAll(/\b(?:cite|filecite|navlist|entity)(?:turn\d+(?:search|news|view|file|fetch|image|forecast|finance|sports)\d+)+\b/g)) {
    ajouter(m.index, m.index + m[0].length)
  }
  // [1], [2][3] : orphelins seulement si aucune liste « [1] … » ne les explique.
  if (!/^[ \t]*\[\d{1,3}\]/m.test(texte)) {
    for (const m of texte.matchAll(/\[\d{1,3}(?:[,–-]\s?\d{1,3})*\](?![(:])/g)) ajouter(m.index, m.index + m[0].length)
  }
  // Notes Markdown [^1] sans leur définition « [^1]: ».
  for (const m of texte.matchAll(/\[\^([\w-]{1,10})\](?!:)/g)) {
    if (!new RegExp(String.raw`^\s*\[\^${m[1]}\]:`, 'm').test(texte)) ajouter(m.index, m.index + m[0].length)
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Traceurs dans les liens                                                  */
/* ------------------------------------------------------------------------ */

/** Valeur de paramètre qui nomme un assistant (`utm_source=chatgpt.com`, `ref=perplexity`…). */
export const SOURCE_IA = /chatgpt|openai|perplexity|copilot|gemini|bard|claude|anthropic|mistral|you\.com/i

/**
 * Paramètre à retirer : tout `utm_*`, et `ref`/`source`… quand ils nomment un
 * assistant. Exporté pour le contrôle avant envoi (`controle-envoi.ts`), qui
 * y ajoute les identifiants de clic des régies publicitaires.
 */
export function estTraceur(cle: string, valeur: string): boolean {
  const c = cle.toLowerCase()
  if (c.startsWith('utm_')) return true
  return ['ref', 'source', 'src', 'via', 'referrer'].includes(c) && SOURCE_IA.test(decodeURIComponentSur(valeur))
}

function decodeURIComponentSur(s: string): string {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

function trouverTraceurs(texte: string): Candidat[] {
  const res: Candidat[] = []
  for (const m of texte.matchAll(/https?:\/\/[^\s<>"'`\])【]+/g)) {
    let url = m[0]
    // Ponctuation finale qui n'appartient pas au lien.
    url = url.replace(/[.,;:!?]+$/, '')
    const q = url.indexOf('?')
    if (q === -1) continue
    const diese = url.indexOf('#', q)
    const finRequete = diese === -1 ? url.length : diese
    const params = url.slice(q + 1, finRequete).split(/&(?:amp;)?/)
    const gardes = params.filter((p) => {
      const [cle, ...v] = p.split('=')
      return !(cle && estTraceur(cle, v.join('=')))
    })
    if (gardes.length === params.length) continue
    const debut = m.index + q
    const fin = m.index + finRequete
    const remplacement = gardes.filter(Boolean).length ? `?${gardes.filter(Boolean).join('&')}` : ''
    const retires = params.filter((p) => !gardes.includes(p)).map((p) => p.split('=')[0])
    res.push({
      famille: 'liens',
      code: 'traceur',
      morceaux: [{ debut, fin, remplacement }],
      detail: retires.join(', '),
    })
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Restes de Markdown                                                       */
/* ------------------------------------------------------------------------ */

function trouverMarkdown(texte: string): Candidat[] {
  const res: Candidat[] = []
  const suppr = (debut: number, fin: number): Morceau => ({ debut, fin, remplacement: '' })
  const ls = lignes(texte)

  // Clôtures de blocs de code ``` : la ligne entière part, le code reste.
  const clotures = new Set<number>()
  ls.forEach((l, k) => {
    if (/^[ \t]*(?:```|~~~)[\w+#.-]*[ \t]*$/.test(texte.slice(l.debut, l.fin))) {
      clotures.add(l.debut)
      res.push({ famille: 'markdown', code: 'bloc-code', morceaux: [plageLignes(texte, ls, k, k)] })
    }
  })

  ls.forEach((l, k) => {
    if (clotures.has(l.debut)) return
    const ligne = texte.slice(l.debut, l.fin)
    let m: RegExpExecArray | null
    if ((m = /^([ \t]*)(#{1,6})[ \t]+(?=\S)/.exec(ligne))) {
      const morceaux = [suppr(l.debut + m[1].length, l.debut + m[0].length)]
      const fin = /[ \t]+#+[ \t]*$/.exec(ligne)
      if (fin) morceaux.push(suppr(l.debut + fin.index, l.fin))
      res.push({ famille: 'markdown', code: 'titre', morceaux })
    } else if (/^[ \t]*([-*_])(?:[ \t]*\1){2,}[ \t]*$/.test(ligne)) {
      res.push({ famille: 'markdown', code: 'separateur', morceaux: [plageLignes(texte, ls, k, k)] })
    } else if ((m = /^([ \t]*)([-*+])[ \t]+(?=\S)/.exec(ligne))) {
      // La puce Markdown devient un vrai point de liste.
      const debut = l.debut + m[1].length
      res.push({
        famille: 'markdown',
        code: 'puce',
        morceaux: [{ debut, fin: debut + m[0].length - m[1].length, remplacement: '• ' }],
      })
    } else if ((m = /^([ \t]*)>[ \t]?/.exec(ligne))) {
      res.push({ famille: 'markdown', code: 'citation-bloc', morceaux: [suppr(l.debut + m[1].length, l.debut + m[0].length)] })
    }
  })

  // Gras **…** et __…__ (sur une ligne).
  for (const m of texte.matchAll(/(\*\*|__)(?=[^\s*_])([^\n]*?[^\s*_])\1/g)) {
    const d = m.index
    const f = d + m[0].length
    if (m[1] === '__' && (/\w/.test(texte[d - 1] ?? '') || /\w/.test(texte[f] ?? ''))) continue
    res.push({ famille: 'markdown', code: 'gras', morceaux: [suppr(d, d + 2), suppr(f - 2, f)] })
  }
  // Italique *…* et _…_ : jamais au milieu d'un mot (snake_case, 2*3*4).
  for (const m of texte.matchAll(/(?<![*\w])([*_])(?=[^\s*_])([^*_\n]*?[^\s*_])\1(?![*\w])/g)) {
    const d = m.index
    const f = d + m[0].length
    res.push({ famille: 'markdown', code: 'italique', morceaux: [suppr(d, d + 1), suppr(f - 1, f)] })
  }
  // Code en ligne `…`.
  for (const m of texte.matchAll(/(?<!`)`([^`\n]+)`(?!`)/g)) {
    const d = m.index
    const f = d + m[0].length
    res.push({ famille: 'markdown', code: 'code', morceaux: [suppr(d, d + 1), suppr(f - 1, f)] })
  }
  // Liens [texte](url) → « texte (url) », ou l'adresse seule quand le texte
  // n'est que le nom du site (citations de ChatGPT : « ([lemonde.fr](…)) »).
  // L'adresse n'est jamais dans un morceau : ses traceurs restent une
  // correction à part.
  // ChatGPT écrit aussi l'adresse entre chevrons : [texte](<https://…>).
  for (const m of texte.matchAll(/\[([^\]\n]{1,300})\]\((<?)(https?:\/\/[^\s)>]+(?:\([^\s)>]*\)[^\s)>]*)*)>?\)/g)) {
    const d = m.index
    const libelle = m[1]
    const chevron = m[2].length
    const debutUrl = d + libelle.length + 3 + chevron
    const finUrl = debutUrl + m[3].length
    const f = d + m[0].length
    const nomDeSite = /^[\w.-]+\.[a-z]{2,}$/i.test(libelle.trim()) || libelle.trim() === m[3]
    res.push({
      famille: 'markdown',
      code: 'lien',
      morceaux: nomDeSite
        ? [suppr(d, debutUrl), suppr(finUrl, f)]
        : [
            suppr(d, d + 1),
            { debut: d + 1 + libelle.length, fin: debutUrl, remplacement: ' (' },
            ...(chevron ? [{ debut: finUrl, fin: f, remplacement: ')' }] : []),
          ],
    })
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Lettres sosies                                                           */
/* ------------------------------------------------------------------------ */

const SOSIES: Record<string, string> = {
  // cyrillique
  а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i', ј: 'j', ѕ: 's', ԁ: 'd', ԛ: 'q', ԝ: 'w', һ: 'h', ӏ: 'l',
  А: 'A', В: 'B', Е: 'E', К: 'K', М: 'M', Н: 'H', О: 'O', Р: 'P', С: 'C', Т: 'T', Х: 'X', І: 'I', Ј: 'J', Ѕ: 'S', Ү: 'Y',
  // grec
  ο: 'o', ι: 'i', ν: 'v', Α: 'A', Β: 'B', Ε: 'E', Ζ: 'Z', Η: 'H', Ι: 'I', Κ: 'K', Μ: 'M', Ν: 'N', Ο: 'O', Ρ: 'P',
  Τ: 'T', Υ: 'Y', Χ: 'X',
}

function versLatin(c: string): string | undefined {
  if (SOSIES[c]) return SOSIES[c]
  const cp = c.codePointAt(0)!
  // Lettres latines pleine chasse Ａ…Ｚ, ａ…ｚ.
  if ((cp >= 0xff21 && cp <= 0xff3a) || (cp >= 0xff41 && cp <= 0xff5a)) return String.fromCharCode(cp - 0xfee0)
  return undefined
}

function trouverHomoglyphes(texte: string): Candidat[] {
  const res: Candidat[] = []
  const lettres = texte.match(/\p{L}/gu)?.length ?? 0
  const latines = texte.match(/\p{Script=Latin}/gu)?.length ?? 0
  // Un texte surtout latin : un mot entièrement fait de sosies (« а » cyrillique
  // pour le verbe avoir) est lui aussi remplacé. Un texte russe ou grec n'est
  // jamais touché, hors des mots qui mêlent les deux écritures.
  const surtoutLatin = lettres > 0 && lettres - latines <= Math.max(3, lettres * 0.05)
  for (const m of texte.matchAll(/[\p{L}\p{M}]+/gu)) {
    const mot = m[0]
    const chars = [...mot]
    const aLatin = chars.some((c) => /\p{Script=Latin}/u.test(c) && !versLatin(c))
    const toutSosie = chars.every((c) => versLatin(c) || /\p{Script=Latin}/u.test(c))
    if (!(aLatin || (surtoutLatin && toutSosie))) continue
    let pos = m.index
    for (const c of chars) {
      const lat = versLatin(c)
      // Les lettres pleine chasse sont classées « Latin » par Unicode : elles
      // passent ici aussi.
      if (lat) {
        res.push({
          famille: 'homoglyphes',
          code: 'homoglyphe',
          morceaux: [{ debut: pos, fin: pos + c.length, remplacement: lat }],
          detail: `${c} (${pointDeCode(c)}) → ${lat}`,
        })
      }
      pos += c.length
    }
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Espaces                                                                  */
/* ------------------------------------------------------------------------ */

/** Espace insécable à sa place : avant « : ; ! ? » et « », après «, dans un nombre, avant une unité. */
function insecableLegitime(prec: string, suiv: string): boolean {
  if (/[:;!?»›%‰€$£¢¥)\]–—]/.test(suiv)) return true
  if (/[«‹(]/.test(prec)) return true
  if (/\d/.test(prec) || /\d/.test(suiv)) return true
  return false
}

function trouverEspaces(texte: string): Candidat[] {
  const res: Candidat[] = []
  const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(texte)
  for (const m of texte.matchAll(/[\u00A0\u202F\u2000-\u200A\u205F\u3000\u2028\u2029]/g)) {
    const c = m[0]
    const i = m.index
    let remplacement = ' '
    let code: CodeCorrection = 'espace'
    if (c === '\u2028') {
      remplacement = '\n'
      code = 'saut'
    } else if (c === '\u2029') {
      remplacement = '\n\n'
      code = 'saut'
    } else if (c === '\u3000') {
      if (cjk) continue
    } else if (c === '\u00A0' || c === '\u202F' || c === '\u2009') {
      if (insecableLegitime(texte[i - 1] ?? '', texte[i + 1] ?? '')) continue
    }
    res.push({ famille: 'espaces', code, morceaux: [{ debut: i, fin: i + 1, remplacement }], detail: pointDeCode(c) })
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Caractères invisibles                                                    */
/* ------------------------------------------------------------------------ */

function trouverInvisibles(texte: string): Candidat[] {
  const res: Candidat[] = []
  const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}]/u.test(texte)
  const hangul = /\p{Script=Hangul}/u.test(texte)
  const chars = [...texte]
  const positions: number[] = []
  {
    let p = 0
    for (const c of chars) {
      positions.push(p)
      p += c.length
    }
  }
  const aSupprimer = (k: number): boolean => {
    const c = chars[k]
    const cp = c.codePointAt(0)!
    if (cp === 0x200b || cp === 0x2060 || cp === 0xfeff || cp === 0x00ad || cp === 0x180e || cp === 0xfffc) return true
    if (cp >= 0x2061 && cp <= 0x2064) return true
    if (cp === 0x200c || cp === 0x200d) {
      // Liants utiles en persan, en hindi, en arabe et dans les émojis composés
      //  : retirés seulement entre lettres latines, chiffres ou blancs.
      const voisin = (c2: string | undefined) => !c2 || /[\p{Script=Latin}\p{N}\p{P}\s]/u.test(c2)
      return voisin(chars[k - 1]) && voisin(chars[k + 1])
    }
    if (cp === 0x200e || cp === 0x200f || cp === 0x061c || (cp >= 0x202a && cp <= 0x202e) || (cp >= 0x2066 && cp <= 0x2069)) {
      return !rtl
    }
    if (cp === 0x3164 || cp === 0xffa0 || cp === 0x115f || cp === 0x1160) return !hangul
    if (cp >= 0xe0000 && cp <= 0xe007f) {
      // Étiquettes Unicode : invisibles, parfois porteuses d'un texte caché.
      // Seuls les drapeaux de régions (🏴 + étiquettes) s'en servent.
      let j = k - 1
      while (j >= 0 && chars[j].codePointAt(0)! >= 0xe0000 && chars[j].codePointAt(0)! <= 0xe007f) j--
      return chars[j] !== '🏴'
    }
    return false
  }
  for (let k = 0; k < chars.length; k++) {
    if (!aSupprimer(k)) continue
    // Une suite du même caractère forme une seule correction.
    let fin = k + 1
    while (fin < chars.length && chars[fin] === chars[k] && aSupprimer(fin)) fin++
    const debut = positions[k]
    const finPos = fin < chars.length ? positions[fin] : texte.length
    const n = fin - k
    res.push({
      famille: 'invisibles',
      code: 'invisible',
      morceaux: [{ debut, fin: finPos, remplacement: '' }],
      detail: n > 1 ? `${pointDeCode(chars[k])} ×${n}` : pointDeCode(chars[k]),
    })
    k = fin - 1
  }
  return res
}

/* ------------------------------------------------------------------------ */
/* Analyse et application                                                   */
/* ------------------------------------------------------------------------ */

const chevauche = (a: Morceau, b: Morceau) => a.debut < b.fin && b.debut < a.fin
const contient = (a: Morceau, b: Morceau) => a.debut <= b.debut && b.fin <= a.fin

/**
 * Relève toutes les corrections techniques d'un texte (fins de ligne déjà
 * normalisées). Deux corrections ne se chevauchent jamais en partie ; l'une
 * peut en contenir une autre (un caractère invisible dans une phrase d'accueil
 * supprimée), et c'est alors la plus large qui s'applique.
 */
export function analyser(texte: string): Correction[] {
  const parFamille: Record<Famille, (t: string) => Candidat[]> = {
    interface: trouverInterface,
    formules: trouverFormules,
    citations: trouverCitations,
    liens: trouverTraceurs,
    markdown: trouverMarkdown,
    homoglyphes: trouverHomoglyphes,
    espaces: trouverEspaces,
    invisibles: trouverInvisibles,
  }
  const acceptes: Morceau[] = []
  const gardes: Candidat[] = []
  for (const famille of FAMILLES) {
    for (const c of parFamille[famille](texte)) {
      const conflit = c.morceaux.some((m) =>
        acceptes.some((a) => chevauche(a, m) && !contient(a, m) && !contient(m, a)),
      )
      if (conflit) continue
      acceptes.push(...c.morceaux)
      gardes.push(c)
    }
  }
  gardes.sort((a, b) => a.morceaux[0].debut - b.morceaux[0].debut || FAMILLES.indexOf(a.famille) - FAMILLES.indexOf(b.famille))
  return gardes.map((c, id) => {
    const ms = [...c.morceaux].sort((a, b) => a.debut - b.debut)
    const debut = ms[0].debut
    const fin = ms[ms.length - 1].fin
    let apres = ''
    let curseur = debut
    for (const m of ms) {
      apres += texte.slice(curseur, m.debut) + m.remplacement
      curseur = m.fin
    }
    return { id, famille: c.famille, code: c.code, morceaux: ms, avant: texte.slice(debut, fin), apres, detail: c.detail }
  })
}

/** Rejoue les corrections retenues (toutes sauf `ignorees`) sur le texte d'origine. */
export function appliquer(texte: string, corrections: Correction[], ignorees: ReadonlySet<number> = new Set()): string {
  const actifs = corrections
    .filter((c) => !ignorees.has(c.id))
    .flatMap((c) => c.morceaux)
    .sort((a, b) => a.debut - b.debut || b.fin - a.fin)
  let res = ''
  let curseur = 0
  for (const m of actifs) {
    if (m.debut < curseur) continue // contenu dans un morceau plus large déjà appliqué
    res += texte.slice(curseur, m.debut) + m.remplacement
    curseur = m.fin
  }
  return res + texte.slice(curseur)
}

/** Raccourci : texte nettoyé avec toutes les corrections. */
export function nettoyer(texte: string): { texte: string; corrections: Correction[] } {
  const propre = normaliserFinsDeLigne(texte)
  const corrections = analyser(propre)
  return { texte: appliquer(propre, corrections), corrections }
}

/* ------------------------------------------------------------------------ */
/* Indices de style                                                         */
/* ------------------------------------------------------------------------ */

export type GenreIndice = 'tournure' | 'tiret' | 'triade' | 'emoji'

export interface Indice {
  debut: number
  fin: number
  genre: GenreIndice
  extrait: string
}

/**
 * Tournures surreprésentées dans les textes d'assistants. Chacune existe aussi
 * sous la plume d'humains : d'où des indices, jamais une preuve.
 */
const TOURNURES: Record<(typeof LANGUES_COUVERTES)[number], string[]> = {
  fr: [
    String.raw`il est (?:important|essentiel|crucial|primordial|fondamental|intéressant) de (?:noter|souligner|rappeler|garder à l'esprit|comprendre|mentionner)`,
    String.raw`il convient de (?:noter|souligner|rappeler|mentionner)`,
    String.raw`(?:en conclusion|en résumé|en fin de compte|en définitive|pour conclure)`,
    String.raw`plong(?:er|eons|ez|eant|e) (?:dans|au cœur)`,
    String.raw`dans le paysage (?:actuel|numérique|de|du|des)`,
    String.raw`en (?:constante|perpétuelle) évolution`,
    String.raw`dans un monde (?:où|en constante|de plus en plus)`,
    String.raw`à l'ère (?:du numérique|numérique|de l'intelligence artificielle|de l'ia)`,
    String.raw`jou(?:e|ent|er|ant) un rôle (?:crucial|clé|essentiel|central|déterminant|majeur|prépondérant|fondamental)`,
    String.raw`(?:une|la|véritable) pierre angulaire`,
    String.raw`une (?:myriade|panoplie|pléthore) de`,
    String.raw`(?:témoign(?:e|ent)|témoignage) de`,
    String.raw`(?:souligne(?:nt)?|soulignant) l'importance`,
    String.raw`(?:met(?:tent)?|mettre|mettant) en (?:lumière|exergue|avant l'importance)`,
    String.raw`navigu(?:er|ons|ez|ant) (?:dans|à travers|au sein|les complexités)`,
    String.raw`force est de constater`,
    String.raw`(?:n'oublions pas|gardons à l'esprit) que`,
    String.raw`que (?:vous|tu) soy?(?:ez|es) [^.!?\n]{1,50}? ou`,
    String.raw`(?:il ne s'agit|ce n'est) pas (?:seulement|uniquement|simplement|juste) [^.!?\n]{1,60}?, (?:mais|c'est)`,
    String.raw`non seulement [^.!?\n]{1,60}? mais (?:aussi|également|encore)`,
    String.raw`un équilibre (?:subtil|délicat)`,
    String.raw`(?:une )?(?:riche )?tapisserie`,
    String.raw`(?:excellente|très bonne|bonne) question`,
    String.raw`(?:libérer|exploiter) (?:tout )?le (?:plein )?potentiel`,
    String.raw`(?:s'inscri(?:t|vent)) dans une (?:démarche|logique|dynamique)`,
    String.raw`(?:fascinant|captivant|incontournable|révolutionnaire)e?s?`,
  ],
  de: [
    String.raw`es ist (?:wichtig|entscheidend|wesentlich|erwähnenswert) zu (?:beachten|betonen|erwähnen|verstehen)`,
    String.raw`es (?:sei|ist) darauf hinzuweisen`,
    String.raw`(?:tauchen wir|tauchen sie|eintauchen) (?:ein|in)`,
    String.raw`in der (?:heutigen|modernen) (?:schnelllebigen |digitalen )?(?:welt|zeit|landschaft)`,
    String.raw`in einer welt,? in der`,
    String.raw`spiel(?:t|en|te) eine (?:entscheidende|zentrale|wichtige|wesentliche|tragende|schlüssel)rolle`,
    String.raw`spiel(?:t|en|te) eine (?:entscheidende|zentrale|wichtige|wesentliche|tragende) rolle`,
    String.raw`(?:ständig|stetig) (?:wandelnde|wandelnden|wachsende|wachsenden|verändernde|verändernden|weiterentwickelnde|weiterentwickelnden)`,
    String.raw`(?:zusammenfassend|abschliessend|abschließend) (?:lässt sich sagen|kann man sagen|lässt sich festhalten)`,
    String.raw`nicht nur [^.!?\n]{1,60}?, sondern (?:auch)?`,
    String.raw`(?:ein )?(?:eckpfeiler|grundpfeiler)`,
    String.raw`(?:unterstreicht|unterstreichen) (?:die|den|das) (?:bedeutung|wichtigkeit)`,
    String.raw`(?:bietet|bieten) eine (?:vielzahl|fülle|breite palette) (?:von|an)`,
    String.raw`ob (?:du|sie) [^.!?\n]{1,50}? oder`,
    String.raw`(?:gute|sehr gute) frage`,
    String.raw`(?:das )?(?:volle )?potenzial (?:entfalten|ausschöpfen|freisetzen)`,
    String.raw`(?:facettenreich|vielschichtig|nahtlos|ganzheitlich)(?:e|en|er|es)?`,
  ],
  it: [
    String.raw`è (?:importante|fondamentale|essenziale|cruciale) (?:notare|sottolineare|ricordare|tenere a mente|considerare)`,
    String.raw`vale la pena (?:notare|sottolineare|ricordare)`,
    String.raw`(?:immergersi|immergiamoci|tuffarsi|tuffiamoci|addentriamoci) (?:in|nel|nella|nei|negli)`,
    String.raw`nel panorama (?:attuale|digitale|di|del|della|dei)`,
    String.raw`in (?:continua|costante) evoluzione`,
    String.raw`in un mondo (?:in cui|sempre più)`,
    String.raw`(?:gioca|giocano|svolge|svolgono) un ruolo (?:cruciale|chiave|fondamentale|centrale|essenziale|determinante)`,
    String.raw`(?:una )?pietra angolare`,
    String.raw`una (?:miriade|pletora) di`,
    String.raw`(?:in conclusione|in sintesi|in definitiva|riassumendo)`,
    String.raw`non (?:solo|soltanto) [^.!?\n]{1,60}?, ma (?:anche)?`,
    String.raw`(?:sottolinea|sottolineano) l'importanza`,
    String.raw`(?:mette|mettono|mettere) in (?:luce|risalto)`,
    String.raw`che tu sia [^.!?\n]{1,50}? o`,
    String.raw`(?:ottima|bella) domanda`,
    String.raw`(?:sbloccare|liberare) (?:tutto )?il (?:pieno )?potenziale`,
  ],
  en: [
    String.raw`it(?:'s| is) (?:important|worth|crucial|essential|interesting) (?:to note|noting|to remember|to consider|to mention|mentioning)`,
    String.raw`(?:delve|delves|delving|delved) (?:into|deeper)`,
    String.raw`let's (?:dive|delve) (?:in|into)`,
    String.raw`(?:a )?(?:rich |vibrant )?tapestry`,
    String.raw`(?:a )?testament to`,
    String.raw`in the (?:realm|world) of`,
    String.raw`ever-(?:evolving|changing)`,
    String.raw`in today's (?:fast-paced|digital|modern|ever-changing|rapidly evolving) (?:world|age|landscape|era)`,
    String.raw`navigat(?:e|es|ing) the (?:complexities|challenges|landscape|intricacies)`,
    String.raw`play(?:s|ed|ing)? a (?:crucial|pivotal|key|vital|significant|central|critical) role`,
    String.raw`(?:pivotal|multifaceted|seamless(?:ly)?|intricate|meticulous(?:ly)?|holistic|synergy)`,
    String.raw`underscor(?:e|es|ing) the (?:importance|need|significance)`,
    String.raw`(?:showcas(?:e|es|ing))`,
    String.raw`(?:foster|fosters|fostering) (?:a|an|the)`,
    String.raw`embark(?:s|ing)? on`,
    String.raw`(?:in conclusion|in summary|to sum up)`,
    String.raw`not (?:just|only|merely) [^.!?\n]{1,60}?, (?:but|it's)`,
    String.raw`whether you(?:'re| are) [^.!?\n]{1,50}? or`,
    String.raw`(?:unlock|unleash) (?:the|your) (?:full )?(?:potential|power)`,
    String.raw`game[- ]changer`,
    String.raw`(?:great|good|excellent) question`,
  ],
}

const RE_TOURNURES = new RegExp(
  String.raw`(?<![\p{L}\p{N}])(?:` +
    Object.values(TOURNURES)
      .flat()
      .map((s) => souple(s))
      .join('|') +
    String.raw`)(?![\p{L}\p{N}])`,
  'giu',
)

/** Trois éléments courts coordonnés : « rapide, fiable et sûr ». */
const RE_TRIADE = new RegExp(
  String.raw`(?<![\p{L}])\p{L}[\p{L}'’-]*(?: \p{L}[\p{L}'’-]*)?, \p{L}[\p{L}'’-]*(?: \p{L}[\p{L}'’-]*)?,? (?:et|and|und|e|ed|ou|or|oder|o) \p{L}[\p{L}'’-]*(?: \p{L}[\p{L}'’-]*)?(?![\p{L}])`,
  'gu',
)

/**
 * Indices de style dans un texte (en principe déjà nettoyé). Les tirets
 * cadratins, les triades et les émojis ne sont signalés que s'ils se
 * répètent : un seul n'indique rien.
 */
export function reperer(texte: string): Indice[] {
  const res: Indice[] = []
  const pousser = (debut: number, fin: number, genre: GenreIndice) =>
    res.push({ debut, fin, genre, extrait: texte.slice(debut, fin) })

  for (const m of texte.matchAll(RE_TOURNURES)) pousser(m.index, m.index + m[0].length, 'tournure')

  const tirets = [...texte.matchAll(/—/g)]
  if (tirets.length >= 3) for (const m of tirets) pousser(m.index, m.index + 1, 'tiret')

  const triades = [...texte.matchAll(RE_TRIADE)]
  if (triades.length >= 3) for (const m of triades) pousser(m.index, m.index + m[0].length, 'triade')

  const emojis = [...texte.matchAll(/^[ \t]*(?:[-*•][ \t]*)?(\p{Extended_Pictographic}\uFE0F?)/gmu)]
  if (emojis.length >= 2) {
    for (const m of emojis) {
      const d = m.index + m[0].length - m[1].length
      pousser(d, d + m[1].length, 'emoji')
    }
  }

  // Sans chevauchement, la tournure l'emporte (elle est la plus précise).
  res.sort((a, b) => a.debut - b.debut || (a.genre === 'tournure' ? -1 : 1))
  const sans: Indice[] = []
  for (const i of res) {
    const dernier = sans.at(-1)
    if (dernier && i.debut < dernier.fin) continue
    sans.push(i)
  }
  return sans
}
