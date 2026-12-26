/**
 * Tests du module de nettoyage des textes d'IA (src/lib/nettoyage-ia.ts).
 * Lancer : `npm test` (Node 24 lit le TypeScript sans compilation).
 *
 * Deux sortes de cas :
 * - fixtures/*.json : réponses réelles de ChatGPT copiées le 26.10.2026 avec
 *   le bouton « Copier la réponse » (texte vérifié octet par octet contre le
 *   presse-papiers, voir le champ `source` de chaque fichier) ;
 * - cas construits : formats documentés que ces cinq réponses ne contiennent
 *   pas (caractères invisibles, renvois 【…】, jetons de citation, sosies…).
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { analyser, appliquer, nettoyer, reperer, type Correction } from '../src/lib/nettoyage-ia.ts'

const DOSSIER = new URL('./fixtures/', import.meta.url)
const fixture = (nom: string): string => JSON.parse(readFileSync(new URL(`${nom}.json`, DOSSIER), 'utf8')).texte
const codes = (cs: Correction[]) => cs.map((c) => `${c.famille}/${c.code}`)
const propre = (t: string) => nettoyer(t).texte

/* ---------------------------------------------------------------- réels -- */

test('ChatGPT, devoir en Markdown : titres et puces convertis, contenu intact', () => {
  const t = fixture('chatgpt-devoir-markdown')
  const r = nettoyer(t)
  assert.ok(r.texte.startsWith('Les causes de la Révolution française\n\nLa Révolution'))
  assert.ok(!/^#/m.test(r.texte))
  assert.equal(r.texte.match(/^• /gm)?.length, 4)
  assert.deepEqual(codes(r.corrections).filter((c) => c === 'markdown/titre').length, 2)
  // Aucun mot du paragraphe ne disparaît.
  assert.ok(r.texte.includes('La réunion des États généraux en mai 1789 devient alors le déclencheur'))
})

test('ChatGPT, bloc « Écriture » : l’en-tête copié est retiré', () => {
  const fr = propre(fixture('chatgpt-reformulation-ecriture'))
  assert.ok(fr.startsWith('La révolution industrielle a profondément transformé'))
  const en = propre(fixture('chatgpt-cover-letter-en'))
  assert.ok(en.startsWith('I am interested in this position'))
  assert.ok(!en.includes('Écriture'))
})

test('ChatGPT, recherche web : traceurs, liens et pastilles de sources', () => {
  const t = fixture('chatgpt-recherche-sources')
  const r = nettoyer(t)
  assert.ok(!r.texte.includes('utm_source'))
  assert.ok(!r.texte.includes('chatgpt.com'))
  assert.ok(!/^\s*\+\d+\s*$/m.test(r.texte), 'compteurs « +1 » retirés')
  assert.ok(!r.texte.includes('Portail PME de l'))
  assert.ok(!/^bk\.admin\.ch$/m.test(r.texte))
  assert.ok(
    r.texte.includes(
      'Intelligence artificielle : réglementation et travaux en cours (https://www.bk.admin.ch/fr/intelligence-artificielle), Chancellerie fédérale',
    ),
  )
  assert.ok(!r.texte.includes('<https'))
  assert.equal(codes(r.corrections).filter((c) => c === 'liens/traceur').length, 5)
  // Pas de triple saut de ligne laissé par les pastilles retirées.
  assert.ok(!r.texte.includes('\n\n\n'))
})

test('ChatGPT en allemand : pastille dans une liste, lien entre chevrons, conseil final gardé', () => {
  const r = nettoyer(fixture('chatgpt-seminararbeit-de'))
  assert.ok(r.texte.includes('können die Umsetzung erschweren.\n\nQuelle für deine Seminararbeit'))
  assert.ok(!r.texte.includes('Portail PME'))
  assert.ok(
    r.texte.includes('ein Schlüsselfaktor (https://www.kmu.admin.ch/de/die-digitalisierung-der-kmu-in-der-schweiz-ein-schluesselfaktor).'),
  )
  // « Tipp: … » est un conseil de contenu, pas une offre de l'assistant.
  assert.ok(r.texte.trimEnd().endsWith('ins Literaturverzeichnis aufnehmen.'))
})

test('toutes les fixtures : chaque correction s’annule seule, et tout annuler rend l’original', () => {
  for (const f of readdirSync(DOSSIER).filter((n) => n.endsWith('.json'))) {
    const t = fixture(f.replace(/\.json$/, ''))
    const cs = analyser(t)
    assert.equal(appliquer(t, cs, new Set(cs.map((c) => c.id))), t, f)
    const tout = appliquer(t, cs)
    for (const c of cs) {
      // Annuler une seule correction remet son passage d'origine dans le résultat.
      const sauf = appliquer(t, cs, new Set([c.id]))
      assert.notEqual(sauf, tout, `${f} : ${c.famille}/${c.code} sans effet`)
      // Passage d'origine retrouvé tel quel, sauf s'il contient une autre
      // correction (le lien garde son traceur à part).
      const imbriquee = cs.some((d) => d !== c && d.morceaux.every((m) => m.debut >= c.morceaux[0].debut && m.fin <= c.morceaux.at(-1)!.fin))
      if (!imbriquee) assert.ok(sauf.includes(c.avant.trim()), `${f} : ${c.avant}`)
    }
  }
})

test('les indices sont des surlignages : positions exactes, aucun score', () => {
  const t = propre(fixture('chatgpt-reformulation-ecriture'))
  const is = reperer(t)
  assert.ok(is.some((i) => i.genre === 'tournure' && i.extrait.startsWith('non seulement')))
  for (const i of is) assert.equal(t.slice(i.debut, i.fin), i.extrait)
  for (const i of is) assert.deepEqual(Object.keys(i).sort(), ['debut', 'extrait', 'fin', 'genre'])
})

/* ------------------------------------------------------------ construits -- */

test('caractères invisibles retirés, liants utiles gardés', () => {
  assert.equal(propre('mot\u200Bmot\u2060x\uFEFFy\u00ADz'), 'motmotxyz')
  // Émoji composé (ZWJ) et persan (ZWNJ) intacts.
  assert.equal(propre('Code 👩\u200D💻 ok'), 'Code 👩\u200D💻 ok')
  assert.equal(propre('می\u200Cخواهم'), 'می\u200Cخواهم')
  // Marques de sens : retirées d'un texte latin, gardées dans un texte arabe.
  assert.equal(propre('abc\u200Edef'), 'abcdef')
  assert.equal(propre('مرحبا \u200Fabc'), 'مرحبا \u200Fabc')
  // Étiquettes Unicode (texte caché) retirées, drapeau d'Écosse gardé.
  const cache = [...'secret'].map((c) => String.fromCodePoint(0xe0000 + c.charCodeAt(0))).join('')
  assert.equal(propre(`Bonjour${cache} !`), 'Bonjour !')
  const ecosse = '🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}'
  assert.equal(propre(`Drapeau ${ecosse}`), `Drapeau ${ecosse}`)
})

test('une suite d’invisibles identiques forme une seule correction', () => {
  const cs = analyser('a\u200B\u200B\u200Bb')
  assert.equal(cs.length, 1)
  assert.equal(cs[0].detail, 'U+200B ×3')
})

test('espaces insécables : gardés à leur place en français, remplacés ailleurs', () => {
  assert.equal(propre('Note\u00A0: oui\u202F! «\u00A0mot\u00A0» 10\u00A0km'), 'Note\u00A0: oui\u202F! «\u00A0mot\u00A0» 10\u00A0km')
  assert.equal(propre('le\u00A0chat\u202Fdort'), 'le chat dort')
  assert.equal(propre('a\u2028b\u2029c'), 'a\nb\n\nc')
  assert.equal(propre('漢字\u3000漢字'), '漢字\u3000漢字')
})

test('lettres sosies : remplacées dans un mot latin, texte russe intact', () => {
  assert.equal(propre('Le pаypаl du cоmpte'), 'Le paypal du compte')
  assert.equal(propre('Il а raison, Marie'), 'Il a raison, Marie')
  assert.equal(propre('Привет, как дела? Это сор.'), 'Привет, как дела? Это сор.')
  assert.equal(propre('ＡＢＣ'), 'ABC')
})

test('Markdown : gras, italique, code, citations, séparateurs, sans toucher au snake_case', () => {
  assert.equal(propre('Un **mot** et *un autre* et `code` et __gras__.'), 'Un mot et un autre et code et gras.')
  assert.equal(propre('ma_variable_utile et 2*3*4'), 'ma_variable_utile et 2*3*4')
  assert.equal(propre('> citée\n\n***\n\nsuite'), 'citée\n\nsuite')
  assert.equal(propre('```python\nprint(1)\n```\n'), 'print(1)\n')
  assert.equal(propre('Voir [le site](https://exemple.ch/page).'), 'Voir le site (https://exemple.ch/page).')
  assert.equal(propre('Source ([lemonde.fr](https://www.lemonde.fr/a?utm_source=chatgpt.com))'), 'Source (https://www.lemonde.fr/a)')
})

test('renvois de citation : 【…】, jetons ChatGPT, [1] orphelins', () => {
  assert.equal(propre('Le PIB augmente【4:0†source】.'), 'Le PIB augmente.')
  assert.equal(propre('Fait établi \uE200cite\uE202turn0search1\uE201.'), 'Fait établi.')
  assert.equal(propre('Fait établi citeturn0search1turn0news3.'), 'Fait établi.')
  assert.equal(propre('Selon l’étude [1][2], oui.'), 'Selon l’étude, oui.')
  // Avec une liste de références, les [1] renvoient à quelque chose : on garde.
  const avecListe = 'Selon l’étude [1].\n\n[1] Dupont, 2024.'
  assert.equal(propre(avecListe), avecListe)
  assert.equal(propre('Note[^a].'), 'Note.')
  assert.equal(propre('Note[^a].\n\n[^a]: définition'), 'Note[^a].\n\n[^a]: définition')
})

test('traceurs : utm_* et sources d’IA retirés, autres paramètres gardés', () => {
  assert.equal(propre('https://ex.ch/a?id=4&utm_source=chatgpt.com&utm_medium=x#t'), 'https://ex.ch/a?id=4#t')
  assert.equal(propre('https://ex.ch/a?ref=perplexity.ai'), 'https://ex.ch/a')
  assert.equal(propre('https://ex.ch/a?ref=newsletter'), 'https://ex.ch/a?ref=newsletter')
})

test('formules d’ouverture du chatbot, dans les quatre langues', () => {
  assert.equal(propre('Bien sûr ! Voici une version améliorée :\n\nTexte.'), 'Texte.')
  assert.equal(propre('Bien sûr !\n\nVoici le résumé demandé :\n\nTexte.'), 'Texte.')
  assert.equal(propre('Excellente question ! La photosynthèse est…'), 'La photosynthèse est…')
  assert.equal(propre('Gerne! Hier ist eine überarbeitete Fassung:\n\nText.'), 'Text.')
  assert.equal(propre('Certo! Ecco una versione migliorata:\n\nTesto.'), 'Testo.')
  assert.equal(propre("Sure! Here's a polished version:\n\nText."), 'Text.')
  // Du contenu qui commence par un adverbe n'est pas une formule.
  const contenu = 'Certainement, la Révolution française marque un tournant.'
  assert.equal(propre(contenu), contenu)
  const voici = 'Bien sûr, voici la réponse à votre question. Elle est simple.'
  assert.equal(propre(voici), voici)
})

test('formules de clôture : offres de l’assistant retirées, fin de lettre gardée', () => {
  assert.equal(propre('Texte.\n\nN’hésitez pas à me demander une autre version !'), 'Texte.')
  assert.equal(propre('Texte final. Souhaitez-vous que je le raccourcisse ?'), 'Texte final.')
  assert.equal(propre('Text.\n\nMöchtest du, dass ich ihn kürze?'), 'Text.')
  assert.equal(propre('Testo.\n\nFammi sapere se vuoi altre modifiche!'), 'Testo.')
  assert.equal(propre('Text.\n\nI hope this helps! Let me know if you need anything else.'), 'Text.')
  assert.equal(propre('Texte.\n\n---\n\nVoulez-vous que je l’adapte ?'), 'Texte.')
  const lettre = 'Madame,\n\nVeuillez trouver ci-joint mon dossier.\n\nN’hésitez pas à me contacter pour tout complément.'
  assert.equal(propre(lettre), lettre)
})

test('les exemples cités par la FAQ de l’outil sont vraiment reconnus', () => {
  // fr, de, it, en : src/lib/toolfaq-16.ts, question « Quelles phrases du chatbot sont retirées ? »
  assert.equal(propre('Bien sûr ! Voici une version améliorée :\n\nTexte.'), 'Texte.')
  assert.equal(propre('Texte.\n\nSouhaitez-vous que je le raccourcisse ?'), 'Texte.')
  assert.equal(propre('Texte.\n\nN’hésitez pas à me demander une autre version'), 'Texte.')
  assert.equal(propre('Texte.\n\nN’hésitez pas à me contacter.'), 'Texte.\n\nN’hésitez pas à me contacter.')
  assert.equal(propre('Gerne! Hier ist eine überarbeitete Fassung:\n\nText.'), 'Text.')
  assert.equal(propre('Text.\n\nMöchten Sie, dass ich ihn kürze?'), 'Text.')
  assert.equal(propre('Text.\n\nLassen Sie mich wissen, wenn Sie etwas brauchen.'), 'Text.')
  assert.equal(propre('Certo! Ecco una versione migliorata:\n\nTesto.'), 'Testo.')
  assert.equal(propre('Testo.\n\nVuole che lo accorci?'), 'Testo.')
  assert.equal(propre('Testo.\n\nMi faccia sapere se desidera altre modifiche.'), 'Testo.')
  assert.equal(propre("Sure! Here’s a polished version:\n\nText."), 'Text.')
  assert.equal(propre('Text.\n\nWould you like me to shorten it?'), 'Text.')
  assert.equal(propre('Text.\n\nLet me know if you need anything else.'), 'Text.')
  // Markdown, même question : puces, liens, tableaux gardés.
  assert.equal(propre('- un\n- deux'), '• un\n• deux')
  const tableau = '| a | b |\n|---|---|\n| 1 | 2 |'
  assert.equal(propre(tableau), tableau)
})

test('restes de l’interface : « Copier le code » et son étiquette de langage', () => {
  assert.equal(propre('Exemple :\n\npython\nCopier le code\nprint(1)'), 'Exemple :\n\nprint(1)')
  assert.equal(propre('Vous avez dit :\nBonjour\nChatGPT a dit :\nSalut'), 'Bonjour\nSalut')
})

test('un texte humain sans trace d’IA ressort identique', () => {
  const humain =
    'Madame, Monsieur,\n\nJe vous prie de trouver en annexe le décompte de septembre. Le solde de 1\u00A0250 francs est payable à 30 jours.\n\nAvec mes meilleures salutations,\nLéa Martin'
  assert.equal(analyser(humain).length, 0)
  assert.equal(propre(humain), humain)
})

test('tirets cadratins, triades et émojis signalés seulement en série', () => {
  assert.equal(reperer('Un — seul.').length, 0)
  assert.equal(reperer('Un — deux — trois — quatre.').filter((i) => i.genre === 'tiret').length, 3)
  assert.equal(reperer('🚀 Lancer\n✅ Vérifier').filter((i) => i.genre === 'emoji').length, 2)
  assert.equal(reperer('🚀 Lancer').length, 0)
  const tournures = reperer('Il est important de noter que nous allons plonger dans le sujet. En conclusion, rien.')
  assert.deepEqual(
    tournures.map((i) => i.extrait),
    ['Il est important de noter', 'plonger dans', 'En conclusion'],
  )
})

test('un long texte reste rapide', () => {
  const bloc = 'Phrase\u00A0avec un\u200Bespace et **gras** [1].\n'
  const t = bloc.repeat(3000)
  const debut = performance.now()
  const r = nettoyer(t)
  reperer(r.texte)
  assert.ok(performance.now() - debut < 3000, `${Math.round(performance.now() - debut)} ms`)
})
