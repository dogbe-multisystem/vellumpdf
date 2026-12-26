import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, Trash2 } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { chargerJszip } from '../../lib/bibliotheques'
import { applyBatchOp, batchFilename, batchOps } from '../../lib/batch'
import type { BatchOpId, BatchOptions } from '../../lib/batch'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import {
  BusyPanel,
  ErrorNote,
  OptionRow,
  ResultPanel,
  SegmentedControl,
  TextField,
} from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'
import { AnnoncePolices } from '../../components/AnnoncePolices'
import { messageTelechargementPolice, useBesoinsPolicesTexte } from '../../lib/annonce-polices'
import { langFromPath, type Lang } from '../../lib/i18n'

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

const tool = getTool('lot')!

interface Item {
  id: number
  file: File
}

interface Progress {
  index: number
  total: number
  name: string
  /** Téléchargement d'une police asiatique en cours : message affiché à la place du compteur. */
  police?: string
}

interface Failure {
  name: string
  reason: string
}

type RotateAngle = '90' | '180' | '270'
type Quality = 'equilibre' | 'maximum'

const rotateOptions: { value: RotateAngle; label: string }[] = [
  { value: '90', label: '90° →' },
  { value: '180', label: '180°' },
  { value: '270', label: '← 90°' },
]

const qualityMap: Record<Quality, number> = { equilibre: 0.72, maximum: 0.5 }

let nextId = 1

interface Copy {
  opLabels: Record<BatchOpId, { label: string; description: string }>
  qualityOptions: { value: Quality; label: string }[]
  defaultWatermark: string
  dropLabelInitial: string
  dropLabelMore: string
  dropHint: string
  zipInvalid: string
  zipEmpty: string
  removeAll: string
  remove: string
  fileCount: (n: number, size: string) => string
  opHeading: string
  watermarkTextLabel: string
  opacityLabel: string
  angleLabel: string
  passwordLabel: string
  confirmLabel: string
  passwordPlaceholder: string
  confirmPlaceholder: string
  passwordMismatch: string
  qualityLabel: string
  compressNote: string
  processButton: (n: number) => string
  busyPreparing: string
  busyProgress: (index: number, total: number, name: string) => string
  noneProcessed: (list: string) => string
  successLabel: (n: number) => string
  failuresHeading: (n: number) => string
  shortReason: {
    encrypted: string
    encryptFailed: string
    passwordRequired: string
    invalid: string
  }
}

