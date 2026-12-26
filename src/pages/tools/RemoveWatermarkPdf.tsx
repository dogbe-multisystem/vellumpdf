import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Eraser, Info, Loader2, RefreshCw } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  baseName,
  closePdfJsDoc,
  downloadBlob,
  formatBytes,
  openPdfJsDoc,
  readFileBytes,
  renderPageToCanvas,
} from '../../lib/pdf'
import {
  analyserFiligranes,
  retirerFiligranes,
  type WatermarkAnalysis,
  type WatermarkCandidate,
  type WatermarkKind,
} from '../../lib/watermark'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

/**
 * Pluriel arabe (1 ; 2 ; 3 à 10 ; 11 et plus ; 0 au singulier) : renvoie
 * l'expression complète, nombre compris.
 */
function formaAr(n: number, un: string, deux: string, peu: string, beaucoup: string): string {
  if (n === 1) return un
  if (n === 2) return deux
  if (n >= 3 && n <= 10) return `${n} ${peu}`
  if (n === 0) return `0 ${beaucoup.replace(/ً[ا]?$/, '')}`
  return `${n} ${beaucoup}`
}

/** Pluriel ukrainien à trois formes : 1, 21… / 2-4 (sauf 12-14) / le reste. */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('retirer-filigrane')!

/** Largeur cible des deux vignettes avant / après, en pixels. */
const LARGEUR_APERCU = 340

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  dropHint: string
  busyAnalyzing: string
  busyApplying: string
  fileSummary: (pages: number, nom: string) => string
  nothingTitle: string
  nothingBody: string
  foundTitle: (n: number) => string
  foundHint: string
  kind: Record<WatermarkKind, string>
  unnamed: string
  allPages: string
  somePages: (n: number) => string
  previewTitle: string
  previewBefore: string
  previewAfter: string
  previewRefresh: string
  previewStale: string
  previewEmpty: string
  ethicsTitle: string
  ethicsBody: string
  applyLabel: string
  selectionEmpty: string
  errorEncrypted: string
  errorOpen: string
  errorAnalyze: string
  errorApply: string
  errorPreview: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers',
    busyAnalyzing: 'Analyse du document à la recherche de filigranes…',
    busyApplying: 'Retrait des éléments sélectionnés…',
    fileSummary: (pages, nom) => `${pages} ${pages > 1 ? 'pages' : 'page'} dans ${nom}`,
    nothingTitle: 'Aucun filigrane séparable n’a été trouvé.',
    nothingBody:
      'Le filigrane est vraisemblablement fusionné dans l’image de la page — c’est le cas de tous les documents numérisés. Il ne s’agit alors plus d’un élément à retirer, mais de pixels mêlés au reste de la page : cet outil ne sait pas le supprimer, et aucun traitement local ne le pourrait sans dégrader le document.',
    foundTitle: (n) => `${n} élément${n > 1 ? 's' : ''} suspect${n > 1 ? 's' : ''} détecté${n > 1 ? 's' : ''}`,
    foundHint:
      'Décochez ce qui doit rester : un en-tête ou un logo présent sur chaque page ressemble beaucoup à un filigrane.',
    kind: {
      annotation: 'Annotation',
      artifact: 'Artefact marqué',
      'optional-content': 'Contenu optionnel',
      'repeated-block': 'Bloc répété',
      xobject: 'Objet omniprésent',
    },
    unnamed: 'Élément sans texte lisible',
    allPages: 'toutes les pages',
    somePages: (n) => `${n} page${n > 1 ? 's' : ''}`,
    previewTitle: 'Aperçu',
    previewBefore: 'Avant',
    previewAfter: 'Après',
    previewRefresh: 'Actualiser l’aperçu',
    previewStale: 'La sélection a changé : actualisez l’aperçu pour la voir appliquée.',
    previewEmpty: 'L’aperçu n’a pas pu être rendu ; le retrait reste possible.',
    ethicsTitle: 'Documents dont vous détenez les droits',
    ethicsBody:
      'Cet outil est destiné à vos propres fichiers : exports que vous avez produits, brouillons internes, modèles de votre entreprise. Retirer le filigrane d’un document appartenant à un tiers peut porter atteinte au droit d’auteur ou violer les conditions sous lesquelles il vous a été remis.',
    applyLabel: 'Retirer les éléments cochés',
    selectionEmpty: 'Cochez au moins un élément à retirer.',
    errorEncrypted: 'Ce PDF est protégé par mot de passe et ne peut pas être ouvert.',
    errorOpen: 'Impossible d’ouvrir ce fichier. Vérifiez qu’il s’agit bien d’un PDF valide.',
    errorAnalyze: 'L’analyse de ce document a échoué. Réessayez.',
    errorApply: 'Le retrait a échoué. Le fichier d’origine n’a pas été modifié.',
    errorPreview: 'L’aperçu n’a pas pu être calculé.',
  },
  de: {
    dropLabel: 'Legen Sie Ihr PDF hier ab',
    dropLabelReplace: 'PDF ersetzen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen',
    busyAnalyzing: 'Das Dokument wird auf Wasserzeichen geprüft…',
    busyApplying: 'Die ausgewählten Elemente werden entfernt…',
    fileSummary: (pages, nom) => `${pages} ${pages > 1 ? 'Seiten' : 'Seite'} in ${nom}`,
    nothingTitle: 'Es wurde kein trennbares Wasserzeichen gefunden.',
    nothingBody:
      'Das Wasserzeichen ist vermutlich fest mit dem Seitenbild verschmolzen — so verhält es sich bei allen eingescannten Dokumenten. Dann handelt es sich nicht mehr um ein entfernbares Element, sondern um Bildpunkte inmitten der Seite: dieses Werkzeug kann es nicht entfernen, und keine lokale Verarbeitung könnte das, ohne das Dokument zu beschädigen.',
    foundTitle: (n) => `${n} verdächtige${n > 1 ? '' : 's'} Element${n > 1 ? 'e' : ''} erkannt`,
    foundHint:
      'Entfernen Sie das Häkchen bei allem, was bleiben soll: eine Kopfzeile oder ein Logo auf jeder Seite sieht einem Wasserzeichen sehr ähnlich.',
    kind: {
      annotation: 'Anmerkung',
      artifact: 'Markiertes Artefakt',
      'optional-content': 'Optionaler Inhalt',
      'repeated-block': 'Wiederholter Block',
      xobject: 'Allgegenwärtiges Objekt',
    },
    unnamed: 'Element ohne lesbaren Text',
    allPages: 'alle Seiten',
    somePages: (n) => `${n} Seite${n > 1 ? 'n' : ''}`,
    previewTitle: 'Vorschau',
    previewBefore: 'Vorher',
    previewAfter: 'Nachher',
    previewRefresh: 'Vorschau aktualisieren',
    previewStale:
      'Die Auswahl hat sich geändert: aktualisieren Sie die Vorschau, um sie angewendet zu sehen.',
    previewEmpty: 'Die Vorschau konnte nicht erstellt werden; das Entfernen bleibt möglich.',
    ethicsTitle: 'Nur Dokumente, an denen Sie die Rechte halten',
    ethicsBody:
      'Dieses Werkzeug ist für Ihre eigenen Dateien gedacht: von Ihnen erstellte Exporte, interne Entwürfe, Vorlagen Ihres Unternehmens. Das Wasserzeichen eines fremden Dokuments zu entfernen kann das Urheberrecht verletzen oder gegen die Bedingungen verstossen, unter denen es Ihnen überlassen wurde.',
    applyLabel: 'Angehakte Elemente entfernen',
    selectionEmpty: 'Haken Sie mindestens ein Element zum Entfernen an.',
    errorEncrypted: 'Dieses PDF ist passwortgeschützt und kann nicht geöffnet werden.',
    errorOpen:
      'Diese Datei kann nicht geöffnet werden. Prüfen Sie, ob es sich um ein gültiges PDF handelt.',
    errorAnalyze: 'Die Analyse dieses Dokuments ist fehlgeschlagen. Versuchen Sie es erneut.',
    errorApply: 'Das Entfernen ist fehlgeschlagen. Die Ausgangsdatei wurde nicht verändert.',
    errorPreview: 'Die Vorschau konnte nicht berechnet werden.',
  },
  it: {
    dropLabel: 'Depositi qui il Suo PDF',
    dropLabelReplace: 'Sostituisca il PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file',
    busyAnalyzing: 'Analisi del documento alla ricerca di filigrane…',
    busyApplying: 'Rimozione degli elementi selezionati…',
    fileSummary: (pages, nom) => `${pages} ${pages > 1 ? 'pagine' : 'pagina'} in ${nom}`,
    nothingTitle: 'Non è stata trovata alcuna filigrana separabile.',
    nothingBody:
      'La filigrana è verosimilmente fusa nell’immagine della pagina — è il caso di tutti i documenti digitalizzati. Non si tratta quindi più di un elemento da togliere, ma di pixel mescolati al resto della pagina: questo strumento non è in grado di rimuoverla, e nessuna elaborazione locale potrebbe farlo senza degradare il documento.',
    foundTitle: (n) => `${n} element${n > 1 ? 'i' : 'o'} sospett${n > 1 ? 'i' : 'o'} rilevat${n > 1 ? 'i' : 'o'}`,
    foundHint:
      'Deselezioni ciò che deve restare: un’intestazione o un logo presente su ogni pagina assomiglia molto a una filigrana.',
    kind: {
      annotation: 'Annotazione',
      artifact: 'Artefatto contrassegnato',
      'optional-content': 'Contenuto opzionale',
      'repeated-block': 'Blocco ripetuto',
      xobject: 'Oggetto onnipresente',
    },
    unnamed: 'Elemento senza testo leggibile',
    allPages: 'tutte le pagine',
    somePages: (n) => `${n} pagin${n > 1 ? 'e' : 'a'}`,
    previewTitle: 'Anteprima',
    previewBefore: 'Prima',
    previewAfter: 'Dopo',
    previewRefresh: 'Aggiorni l’anteprima',
    previewStale: 'La selezione è cambiata: aggiorni l’anteprima per vederla applicata.',
    previewEmpty: 'Non è stato possibile generare l’anteprima; la rimozione resta possibile.',
    ethicsTitle: 'Solo documenti di cui detiene i diritti',
    ethicsBody:
      'Questo strumento è destinato ai Suoi file: esportazioni che ha prodotto, bozze interne, modelli della Sua azienda. Rimuovere la filigrana da un documento altrui può ledere il diritto d’autore o violare le condizioni alle quali Le è stato consegnato.',
    applyLabel: 'Rimuova gli elementi selezionati',
    selectionEmpty: 'Selezioni almeno un elemento da rimuovere.',
    errorEncrypted: 'Questo PDF è protetto da password e non può essere aperto.',
    errorOpen: 'Impossibile aprire questo file. Verifichi che si tratti di un PDF valido.',
    errorAnalyze: 'L’analisi di questo documento non è riuscita. Riprovi.',
    errorApply: 'La rimozione non è riuscita. Il file di partenza non è stato modificato.',
    errorPreview: 'Non è stato possibile calcolare l’anteprima.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    dropHint: 'or click to browse your files',
    busyAnalyzing: 'Scanning the document for watermarks…',
    busyApplying: 'Removing the selected items…',
    fileSummary: (pages, nom) => `${pages} ${pages > 1 ? 'pages' : 'page'} in ${nom}`,
    nothingTitle: 'No separable watermark was found.',
    nothingBody:
      'The watermark is most likely merged into the page image — which is the case for every scanned document. It is then no longer an element that can be lifted out, but pixels mixed into the rest of the page: this tool cannot remove it, and no local processing could without degrading the document.',
    foundTitle: (n) => `${n} suspicious item${n > 1 ? 's' : ''} detected`,
    foundHint:
      'Uncheck anything that should stay: a header or a logo repeated on every page looks a lot like a watermark.',
    kind: {
      annotation: 'Annotation',
      artifact: 'Marked artifact',
      'optional-content': 'Optional content',
      'repeated-block': 'Repeated block',
      xobject: 'Omnipresent object',
    },
    unnamed: 'Item with no readable text',
    allPages: 'all pages',
    somePages: (n) => `${n} page${n > 1 ? 's' : ''}`,
    previewTitle: 'Preview',
    previewBefore: 'Before',
    previewAfter: 'After',
    previewRefresh: 'Refresh the preview',
    previewStale: 'The selection changed: refresh the preview to see it applied.',
    previewEmpty: 'The preview could not be rendered; removal is still possible.',
    ethicsTitle: 'Documents you hold the rights to',
    ethicsBody:
      'This tool is meant for your own files: exports you produced, internal drafts, your company’s templates. Removing the watermark from someone else’s document may infringe copyright or breach the terms under which it was given to you.',
    applyLabel: 'Remove the checked items',
    selectionEmpty: 'Check at least one item to remove.',
    errorEncrypted: 'This PDF is password-protected and cannot be opened.',
    errorOpen: 'This file cannot be opened. Check that it is a valid PDF.',
    errorAnalyze: 'Analysing this document failed. Try again.',
    errorApply: 'Removal failed. The original file has not been modified.',
    errorPreview: 'The preview could not be computed.',
  },
  es: {
    dropLabel: 'Suelte aquí su PDF',
    dropLabelReplace: 'Reemplazar el PDF',
    dropHint: 'o haga clic para examinar sus archivos',
    busyAnalyzing: 'Analizando el documento en busca de marcas de agua…',
    busyApplying: 'Eliminando los elementos seleccionados…',
    fileSummary: (pages, nom) => `${pages} ${pages !== 1 ? 'páginas' : 'página'} en ${nom}`,
    nothingTitle: 'No se encontró ninguna marca de agua separable.',
    nothingBody:
      'Es probable que la marca de agua esté fusionada en la imagen de la página — es el caso de todos los documentos escaneados. Ya no se trata entonces de un elemento que se pueda retirar, sino de píxeles mezclados con el resto de la página: esta herramienta no puede eliminarla, y ningún procesamiento local podría hacerlo sin degradar el documento.',
    foundTitle: (n) => `${n} elemento${n !== 1 ? 's' : ''} sospechoso${n !== 1 ? 's' : ''} detectado${n !== 1 ? 's' : ''}`,
    foundHint:
      'Desmarque lo que deba permanecer: un encabezado o un logotipo presente en cada página se parece mucho a una marca de agua.',
    kind: {
      annotation: 'Anotación',
      artifact: 'Artefacto marcado',
      'optional-content': 'Contenido opcional',
      'repeated-block': 'Bloque repetido',
      xobject: 'Objeto omnipresente',
    },
    unnamed: 'Elemento sin texto legible',
    allPages: 'todas las páginas',
    somePages: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    previewTitle: 'Vista previa',
    previewBefore: 'Antes',
    previewAfter: 'Después',
    previewRefresh: 'Actualizar la vista previa',
    previewStale: 'La selección ha cambiado: actualice la vista previa para verla aplicada.',
    previewEmpty: 'No se pudo generar la vista previa; la eliminación sigue siendo posible.',
    ethicsTitle: 'Documentos de los que usted posee los derechos',
    ethicsBody:
      'Esta herramienta está pensada para sus propios archivos: exportaciones que usted ha producido, borradores internos, plantillas de su empresa. Retirar la marca de agua de un documento de un tercero puede vulnerar los derechos de autor o infringir las condiciones bajo las cuales le fue entregado.',
    applyLabel: 'Retirar los elementos marcados',
    selectionEmpty: 'Marque al menos un elemento para retirar.',
    errorEncrypted: 'Este PDF está protegido por contraseña y no puede abrirse.',
    errorOpen: 'No se puede abrir este archivo. Compruebe que se trate de un PDF válido.',
    errorAnalyze: 'El análisis de este documento ha fallado. Vuelva a intentarlo.',
    errorApply: 'La eliminación ha fallado. El archivo original no se ha modificado.',
    errorPreview: 'No se pudo calcular la vista previa.',
  },
  pt: {
    dropLabel: 'Solte aqui o seu PDF',
    dropLabelReplace: 'Substituir o PDF',
    dropHint: 'ou clique para procurar seus arquivos',
    busyAnalyzing: 'Analisando o documento em busca de marcas d’água…',
    busyApplying: 'Removendo os elementos selecionados…',
    fileSummary: (pages, nom) => `${pages} ${pages !== 1 ? 'páginas' : 'página'} em ${nom}`,
    nothingTitle: 'Nenhuma marca d’água separável foi encontrada.',
    nothingBody:
      'Provavelmente a marca d’água está fundida na imagem da página — é o caso de todos os documentos digitalizados. Ela deixa então de ser um elemento que se possa retirar e passa a ser pixels misturados ao resto da página: esta ferramenta não pode removê-la, e nenhum processamento local conseguiria fazê-lo sem degradar o documento.',
    foundTitle: (n) => `${n} ${n !== 1 ? 'elementos suspeitos detectados' : 'elemento suspeito detectado'}`,
    foundHint:
      'Desmarque o que deve permanecer: um cabeçalho ou um logotipo presente em todas as páginas se parece muito com uma marca d’água.',
    kind: {
      annotation: 'Anotação',
      artifact: 'Artefato marcado',
      'optional-content': 'Conteúdo opcional',
      'repeated-block': 'Bloco repetido',
      xobject: 'Objeto onipresente',
    },
    unnamed: 'Elemento sem texto legível',
    allPages: 'todas as páginas',
    somePages: (n) => `${n} página${n !== 1 ? 's' : ''}`,
    previewTitle: 'Pré-visualização',
    previewBefore: 'Antes',
    previewAfter: 'Depois',
    previewRefresh: 'Atualizar a pré-visualização',
    previewStale: 'A seleção mudou: atualize a pré-visualização para vê-la aplicada.',
    previewEmpty: 'Não foi possível gerar a pré-visualização; a remoção continua possível.',
    ethicsTitle: 'Documentos sobre os quais você detém os direitos',
    ethicsBody:
      'Esta ferramenta foi pensada para os seus próprios arquivos: exportações que você produziu, rascunhos internos, modelos da sua empresa. Retirar a marca d’água de um documento de terceiros pode violar direitos autorais ou as condições sob as quais ele lhe foi entregue.',
    applyLabel: 'Remover os elementos marcados',
    selectionEmpty: 'Marque pelo menos um elemento a remover.',
    errorEncrypted: 'Este PDF está protegido por senha e não pode ser aberto.',
    errorOpen: 'Não foi possível abrir este arquivo. Verifique se é um PDF válido.',
    errorAnalyze: 'A análise deste documento falhou. Tente novamente.',
    errorApply: 'A remoção falhou. O arquivo original não foi modificado.',
    errorPreview: 'Não foi possível calcular a pré-visualização.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें',
    busyAnalyzing: 'वॉटरमार्क की तलाश में दस्तावेज़ का विश्लेषण हो रहा है…',
    busyApplying: 'चुने हुए तत्व हटाए जा रहे हैं…',
    fileSummary: (pages, nom) => `${nom} में ${pages} पृष्ठ`,
    nothingTitle: 'कोई अलग किया जा सकने वाला वॉटरमार्क नहीं मिला।',
    nothingBody:
      'संभवतः वॉटरमार्क पृष्ठ की इमेज में ही मिला हुआ है — सभी स्कैन किए दस्तावेज़ों के साथ ऐसा ही होता है। तब वह हटाया जा सकने वाला तत्व नहीं रह जाता, बल्कि पृष्ठ के बाकी हिस्से में घुले हुए पिक्सेल हो जाते हैं: यह टूल उसे हटा नहीं सकता, और कोई भी स्थानीय प्रोसेसिंग दस्तावेज़ को बिगाड़े बिना ऐसा नहीं कर सकती।',
    foundTitle: (n) => `${n} संदिग्ध तत्व मिले`,
    foundHint:
      'जो रखना है उसका निशान हटा दें: हर पृष्ठ पर मौजूद हेडर या लोगो वॉटरमार्क से बहुत मिलता-जुलता लगता है।',
    kind: {
      annotation: 'एनोटेशन',
      artifact: 'चिह्नित आर्टिफ़ैक्ट',
      'optional-content': 'वैकल्पिक सामग्री',
      'repeated-block': 'दोहराया गया ब्लॉक',
      xobject: 'हर जगह मौजूद ऑब्जेक्ट',
    },
    unnamed: 'बिना पढ़ने योग्य टेक्स्ट वाला तत्व',
    allPages: 'सभी पृष्ठ',
    somePages: (n) => `${n} पृष्ठ`,
    previewTitle: 'प्रीव्यू',
    previewBefore: 'पहले',
    previewAfter: 'बाद में',
    previewRefresh: 'प्रीव्यू ताज़ा करें',
    previewStale: 'चयन बदल गया है: उसे लागू देखने के लिए प्रीव्यू ताज़ा करें।',
    previewEmpty: 'प्रीव्यू नहीं बन सका; हटाना फिर भी संभव है।',
    ethicsTitle: 'वे दस्तावेज़ जिनके अधिकार आपके पास हैं',
    ethicsBody:
      'यह टूल आपकी अपनी फ़ाइलों के लिए है: आपके बनाए एक्सपोर्ट, आंतरिक ड्राफ़्ट, आपकी कंपनी के टेम्पलेट। किसी तीसरे पक्ष के दस्तावेज़ का वॉटरमार्क हटाना कॉपीराइट का उल्लंघन हो सकता है या उन शर्तों को तोड़ सकता है जिन पर वह आपको दिया गया था।',
    applyLabel: 'चुने हुए तत्व हटाएँ',
    selectionEmpty: 'हटाने के लिए कम से कम एक तत्व चुनें।',
    errorEncrypted: 'यह PDF पासवर्ड से सुरक्षित है और खोली नहीं जा सकती।',
    errorOpen: 'यह फ़ाइल खोली नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    errorAnalyze: 'इस दस्तावेज़ का विश्लेषण विफल रहा। फिर से कोशिश करें।',
    errorApply: 'हटाना विफल रहा। मूल फ़ाइल में कोई बदलाव नहीं हुआ।',
    errorPreview: 'प्रीव्यू की गणना नहीं हो सकी।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    dropHint: 'أو انقر لاستعراض ملفاتك',
    busyAnalyzing: 'جارٍ تحليل المستند بحثًا عن علامات مائية…',
    busyApplying: 'جارٍ إزالة العناصر المحدَّدة…',
    fileSummary: (pages, nom) => `${formaAr(pages, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} في ${nom}`,
    nothingTitle: 'لم يُعثر على أي علامة مائية قابلة للفصل.',
    nothingBody:
      'الأرجح أن العلامة المائية مندمجة في صورة الصفحة — وهذا حال كل المستندات الممسوحة ضوئيًا. فلم تعد عنصرًا يمكن إزالته، بل بكسلات ممتزجة ببقية الصفحة: لا تعرف هذه الأداة إزالتها، ولا يستطيع أي معالجة محلية ذلك دون الإضرار بالمستند.',
    foundTitle: (n) => `العناصر المشبوهة المكتشفة: ${n}`,
    foundHint:
      'ألغِ تحديد ما يجب أن يبقى: فالترويسة أو الشعار الموجود في كل صفحة يشبه العلامة المائية كثيرًا.',
    kind: {
      annotation: 'تعليق',
      artifact: 'عنصر موسوم',
      'optional-content': 'محتوى اختياري',
      'repeated-block': 'كتلة مكررة',
      xobject: 'كائن حاضر في كل مكان',
    },
    unnamed: 'عنصر بلا نص مقروء',
    allPages: 'كل الصفحات',
    somePages: (n) => formaAr(n, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة'),
    previewTitle: 'معاينة',
    previewBefore: 'قبل',
    previewAfter: 'بعد',
    previewRefresh: 'تحديث المعاينة',
    previewStale: 'تغيّر التحديد: حدّث المعاينة لترى تطبيقه.',
    previewEmpty: 'تعذّر عرض المعاينة؛ وتبقى الإزالة ممكنة.',
    ethicsTitle: 'مستندات تملك حقوقها',
    ethicsBody:
      'هذه الأداة مخصصة لملفاتك الخاصة: ما صدّرته بنفسك، والمسودات الداخلية، ونماذج شركتك. وقد تمسّ إزالة العلامة المائية من مستند يعود إلى طرف ثالث حقوق المؤلف أو تخالف الشروط التي سُلّم بموجبها إليك.',
    applyLabel: 'إزالة العناصر المحدَّدة',
    selectionEmpty: 'حدّد عنصرًا واحدًا على الأقل لإزالته.',
    errorEncrypted: 'ملف PDF هذا محمي بكلمة مرور ولا يمكن فتحه.',
    errorOpen: 'تعذّر فتح هذا الملف. تأكد من أنه ملف PDF صالح.',
    errorAnalyze: 'فشل تحليل هذا المستند. أعد المحاولة.',
    errorApply: 'فشلت الإزالة. لم يتغيّر الملف الأصلي.',
    errorPreview: 'تعذّر حساب المعاينة.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ',
    busyAnalyzing: 'กำลังวิเคราะห์เอกสารเพื่อค้นหาลายน้ำ…',
    busyApplying: 'กำลังนำองค์ประกอบที่เลือกออก…',
    fileSummary: (pages, nom) => `${pages} หน้าใน ${nom}`,
    nothingTitle: 'ไม่พบลายน้ำที่แยกออกได้',
    nothingBody:
      'ลายน้ำน่าจะผสานอยู่ในภาพของหน้า ซึ่งเป็นกรณีของเอกสารสแกนทุกฉบับ ในกรณีนี้ไม่ใช่องค์ประกอบที่นำออกได้อีกต่อไป แต่เป็นพิกเซลที่ปนอยู่กับส่วนที่เหลือของหน้า เครื่องมือนี้ลบไม่ได้ และไม่มีการประมวลผลในเครื่องใดทำได้โดยไม่ทำให้เอกสารเสียคุณภาพ',
    foundTitle: (n) => `ตรวจพบองค์ประกอบที่น่าสงสัย ${n} รายการ`,
    foundHint:
      'ยกเลิกการติ๊กสิ่งที่ต้องคงไว้ ส่วนหัวหรือโลโก้ที่อยู่ในทุกหน้าดูคล้ายลายน้ำมาก',
    kind: {
      annotation: 'คำอธิบายประกอบ',
      artifact: 'อาร์ติแฟกต์ที่ทำเครื่องหมายไว้',
      'optional-content': 'เนื้อหาที่เลือกได้',
      'repeated-block': 'บล็อกที่ซ้ำ',
      xobject: 'วัตถุที่พบทุกหน้า',
    },
    unnamed: 'องค์ประกอบที่ไม่มีข้อความที่อ่านได้',
    allPages: 'ทุกหน้า',
    somePages: (n) => `${n} หน้า`,
    previewTitle: 'ตัวอย่าง',
    previewBefore: 'ก่อน',
    previewAfter: 'หลัง',
    previewRefresh: 'รีเฟรชตัวอย่าง',
    previewStale: 'การเลือกเปลี่ยนไปแล้ว โปรดรีเฟรชตัวอย่างเพื่อดูผลที่ใช้',
    previewEmpty: 'เรนเดอร์ตัวอย่างไม่ได้ แต่ยังนำออกได้',
    ethicsTitle: 'เอกสารที่คุณมีสิทธิ์',
    ethicsBody:
      'เครื่องมือนี้มีไว้สำหรับไฟล์ของคุณเอง เช่น ไฟล์ที่คุณส่งออกเอง ฉบับร่างภายใน และแม่แบบของบริษัทคุณ การลบลายน้ำออกจากเอกสารที่เป็นของบุคคลที่สามอาจละเมิดลิขสิทธิ์หรือฝ่าฝืนเงื่อนไขที่ใช้มอบเอกสารนั้นให้คุณ',
    applyLabel: 'นำองค์ประกอบที่ติ๊กไว้ออก',
    selectionEmpty: 'ติ๊กองค์ประกอบที่ต้องการนำออกอย่างน้อยหนึ่งรายการ',
    errorEncrypted: 'PDF นี้ป้องกันด้วยรหัสผ่านและเปิดไม่ได้',
    errorOpen: 'เปิดไฟล์นี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    errorAnalyze: 'การวิเคราะห์เอกสารนี้ล้มเหลว โปรดลองอีกครั้ง',
    errorApply: 'การนำออกล้มเหลว ไฟล์ต้นฉบับไม่ถูกแก้ไข',
    errorPreview: 'คำนวณตัวอย่างไม่ได้',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropLabelReplace: 'PDFを置き換える',
    dropHint: 'またはクリックしてファイルを選択',
    busyAnalyzing: 'ドキュメントから透かしを探しています…',
    busyApplying: '選択した要素を削除しています…',
    fileSummary: (pages, nom) => `${nom}：${pages}ページ`,
    nothingTitle: '分離できる透かしは見つかりませんでした。',
    nothingBody:
      '透かしが、ページの画像に溶け込んでいる可能性があります。スキャンした書類は、すべてそうなっています。その場合、透かしは取り除ける要素ではなく、ページの他の部分と混ざったピクセルです。このツールでは取り除けませんし、ローカル処理で、ドキュメントを劣化させずにそれを行える方法はありません。',
    foundTitle: (n) => `疑わしい要素が${n}件検出されました`,
    foundHint:
      '残したいものはチェックを外してください。すべてのページにあるヘッダーやロゴは、透かしによく似ています。',
    kind: {
      annotation: '注釈',
      artifact: 'タグ付きアーティファクト',
      'optional-content': 'オプションコンテンツ',
      'repeated-block': '繰り返しブロック',
      xobject: 'あらゆるページに存在するオブジェクト',
    },
    unnamed: '読み取れるテキストのない要素',
    allPages: 'すべてのページ',
    somePages: (n) => `${n}ページ`,
    previewTitle: 'プレビュー',
    previewBefore: '削除前',
    previewAfter: '削除後',
    previewRefresh: 'プレビューを更新',
    previewStale: '選択が変わりました。プレビューを更新すると、反映された状態を確認できます。',
    previewEmpty: 'プレビューを作成できませんでした。削除は引き続き可能です。',
    ethicsTitle: '権利をお持ちのドキュメントに限ります',
    ethicsBody:
      'このツールは、ご自身のファイル（ご自身で作成した書き出しファイル、社内の下書き、会社のテンプレートなど）のために作られています。第三者のドキュメントから透かしを取り除くと、著作権や、そのドキュメントが渡された際の条件に違反するおそれがあります。',
    applyLabel: 'チェックした要素を削除',
    selectionEmpty: '削除する要素を、少なくとも1つチェックしてください。',
    errorEncrypted: 'このPDFはパスワードで保護されているため、開けません。',
    errorOpen: 'このファイルを開けませんでした。有効なPDFかどうかご確認ください。',
    errorAnalyze: 'このドキュメントの解析に失敗しました。もう一度お試しください。',
    errorApply: '削除に失敗しました。元のファイルは変更されていません。',
    errorPreview: 'プレビューを計算できませんでした。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    dropHint: 'або натисніть, щоб вибрати файли',
    busyAnalyzing: 'Пошук водяних знаків у документі…',
    busyApplying: 'Видалення вибраних елементів…',
    fileSummary: (pages, nom) => `${pages} ${formaUk(pages, 'сторінка', 'сторінки', 'сторінок')} у ${nom}`,
    nothingTitle: 'Жодного відокремлюваного водяного знака не знайдено.',
    nothingBody:
      'Імовірно, водяний знак злитий із зображенням сторінки: так буває з усіма відсканованими документами. Тоді він перестає бути елементом, який можна прибрати, і стає пікселями, змішаними з рештою сторінки: цей інструмент не може його видалити, і жодна локальна обробка не змогла б зробити це без погіршення документа.',
    foundTitle: (n) => `Виявлено підозрілих елементів: ${n}`,
    foundHint:
      'Зніміть позначку з того, що має залишитися: колонтитул чи логотип, присутній на всіх сторінках, дуже схожий на водяний знак.',
    kind: {
      annotation: 'Анотація',
      artifact: 'Позначений артефакт',
      'optional-content': 'Необовʼязковий вміст',
      'repeated-block': 'Повторюваний блок',
      xobject: 'Всюдисущий обʼєкт',
    },
    unnamed: 'Елемент без читабельного тексту',
    allPages: 'усі сторінки',
    somePages: (n) => `${n} ${formaUk(n, 'сторінка', 'сторінки', 'сторінок')}`,
    previewTitle: 'Попередній перегляд',
    previewBefore: 'До',
    previewAfter: 'Після',
    previewRefresh: 'Оновити попередній перегляд',
    previewStale: 'Вибір змінився: оновіть попередній перегляд, щоб побачити його застосованим.',
    previewEmpty: 'Не вдалося створити попередній перегляд; видалення залишається можливим.',
    ethicsTitle: 'Документи, права на які Ви маєте',
    ethicsBody:
      'Цей інструмент створено для Ваших власних файлів: експортів, які Ви створили, внутрішніх чернеток, шаблонів Вашого підприємства. Видалення водяного знака з чужого документа може порушувати авторські права чи умови, на яких його Вам передано.',
    applyLabel: 'Видалити позначені елементи',
    selectionEmpty: 'Позначте принаймні один елемент для видалення.',
    errorEncrypted: 'Цей PDF захищено паролем, і його не можна відкрити.',
    errorOpen: 'Не вдалося відкрити цей файл. Перевірте, чи це дійсний PDF.',
    errorAnalyze: 'Аналіз цього документа не вдався. Спробуйте ще раз.',
    errorApply: 'Видалення не вдалося. Оригінальний файл не змінено.',
    errorPreview: 'Не вдалося обчислити попередній перегляд.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    dropHint: '또는 클릭하여 파일을 찾아보세요',
    busyAnalyzing: '문서에서 워터마크를 찾는 중…',
    busyApplying: '선택한 요소를 제거하는 중…',
    fileSummary: (pages, nom) => `${nom}: ${pages}페이지`,
    nothingTitle: '분리할 수 있는 워터마크를 찾지 못했습니다.',
    nothingBody:
      '워터마크가 페이지 이미지에 합쳐져 있을 가능성이 높습니다. 스캔한 모든 문서가 그렇습니다. 이 경우 워터마크는 떼어낼 수 있는 요소가 아니라 페이지의 나머지 부분과 섞인 픽셀이므로, 이 도구로는 제거할 수 없으며 어떤 로컬 처리로도 문서를 손상시키지 않고는 제거할 수 없습니다.',
    foundTitle: (n) => `의심되는 요소 ${n}개 감지됨`,
    foundHint:
      '남겨야 하는 요소는 선택을 해제하세요. 모든 페이지에 있는 머리글이나 로고는 워터마크와 매우 비슷해 보입니다.',
    kind: {
      annotation: '주석',
      artifact: '표시된 아티팩트',
      'optional-content': '선택적 콘텐츠',
      'repeated-block': '반복되는 블록',
      xobject: '모든 곳에 있는 개체',
    },
    unnamed: '읽을 수 있는 텍스트가 없는 요소',
    allPages: '모든 페이지',
    somePages: (n) => `${n}페이지`,
    previewTitle: '미리보기',
    previewBefore: '제거 전',
    previewAfter: '제거 후',
    previewRefresh: '미리보기 새로 고침',
    previewStale: '선택이 바뀌었습니다. 적용된 모습을 보려면 미리보기를 새로 고치세요.',
    previewEmpty: '미리보기를 만들 수 없었지만 제거는 계속 할 수 있습니다.',
    ethicsTitle: '권리를 가진 문서',
    ethicsBody:
      '이 도구는 본인의 파일을 위한 것입니다: 직접 만든 내보내기 파일, 내부 초안, 회사의 서식 등입니다. 제3자의 문서에서 워터마크를 제거하면 저작권이나 문서를 전달받을 때의 조건을 위반할 수 있습니다.',
    applyLabel: '표시한 요소 제거',
    selectionEmpty: '제거할 요소를 하나 이상 선택하세요.',
    errorEncrypted: '이 PDF는 비밀번호로 보호되어 있어 열 수 없습니다.',
    errorOpen: '이 파일을 열 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    errorAnalyze: '이 문서의 분석에 실패했습니다. 다시 시도해 주세요.',
    errorApply: '제거에 실패했습니다. 원본 파일은 수정되지 않았습니다.',
    errorPreview: '미리보기를 계산할 수 없습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы',
    busyAnalyzing: 'Анализ документа в поисках водяных знаков…',
    busyApplying: 'Удаление выбранных элементов…',
    fileSummary: (pages, nom) => `${pages} ${formaRu(pages, 'страница', 'страницы', 'страниц')} в ${nom}`,
    nothingTitle: 'Отделимых водяных знаков не найдено.',
    nothingBody:
      'Скорее всего, водяной знак слит с изображением страницы — так бывает во всех отсканированных документах. Тогда это уже не элемент, который можно убрать, а пиксели, смешанные с остальной частью страницы: этот инструмент не умеет их удалять, и никакая локальная обработка не смогла бы сделать это без ухудшения документа.',
    foundTitle: (n) => `Обнаружено подозрительных элементов: ${n}`,
    foundHint:
      'Снимите отметку с того, что должно остаться: колонтитул или логотип, присутствующий на каждой странице, очень похож на водяной знак.',
    kind: {
      annotation: 'Аннотация',
      artifact: 'Помеченный артефакт',
      'optional-content': 'Необязательное содержимое',
      'repeated-block': 'Повторяющийся блок',
      xobject: 'Вездесущий объект',
    },
    unnamed: 'Элемент без читаемого текста',
    allPages: 'все страницы',
    somePages: (n) => `${n} ${formaRu(n, 'страница', 'страницы', 'страниц')}`,
    previewTitle: 'Предварительный просмотр',
    previewBefore: 'До',
    previewAfter: 'После',
    previewRefresh: 'Обновить просмотр',
    previewStale: 'Выбор изменился: обновите просмотр, чтобы увидеть его применённым.',
    previewEmpty: 'Не удалось отобразить просмотр; удаление остаётся возможным.',
    ethicsTitle: 'Документы, права на которые у вас есть',
    ethicsBody:
      'Этот инструмент предназначен для ваших собственных файлов: экспортов, которые вы создали, внутренних черновиков, шаблонов вашего предприятия. Удаление водяного знака из документа, принадлежащего третьему лицу, может нарушить авторское право или условия, на которых он вам передан.',
    applyLabel: 'Удалить отмеченные элементы',
    selectionEmpty: 'Отметьте хотя бы один элемент для удаления.',
    errorEncrypted: 'Этот PDF защищён паролем и не может быть открыт.',
    errorOpen: 'Не удалось открыть этот файл. Убедитесь, что это действительно исправный PDF.',
    errorAnalyze: 'Не удалось проанализировать этот документ. Повторите попытку.',
    errorApply: 'Удаление не удалось. Исходный файл не изменён.',
    errorPreview: 'Не удалось вычислить предварительный просмотр.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    dropHint: '或点击浏览您的文件',
    busyAnalyzing: '正在分析文档，查找水印…',
    busyApplying: '正在移除所选元素…',
    fileSummary: (pages, nom) => `${nom} 共 ${pages} 页`,
    nothingTitle: '没有找到可分离的水印。',
    nothingBody:
      '水印很可能已与页面图像融为一体——所有扫描文档都是这种情况。这时它已不再是一个可以移除的元素，而是与页面其余部分混在一起的像素：此工具无法将其去除，任何本地处理也无法做到而不损伤文档。',
    foundTitle: (n) => `检测到 ${n} 个可疑元素`,
    foundHint:
      '请取消勾选需要保留的内容：每页都有的页眉或徽标，看起来很像水印。',
    kind: {
      annotation: '批注',
      artifact: '标记的装饰对象',
      'optional-content': '可选内容',
      'repeated-block': '重复的内容块',
      xobject: '无处不在的对象',
    },
    unnamed: '没有可读文字的元素',
    allPages: '所有页面',
    somePages: (n) => `${n} 页`,
    previewTitle: '预览',
    previewBefore: '处理前',
    previewAfter: '处理后',
    previewRefresh: '刷新预览',
    previewStale: '选择已发生变化：请刷新预览，以查看应用后的效果。',
    previewEmpty: '无法渲染预览；仍然可以执行移除。',
    ethicsTitle: '您拥有权利的文档',
    ethicsBody:
      '此工具适用于您自己的文件：您自己导出的文件、内部草稿、您公司的模板。移除属于第三方的文档中的水印，可能侵犯著作权，或违反对方向您提供该文档时所附带的条件。',
    applyLabel: '移除已勾选的元素',
    selectionEmpty: '请至少勾选一个要移除的元素。',
    errorEncrypted: '此 PDF 受密码保护，无法打开。',
    errorOpen: '无法打开此文件。请确认它是有效的 PDF。',
    errorAnalyze: '分析此文档失败。请重试。',
    errorApply: '移除失败。原始文件没有被修改。',
    errorPreview: '无法计算预览。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    dropHint: 'albo kliknij, aby wybrać plik',
    busyAnalyzing: 'Analizowanie dokumentu w poszukiwaniu znaków wodnych…',
    busyApplying: 'Usuwanie zaznaczonych elementów…',
    fileSummary: (pages, nom) => `${pages} ${pages === 1 ? 'strona' : pages % 10 >= 2 && pages % 10 <= 4 && !(pages % 100 >= 12 && pages % 100 <= 14) ? 'strony' : 'stron'} w ${nom}`,
    nothingTitle: 'Nie znaleziono żadnego oddzielnego znaku wodnego.',
    nothingBody:
      'Znak wodny jest prawdopodobnie wtopiony w obraz strony — dotyczy to wszystkich zeskanowanych dokumentów. Przestaje wtedy być elementem, który można usunąć, a staje się pikselami zmieszanymi z resztą strony: to narzędzie nie może go usunąć, i żadne lokalne przetwarzanie nie zrobiłoby tego bez degradacji dokumentu.',
    foundTitle: (n) => (n === 1 ? `${n} wykryty podejrzany element` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} wykryte podejrzane elementy` : `${n} wykrytych podejrzanych elementów`),
    foundHint:
      'Odznacz to, co ma zostać: nagłówek lub logo obecne na każdej stronie bardzo przypomina znak wodny.',
    kind: {
      annotation: 'Adnotacja',
      artifact: 'Oznaczony artefakt',
      'optional-content': 'Treść opcjonalna',
      'repeated-block': 'Powtarzający się blok',
      xobject: 'Wszechobecny obiekt',
    },
    unnamed: 'Element bez czytelnego tekstu',
    allPages: 'wszystkie strony',
    somePages: (n) => `${n} ${n === 1 ? 'strona' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'strony' : 'stron'}`,
    previewTitle: 'Podgląd',
    previewBefore: 'Przed',
    previewAfter: 'Po',
    previewRefresh: 'Odśwież podgląd',
    previewStale: 'Wybór się zmienił: odśwież podgląd, aby zobaczyć zastosowaną zmianę.',
    previewEmpty: 'Nie udało się utworzyć podglądu; usunięcie nadal jest możliwe.',
    ethicsTitle: 'Dokumenty, do których posiadasz prawa',
    ethicsBody:
      'To narzędzie zostało pomyślane dla Twoich własnych plików: eksportów, które sam wygenerowałeś, wewnętrznych wersji roboczych, szablonów Twojej firmy. Usunięcie znaku wodnego z dokumentu osoby trzeciej może naruszyć prawa autorskie lub warunki, na jakich został Ci przekazany.',
    applyLabel: 'Usuń zaznaczone elementy',
    selectionEmpty: 'Zaznacz przynajmniej jeden element do usunięcia.',
    errorEncrypted: 'Ten plik PDF jest zabezpieczony hasłem i nie można go otworzyć.',
    errorOpen: 'Nie udało się otworzyć tego pliku. Sprawdź, czy to prawidłowy plik PDF.',
    errorAnalyze: 'Analiza tego dokumentu nie powiodła się. Spróbuj ponownie.',
    errorApply: 'Usuwanie nie powiodło się. Oryginalny plik nie został zmieniony.',
    errorPreview: 'Nie udało się obliczyć podglądu.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropLabelReplace: 'PDF’i değiştir',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın',
    busyAnalyzing: 'Belge filigran açısından inceleniyor…',
    busyApplying: 'Seçilen öğeler kaldırılıyor…',
    fileSummary: (pages, nom) => `${nom} içinde ${pages} sayfa`,
    nothingTitle: 'Ayrılabilir bir filigran bulunamadı.',
    nothingBody:
      'Filigran muhtemelen sayfanın görüntüsüne karışmış durumda — taranmış tüm belgelerde durum böyledir. Bu durumda kaldırılabilir bir öğe olmaktan çıkar ve sayfanın geri kalanına karışmış piksellere dönüşür: bu araç onu kaldıramaz ve hiçbir yerel işlem belgeyi bozmadan bunu başaramaz.',
    foundTitle: (n) => `${n} şüpheli öğe tespit edildi`,
    foundHint:
      'Kalması gerekeni işaretini kaldırın: her sayfada bulunan bir üst bilgi veya logo bir filigrana çok benzer.',
    kind: {
      annotation: 'Not',
      artifact: 'İşaretli artefakt',
      'optional-content': 'İsteğe bağlı içerik',
      'repeated-block': 'Tekrarlanan blok',
      xobject: 'Her yerde bulunan nesne',
    },
    unnamed: 'Okunabilir metni olmayan öğe',
    allPages: 'tüm sayfalar',
    somePages: (n) => `${n} sayfa`,
    previewTitle: 'Önizleme',
    previewBefore: 'Önce',
    previewAfter: 'Sonra',
    previewRefresh: 'Önizlemeyi güncelle',
    previewStale: 'Seçim değişti: uygulanmış halini görmek için önizlemeyi güncelleyin.',
    previewEmpty: 'Önizleme oluşturulamadı; kaldırma yine de mümkün.',
    ethicsTitle: 'Haklarına sahip olduğunuz belgeler',
    ethicsBody:
      'Bu araç kendi dosyalarınız için tasarlandı: sizin ürettiğiniz dışa aktarımlar, dahili taslaklar, şirketinizin şablonları. Üçüncü bir tarafın belgesinden filigranı kaldırmak, telif haklarını veya size teslim edildiği koşulları ihlal edebilir.',
    applyLabel: 'İşaretli öğeleri kaldır',
    selectionEmpty: 'Kaldırılacak en az bir öğeyi işaretleyin.',
    errorEncrypted: 'Bu PDF parola ile korunuyor ve açılamıyor.',
    errorOpen: 'Bu dosya açılamadı. Geçerli bir PDF olduğundan emin olun.',
    errorAnalyze: 'Bu belgenin incelenmesi başarısız oldu. Lütfen tekrar deneyin.',
    errorApply: 'Kaldırma başarısız oldu. Orijinal dosya değiştirilmedi.',
    errorPreview: 'Önizleme hesaplanamadı.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropLabelReplace: 'Ganti PDF',
    dropHint: 'atau klik untuk menelusuri berkas Anda',
    busyAnalyzing: 'Menganalisis dokumen untuk mencari tanda air…',
    busyApplying: 'Menghapus elemen yang dipilih…',
    fileSummary: (pages, nom) => `${pages} halaman dalam ${nom}`,
    nothingTitle: 'Tidak ditemukan tanda air yang dapat dipisahkan.',
    nothingBody:
      'Kemungkinan tanda air itu menyatu dengan gambar halaman — ini terjadi pada semua dokumen hasil pindai. Tanda air itu tidak lagi menjadi elemen yang dapat dihapus, melainkan piksel yang bercampur dengan sisa halaman: alat ini tidak dapat menghapusnya, dan tidak ada pemrosesan lokal yang bisa melakukannya tanpa merusak dokumen.',
    foundTitle: (n) => `${n} elemen mencurigakan terdeteksi`,
    foundHint:
      'Batalkan centang yang harus dipertahankan: header atau logo yang muncul di semua halaman sangat mirip dengan tanda air.',
    kind: {
      annotation: 'Anotasi',
      artifact: 'Artefak bertanda',
      'optional-content': 'Konten opsional',
      'repeated-block': 'Blok berulang',
      xobject: 'Objek yang ada di mana-mana',
    },
    unnamed: 'Elemen tanpa teks yang dapat dibaca',
    allPages: 'semua halaman',
    somePages: (n) => `${n} halaman`,
    previewTitle: 'Pratinjau',
    previewBefore: 'Sebelum',
    previewAfter: 'Sesudah',
    previewRefresh: 'Perbarui pratinjau',
    previewStale: 'Pilihan telah berubah: perbarui pratinjau untuk melihatnya diterapkan.',
    previewEmpty: 'Pratinjau tidak dapat dibuat; penghapusan tetap dapat dilakukan.',
    ethicsTitle: 'Dokumen yang haknya Anda miliki',
    ethicsBody:
      'Alat ini dirancang untuk berkas Anda sendiri: ekspor yang Anda hasilkan, draf internal, templat perusahaan Anda. Menghapus tanda air dari dokumen pihak ketiga dapat melanggar hak cipta atau ketentuan penyerahannya kepada Anda.',
    applyLabel: 'Hapus elemen yang ditandai',
    selectionEmpty: 'Tandai setidaknya satu elemen untuk dihapus.',
    errorEncrypted: 'PDF ini dilindungi kata sandi dan tidak dapat dibuka.',
    errorOpen: 'Berkas ini tidak dapat dibuka. Periksa apakah berkas ini PDF yang valid.',
    errorAnalyze: 'Analisis dokumen ini gagal. Coba lagi.',
    errorApply: 'Penghapusan gagal. Berkas asli tidak diubah.',
    errorPreview: 'Pratinjau tidak dapat dihitung.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    dropHint: 'of klik om uw bestanden te doorzoeken',
    busyAnalyzing: 'Document wordt geanalyseerd op watermerken…',
    busyApplying: 'Geselecteerde elementen worden verwijderd…',
    fileSummary: (pages, nom) => `${pages} ${pages !== 1 ? 'pagina’s' : 'pagina'} in ${nom}`,
    nothingTitle: 'Er is geen scheidbaar watermerk gevonden.',
    nothingBody:
      'Waarschijnlijk is het watermerk versmolten met de afbeelding van de pagina — dit is het geval bij alle gescande documenten. Het is dan geen element meer dat kan worden verwijderd, maar pixels vermengd met de rest van de pagina: deze tool kan het niet verwijderen, en geen enkele lokale verwerking zou dat kunnen zonder het document te beschadigen.',
    foundTitle: (n) => `${n} ${n !== 1 ? 'verdachte elementen gedetecteerd' : 'verdacht element gedetecteerd'}`,
    foundHint:
      'Vink uit wat moet blijven staan: een koptekst of logo dat op elke pagina voorkomt, lijkt sterk op een watermerk.',
    kind: {
      annotation: 'Annotatie',
      artifact: 'Gemarkeerd artefact',
      'optional-content': 'Optionele inhoud',
      'repeated-block': 'Herhaald blok',
      xobject: 'Alomtegenwoordig object',
    },
    unnamed: 'Element zonder leesbare tekst',
    allPages: 'alle pagina’s',
    somePages: (n) => `${n} pagina${n !== 1 ? '’s' : ''}`,
    previewTitle: 'Voorbeeld',
    previewBefore: 'Voor',
    previewAfter: 'Na',
    previewRefresh: 'Voorbeeld vernieuwen',
    previewStale: 'De selectie is gewijzigd: vernieuw het voorbeeld om het toegepast te zien.',
    previewEmpty: 'Het voorbeeld kon niet worden gegenereerd; verwijderen blijft mogelijk.',
    ethicsTitle: 'Documenten waarvan u de rechten bezit',
    ethicsBody:
      'Deze tool is bedoeld voor uw eigen bestanden: exports die u zelf hebt gemaakt, interne concepten, sjablonen van uw bedrijf. Het watermerk verwijderen uit andermans document kan auteursrechten schenden of de voorwaarden waaronder het aan u is overhandigd.',
    applyLabel: 'Gemarkeerde elementen verwijderen',
    selectionEmpty: 'Markeer minstens één te verwijderen element.',
    errorEncrypted: 'Deze PDF is met een wachtwoord beveiligd en kan niet worden geopend.',
    errorOpen: 'Dit bestand kan niet worden geopend. Controleer of het een geldige PDF is.',
    errorAnalyze: 'De analyse van dit document is mislukt. Probeer het opnieuw.',
    errorApply: 'Het verwijderen is mislukt. Het originele bestand is niet gewijzigd.',
    errorPreview: 'Het voorbeeld kon niet worden berekend.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn',
    busyAnalyzing: 'Đang phân tích tài liệu để tìm hình mờ…',
    busyApplying: 'Đang xóa các phần tử đã chọn…',
    fileSummary: (pages, nom) => `${pages} trang trong ${nom}`,
    nothingTitle: 'Không tìm thấy hình mờ nào có thể tách rời.',
    nothingBody:
      'Hình mờ có lẽ đã được hòa vào hình ảnh của trang — đây là trường hợp của mọi tài liệu đã quét. Khi đó nó không còn là một phần tử có thể gỡ bỏ, mà là các điểm ảnh trộn lẫn với phần còn lại của trang: công cụ này không thể xóa được, và không một xử lý cục bộ nào có thể làm được điều đó mà không làm hỏng tài liệu.',
    foundTitle: (n) => `Đã phát hiện ${n} phần tử đáng ngờ`,
    foundHint:
      'Bỏ chọn những gì cần giữ lại: một tiêu đề hoặc một logo xuất hiện trên mọi trang trông rất giống một hình mờ.',
    kind: {
      annotation: 'Chú thích',
      artifact: 'Đối tượng được đánh dấu',
      'optional-content': 'Nội dung tùy chọn',
      'repeated-block': 'Khối lặp lại',
      xobject: 'Đối tượng xuất hiện khắp nơi',
    },
    unnamed: 'Phần tử không có văn bản đọc được',
    allPages: 'tất cả các trang',
    somePages: (n) => `${n} trang`,
    previewTitle: 'Xem trước',
    previewBefore: 'Trước',
    previewAfter: 'Sau',
    previewRefresh: 'Làm mới bản xem trước',
    previewStale: 'Lựa chọn đã thay đổi: hãy làm mới bản xem trước để thấy kết quả áp dụng.',
    previewEmpty: 'Không thể tạo bản xem trước; việc gỡ bỏ vẫn có thể thực hiện được.',
    ethicsTitle: 'Tài liệu mà bạn nắm giữ bản quyền',
    ethicsBody:
      'Công cụ này dành cho các tệp của chính bạn: bản xuất bạn đã tạo ra, bản nháp nội bộ, mẫu của công ty bạn. Việc gỡ bỏ hình mờ khỏi tài liệu thuộc về bên thứ ba có thể vi phạm bản quyền hoặc các điều kiện mà tài liệu đó đã được giao cho bạn.',
    applyLabel: 'Gỡ bỏ các phần tử đã chọn',
    selectionEmpty: 'Hãy chọn ít nhất một phần tử cần gỡ bỏ.',
    errorEncrypted: 'Tệp PDF này được bảo vệ bằng mật khẩu và không thể mở.',
    errorOpen: 'Không thể mở tệp này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    errorAnalyze: 'Việc phân tích tài liệu này đã thất bại. Hãy thử lại.',
    errorApply: 'Việc gỡ bỏ đã thất bại. Tệp gốc không bị thay đổi.',
    errorPreview: 'Không thể tính toán bản xem trước.',
  },
}

/** Rend une page en image, à largeur constante. */
async function rendrePage(octets: Uint8Array, pageIndex: number): Promise<string> {
  const doc = await openPdfJsDoc(octets)
  try {
    const page = await doc.getPage(pageIndex + 1)
    const base = page.getViewport({ scale: 1 })
    const { canvas } = await renderPageToCanvas(doc, pageIndex, LARGEUR_APERCU / base.width)
    return canvas.toDataURL('image/png')
  } finally {
    await closePdfJsDoc(doc)
  }
}

export default function RemoveWatermarkPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [fileMeta, setFileMeta] = useState<{ name: string; size: number } | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [analysis, setAnalysis] = useState<WatermarkAnalysis | null>(null)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [avant, setAvant] = useState<string | null>(null)
  const [apres, setApres] = useState<string | null>(null)
  const [previewBusy, setPreviewBusy] = useState(false)
  const [previewStale, setPreviewStale] = useState(false)
  const [previewFailed, setPreviewFailed] = useState(false)
  const [result, setResult] = useState<Uint8Array | null>(null)

  // Les aperçus se recalculent en tâche de fond ; un rendu lancé avant un
  // changement de cases ne doit pas écraser le rendu qui l'a remplacé.
  const generation = useRef(0)

  const messageChiffre = (e: unknown, repli: string): string =>
    e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : repli

  const candidatsCoches = useCallback(
    (a: WatermarkAnalysis | null, ids: Set<string>): WatermarkCandidate[] =>
      (a?.candidates ?? []).filter((c) => ids.has(c.id)),
    [],
  )

  /** Première page touchée par la sélection — celle qui mérite l'aperçu. */
  const premierePageTouchee = (candidats: WatermarkCandidate[]): number =>
    candidats.reduce(
      (min, c) => Math.min(min, c.pages[0] ?? Number.POSITIVE_INFINITY),
      Number.POSITIVE_INFINITY,
    )

  const rafraichirApercu = useCallback(
    async (octets: Uint8Array, a: WatermarkAnalysis, ids: Set<string>) => {
      const candidats = candidatsCoches(a, ids)
      const pageIndex = premierePageTouchee(candidats)
      if (!Number.isFinite(pageIndex)) {
        setAvant(null)
        setApres(null)
        setPreviewStale(false)
        return
      }
      const jeton = ++generation.current
      setPreviewBusy(true)
      setPreviewFailed(false)
      try {
        const avantUrl = await rendrePage(octets, pageIndex)
        const modifie = await retirerFiligranes(octets, candidats)
        const apresUrl = await rendrePage(modifie, pageIndex)
        if (jeton !== generation.current) return
        setAvant(avantUrl)
        setApres(apresUrl)
        setPreviewStale(false)
      } catch {
        if (jeton !== generation.current) return
        setPreviewFailed(true)
        setPreviewStale(false)
      } finally {
        if (jeton === generation.current) setPreviewBusy(false)
      }
    },
    [candidatsCoches],
  )

  const handleFile = async (file: File) => {
    setError('')
    setResult(null)
    setAvant(null)
    setApres(null)
    setPreviewFailed(false)
    setState('working')
    try {
      const raw = await readFileBytes(file)
      const a = await analyserFiligranes(raw)
      const ids = new Set(a.candidates.map((c) => c.id))
      setBytes(raw)
      setFileMeta({ name: file.name, size: file.size })
      setAnalysis(a)
      setSelected(ids)
      setState('ready')
      void rafraichirApercu(raw, a, ids)
    } catch (e) {
      setError(messageChiffre(e, e instanceof Error && /PDF/i.test(e.message) ? t.errorOpen : t.errorAnalyze))
      setState('idle')
    }
  }

  const reset = () => {
    generation.current += 1
    setBytes(null)
    setFileMeta(null)
    setAnalysis(null)
    setSelected(new Set())
    setAvant(null)
    setApres(null)
    setPreviewBusy(false)
    setPreviewStale(false)
    setPreviewFailed(false)
    setResult(null)
    setError('')
    setState('idle')
  }

  const basculer = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
    setPreviewStale(true)
  }

  const appliquer = async () => {
    if (!bytes || !analysis) return
    const candidats = candidatsCoches(analysis, selected)
    if (candidats.length === 0) {
      setError(t.selectionEmpty)
      return
    }
    setState('working')
    setError('')
    try {
      setResult(await retirerFiligranes(bytes, candidats))
      setState('done')
    } catch (e) {
      setError(messageChiffre(e, t.errorApply))
      setState('ready')
    }
  }

  // L'aperçu « après » ne survit pas au démontage : rien à nettoyer d'autre que
  // le compteur, qui empêche un rendu tardif de toucher un composant parti.
  useEffect(() => () => void (generation.current += 1), [])

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={analysis ? t.busyApplying : t.busyAnalyzing} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && fileMeta) {
    const filename = `sans-filigrane-${baseName(fileMeta.name)}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
        />
      </ToolShell>
    )
  }

  const candidats = analysis?.candidates ?? []
  const pageCount = analysis?.pageCount ?? 0

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={(files) => handleFile(files[0])}
          label={fileMeta ? t.dropLabelReplace : t.dropLabel}
          hint={t.dropHint}
          compact={!!fileMeta}
        />

        {error && <ErrorNote message={error} />}

        {fileMeta && analysis && (
          <p className="text-sm text-ink-500">
            {t.fileSummary(pageCount, fileMeta.name)} — {formatBytes(fileMeta.size)}
          </p>
        )}

        {analysis && candidats.length === 0 && (
          // Promettre un résultat impossible coûterait plus cher que de le dire.
          <div className="flex flex-col gap-2 rounded-2xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
            <p className="text-sm font-semibold text-ink-900">{t.nothingTitle}</p>
            <p className="text-sm text-ink-700">{t.nothingBody}</p>
          </div>
        )}

        {candidats.length > 0 && (
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-sm font-semibold text-ink-900">{t.foundTitle(candidats.length)}</p>
              <p className="mt-0.5 text-xs text-ink-500">{t.foundHint}</p>
            </div>

            <ul className="flex flex-col gap-2">
              {candidats.map((c) => (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/50 px-4 py-3 transition hover:border-ink-900/25">
                    <input
                      type="checkbox"
                      checked={selected.has(c.id)}
                      onChange={() => basculer(c.id)}
                      className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-2 py-0.5 text-[11px] font-medium text-gold-600">
                          {t.kind[c.kind]}
                        </span>
                        <span className="truncate text-sm font-medium text-ink-900">
                          {c.label || t.unnamed}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs text-ink-500">
                        {c.pages.length >= pageCount && pageCount > 0
                          ? t.allPages
                          : t.somePages(c.pages.length)}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}

        {candidats.length > 0 && (
          <div className="flex flex-col gap-3 rounded-2xl border border-ink-900/8 bg-vellum-100/50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-900">{t.previewTitle}</p>
              <button
                type="button"
                onClick={() => bytes && analysis && void rafraichirApercu(bytes, analysis, selected)}
                disabled={previewBusy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink-900/15 px-4 py-1.5 text-xs font-medium text-ink-700 transition hover:border-ink-900/40 hover:bg-vellum-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {previewBusy ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="size-3.5" />
                )}
                {t.previewRefresh}
              </button>
            </div>

            {previewStale && !previewBusy && <p className="text-xs text-ink-500">{t.previewStale}</p>}
            {previewFailed && <p className="text-xs text-ink-500">{t.previewEmpty}</p>}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { titre: t.previewBefore, src: avant },
                { titre: t.previewAfter, src: apres },
              ].map((vue) => (
                <figure key={vue.titre} className="flex flex-col gap-2">
                  <figcaption className="text-xs font-medium text-ink-500">{vue.titre}</figcaption>
                  <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl border border-ink-900/10 bg-vellum-200">
                    {vue.src ? (
                      <img
                        src={vue.src}
                        alt={vue.titre}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <Loader2 className="size-4 animate-spin text-ink-500/40" />
                    )}
                  </div>
                </figure>
              ))}
            </div>
          </div>
        )}

        {candidats.length > 0 && (
          // Encadré déontologique : visible AVANT le bouton, jamais après.
          <div className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-500" />
            <div>
              <p className="text-sm font-semibold text-ink-900">{t.ethicsTitle}</p>
              <p className="mt-0.5 text-sm text-ink-700">{t.ethicsBody}</p>
            </div>
          </div>
        )}

        {candidats.length > 0 && (
          <Button onClick={appliquer} disabled={selected.size === 0} className="bouton-final self-center">
            <Eraser className="size-4" />
            {t.applyLabel}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