const COPY: Record<Lang, Copy> = {
  fr: {
    opLabels: {
      compresser: {
        label: 'Compresser',
        description: 'Réduit le poids de chaque document en rastérisant les pages.',
      },
      filigrane: {
        label: 'Filigrane',
        description: 'Appose le même filigrane texte sur toutes les pages de chaque document.',
      },
      numeroter: {
        label: 'Numéroter',
        description: 'Ajoute une pagination en bas de page à chaque document.',
      },
      pivoter: {
        label: 'Pivoter',
        description: 'Fait pivoter toutes les pages de chaque document.',
      },
      proteger: {
        label: 'Protéger',
        description: 'Chiffre chaque document avec le même mot de passe, en AES-256.',
      },
      aplatir: {
        label: 'Aplatir',
        description: 'Fige les champs de formulaire de chaque document.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Équilibré' },
      { value: 'maximum', label: 'Maximum' },
    ],
    defaultWatermark: 'CONFIDENTIEL',
    dropLabelInitial: 'Déposez vos PDF ici',
    dropLabelMore: 'Ajouter d’autres PDF',
    dropHint: 'ou cliquez pour parcourir vos fichiers — une archive ZIP de PDF est acceptée',
    zipInvalid: 'Cette archive ZIP ne peut pas être ouverte (endommagée ou protégée par mot de passe).',
    zipEmpty: 'Cette archive ZIP ne contient aucun PDF.',
    removeAll: 'Tout retirer',
    remove: 'Retirer',
    fileCount: (n, size) => `${n} document${n > 1 ? 's' : ''} — poids total ${size}`,
    opHeading: 'Opération à appliquer',
    watermarkTextLabel: 'Texte du filigrane',
    opacityLabel: 'Opacité',
    angleLabel: 'Angle de rotation',
    passwordLabel: 'Mot de passe',
    confirmLabel: 'Confirmation',
    passwordPlaceholder: 'Choisissez un mot de passe',
    confirmPlaceholder: 'Confirmez le mot de passe',
    passwordMismatch: 'Les mots de passe ne correspondent pas.',
    qualityLabel: 'Qualité',
    compressNote: 'Les pages sont converties en images : le texte ne sera plus sélectionnable.',
    processButton: (n) => `Traiter ${n === 1 ? 'le document' : `les ${n} documents`}`,
    busyPreparing: 'Préparation du lot…',
    busyProgress: (index, total, name) => `Document ${index} sur ${total} — ${name}`,
    noneProcessed: (list) =>
      `Aucun document n’a pu être traité : ${list}. Vérifiez qu’il s’agit bien de PDF valides.`,
    successLabel: (n) => `${n} document${n > 1 ? 's' : ''} traité${n > 1 ? 's' : ''}`,
    failuresHeading: (n) => `${n} document${n > 1 ? 's' : ''} en échec`,
    shortReason: {
      encrypted: 'protégé par mot de passe',
      encryptFailed: 'échec du chiffrement',
      passwordRequired: 'mot de passe requis',
      invalid: 'fichier invalide ou corrompu',
    },
  },
  de: {
    opLabels: {
      compresser: {
        label: 'Komprimieren',
        description: 'Verringert die Dateigrösse jedes Dokuments, indem die Seiten rasterisiert werden.',
      },
      filigrane: {
        label: 'Wasserzeichen',
        description: 'Setzt dasselbe Text-Wasserzeichen auf alle Seiten jedes Dokuments.',
      },
      numeroter: {
        label: 'Nummerieren',
        description: 'Fügt jedem Dokument eine Seitenzahl am unteren Rand hinzu.',
      },
      pivoter: {
        label: 'Drehen',
        description: 'Dreht alle Seiten jedes Dokuments.',
      },
      proteger: {
        label: 'Schützen',
        description: 'Verschlüsselt jedes Dokument mit demselben Passwort, in AES-256.',
      },
      aplatir: {
        label: 'Fixieren',
        description: 'Fixiert die Formularfelder jedes Dokuments.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Ausgewogen' },
      { value: 'maximum', label: 'Maximum' },
    ],
    defaultWatermark: 'VERTRAULICH',
    dropLabelInitial: 'Legen Sie Ihre PDF hier ab',
    dropLabelMore: 'Weitere PDF hinzufügen',
    dropHint: 'oder klicken Sie, um Ihre Dateien zu durchsuchen — ein ZIP-Archiv mit PDF wird akzeptiert',
    zipInvalid: 'Dieses ZIP-Archiv lässt sich nicht öffnen (beschädigt oder passwortgeschützt).',
    zipEmpty: 'Dieses ZIP-Archiv enthält kein PDF.',
    removeAll: 'Alle entfernen',
    remove: 'Entfernen',
    fileCount: (n, size) => `${n} Dokument${n > 1 ? 'e' : ''} — Gesamtgrösse ${size}`,
    opHeading: 'Anzuwendender Vorgang',
    watermarkTextLabel: 'Wasserzeichentext',
    opacityLabel: 'Deckkraft',
    angleLabel: 'Drehwinkel',
    passwordLabel: 'Passwort',
    confirmLabel: 'Bestätigung',
    passwordPlaceholder: 'Wählen Sie ein Passwort',
    confirmPlaceholder: 'Bestätigen Sie das Passwort',
    passwordMismatch: 'Die Passwörter stimmen nicht überein.',
    qualityLabel: 'Qualität',
    compressNote: 'Die Seiten werden in Bilder umgewandelt: Der Text ist danach nicht mehr auswählbar.',
    processButton: (n) => `${n} Dokument${n > 1 ? 'e' : ''} verarbeiten`,
    busyPreparing: 'Stapel wird vorbereitet…',
    busyProgress: (index, total, name) => `Dokument ${index} von ${total} — ${name}`,
    noneProcessed: (list) =>
      `Kein Dokument konnte verarbeitet werden: ${list}. Prüfen Sie, ob es sich um gültige PDF handelt.`,
    successLabel: (n) => `${n} Dokument${n > 1 ? 'e' : ''} verarbeitet`,
    failuresHeading: (n) => `${n} Dokument${n > 1 ? 'e' : ''} fehlgeschlagen`,
    shortReason: {
      encrypted: 'passwortgeschützt',
      encryptFailed: 'Verschlüsselung fehlgeschlagen',
      passwordRequired: 'Passwort erforderlich',
      invalid: 'ungültige oder beschädigte Datei',
    },
  },
  it: {
    opLabels: {
      compresser: {
        label: 'Comprimere',
        description: 'Riduce il peso di ogni documento rasterizzando le pagine.',
      },
      filigrane: {
        label: 'Filigrana',
        description: 'Applica la stessa filigrana testuale su tutte le pagine di ogni documento.',
      },
      numeroter: {
        label: 'Numerare',
        description: 'Aggiunge una numerazione in fondo alla pagina a ogni documento.',
      },
      pivoter: {
        label: 'Ruotare',
        description: 'Ruota tutte le pagine di ogni documento.',
      },
      proteger: {
        label: 'Proteggere',
        description: 'Cifra ogni documento con la stessa password, in AES-256.',
      },
      aplatir: {
        label: 'Appiattire',
        description: 'Blocca i campi modulo di ogni documento.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Bilanciata' },
      { value: 'maximum', label: 'Massima' },
    ],
    defaultWatermark: 'CONFIDENZIALE',
    dropLabelInitial: 'Depositi qui i Suoi PDF',
    dropLabelMore: 'Aggiungi altri PDF',
    dropHint: 'oppure clicchi per selezionare i Suoi file — è accettato un archivio ZIP di PDF',
    zipInvalid: 'Questo archivio ZIP non può essere aperto (danneggiato o protetto da password).',
    zipEmpty: 'Questo archivio ZIP non contiene alcun PDF.',
    removeAll: 'Rimuovi tutto',
    remove: 'Rimuovi',
    fileCount: (n, size) => `${n} document${n > 1 ? 'i' : 'o'} — peso totale ${size}`,
    opHeading: 'Operazione da applicare',
    watermarkTextLabel: 'Testo della filigrana',
    opacityLabel: 'Opacità',
    angleLabel: 'Angolo di rotazione',
    passwordLabel: 'Password',
    confirmLabel: 'Conferma',
    passwordPlaceholder: 'Scelga una password',
    confirmPlaceholder: 'Confermi la password',
    passwordMismatch: 'Le password non corrispondono.',
    qualityLabel: 'Qualità',
    compressNote: 'Le pagine vengono convertite in immagini: il testo non sarà più selezionabile.',
    processButton: (n) => `Elabora ${n} document${n > 1 ? 'i' : 'o'}`,
    busyPreparing: 'Preparazione del lotto in corso…',
    busyProgress: (index, total, name) => `Documento ${index} di ${total} — ${name}`,
    noneProcessed: (list) =>
      `Nessun documento è stato elaborato: ${list}. Verifichi che si tratti di PDF validi.`,
    successLabel: (n) => `${n} document${n > 1 ? 'i' : 'o'} elaborat${n > 1 ? 'i' : 'o'}`,
    failuresHeading: (n) => `${n} document${n > 1 ? 'i' : 'o'} non riuscit${n > 1 ? 'i' : 'o'}`,
    shortReason: {
      encrypted: 'protetto da password',
      encryptFailed: 'cifratura non riuscita',
      passwordRequired: 'password richiesta',
      invalid: 'file non valido o danneggiato',
    },
  },
  en: {
    opLabels: {
      compresser: {
        label: 'Compress',
        description: 'Reduces the file size of each document by rasterizing its pages.',
      },
      filigrane: {
        label: 'Watermark',
        description: 'Applies the same text watermark to every page of each document.',
      },
      numeroter: {
        label: 'Number pages',
        description: 'Adds page numbers to the bottom of every page in each document.',
      },
      pivoter: {
        label: 'Rotate',
        description: 'Rotates every page of each document.',
      },
      proteger: {
        label: 'Protect',
        description: 'Encrypts each document with the same password, using AES-256.',
      },
      aplatir: {
        label: 'Flatten',
        description: 'Flattens the form fields in each document.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Balanced' },
      { value: 'maximum', label: 'Maximum' },
    ],
    defaultWatermark: 'CONFIDENTIAL',
    dropLabelInitial: 'Drop your PDFs here',
    dropLabelMore: 'Add more PDFs',
    dropHint: 'or click to browse your files — a ZIP archive of PDFs is accepted',
    zipInvalid: 'This ZIP archive cannot be opened (damaged or password-protected).',
    zipEmpty: 'This ZIP archive contains no PDF.',
    removeAll: 'Remove all',
    remove: 'Remove',
    fileCount: (n, size) => `${n} document${n > 1 ? 's' : ''} — total size ${size}`,
    opHeading: 'Operation to apply',
    watermarkTextLabel: 'Watermark text',
    opacityLabel: 'Opacity',
    angleLabel: 'Rotation angle',
    passwordLabel: 'Password',
    confirmLabel: 'Confirmation',
    passwordPlaceholder: 'Choose a password',
    confirmPlaceholder: 'Confirm the password',
    passwordMismatch: 'The passwords do not match.',
    qualityLabel: 'Quality',
    compressNote: 'Pages are converted to images: the text will no longer be selectable.',
    processButton: (n) => `Process ${n} document${n > 1 ? 's' : ''}`,
    busyPreparing: 'Preparing the batch…',
    busyProgress: (index, total, name) => `Document ${index} of ${total} — ${name}`,
    noneProcessed: (list) =>
      `No document could be processed: ${list}. Check that these are valid PDF files.`,
    successLabel: (n) => `${n} document${n > 1 ? 's' : ''} processed`,
    failuresHeading: (n) => `${n} document${n > 1 ? 's' : ''} failed`,
    shortReason: {
      encrypted: 'password-protected',
      encryptFailed: 'encryption failed',
      passwordRequired: 'password required',
      invalid: 'invalid or corrupted file',
    },
  },
  es: {
    opLabels: {
      compresser: {
        label: 'Comprimir',
        description: 'Reduce el peso de cada documento convirtiendo las páginas en imágenes.',
      },
      filigrane: {
        label: 'Marca de agua',
        description: 'Añade la misma marca de agua de texto en todas las páginas de cada documento.',
      },
      numeroter: {
        label: 'Numerar',
        description: 'Añade una paginación al pie de cada documento.',
      },
      pivoter: {
        label: 'Rotar',
        description: 'Rota todas las páginas de cada documento.',
      },
      proteger: {
        label: 'Proteger',
        description: 'Cifra cada documento con la misma contraseña, en AES-256.',
      },
      aplatir: {
        label: 'Aplanar',
        description: 'Fija los campos de formulario de cada documento.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Equilibrada' },
      { value: 'maximum', label: 'Máxima' },
    ],
    defaultWatermark: 'CONFIDENCIAL',
    dropLabelInitial: 'Suelte sus PDF aquí',
    dropLabelMore: 'Añadir más PDF',
    dropHint: 'o haga clic para buscar en sus archivos — se acepta un archivo ZIP de PDF',
    zipInvalid: 'Este archivo ZIP no se puede abrir (dañado o protegido con contraseña).',
    zipEmpty: 'Este archivo ZIP no contiene ningún PDF.',
    removeAll: 'Quitar todo',
    remove: 'Quitar',
    fileCount: (n, size) => `${n} documento${n !== 1 ? 's' : ''} — peso total ${size}`,
    opHeading: 'Operación que aplicar',
    watermarkTextLabel: 'Texto de la marca de agua',
    opacityLabel: 'Opacidad',
    angleLabel: 'Ángulo de rotación',
    passwordLabel: 'Contraseña',
    confirmLabel: 'Confirmación',
    passwordPlaceholder: 'Elija una contraseña',
    confirmPlaceholder: 'Confirme la contraseña',
    passwordMismatch: 'Las contraseñas no coinciden.',
    qualityLabel: 'Calidad',
    compressNote: 'Las páginas se convierten en imágenes: el texto ya no se podrá seleccionar.',
    processButton: (n) => `Procesar ${n === 1 ? 'el documento' : `los ${n} documentos`}`,
    busyPreparing: 'Preparando el lote…',
    busyProgress: (index, total, name) => `Documento ${index} de ${total} — ${name}`,
    noneProcessed: (list) =>
      `No se ha podido procesar ningún documento: ${list}. Compruebe que se trata de PDF válidos.`,
    successLabel: (n) => `${n} documento${n !== 1 ? 's' : ''} procesado${n !== 1 ? 's' : ''}`,
    failuresHeading: (n) => `${n} documento${n !== 1 ? 's' : ''} con error`,
    shortReason: {
      encrypted: 'protegido con contraseña',
      encryptFailed: 'error de cifrado',
      passwordRequired: 'contraseña requerida',
      invalid: 'archivo no válido o dañado',
    },
  },
  pt: {
    opLabels: {
      compresser: {
        label: 'Comprimir',
        description: 'Reduz o peso de cada documento convertendo as páginas em imagens.',
      },
      filigrane: {
        label: 'Marca d’água',
        description: 'Aplica a mesma marca d’água de texto em todas as páginas de cada documento.',
      },
      numeroter: {
        label: 'Numerar',
        description: 'Adiciona uma paginação no rodapé de cada documento.',
      },
      pivoter: {
        label: 'Girar',
        description: 'Gira todas as páginas de cada documento.',
      },
      proteger: {
        label: 'Proteger',
        description: 'Criptografa cada documento com a mesma senha, em AES-256.',
      },
      aplatir: {
        label: 'Achatar',
        description: 'Fixa os campos de formulário de cada documento.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Equilibrada' },
      { value: 'maximum', label: 'Máxima' },
    ],
    defaultWatermark: 'CONFIDENCIAL',
    dropLabelInitial: 'Solte os seus PDF aqui',
    dropLabelMore: 'Adicionar mais PDF',
    dropHint: 'ou clique para procurar seus arquivos — um arquivo ZIP de PDF é aceito',
    zipInvalid: 'Este arquivo ZIP não pode ser aberto (danificado ou protegido por senha).',
    zipEmpty: 'Este arquivo ZIP não contém nenhum PDF.',
    removeAll: 'Remover tudo',
    remove: 'Remover',
    fileCount: (n, size) => `${n} documento${n !== 1 ? 's' : ''} — peso total ${size}`,
    opHeading: 'Operação a aplicar',
    watermarkTextLabel: 'Texto da marca d’água',
    opacityLabel: 'Opacidade',
    angleLabel: 'Ângulo de rotação',
    passwordLabel: 'Senha',
    confirmLabel: 'Confirmação',
    passwordPlaceholder: 'Escolha uma senha',
    confirmPlaceholder: 'Confirme a senha',
    passwordMismatch: 'As senhas não coincidem.',
    qualityLabel: 'Qualidade',
    compressNote: 'As páginas são convertidas em imagens: o texto não poderá mais ser selecionado.',
    processButton: (n) => `Processar ${n === 1 ? 'o documento' : `os ${n} documentos`}`,
    busyPreparing: 'Preparando o lote…',
    busyProgress: (index, total, name) => `Documento ${index} de ${total} — ${name}`,
    noneProcessed: (list) =>
      `Nenhum documento pôde ser processado: ${list}. Verifique se são PDF válidos.`,
    successLabel: (n) => `${n} ${n !== 1 ? 'documentos processados' : 'documento processado'}`,
    failuresHeading: (n) => `${n} ${n !== 1 ? 'documentos com erro' : 'documento com erro'}`,
    shortReason: {
      encrypted: 'protegido por senha',
      encryptFailed: 'falha na criptografia',
      passwordRequired: 'senha necessária',
      invalid: 'arquivo inválido ou danificado',
    },
  },
  hi: {
    opLabels: {
      compresser: {
        label: 'कंप्रेस करें',
        description: 'पृष्ठों को रास्टराइज़ करके हर दस्तावेज़ का आकार घटाता है।',
      },
      filigrane: {
        label: 'वॉटरमार्क',
        description: 'हर दस्तावेज़ के सभी पृष्ठों पर वही टेक्स्ट वॉटरमार्क लगाता है।',
      },
      numeroter: {
        label: 'पृष्ठ संख्या',
        description: 'हर दस्तावेज़ के पृष्ठ के नीचे पृष्ठ संख्या जोड़ता है।',
      },
      pivoter: {
        label: 'घुमाएँ',
        description: 'हर दस्तावेज़ के सभी पृष्ठ घुमाता है।',
      },
      proteger: {
        label: 'सुरक्षित करें',
        description: 'हर दस्तावेज़ को एक ही पासवर्ड से AES-256 में एन्क्रिप्ट करता है।',
      },
      aplatir: {
        label: 'फ़्लैटन करें',
        description: 'हर दस्तावेज़ के फ़ॉर्म फ़ील्ड स्थिर कर देता है।',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'संतुलित' },
      { value: 'maximum', label: 'अधिकतम' },
    ],
    defaultWatermark: 'गोपनीय',
    dropLabelInitial: 'अपनी PDF यहाँ छोड़ें',
    dropLabelMore: 'और PDF जोड़ें',
    dropHint: 'या अपनी फ़ाइलें ब्राउज़ करने के लिए क्लिक करें — PDF की ZIP आर्काइव भी स्वीकार है',
    zipInvalid: 'यह ZIP आर्काइव खोली नहीं जा सकती (क्षतिग्रस्त या पासवर्ड से सुरक्षित)।',
    zipEmpty: 'इस ZIP आर्काइव में कोई PDF नहीं है।',
    removeAll: 'सब हटाएँ',
    remove: 'हटाएँ',
    fileCount: (n, size) => `${n} दस्तावेज़ — कुल आकार ${size}`,
    opHeading: 'लागू करने वाली क्रिया',
    watermarkTextLabel: 'वॉटरमार्क का टेक्स्ट',
    opacityLabel: 'अपारदर्शिता',
    angleLabel: 'घुमाव का कोण',
    passwordLabel: 'पासवर्ड',
    confirmLabel: 'पुष्टि',
    passwordPlaceholder: 'कोई पासवर्ड चुनें',
    confirmPlaceholder: 'पासवर्ड की पुष्टि करें',
    passwordMismatch: 'पासवर्ड आपस में मेल नहीं खाते।',
    qualityLabel: 'गुणवत्ता',
    compressNote: 'पृष्ठ इमेज में बदल दिए जाते हैं: टेक्स्ट अब चुना नहीं जा सकेगा।',
    processButton: (n) => `${n === 1 ? 'दस्तावेज़' : `${n} दस्तावेज़`} प्रोसेस करें`,
    busyPreparing: 'बैच तैयार हो रहा है…',
    busyProgress: (index, total, name) => `दस्तावेज़ ${index} / ${total} — ${name}`,
    noneProcessed: (list) =>
      `कोई भी दस्तावेज़ प्रोसेस नहीं हो सका: ${list}। जाँच लें कि ये सचमुच मान्य PDF हैं।`,
    successLabel: (n) => `${n} दस्तावेज़ प्रोसेस हुए`,
    failuresHeading: (n) => `${n} दस्तावेज़ विफल`,
    shortReason: {
      encrypted: 'पासवर्ड से सुरक्षित',
      encryptFailed: 'एन्क्रिप्शन विफल',
      passwordRequired: 'पासवर्ड ज़रूरी',
      invalid: 'अमान्य या क्षतिग्रस्त फ़ाइल',
    },
  },
  ar: {
    opLabels: {
      compresser: {
        label: 'ضغط',
        description: 'يقلّل حجم كل مستند بتحويل الصفحات إلى صور نقطية.',
      },
      filigrane: {
        label: 'علامة مائية',
        description: 'يضع العلامة المائية النصية نفسها على كل صفحات كل مستند.',
      },
      numeroter: {
        label: 'ترقيم',
        description: 'يضيف ترقيمًا أسفل الصفحة في كل مستند.',
      },
      pivoter: {
        label: 'تدوير',
        description: 'يدوّر كل صفحات كل مستند.',
      },
      proteger: {
        label: 'حماية',
        description: 'يشفّر كل مستند بكلمة المرور نفسها، بمعيار AES-256.',
      },
      aplatir: {
        label: 'تسطيح',
        description: 'يثبّت حقول النموذج في كل مستند.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'متوازنة' },
      { value: 'maximum', label: 'الحد الأقصى' },
    ],
    defaultWatermark: 'سري',
    dropLabelInitial: 'أفلت ملفات PDF هنا',
    dropLabelMore: 'إضافة ملفات PDF أخرى',
    dropHint: 'أو انقر لاستعراض ملفاتك — يُقبل أيضًا أرشيف ZIP يحتوي على ملفات PDF',
    zipInvalid: 'تعذّر فتح أرشيف ZIP هذا (تالف أو محمي بكلمة مرور).',
    zipEmpty: 'لا يحتوي أرشيف ZIP هذا على أي ملف PDF.',
    removeAll: 'إزالة الكل',
    remove: 'إزالة',
    fileCount: (n, size) => `${formaAr(n, 'مستند واحد', 'مستندان', 'مستندات', 'مستندًا')} — الحجم الإجمالي ${size}`,
    opHeading: 'العملية المراد تطبيقها',
    watermarkTextLabel: 'نص العلامة المائية',
    opacityLabel: 'الشفافية',
    angleLabel: 'زاوية التدوير',
    passwordLabel: 'كلمة المرور',
    confirmLabel: 'التأكيد',
    passwordPlaceholder: 'اختر كلمة مرور',
    confirmPlaceholder: 'أكّد كلمة المرور',
    passwordMismatch: 'كلمتا المرور غير متطابقتين.',
    qualityLabel: 'الجودة',
    compressNote: 'تُحوَّل الصفحات إلى صور: لن يبقى النص قابلًا للتحديد.',
    processButton: (n) => (n === 1 ? 'معالجة المستند' : `معالجة المستندات (${n})`),
    busyPreparing: 'جارٍ تحضير الدفعة…',
    busyProgress: (index, total, name) => `المستند ${index} من ${total} — ${name}`,
    noneProcessed: (list) =>
      `تعذّرت معالجة أي مستند: ${list}. تأكد من أنها ملفات PDF صالحة.`,
    successLabel: (n) => `تمت معالجة ${formaAr(n, 'مستند واحد', 'مستندين', 'مستندات', 'مستندًا')}`,
    failuresHeading: (n) => `مستندات تعذّرت معالجتها: ${n}`,
    shortReason: {
      encrypted: 'محمي بكلمة مرور',
      encryptFailed: 'فشل التشفير',
      passwordRequired: 'كلمة المرور مطلوبة',
      invalid: 'ملف غير صالح أو تالف',
    },
  },
  th: {
    opLabels: {
      compresser: {
        label: 'บีบอัด',
        description: 'ลดน้ำหนักของแต่ละเอกสารโดยแรสเตอร์ไรซ์หน้า',
      },
      filigrane: {
        label: 'ลายน้ำ',
        description: 'ประทับลายน้ำข้อความเดียวกันบนทุกหน้าของแต่ละเอกสาร',
      },
      numeroter: {
        label: 'ใส่เลขหน้า',
        description: 'เพิ่มเลขหน้าที่ด้านล่างของแต่ละเอกสาร',
      },
      pivoter: {
        label: 'หมุน',
        description: 'หมุนทุกหน้าของแต่ละเอกสาร',
      },
      proteger: {
        label: 'ป้องกัน',
        description: 'เข้ารหัสแต่ละเอกสารด้วยรหัสผ่านเดียวกัน ด้วย AES-256',
      },
      aplatir: {
        label: 'แฟลตเทน',
        description: 'ตรึงช่องแบบฟอร์มของแต่ละเอกสาร',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'สมดุล' },
      { value: 'maximum', label: 'สูงสุด' },
    ],
    defaultWatermark: 'ข้อมูลลับ',
    dropLabelInitial: 'วาง PDF ของคุณที่นี่',
    dropLabelMore: 'เพิ่ม PDF อีก',
    dropHint: 'หรือคลิกเพื่อเลือกไฟล์ของคุณ รับไฟล์ ZIP ของ PDF ได้',
    zipInvalid: 'เปิดไฟล์ ZIP นี้ไม่ได้ (เสียหายหรือป้องกันด้วยรหัสผ่าน)',
    zipEmpty: 'ไฟล์ ZIP นี้ไม่มี PDF',
    removeAll: 'นำออกทั้งหมด',
    remove: 'นำออก',
    fileCount: (n, size) => `${n} เอกสาร — น้ำหนักรวม ${size}`,
    opHeading: 'การดำเนินการที่ต้องการใช้',
    watermarkTextLabel: 'ข้อความของลายน้ำ',
    opacityLabel: 'ความทึบ',
    angleLabel: 'มุมการหมุน',
    passwordLabel: 'รหัสผ่าน',
    confirmLabel: 'ยืนยัน',
    passwordPlaceholder: 'ตั้งรหัสผ่าน',
    confirmPlaceholder: 'ยืนยันรหัสผ่าน',
    passwordMismatch: 'รหัสผ่านไม่ตรงกัน',
    qualityLabel: 'คุณภาพ',
    compressNote: 'หน้าถูกแปลงเป็นรูปภาพ ข้อความจะเลือกไม่ได้อีก',
    processButton: (n) => `ประมวลผล ${n} เอกสาร`,
    busyPreparing: 'กำลังเตรียมชุดเอกสาร…',
    busyProgress: (index, total, name) => `เอกสารที่ ${index} จาก ${total} — ${name}`,
    noneProcessed: (list) =>
      `ไม่มีเอกสารใดที่ประมวลผลได้: ${list} โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง`,
    successLabel: (n) => `ประมวลผลแล้ว ${n} เอกสาร`,
    failuresHeading: (n) => `ล้มเหลว ${n} เอกสาร`,
    shortReason: {
      encrypted: 'ป้องกันด้วยรหัสผ่าน',
      encryptFailed: 'เข้ารหัสไม่สำเร็จ',
      passwordRequired: 'ต้องใช้รหัสผ่าน',
      invalid: 'ไฟล์ไม่ถูกต้องหรือเสียหาย',
    },
  },
  ja: {
    opLabels: {
      compresser: {
        label: '圧縮',
        description: '各ドキュメントのページを画像に変換して、ファイルサイズを小さくします。',
      },
      filigrane: {
        label: '透かし',
        description: '各ドキュメントのすべてのページに、同じテキストの透かしを適用します。',
      },
      numeroter: {
        label: 'ページ番号',
        description: '各ドキュメントのフッターにページ番号を追加します。',
      },
      pivoter: {
        label: '回転',
        description: '各ドキュメントのすべてのページを回転します。',
      },
      proteger: {
        label: '保護',
        description: '各ドキュメントを、同じパスワードでAES-256により暗号化します。',
      },
      aplatir: {
        label: 'フラット化',
        description: '各ドキュメントのフォーム項目を固定します。',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'バランス型' },
      { value: 'maximum', label: '最高' },
    ],
    defaultWatermark: '社外秘',
    dropLabelInitial: 'ここにPDFをドロップ',
    dropLabelMore: 'PDFを追加',
    dropHint: 'またはクリックしてファイルを選択（PDFを含むZIPファイルも使えます）',
    zipInvalid: 'このZIPファイルを開けません（破損しているか、パスワードで保護されています）。',
    zipEmpty: 'このZIPファイルにはPDFが含まれていません。',
    removeAll: 'すべて削除',
    remove: '削除',
    fileCount: (n, size) => `${n}件のドキュメント — 合計サイズ ${size}`,
    opHeading: '適用する操作',
    watermarkTextLabel: '透かしのテキスト',
    opacityLabel: '不透明度',
    angleLabel: '回転角度',
    passwordLabel: 'パスワード',
    confirmLabel: '確認',
    passwordPlaceholder: 'パスワードを決めてください',
    confirmPlaceholder: 'パスワードをもう一度入力',
    passwordMismatch: 'パスワードが一致しません。',
    qualityLabel: '品質',
    compressNote: 'ページが画像に変換されるため、テキストは選択できなくなります。',
    processButton: (n) => (n === 1 ? 'ドキュメントを処理' : `${n}件のドキュメントを処理`),
    busyPreparing: 'バッチを準備しています…',
    busyProgress: (index, total, name) => `${total}件中${index}件目のドキュメント — ${name}`,
    noneProcessed: (list) =>
      `処理できたドキュメントはありませんでした：${list}。有効なPDFかどうかご確認ください。`,
    successLabel: (n) => `処理済みのドキュメント：${n}件`,
    failuresHeading: (n) => `エラーのあったドキュメント：${n}件`,
    shortReason: {
      encrypted: 'パスワードで保護されています',
      encryptFailed: '暗号化に失敗しました',
      passwordRequired: 'パスワードが必要です',
      invalid: 'ファイルが無効または破損しています',
    },
  },
  uk: {
    opLabels: {
      compresser: {
        label: 'Стиснути',
        description: 'Зменшує вагу кожного документа, конвертуючи сторінки в зображення.',
      },
      filigrane: {
        label: 'Водяний знак',
        description: 'Застосовує той самий текстовий водяний знак на всіх сторінках кожного документа.',
      },
      numeroter: {
        label: 'Пронумерувати',
        description: 'Додає нумерацію сторінок унизу кожного документа.',
      },
      pivoter: {
        label: 'Повернути',
        description: 'Повертає всі сторінки кожного документа.',
      },
      proteger: {
        label: 'Захистити',
        description: 'Шифрує кожен документ тим самим паролем, в AES-256.',
      },
      aplatir: {
        label: 'Звести шари',
        description: 'Фіксує поля форм кожного документа.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Збалансована' },
      { value: 'maximum', label: 'Максимальна' },
    ],
    defaultWatermark: 'КОНФІДЕНЦІЙНО',
    dropLabelInitial: 'Перетягніть сюди Ваші PDF',
    dropLabelMore: 'Додати ще PDF',
    dropHint: 'або натисніть, щоб вибрати файли: архів ZIP із PDF приймається',
    zipInvalid: 'Цей архів ZIP не вдається відкрити (пошкоджений або захищений паролем).',
    zipEmpty: 'Цей архів ZIP не містить жодного PDF.',
    removeAll: 'Видалити все',
    remove: 'Видалити',
    fileCount: (n, size) => `${n} ${formaUk(n, 'документ', 'документи', 'документів')} — загальна вага ${size}`,
    opHeading: 'Операція, яку треба застосувати',
    watermarkTextLabel: 'Текст водяного знака',
    opacityLabel: 'Прозорість',
    angleLabel: 'Кут повороту',
    passwordLabel: 'Пароль',
    confirmLabel: 'Підтвердження',
    passwordPlaceholder: 'Оберіть пароль',
    confirmPlaceholder: 'Підтвердіть пароль',
    passwordMismatch: 'Паролі не збігаються.',
    qualityLabel: 'Якість',
    compressNote: 'Сторінки конвертуються в зображення: текст уже не можна буде виділяти.',
    processButton: (n) => (n === 1 ? 'Обробити документ' : `Обробити ${n} ${formaUk(n, 'документ', 'документи', 'документів')}`),
    busyPreparing: 'Підготовка пакета…',
    busyProgress: (index, total, name) => `Документ ${index} із ${total} — ${name}`,
    noneProcessed: (list) =>
      `Жоден документ не вдалося обробити: ${list}. Перевірте, чи це дійсні PDF.`,
    successLabel: (n) => `Оброблено документів: ${n}`,
    failuresHeading: (n) => `Документів із помилкою: ${n}`,
    shortReason: {
      encrypted: 'захищено паролем',
      encryptFailed: 'збій шифрування',
      passwordRequired: 'потрібен пароль',
      invalid: 'недійсний або пошкоджений файл',
    },
  },
  ko: {
    opLabels: {
      compresser: {
        label: '압축',
        description: '페이지를 이미지로 변환하여 각 문서의 용량을 줄입니다.',
      },
      filigrane: {
        label: '워터마크',
        description: '각 문서의 모든 페이지에 같은 텍스트 워터마크를 넣습니다.',
      },
      numeroter: {
        label: '번호 매기기',
        description: '각 문서의 하단에 페이지 번호를 추가합니다.',
      },
      pivoter: {
        label: '회전',
        description: '각 문서의 모든 페이지를 회전합니다.',
      },
      proteger: {
        label: '보호',
        description: '모든 문서를 같은 비밀번호로 AES-256 암호화합니다.',
      },
      aplatir: {
        label: '평면화',
        description: '각 문서의 양식 필드를 고정합니다.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: '균형' },
      { value: 'maximum', label: '최고' },
    ],
    defaultWatermark: '대외비',
    dropLabelInitial: 'PDF를 여기에 놓으세요',
    dropLabelMore: 'PDF 더 추가',
    dropHint: '또는 클릭하여 파일을 찾아보세요. PDF가 들어 있는 ZIP 파일도 사용할 수 있습니다',
    zipInvalid: '이 ZIP 파일을 열 수 없습니다(손상되었거나 비밀번호로 보호되어 있습니다).',
    zipEmpty: '이 ZIP 파일에는 PDF가 없습니다.',
    removeAll: '모두 제거',
    remove: '제거',
    fileCount: (n, size) => `문서 ${n}개 — 총 용량 ${size}`,
    opHeading: '적용할 작업',
    watermarkTextLabel: '워터마크 텍스트',
    opacityLabel: '불투명도',
    angleLabel: '회전 각도',
    passwordLabel: '비밀번호',
    confirmLabel: '확인',
    passwordPlaceholder: '비밀번호를 정하세요',
    confirmPlaceholder: '비밀번호를 다시 입력하세요',
    passwordMismatch: '비밀번호가 일치하지 않습니다.',
    qualityLabel: '화질',
    compressNote: '페이지가 이미지로 변환되므로 텍스트를 더 이상 선택할 수 없게 됩니다.',
    processButton: (n) => (n === 1 ? '문서 처리하기' : `문서 ${n}개 처리하기`),
    busyPreparing: '일괄 처리를 준비하는 중…',
    busyProgress: (index, total, name) => `문서 ${total}개 중 ${index}번째 — ${name}`,
    noneProcessed: (list) =>
      `처리할 수 있는 문서가 없습니다: ${list}. 올바른 PDF인지 확인해 주세요.`,
    successLabel: (n) => `처리된 문서 ${n}개`,
    failuresHeading: (n) => `오류가 난 문서 ${n}개`,
    shortReason: {
      encrypted: '비밀번호로 보호됨',
      encryptFailed: '암호화 실패',
      passwordRequired: '비밀번호 필요',
      invalid: '유효하지 않거나 손상된 파일',
    },
  },
  ru: {
    opLabels: {
      compresser: {
        label: 'Сжать',
        description: 'Уменьшает вес каждого документа, преобразуя страницы в растровые изображения.',
      },
      filigrane: {
        label: 'Водяной знак',
        description: 'Наносит один и тот же текстовый водяной знак на все страницы каждого документа.',
      },
      numeroter: {
        label: 'Нумеровать',
        description: 'Добавляет в каждый документ нумерацию внизу страницы.',
      },
      pivoter: {
        label: 'Повернуть',
        description: 'Поворачивает все страницы каждого документа.',
      },
      proteger: {
        label: 'Защитить',
        description: 'Шифрует каждый документ одним и тем же паролем по стандарту AES-256.',
      },
      aplatir: {
        label: 'Свести слои',
        description: 'Фиксирует поля формы в каждом документе.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Сбалансированное' },
      { value: 'maximum', label: 'Максимальное' },
    ],
    defaultWatermark: 'КОНФИДЕНЦИАЛЬНО',
    dropLabelInitial: 'Перетащите сюда ваши PDF',
    dropLabelMore: 'Добавить ещё PDF',
    dropHint: 'или нажмите, чтобы выбрать файлы — принимается ZIP-архив с PDF',
    zipInvalid: 'Этот ZIP-архив не удаётся открыть (он повреждён или защищён паролем).',
    zipEmpty: 'В этом ZIP-архиве нет ни одного PDF.',
    removeAll: 'Убрать все',
    remove: 'Убрать',
    fileCount: (n, size) => `${n} ${formaRu(n, 'документ', 'документа', 'документов')} — общий вес ${size}`,
    opHeading: 'Операция для применения',
    watermarkTextLabel: 'Текст водяного знака',
    opacityLabel: 'Непрозрачность',
    angleLabel: 'Угол поворота',
    passwordLabel: 'Пароль',
    confirmLabel: 'Подтверждение',
    passwordPlaceholder: 'Придумайте пароль',
    confirmPlaceholder: 'Подтвердите пароль',
    passwordMismatch: 'Пароли не совпадают.',
    qualityLabel: 'Качество',
    compressNote: 'Страницы преобразуются в изображения: текст перестанет выделяться.',
    processButton: (n) => `Обработать ${n === 1 ? 'документ' : `документы (${n})`}`,
    busyPreparing: 'Подготовка пакета…',
    busyProgress: (index, total, name) => `Документ ${index} из ${total} — ${name}`,
    noneProcessed: (list) =>
      `Ни один документ не удалось обработать: ${list}. Убедитесь, что это действительно исправные PDF.`,
    successLabel: (n) => `Обработано документов: ${n}`,
    failuresHeading: (n) => `Документов с ошибкой: ${n}`,
    shortReason: {
      encrypted: 'защищён паролем',
      encryptFailed: 'сбой шифрования',
      passwordRequired: 'требуется пароль',
      invalid: 'файл недопустим или повреждён',
    },
  },
  zh: {
    opLabels: {
      compresser: {
        label: '压缩',
        description: '通过将页面栅格化，减小每个文档的体积。',
      },
      filigrane: {
        label: '水印',
        description: '在每个文档的所有页面上添加同样的文字水印。',
      },
      numeroter: {
        label: '页码',
        description: '在每个文档的页面底部添加页码。',
      },
      pivoter: {
        label: '旋转',
        description: '旋转每个文档的所有页面。',
      },
      proteger: {
        label: '密码保护',
        description: '用同一个密码，以 AES-256 加密每个文档。',
      },
      aplatir: {
        label: '拼合',
        description: '固定每个文档的表单字段。',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: '均衡' },
      { value: 'maximum', label: '最高' },
    ],
    defaultWatermark: '机密',
    dropLabelInitial: '请把您的 PDF 放到这里',
    dropLabelMore: '添加更多 PDF',
    dropHint: '或点击浏览您的文件——也可以放入包含 PDF 的 ZIP 压缩包',
    zipInvalid: '无法打开此 ZIP 压缩包（已损坏或受密码保护）。',
    zipEmpty: '此 ZIP 压缩包中没有任何 PDF。',
    removeAll: '全部移除',
    remove: '移除',
    fileCount: (n, size) => `${n} 个文档——总大小 ${size}`,
    opHeading: '要执行的操作',
    watermarkTextLabel: '水印文字',
    opacityLabel: '不透明度',
    angleLabel: '旋转角度',
    passwordLabel: '密码',
    confirmLabel: '确认密码',
    passwordPlaceholder: '请设置一个密码',
    confirmPlaceholder: '请再次输入密码',
    passwordMismatch: '两次输入的密码不一致。',
    qualityLabel: '质量',
    compressNote: '页面会被转换为图片：文字将不能再被选中。',
    processButton: (n) => `处理${n === 1 ? '该文档' : `这 ${n} 个文档`}`,
    busyPreparing: '正在准备批处理…',
    busyProgress: (index, total, name) => `第 ${index} 个文档，共 ${total} 个——${name}`,
    noneProcessed: (list) =>
      `没有任何文档被成功处理：${list}。请确认它们是有效的 PDF。`,
    successLabel: (n) => `已处理 ${n} 个文档`,
    failuresHeading: (n) => `${n} 个文档处理失败`,
    shortReason: {
      encrypted: '受密码保护',
      encryptFailed: '加密失败',
      passwordRequired: '需要密码',
      invalid: '文件无效或已损坏',
    },
  },
  pl: {
    opLabels: {
      compresser: {
        label: 'Skompresuj',
        description: 'Zmniejsza wagę każdego dokumentu, konwertując strony na obrazy.',
      },
      filigrane: {
        label: 'Znak wodny',
        description: 'Nakłada ten sam tekstowy znak wodny na wszystkie strony każdego dokumentu.',
      },
      numeroter: {
        label: 'Numeruj',
        description: 'Dodaje numerację w stopce każdego dokumentu.',
      },
      pivoter: {
        label: 'Obróć',
        description: 'Obraca wszystkie strony każdego dokumentu.',
      },
      proteger: {
        label: 'Zabezpiecz',
        description: 'Szyfruje każdy dokument tym samym hasłem, w standardzie AES-256.',
      },
      aplatir: {
        label: 'Spłaszcz',
        description: 'Utrwala pola formularza w każdym dokumencie.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Zrównoważona' },
      { value: 'maximum', label: 'Maksymalna' },
    ],
    defaultWatermark: 'POUFNE',
    dropLabelInitial: 'Upuść tutaj swoje pliki PDF',
    dropLabelMore: 'Dodaj więcej plików PDF',
    dropHint: 'albo kliknij, aby wybrać plik — akceptowane jest też archiwum ZIP z plikami PDF',
    zipInvalid: 'Nie można otworzyć tego archiwum ZIP (uszkodzone lub zabezpieczone hasłem).',
    zipEmpty: 'To archiwum ZIP nie zawiera żadnego pliku PDF.',
    removeAll: 'Usuń wszystko',
    remove: 'Usuń',
    fileCount: (n, size) => `${n} ${n === 1 ? 'dokument' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty' : 'dokumentów'} — łączna waga ${size}`,
    opHeading: 'Operacja do zastosowania',
    watermarkTextLabel: 'Tekst znaku wodnego',
    opacityLabel: 'Przezroczystość',
    angleLabel: 'Kąt obrotu',
    passwordLabel: 'Hasło',
    confirmLabel: 'Potwierdzenie',
    passwordPlaceholder: 'Wybierz hasło',
    confirmPlaceholder: 'Potwierdź hasło',
    passwordMismatch: 'Hasła się nie zgadzają.',
    qualityLabel: 'Jakość',
    compressNote: 'Strony są konwertowane na obrazy: tekstu nie będzie już można zaznaczyć.',
    processButton: (n) => `Przetwórz ${n === 1 ? 'dokument' : `${n} ${n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'dokumenty' : 'dokumentów'}`}`,
    busyPreparing: 'Przygotowywanie partii…',
    busyProgress: (index, total, name) => `Dokument ${index} z ${total} — ${name}`,
    noneProcessed: (list) =>
      `Żaden dokument nie mógł zostać przetworzony: ${list}. Sprawdź, czy to prawidłowe pliki PDF.`,
    successLabel: (n) => (n === 1 ? `${n} przetworzony dokument` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} przetworzone dokumenty` : `${n} przetworzonych dokumentów`),
    failuresHeading: (n) => (n === 1 ? `${n} dokument z błędem` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} dokumenty z błędem` : `${n} dokumentów z błędem`),
    shortReason: {
      encrypted: 'zabezpieczony hasłem',
      encryptFailed: 'błąd szyfrowania',
      passwordRequired: 'wymagane hasło',
      invalid: 'plik nieprawidłowy lub uszkodzony',
    },
  },
  tr: {
    opLabels: {
      compresser: {
        label: 'Sıkıştır',
        description: 'Sayfaları görüntüye dönüştürerek her belgenin boyutunu küçültür.',
      },
      filigrane: {
        label: 'Filigran',
        description: 'Her belgenin tüm sayfalarına aynı metin filigranını uygular.',
      },
      numeroter: {
        label: 'Numaralandır',
        description: 'Her belgenin alt bilgisine sayfa numarası ekler.',
      },
      pivoter: {
        label: 'Döndür',
        description: 'Her belgenin tüm sayfalarını döndürür.',
      },
      proteger: {
        label: 'Koru',
        description: 'Her belgeyi aynı parolayla, AES-256 ile şifreler.',
      },
      aplatir: {
        label: 'Düzleştir',
        description: 'Her belgenin form alanlarını sabitler.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Dengeli' },
      { value: 'maximum', label: 'Azami' },
    ],
    defaultWatermark: 'GİZLİ',
    dropLabelInitial: 'PDF’lerinizi buraya bırakın',
    dropLabelMore: 'Daha fazla PDF ekle',
    dropHint: 'veya dosyalarınıza göz atmak için tıklayın — PDF içeren bir ZIP arşivi de kabul edilir',
    zipInvalid: 'Bu ZIP arşivi açılamıyor (bozuk veya parola korumalı).',
    zipEmpty: 'Bu ZIP arşivinde PDF yok.',
    removeAll: 'Tümünü kaldır',
    remove: 'Kaldır',
    fileCount: (n, size) => `${n} belge — toplam boyut ${size}`,
    opHeading: 'Uygulanacak işlem',
    watermarkTextLabel: 'Filigran metni',
    opacityLabel: 'Opaklık',
    angleLabel: 'Döndürme açısı',
    passwordLabel: 'Parola',
    confirmLabel: 'Onay',
    passwordPlaceholder: 'Bir parola seçin',
    confirmPlaceholder: 'Parolayı onaylayın',
    passwordMismatch: 'Parolalar eşleşmiyor.',
    qualityLabel: 'Kalite',
    compressNote: 'Sayfalar görüntüye dönüştürülür: metin artık seçilemez.',
    processButton: (n) => `${n === 1 ? 'Belgeyi' : `${n} belgeyi`} işle`,
    busyPreparing: 'Toplu işlem hazırlanıyor…',
    busyProgress: (index, total, name) => `${total} belgeden ${index}. — ${name}`,
    noneProcessed: (list) =>
      `Hiçbir belge işlenemedi: ${list}. Geçerli PDF dosyaları olduğundan emin olun.`,
    successLabel: (n) => `${n} belge işlendi`,
    failuresHeading: (n) => `${n} belgede hata`,
    shortReason: {
      encrypted: 'parola korumalı',
      encryptFailed: 'şifreleme başarısız',
      passwordRequired: 'parola gerekli',
      invalid: 'geçersiz veya bozuk dosya',
    },
  },
  id: {
    opLabels: {
      compresser: {
        label: 'Kompresi',
        description: 'Mengurangi ukuran setiap dokumen dengan mengubah halaman menjadi gambar.',
      },
      filigrane: {
        label: 'Tanda air',
        description: 'Menerapkan tanda air teks yang sama pada semua halaman setiap dokumen.',
      },
      numeroter: {
        label: 'Nomori',
        description: 'Menambahkan penomoran halaman di bagian bawah setiap dokumen.',
      },
      pivoter: {
        label: 'Putar',
        description: 'Memutar semua halaman setiap dokumen.',
      },
      proteger: {
        label: 'Lindungi',
        description: 'Mengenkripsi setiap dokumen dengan kata sandi yang sama, dalam AES-256.',
      },
      aplatir: {
        label: 'Ratakan',
        description: 'Membekukan kolom formulir setiap dokumen.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Seimbang' },
      { value: 'maximum', label: 'Maksimum' },
    ],
    defaultWatermark: 'RAHASIA',
    dropLabelInitial: 'Letakkan PDF Anda di sini',
    dropLabelMore: 'Tambahkan PDF lagi',
    dropHint: 'atau klik untuk menelusuri berkas Anda — arsip ZIP berisi PDF juga diterima',
    zipInvalid: 'Arsip ZIP ini tidak dapat dibuka (rusak atau dilindungi kata sandi).',
    zipEmpty: 'Arsip ZIP ini tidak berisi PDF.',
    removeAll: 'Hapus semua',
    remove: 'Hapus',
    fileCount: (n, size) => `${n} dokumen — total ukuran ${size}`,
    opHeading: 'Operasi yang diterapkan',
    watermarkTextLabel: 'Teks tanda air',
    opacityLabel: 'Opasitas',
    angleLabel: 'Sudut rotasi',
    passwordLabel: 'Kata sandi',
    confirmLabel: 'Konfirmasi',
    passwordPlaceholder: 'Pilih kata sandi',
    confirmPlaceholder: 'Konfirmasi kata sandi',
    passwordMismatch: 'Kata sandi tidak cocok.',
    qualityLabel: 'Kualitas',
    compressNote: 'Halaman diubah menjadi gambar: teks tidak akan dapat dipilih lagi.',
    processButton: (n) => `Proses ${n === 1 ? 'dokumen' : `${n} dokumen`}`,
    busyPreparing: 'Menyiapkan kumpulan…',
    busyProgress: (index, total, name) => `Dokumen ${index} dari ${total} — ${name}`,
    noneProcessed: (list) =>
      `Tidak ada dokumen yang dapat diproses: ${list}. Periksa apakah berkas ini PDF yang valid.`,
    successLabel: (n) => `${n} dokumen diproses`,
    failuresHeading: (n) => `${n} dokumen bermasalah`,
    shortReason: {
      encrypted: 'dilindungi kata sandi',
      encryptFailed: 'enkripsi gagal',
      passwordRequired: 'kata sandi diperlukan',
      invalid: 'berkas tidak valid atau rusak',
    },
  },
  nl: {
    opLabels: {
      compresser: {
        label: 'Comprimeren',
        description: 'Verkleint elk document door de pagina’s om te zetten in afbeeldingen.',
      },
      filigrane: {
        label: 'Watermerk',
        description: 'Past hetzelfde tekstwatermerk toe op alle pagina’s van elk document.',
      },
      numeroter: {
        label: 'Paginanummers',
        description: 'Voegt een paginanummering toe onderaan elk document.',
      },
      pivoter: {
        label: 'Draaien',
        description: 'Draait alle pagina’s van elk document.',
      },
      proteger: {
        label: 'Beveiligen',
        description: 'Versleutelt elk document met hetzelfde wachtwoord, in AES-256.',
      },
      aplatir: {
        label: 'Afvlakken',
        description: 'Legt de formuliervelden van elk document vast.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Uitgebalanceerd' },
      { value: 'maximum', label: 'Maximaal' },
    ],
    defaultWatermark: 'VERTROUWELIJK',
    dropLabelInitial: 'Sleep uw PDF’s hierheen',
    dropLabelMore: 'Meer PDF’s toevoegen',
    dropHint: 'of klik om uw bestanden te doorzoeken — een ZIP-archief met PDF-bestanden wordt geaccepteerd',
    zipInvalid: 'Dit ZIP-archief kan niet worden geopend (beschadigd of beveiligd met een wachtwoord).',
    zipEmpty: 'Dit ZIP-archief bevat geen PDF-bestand.',
    removeAll: 'Alles verwijderen',
    remove: 'Verwijderen',
    fileCount: (n, size) => `${n} document${n !== 1 ? 'en' : ''} — totale grootte ${size}`,
    opHeading: 'Toe te passen bewerking',
    watermarkTextLabel: 'Tekst van het watermerk',
    opacityLabel: 'Dekking',
    angleLabel: 'Rotatiehoek',
    passwordLabel: 'Wachtwoord',
    confirmLabel: 'Bevestiging',
    passwordPlaceholder: 'Kies een wachtwoord',
    confirmPlaceholder: 'Bevestig het wachtwoord',
    passwordMismatch: 'De wachtwoorden komen niet overeen.',
    qualityLabel: 'Kwaliteit',
    compressNote: 'De pagina’s worden omgezet in afbeeldingen: de tekst kan daarna niet meer worden geselecteerd.',
    processButton: (n) => `${n === 1 ? 'Het document' : `De ${n} documenten`} verwerken`,
    busyPreparing: 'Batch wordt voorbereid…',
    busyProgress: (index, total, name) => `Document ${index} van ${total} — ${name}`,
    noneProcessed: (list) =>
      `Geen enkel document kon worden verwerkt: ${list}. Controleer of het om geldige PDF-bestanden gaat.`,
    successLabel: (n) => `${n} ${n !== 1 ? 'documenten verwerkt' : 'document verwerkt'}`,
    failuresHeading: (n) => `${n} ${n !== 1 ? 'documenten met een fout' : 'document met een fout'}`,
    shortReason: {
      encrypted: 'beveiligd met wachtwoord',
      encryptFailed: 'versleuteling mislukt',
      passwordRequired: 'wachtwoord vereist',
      invalid: 'ongeldig of beschadigd bestand',
    },
  },
  vi: {
    opLabels: {
      compresser: {
        label: 'Nén',
        description: 'Giảm dung lượng của từng tài liệu bằng cách chuyển các trang thành ảnh.',
      },
      filigrane: {
        label: 'Hình mờ',
        description: 'Đóng cùng một hình mờ văn bản lên mọi trang của từng tài liệu.',
      },
      numeroter: {
        label: 'Đánh số trang',
        description: 'Thêm số trang ở cuối mỗi trang của từng tài liệu.',
      },
      pivoter: {
        label: 'Xoay',
        description: 'Xoay toàn bộ các trang của từng tài liệu.',
      },
      proteger: {
        label: 'Bảo vệ',
        description: 'Mã hóa từng tài liệu bằng cùng một mật khẩu, theo chuẩn AES-256.',
      },
      aplatir: {
        label: 'Làm phẳng',
        description: 'Cố định các trường biểu mẫu của từng tài liệu.',
      },
    },
    qualityOptions: [
      { value: 'equilibre', label: 'Cân bằng' },
      { value: 'maximum', label: 'Tối đa' },
    ],
    defaultWatermark: 'BẢO MẬT',
    dropLabelInitial: 'Thả các tệp PDF của bạn vào đây',
    dropLabelMore: 'Thêm tệp PDF khác',
    dropHint: 'hoặc nhấp để duyệt tệp của bạn — chấp nhận cả tệp nén ZIP chứa PDF',
    zipInvalid: 'Không thể mở tệp ZIP này (bị hỏng hoặc được bảo vệ bằng mật khẩu).',
    zipEmpty: 'Tệp ZIP này không chứa PDF nào.',
    removeAll: 'Xóa tất cả',
    remove: 'Xóa',
    fileCount: (n, size) => `${n} tài liệu — tổng dung lượng ${size}`,
    opHeading: 'Thao tác cần áp dụng',
    watermarkTextLabel: 'Nội dung hình mờ',
    opacityLabel: 'Độ mờ',
    angleLabel: 'Góc xoay',
    passwordLabel: 'Mật khẩu',
    confirmLabel: 'Xác nhận',
    passwordPlaceholder: 'Chọn một mật khẩu',
    confirmPlaceholder: 'Xác nhận mật khẩu',
    passwordMismatch: 'Mật khẩu không khớp.',
    qualityLabel: 'Chất lượng',
    compressNote: 'Các trang sẽ được chuyển thành ảnh: văn bản sẽ không còn chọn được nữa.',
    processButton: (n) => `Xử lý ${n} tài liệu`,
    busyPreparing: 'Đang chuẩn bị lô tài liệu…',
    busyProgress: (index, total, name) => `Tài liệu ${index} trên ${total} — ${name}`,
    noneProcessed: (list) =>
      `Không có tài liệu nào được xử lý: ${list}. Hãy kiểm tra xem đây có phải là các tệp PDF hợp lệ không.`,
    successLabel: (n) => `${n} tài liệu đã xử lý`,
    failuresHeading: (n) => `${n} tài liệu thất bại`,
    shortReason: {
      encrypted: 'được bảo vệ bằng mật khẩu',
      encryptFailed: 'mã hóa thất bại',
      passwordRequired: 'cần có mật khẩu',
      invalid: 'tệp không hợp lệ hoặc bị hỏng',
    },
  },
}

export default function BatchPdf() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [items, setItems] = useState<Item[]>([])
  const [op, setOp] = useState<BatchOpId>(batchOps[0].id)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progress, setProgress] = useState<Progress | null>(null)

  const [watermarkText, setWatermarkText] = useState(t.defaultWatermark)
  const [opacity, setOpacity] = useState(18)
  const [rotateAngle, setRotateAngle] = useState<RotateAngle>('90')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [quality, setQuality] = useState<Quality>('equilibre')
  // Annonce, avant le clic, du téléchargement d'une police chinoise,
  // japonaise ou coréenne pour le filigrane (voir lib/annonce-polices.ts).
  const besoinsPolices = useBesoinsPolicesTexte(op === 'filigrane' ? watermarkText : '')

  const [resultBlob, setResultBlob] = useState<Blob | null>(null)
  const [resultFilename, setResultFilename] = useState('')
  const [successCount, setSuccessCount] = useState(0)
  const [failures, setFailures] = useState<Failure[]>([])

  /** Résume l'erreur d'un document en un motif court, pour la liste des échecs. */
  const shortReason = (e: unknown): string => {
    const msg = e instanceof Error ? e.message : ''
    // « password » couvre les PasswordException de pdf.js (« No password given »).
    if (/encrypted|password/i.test(msg)) return t.shortReason.encrypted
    if (/chiffrement/i.test(msg)) return t.shortReason.encryptFailed
    if (/mot de passe/i.test(msg)) return t.shortReason.passwordRequired
    return t.shortReason.invalid
  }

  /**
   * Une archive ZIP est ouverte dans le navigateur et remplacée par les PDF
   * qu'elle contient (sous-dossiers compris) : un client qui envoie ses pièces
   * en archive n'oblige plus à la décompresser avant le traitement par lots.
   */
  const estZip = (f: File) => /\.zip$/i.test(f.name) || f.type === 'application/zip' || f.type === 'application/x-zip-compressed'

  const extrairePdfDuZip = async (archive: File): Promise<File[]> => {
    const JSZip = await chargerJszip()
    const zip = await JSZip.loadAsync(archive)
    const entrees = Object.values(zip.files).filter(
      (e) => !e.dir && /\.pdf$/i.test(e.name) && !e.name.startsWith('__MACOSX/') && !/(^|\/)\._/.test(e.name),
    )
    return Promise.all(
      entrees.map(async (e) => {
        const nom = e.name.split('/').pop() ?? e.name
        return new File([await e.async('blob')], nom, { type: 'application/pdf' })
      }),
    )
  }

  const addFiles = async (files: File[]) => {
    setError('')
    const pdfs: File[] = []
    for (const f of files) {
      if (!estZip(f)) {
        pdfs.push(f)
        continue
      }
      try {
        const extraits = await extrairePdfDuZip(f)
        if (extraits.length === 0) setError(t.zipEmpty)
        pdfs.push(...extraits)
      } catch {
        setError(t.zipInvalid)
      }
    }
    if (pdfs.length === 0) return
    setItems((prev) => [...prev, ...pdfs.map((file) => ({ id: nextId++, file }))])
    setState('ready')
  }

  const removeItem = (id: number) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id)
      if (next.length === 0) setState('idle')
      return next
    })
  }

  const removeAll = () => {
    setItems([])
    setState('idle')
  }

  const reset = () => {
    setItems([])
    setError('')
    setProgress(null)
    setResultBlob(null)
    setResultFilename('')
    setSuccessCount(0)
    setFailures([])
    setPassword('')
    setConfirmPassword('')
    setState('idle')
  }

  const passwordInvalid = op === 'proteger' && (!password || password !== confirmPassword)

  const process = async () => {
    if (items.length === 0 || passwordInvalid) return
    setState('working')
    setError('')

    let opts: BatchOptions = {}
    if (op === 'filigrane')
      opts = {
        texte: watermarkText,
        opacite: opacity / 100,
        onPolice: (v, recus, total) =>
          setProgress((p) => (p ? { ...p, police: recus >= total ? undefined : messageTelechargementPolice(lang, v, recus, total) } : p)),
      }
    else if (op === 'pivoter') opts = { angle: Number(rotateAngle) }
    else if (op === 'proteger') opts = { motDePasse: password }
    else if (op === 'compresser') opts = { qualite: qualityMap[quality] }

    const successes: { name: string; data: Uint8Array }[] = []
    const failed: Failure[] = []

    for (let i = 0; i < items.length; i++) {
      const { file } = items[i]
      setProgress({ index: i + 1, total: items.length, name: file.name })
      try {
        const bytes = await readFileBytes(file)
        const out = await applyBatchOp(op, bytes, opts)
        successes.push({ name: batchFilename(op, file.name), data: out })
      } catch (e) {
        failed.push({ name: file.name, reason: shortReason(e) })
      }
    }

    setProgress(null)

    if (successes.length === 0) {
      setError(t.noneProcessed(failed.map((f) => `${f.name} (${f.reason})`).join(', ')))
      setState('ready')
      return
    }

    const JSZip = await chargerJszip()
    const zip = new JSZip()
    successes.forEach((s) => zip.file(s.name, s.data))
    const blob = await zip.generateAsync({ type: 'blob' })

    setResultBlob(blob)
    setResultFilename(`vellumpdf-lot-${op}.zip`)
    setSuccessCount(successes.length)
    setFailures(failed)
    setState('done')
  }

  const totalSize = items.reduce((sum, it) => sum + it.file.size, 0)

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel
          message={progress ? (progress.police ?? t.busyProgress(progress.index, progress.total, progress.name)) : t.busyPreparing}
        />
      </ToolShell>
    )
  }

  if (state === 'done' && resultBlob) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={resultFilename}
          size={resultBlob.size}
          onDownload={() => downloadBlob(resultBlob, resultFilename)}
          onReset={reset}
          extra={
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-vellum-300">{t.successLabel(successCount)}</p>
              {failures.length > 0 && (
                <div className="w-full max-w-sm rounded-xl border border-gold-400/40 bg-white/5 px-4 py-3 text-left">
                  <p className="mb-1.5 text-xs font-semibold text-gold-300">
                    {t.failuresHeading(failures.length)}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {failures.map((f) => (
                      <li key={f.name} className="truncate text-xs text-vellum-300">
                        {f.name} — {f.reason}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-6">
        <FileDropzone
          accept="application/pdf,.zip"
          multiple
          onFiles={(files) => void addFiles(files)}
          label={items.length === 0 ? t.dropLabelInitial : t.dropLabelMore}
          hint={t.dropHint}
          compact={items.length > 0}
        />

        {error && <ErrorNote message={error} />}

        {items.length > 0 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-900">
                {t.fileCount(items.length, formatBytes(totalSize))}
              </p>
              <button
                onClick={removeAll}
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
                  <FileText className="size-4 shrink-0 text-gold-500" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-900">
                      {it.file.name}
                    </p>
                    <p className="text-xs text-ink-500">{formatBytes(it.file.size)}</p>
                  </div>
                  <button
                    onClick={() => removeItem(it.id)}
                    aria-label={t.remove}
                    className="cursor-pointer rounded-lg p-2 text-ink-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {items.length > 0 && (
          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-3 text-sm font-semibold text-ink-900">{t.opHeading}</p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {batchOps.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setOp(o.id)}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                      op === o.id
                        ? 'border-ink-900 bg-ink-900 text-vellum-50'
                        : 'border-ink-900/10 bg-white text-ink-900 hover:border-gold-400/60'
                    }`}
                  >
                    <p className="text-sm font-bold">{t.opLabels[o.id].label}</p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        op === o.id ? 'text-vellum-300' : 'text-ink-500'
                      }`}
                    >
                      {t.opLabels[o.id].description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {op === 'filigrane' && (
              <div className="flex flex-col">
                <OptionRow label={t.watermarkTextLabel}>
                  <TextField
                    value={watermarkText}
                    onChange={(e) => setWatermarkText(e.target.value)}
                    placeholder={t.defaultWatermark}
                    className="w-56"
                  />
                </OptionRow>
                <AnnoncePolices besoins={besoinsPolices} lang={lang} />
                <OptionRow label={t.opacityLabel} hint={`${opacity}%`}>
                  <input
                    type="range"
                    min={5}
                    max={60}
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                    className="w-40 accent-gold-400"
                  />
                </OptionRow>
              </div>
            )}

            {op === 'pivoter' && (
              <div className="flex flex-col">
                <OptionRow label={t.angleLabel}>
                  <SegmentedControl
                    value={rotateAngle}
                    onChange={setRotateAngle}
                    options={rotateOptions}
                  />
                </OptionRow>
              </div>
            )}

            {op === 'proteger' && (
              <div className="flex flex-col gap-4 border-t border-ink-900/8 pt-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-900">
                    {t.passwordLabel}
                  </label>
                  <TextField
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.passwordPlaceholder}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-900">
                    {t.confirmLabel}
                  </label>
                  <TextField
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t.confirmPlaceholder}
                    className="w-full"
                  />
                </div>
                {password && confirmPassword && password !== confirmPassword && (
                  <p className="text-xs text-red-700">{t.passwordMismatch}</p>
                )}
              </div>
            )}

            {op === 'compresser' && (
              <div className="flex flex-col gap-2">
                <div className="flex flex-col">
                  <OptionRow label={t.qualityLabel}>
                    <SegmentedControl
                      value={quality}
                      onChange={setQuality}
                      options={t.qualityOptions}
                    />
                  </OptionRow>
                </div>
                <p className="text-xs text-ink-500">{t.compressNote}</p>
              </div>
            )}

            {(op === 'numeroter' || op === 'aplatir') && (
              <p className="border-t border-ink-900/8 pt-4 text-sm text-ink-500">
                {t.opLabels[op].description}
              </p>
            )}
          </div>
        )}

        {items.length > 0 && (
          <Button onClick={process} disabled={passwordInvalid} className="bouton-final self-center">
            {t.processButton(items.length)}
          </Button>
        )}
      </div>
    </ToolShell>
  )
}
