import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { QrCode } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, readFileBytes } from '../../lib/pdf'
import {
  estQrIban,
  genererReferenceCreancier,
  genererReferenceQr,
  ibanValide,
  sansEspaces,
  validerQrFacture,
  type Adresse,
  type CodeErreur,
  type DonneesQrFacture,
  type Monnaie,
  type TypeReference,
} from '../../lib/qrfacture'
import type { LangueFacture } from '../../lib/qrfacture-pdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, OptionRow, ResultPanel, SegmentedControl, TextField } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('qr-facture')!

/** Coordonnées du créancier gardées sur cet appareil, si la personne le demande. */
export const STOCKAGE_CREANCIER = 'vellumpdf:qr-facture:creancier'

type Mode = 'nouvelle' | 'ajouter'
export type ChampAdresse = keyof Adresse

export interface Copy {
  modeLabel: string
  modeOptions: { value: Mode; label: string }[]
  dropLabel: string
  dropHint: string
  creancierTitre: string
  debiteurTitre: string
  debiteurHint: string
  champs: Record<ChampAdresse, string>
  iban: string
  ibanHint: string
  qrIbanNote: string
  montant: string
  montantHint: string
  monnaie: string
  reference: string
  referenceHint: (qrIban: boolean) => string
  numeroFacture: string
  generer: string
  message: string
  messageHint: string
  memoriser: string
  langueLabel: string
  langueHint: string
  decoupeLabel: string
  decoupeHint: string
  dernierePageLabel: string
  dernierePageHint: string
  createButton: string
  busy: string
  bilan: (type: TypeReference) => string
  erreurs: Record<CodeErreur, (champ: string, detail?: string) => string>
  errorPdf: string
  suffixe: string
}

export const COPY: Record<Lang, Copy> = {
  fr: {
    modeLabel: 'Que voulez-vous faire ?',
    modeOptions: [
      { value: 'nouvelle', label: 'Créer une QR-facture' },
      { value: 'ajouter', label: 'L’ajouter à ma facture PDF' },
    ],
    dropLabel: 'Déposez votre facture PDF',
    dropHint: 'La section paiement sera ajoutée sur une page à la fin, ou en bas de la dernière page.',
    creancierTitre: 'Bénéficiaire (vous)',
    debiteurTitre: 'Payeur (facultatif)',
    debiteurHint: 'Laissé vide, le justificatif porte un cadre à remplir à la main.',
    champs: { nom: 'Nom ou raison sociale', rue: 'Rue', numero: 'N°', npa: 'NPA', localite: 'Localité', pays: 'Pays' },
    iban: 'IBAN ou QR-IBAN',
    ibanHint: 'Compte suisse ou liechtensteinois, 21 caractères, commençant par CH ou LI.',
    qrIbanNote: 'QR-IBAN reconnu : une référence QR de 27 chiffres est obligatoire.',
    montant: 'Montant',
    montantHint: 'Facultatif : laissé vide, le payeur l’inscrit lui-même.',
    monnaie: 'Monnaie',
    reference: 'Référence',
    referenceHint: (qr) =>
      qr
        ? 'Référence QR de 27 chiffres, ou générée depuis votre numéro de facture.'
        : 'Facultative : référence créancier « RF… », ou générée depuis votre numéro de facture.',
    numeroFacture: 'N° de facture',
    generer: 'Générer la référence',
    message: 'Message au payeur',
    messageHint: 'Facultatif, 140 caractères au plus. Par exemple « Facture 2026-114 ».',
    memoriser: 'Mémoriser mes coordonnées sur cet appareil',
    langueLabel: 'Langue du justificatif',
    langueHint: 'Les normes suisses prévoient le français, l’allemand, l’italien et l’anglais.',
    decoupeLabel: 'Lignes de découpe',
    decoupeHint: 'Filets et ciseaux pour une impression sur papier non perforé ; décochez pour un envoi en PDF.',
    dernierePageLabel: 'Placer en bas de la dernière page',
    dernierePageHint: 'Seulement si les 105 mm du bas de votre dernière page sont vides : ce qui s’y trouve serait recouvert.',
    createButton: 'Créer la QR-facture',
    busy: 'Création de la QR-facture…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Section paiement conforme aux Swiss Payment Standards, avec référence QR.'
        : type === 'SCOR'
          ? 'Section paiement conforme aux Swiss Payment Standards, avec référence créancier.'
          : 'Section paiement conforme aux Swiss Payment Standards, sans référence.',
    erreurs: {
      iban: () => 'L’IBAN n’est pas valable : vérifiez les 21 caractères (CH ou LI) et le chiffre de contrôle.',
      'iban-qr-sans-qrr': () => 'Avec un QR-IBAN, une référence QR de 27 chiffres est obligatoire.',
      'qrr-sans-iban-qr': () => 'Une référence QR ne s’emploie qu’avec un QR-IBAN : utilisez une référence « RF… » ou aucune.',
      'reference-qr': () => 'La référence QR doit compter 27 chiffres, dont un chiffre de contrôle correct.',
      'reference-creancier': () => 'La référence créancier doit commencer par « RF » et son contrôle doit être correct.',
      'reference-inattendue': () => 'Cette référence n’est pas reconnue : « RF… » ou 27 chiffres.',
      montant: () => 'Le montant doit être compris entre 0.01 et 999 999 999.99.',
      'champ-requis': (c) => `Champ obligatoire : ${c}.`,
      'champ-trop-long': (c, d) => `${c} : ${d} caractères au plus.`,
      pays: (c) => `${c} : code pays à deux lettres, par exemple CH.`,
      caracteres: (c, d) => `${c} : caractères non acceptés par la norme (${d}).`,
      'message-trop-long': () => 'Le message ne doit pas dépasser 140 caractères.',
    },
    errorPdf: 'Ce PDF ne peut pas être modifié. S’il est protégé, déverrouillez-le d’abord avec l’outil « Déverrouiller PDF ».',
    suffixe: 'qr-facture',
  },
  de: {
    modeLabel: 'Was möchten Sie tun?',
    modeOptions: [
      { value: 'nouvelle', label: 'QR-Rechnung erstellen' },
      { value: 'ajouter', label: 'Zu meiner PDF-Rechnung hinzufügen' },
    ],
    dropLabel: 'Legen Sie Ihre PDF-Rechnung ab',
    dropHint: 'Der Zahlteil wird auf einer Seite am Ende oder unten auf der letzten Seite eingefügt.',
    creancierTitre: 'Zahlungsempfänger (Sie)',
    debiteurTitre: 'Zahlungspflichtiger (optional)',
    debiteurHint: 'Leer gelassen, zeigt der Beleg ein Feld zum Ausfüllen von Hand.',
    champs: { nom: 'Name oder Firma', rue: 'Strasse', numero: 'Nr.', npa: 'PLZ', localite: 'Ort', pays: 'Land' },
    iban: 'IBAN oder QR-IBAN',
    ibanHint: 'Schweizer oder liechtensteinisches Konto, 21 Zeichen, beginnend mit CH oder LI.',
    qrIbanNote: 'QR-IBAN erkannt: Eine QR-Referenz mit 27 Ziffern ist Pflicht.',
    montant: 'Betrag',
    montantHint: 'Optional: Leer gelassen, trägt ihn der Zahlungspflichtige selbst ein.',
    monnaie: 'Währung',
    reference: 'Referenz',
    referenceHint: (qr) =>
      qr
        ? 'QR-Referenz mit 27 Ziffern, oder aus Ihrer Rechnungsnummer erzeugt.'
        : 'Optional: Creditor Reference «RF…», oder aus Ihrer Rechnungsnummer erzeugt.',
    numeroFacture: 'Rechnungs-Nr.',
    generer: 'Referenz erzeugen',
    message: 'Mitteilung an den Zahlungspflichtigen',
    messageHint: 'Optional, höchstens 140 Zeichen. Zum Beispiel «Rechnung 2026-114».',
    memoriser: 'Meine Angaben auf diesem Gerät speichern',
    langueLabel: 'Sprache des Belegs',
    langueHint: 'Die Schweizer Normen sehen Deutsch, Französisch, Italienisch und Englisch vor.',
    decoupeLabel: 'Trennlinien',
    decoupeHint: 'Linien und Schere für den Druck auf nicht perforiertem Papier; für den Versand als PDF abwählen.',
    dernierePageLabel: 'Unten auf der letzten Seite platzieren',
    dernierePageHint: 'Nur wenn die unteren 105 mm Ihrer letzten Seite leer sind: Was dort steht, würde überdeckt.',
    createButton: 'QR-Rechnung erstellen',
    busy: 'QR-Rechnung wird erstellt…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Zahlteil gemäss Swiss Payment Standards, mit QR-Referenz.'
        : type === 'SCOR'
          ? 'Zahlteil gemäss Swiss Payment Standards, mit Creditor Reference.'
          : 'Zahlteil gemäss Swiss Payment Standards, ohne Referenz.',
    erreurs: {
      iban: () => 'Die IBAN ist ungültig: Prüfen Sie die 21 Zeichen (CH oder LI) und die Prüfziffer.',
      'iban-qr-sans-qrr': () => 'Mit einer QR-IBAN ist eine QR-Referenz mit 27 Ziffern Pflicht.',
      'qrr-sans-iban-qr': () => 'Eine QR-Referenz gibt es nur mit einer QR-IBAN: Verwenden Sie eine Referenz «RF…» oder keine.',
      'reference-qr': () => 'Die QR-Referenz muss 27 Ziffern mit korrekter Prüfziffer haben.',
      'reference-creancier': () => 'Die Creditor Reference muss mit «RF» beginnen und eine korrekte Prüfung haben.',
      'reference-inattendue': () => 'Diese Referenz wird nicht erkannt: «RF…» oder 27 Ziffern.',
      montant: () => 'Der Betrag muss zwischen 0.01 und 999 999 999.99 liegen.',
      'champ-requis': (c) => `Pflichtfeld: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: höchstens ${d} Zeichen.`,
      pays: (c) => `${c}: zweistelliger Ländercode, zum Beispiel CH.`,
      caracteres: (c, d) => `${c}: von der Norm nicht zugelassene Zeichen (${d}).`,
      'message-trop-long': () => 'Die Mitteilung darf 140 Zeichen nicht überschreiten.',
    },
    errorPdf: 'Dieses PDF kann nicht verändert werden. Ist es geschützt, entsperren Sie es zuerst mit dem Werkzeug „PDF-Passwort entfernen“.',
    suffixe: 'qr-rechnung',
  },
  it: {
    modeLabel: 'Che cosa vuole fare?',
    modeOptions: [
      { value: 'nouvelle', label: 'Creare una QR-fattura' },
      { value: 'ajouter', label: 'Aggiungerla alla mia fattura PDF' },
    ],
    dropLabel: 'Depositi la Sua fattura PDF',
    dropHint: 'La sezione pagamento sarà aggiunta su una pagina alla fine, o in fondo all’ultima pagina.',
    creancierTitre: 'Beneficiario (Lei)',
    debiteurTitre: 'Pagatore (facoltativo)',
    debiteurHint: 'Lasciato vuoto, la ricevuta presenta un riquadro da compilare a mano.',
    champs: { nom: 'Nome o ragione sociale', rue: 'Via', numero: 'N.', npa: 'NPA', localite: 'Località', pays: 'Paese' },
    iban: 'IBAN o QR-IBAN',
    ibanHint: 'Conto svizzero o del Liechtenstein, 21 caratteri, che inizia con CH o LI.',
    qrIbanNote: 'QR-IBAN riconosciuto: è obbligatorio un riferimento QR di 27 cifre.',
    montant: 'Importo',
    montantHint: 'Facoltativo: lasciato vuoto, lo scrive il pagatore.',
    monnaie: 'Valuta',
    reference: 'Riferimento',
    referenceHint: (qr) =>
      qr
        ? 'Riferimento QR di 27 cifre, o generato dal numero della Sua fattura.'
        : 'Facoltativo: riferimento creditore «RF…», o generato dal numero della Sua fattura.',
    numeroFacture: 'N. fattura',
    generer: 'Generare il riferimento',
    message: 'Messaggio al pagatore',
    messageHint: 'Facoltativo, 140 caratteri al massimo. Per esempio «Fattura 2026-114».',
    memoriser: 'Memorizzare i miei dati su questo dispositivo',
    langueLabel: 'Lingua della ricevuta',
    langueHint: 'Le norme svizzere prevedono italiano, tedesco, francese e inglese.',
    decoupeLabel: 'Linee di taglio',
    decoupeHint: 'Linee e forbici per una stampa su carta non perforata; deselezioni per un invio in PDF.',
    dernierePageLabel: 'Collocare in fondo all’ultima pagina',
    dernierePageHint: 'Solo se i 105 mm inferiori dell’ultima pagina sono vuoti: ciò che vi si trova sarebbe coperto.',
    createButton: 'Creare la QR-fattura',
    busy: 'Creazione della QR-fattura…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Sezione pagamento conforme agli Swiss Payment Standards, con riferimento QR.'
        : type === 'SCOR'
          ? 'Sezione pagamento conforme agli Swiss Payment Standards, con riferimento creditore.'
          : 'Sezione pagamento conforme agli Swiss Payment Standards, senza riferimento.',
    erreurs: {
      iban: () => 'L’IBAN non è valido: verifichi i 21 caratteri (CH o LI) e la cifra di controllo.',
      'iban-qr-sans-qrr': () => 'Con un QR-IBAN è obbligatorio un riferimento QR di 27 cifre.',
      'qrr-sans-iban-qr': () => 'Un riferimento QR si usa solo con un QR-IBAN: usi un riferimento «RF…» o nessuno.',
      'reference-qr': () => 'Il riferimento QR deve avere 27 cifre con una cifra di controllo corretta.',
      'reference-creancier': () => 'Il riferimento creditore deve iniziare con «RF» e avere un controllo corretto.',
      'reference-inattendue': () => 'Questo riferimento non è riconosciuto: «RF…» o 27 cifre.',
      montant: () => 'L’importo deve essere compreso tra 0.01 e 999 999 999.99.',
      'champ-requis': (c) => `Campo obbligatorio: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: ${d} caratteri al massimo.`,
      pays: (c) => `${c}: codice paese di due lettere, per esempio CH.`,
      caracteres: (c, d) => `${c}: caratteri non accettati dalla norma (${d}).`,
      'message-trop-long': () => 'Il messaggio non deve superare 140 caratteri.',
    },
    errorPdf: 'Questo PDF non può essere modificato. Se è protetto, lo sblocchi prima con lo strumento «Sbloccare PDF».',
    suffixe: 'qr-fattura',
  },
  en: {
    modeLabel: 'What would you like to do?',
    modeOptions: [
      { value: 'nouvelle', label: 'Create a QR-bill' },
      { value: 'ajouter', label: 'Add it to my PDF invoice' },
    ],
    dropLabel: 'Drop your PDF invoice',
    dropHint: 'The payment part is added on a page at the end, or at the bottom of the last page.',
    creancierTitre: 'Payee (you)',
    debiteurTitre: 'Payer (optional)',
    debiteurHint: 'Left blank, the slip shows a box to fill in by hand.',
    champs: { nom: 'Name or company', rue: 'Street', numero: 'No.', npa: 'Postcode', localite: 'Town', pays: 'Country' },
    iban: 'IBAN or QR-IBAN',
    ibanHint: 'Swiss or Liechtenstein account, 21 characters, starting with CH or LI.',
    qrIbanNote: 'QR-IBAN recognised: a 27-digit QR reference is required.',
    montant: 'Amount',
    montantHint: 'Optional: left blank, the payer writes it in.',
    monnaie: 'Currency',
    reference: 'Reference',
    referenceHint: (qr) =>
      qr
        ? '27-digit QR reference, or generated from your invoice number.'
        : 'Optional: creditor reference “RF…”, or generated from your invoice number.',
    numeroFacture: 'Invoice no.',
    generer: 'Generate the reference',
    message: 'Message to the payer',
    messageHint: 'Optional, 140 characters at most. For example “Invoice 2026-114”.',
    memoriser: 'Remember my details on this device',
    langueLabel: 'Language of the slip',
    langueHint: 'Swiss standards provide for English, German, French and Italian.',
    decoupeLabel: 'Cutting lines',
    decoupeHint: 'Lines and scissors for printing on non-perforated paper; untick to send it as a PDF.',
    dernierePageLabel: 'Place at the bottom of the last page',
    dernierePageHint: 'Only if the bottom 105 mm of your last page are empty: anything there would be covered.',
    createButton: 'Create the QR-bill',
    busy: 'Creating the QR-bill…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Payment part in line with the Swiss Payment Standards, with a QR reference.'
        : type === 'SCOR'
          ? 'Payment part in line with the Swiss Payment Standards, with a creditor reference.'
          : 'Payment part in line with the Swiss Payment Standards, without a reference.',
    erreurs: {
      iban: () => 'The IBAN is not valid: check the 21 characters (CH or LI) and the check digits.',
      'iban-qr-sans-qrr': () => 'With a QR-IBAN, a 27-digit QR reference is required.',
      'qrr-sans-iban-qr': () => 'A QR reference only works with a QR-IBAN: use an “RF…” reference or none.',
      'reference-qr': () => 'The QR reference must have 27 digits with a correct check digit.',
      'reference-creancier': () => 'The creditor reference must start with “RF” and pass its check.',
      'reference-inattendue': () => 'This reference is not recognised: “RF…” or 27 digits.',
      montant: () => 'The amount must be between 0.01 and 999 999 999.99.',
      'champ-requis': (c) => `Required field: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: ${d} characters at most.`,
      pays: (c) => `${c}: two-letter country code, for example CH.`,
      caracteres: (c, d) => `${c}: characters not allowed by the standard (${d}).`,
      'message-trop-long': () => 'The message must not exceed 140 characters.',
    },
    errorPdf: 'This PDF cannot be modified. If it is protected, unlock it first with the “Unlock PDF” tool.',
    suffixe: 'qr-bill',
  },
  es: {
    modeLabel: '¿Qué desea hacer?',
    modeOptions: [
      { value: 'nouvelle', label: 'Crear una factura QR' },
      { value: 'ajouter', label: 'Añadirla a mi factura PDF' },
    ],
    dropLabel: 'Suelte su factura PDF',
    dropHint: 'La sección de pago se añade en una página al final, o al pie de la última página.',
    creancierTitre: 'Beneficiario (usted)',
    debiteurTitre: 'Pagador (opcional)',
    debiteurHint: 'Si se deja vacío, el justificante muestra un recuadro para rellenar a mano.',
    champs: { nom: 'Nombre o razón social', rue: 'Calle', numero: 'N.º', npa: 'Código postal', localite: 'Localidad', pays: 'País' },
    iban: 'IBAN o QR-IBAN',
    ibanHint: 'Cuenta suiza o de Liechtenstein, 21 caracteres, que empieza por CH o LI.',
    qrIbanNote: 'QR-IBAN reconocido: es obligatoria una referencia QR de 27 cifras.',
    montant: 'Importe',
    montantHint: 'Opcional: si se deja vacío, lo escribe el pagador.',
    monnaie: 'Moneda',
    reference: 'Referencia',
    referenceHint: (qr) =>
      qr
        ? 'Referencia QR de 27 cifras, o generada a partir de su número de factura.'
        : 'Opcional: referencia de acreedor «RF…», o generada a partir de su número de factura.',
    numeroFacture: 'N.º de factura',
    generer: 'Generar la referencia',
    message: 'Mensaje al pagador',
    messageHint: 'Opcional, 140 caracteres como máximo. Por ejemplo «Factura 2026-114».',
    memoriser: 'Recordar mis datos en este dispositivo',
    langueLabel: 'Idioma del justificante',
    langueHint: 'Las normas suizas prevén francés, alemán, italiano e inglés.',
    decoupeLabel: 'Líneas de corte',
    decoupeHint: 'Líneas y tijeras para imprimir en papel no perforado; desmárquelo para enviarla en PDF.',
    dernierePageLabel: 'Colocar al pie de la última página',
    dernierePageHint: 'Solo si los 105 mm inferiores de la última página están vacíos: lo que haya quedaría cubierto.',
    createButton: 'Crear la factura QR',
    busy: 'Creando la factura QR…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Sección de pago conforme a los Swiss Payment Standards, con referencia QR.'
        : type === 'SCOR'
          ? 'Sección de pago conforme a los Swiss Payment Standards, con referencia de acreedor.'
          : 'Sección de pago conforme a los Swiss Payment Standards, sin referencia.',
    erreurs: {
      iban: () => 'El IBAN no es válido: compruebe los 21 caracteres (CH o LI) y los dígitos de control.',
      'iban-qr-sans-qrr': () => 'Con un QR-IBAN es obligatoria una referencia QR de 27 cifras.',
      'qrr-sans-iban-qr': () => 'Una referencia QR solo se usa con un QR-IBAN: use una referencia «RF…» o ninguna.',
      'reference-qr': () => 'La referencia QR debe tener 27 cifras con un dígito de control correcto.',
      'reference-creancier': () => 'La referencia de acreedor debe empezar por «RF» y superar su control.',
      'reference-inattendue': () => 'No se reconoce esta referencia: «RF…» o 27 cifras.',
      montant: () => 'El importe debe estar entre 0.01 y 999 999 999.99.',
      'champ-requis': (c) => `Campo obligatorio: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: ${d} caracteres como máximo.`,
      pays: (c) => `${c}: código de país de dos letras, por ejemplo CH.`,
      caracteres: (c, d) => `${c}: caracteres no admitidos por la norma (${d}).`,
      'message-trop-long': () => 'El mensaje no debe superar 140 caracteres.',
    },
    errorPdf: 'Este PDF no se puede modificar. Si está protegido, desbloquéelo primero con la herramienta «Desbloquear PDF».',
    suffixe: 'factura-qr',
  },
  pt: {
    modeLabel: 'O que deseja fazer?',
    modeOptions: [
      { value: 'nouvelle', label: 'Criar uma fatura QR' },
      { value: 'ajouter', label: 'Acrescentá-la à minha fatura PDF' },
    ],
    dropLabel: 'Solte a sua fatura PDF',
    dropHint: 'A secção de pagamento é acrescentada numa página no fim, ou no rodapé da última página.',
    creancierTitre: 'Beneficiário (você)',
    debiteurTitre: 'Pagador (opcional)',
    debiteurHint: 'Deixado vazio, o comprovativo mostra um quadro para preencher à mão.',
    champs: { nom: 'Nome ou razão social', rue: 'Rua', numero: 'N.º', npa: 'Código postal', localite: 'Localidade', pays: 'País' },
    iban: 'IBAN ou QR-IBAN',
    ibanHint: 'Conta suíça ou do Liechtenstein, 21 caracteres, começando por CH ou LI.',
    qrIbanNote: 'QR-IBAN reconhecido: é obrigatória uma referência QR de 27 dígitos.',
    montant: 'Valor',
    montantHint: 'Opcional: deixado vazio, o pagador escreve-o.',
    monnaie: 'Moeda',
    reference: 'Referência',
    referenceHint: (qr) =>
      qr
        ? 'Referência QR de 27 dígitos, ou gerada a partir do seu número de fatura.'
        : 'Opcional: referência de credor «RF…», ou gerada a partir do seu número de fatura.',
    numeroFacture: 'N.º da fatura',
    generer: 'Gerar a referência',
    message: 'Mensagem ao pagador',
    messageHint: 'Opcional, 140 caracteres no máximo. Por exemplo «Fatura 2026-114».',
    memoriser: 'Guardar os meus dados neste dispositivo',
    langueLabel: 'Idioma do comprovativo',
    langueHint: 'As normas suíças preveem francês, alemão, italiano e inglês.',
    decoupeLabel: 'Linhas de corte',
    decoupeHint: 'Linhas e tesoura para imprimir em papel não perfurado; desmarque para enviar em PDF.',
    dernierePageLabel: 'Colocar no rodapé da última página',
    dernierePageHint: 'Só se os 105 mm inferiores da última página estiverem vazios: o que lá estiver ficaria coberto.',
    createButton: 'Criar a fatura QR',
    busy: 'Criando a fatura QR…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Secção de pagamento conforme os Swiss Payment Standards, com referência QR.'
        : type === 'SCOR'
          ? 'Secção de pagamento conforme os Swiss Payment Standards, com referência de credor.'
          : 'Secção de pagamento conforme os Swiss Payment Standards, sem referência.',
    erreurs: {
      iban: () => 'O IBAN não é válido: verifique os 21 caracteres (CH ou LI) e os dígitos de controlo.',
      'iban-qr-sans-qrr': () => 'Com um QR-IBAN é obrigatória uma referência QR de 27 dígitos.',
      'qrr-sans-iban-qr': () => 'Uma referência QR só se usa com um QR-IBAN: use uma referência «RF…» ou nenhuma.',
      'reference-qr': () => 'A referência QR deve ter 27 dígitos com um dígito de controlo correto.',
      'reference-creancier': () => 'A referência de credor deve começar por «RF» e passar no controlo.',
      'reference-inattendue': () => 'Esta referência não é reconhecida: «RF…» ou 27 dígitos.',
      montant: () => 'O valor deve estar entre 0.01 e 999 999 999.99.',
      'champ-requis': (c) => `Campo obrigatório: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: ${d} caracteres no máximo.`,
      pays: (c) => `${c}: código de país de duas letras, por exemplo CH.`,
      caracteres: (c, d) => `${c}: caracteres não aceites pela norma (${d}).`,
      'message-trop-long': () => 'A mensagem não deve ultrapassar 140 caracteres.',
    },
    errorPdf: 'Este PDF não pode ser modificado. Se estiver protegido, desbloqueie-o primeiro com a ferramenta «Desbloquear PDF».',
    suffixe: 'fatura-qr',
  },
  hi: {
    modeLabel: 'आप क्या करना चाहते हैं?',
    modeOptions: [
      { value: 'nouvelle', label: 'QR-बिल बनाएँ' },
      { value: 'ajouter', label: 'इसे मेरे PDF बिल में जोड़ें' },
    ],
    dropLabel: 'अपना PDF बिल यहाँ छोड़ें',
    dropHint: 'भुगतान भाग अंत में एक पृष्ठ पर, या आख़िरी पृष्ठ के नीचे जोड़ा जाएगा।',
    creancierTitre: 'प्राप्तकर्ता (आप)',
    debiteurTitre: 'भुगतानकर्ता (वैकल्पिक)',
    debiteurHint: 'खाली छोड़ने पर, रसीद पर हाथ से भरने के लिए एक खाना बनता है।',
    champs: { nom: 'नाम या कंपनी का नाम', rue: 'सड़क', numero: 'नं.', npa: 'पिन कोड', localite: 'शहर', pays: 'देश' },
    iban: 'IBAN या QR-IBAN',
    ibanHint: 'स्विस या लिख्टेंश्टाइन खाता, 21 अक्षर, CH या LI से शुरू।',
    qrIbanNote: 'QR-IBAN पहचाना गया: 27 अंकों का QR संदर्भ अनिवार्य है।',
    montant: 'राशि',
    montantHint: 'वैकल्पिक: खाली छोड़ने पर भुगतानकर्ता उसे खुद लिखता है।',
    monnaie: 'मुद्रा',
    reference: 'संदर्भ',
    referenceHint: (qr) =>
      qr
        ? '27 अंकों का QR संदर्भ, या आपके बिल नंबर से बनाया गया।'
        : 'वैकल्पिक: लेनदार का संदर्भ “RF…”, या आपके बिल नंबर से बनाया गया।',
    numeroFacture: 'बिल नं.',
    generer: 'संदर्भ बनाएँ',
    message: 'भुगतानकर्ता के लिए संदेश',
    messageHint: 'वैकल्पिक, अधिकतम 140 अक्षर। जैसे “बिल 2026-114”।',
    memoriser: 'मेरा विवरण इस डिवाइस पर याद रखें',
    langueLabel: 'रसीद की भाषा',
    langueHint: 'स्विस मानक फ़्रेंच, जर्मन, इतालवी और अंग्रेज़ी की व्यवस्था करते हैं।',
    decoupeLabel: 'कटाई की रेखाएँ',
    decoupeHint: 'बिना छेद वाले कागज़ पर प्रिंट के लिए रेखाएँ और कैंची; PDF के रूप में भेजने के लिए निशान हटा दें।',
    dernierePageLabel: 'आख़िरी पृष्ठ के नीचे रखें',
    dernierePageHint: 'सिर्फ़ तभी जब आपके आख़िरी पृष्ठ के नीचे के 105 मिमी खाली हों: वहाँ जो कुछ है वह ढक जाएगा।',
    createButton: 'QR-बिल बनाएँ',
    busy: 'QR-बिल बन रहा है…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Swiss Payment Standards के अनुरूप भुगतान भाग, QR संदर्भ के साथ।'
        : type === 'SCOR'
          ? 'Swiss Payment Standards के अनुरूप भुगतान भाग, लेनदार संदर्भ के साथ।'
          : 'Swiss Payment Standards के अनुरूप भुगतान भाग, बिना संदर्भ के।',
    erreurs: {
      iban: () => 'IBAN मान्य नहीं है: 21 अक्षर (CH या LI) और जाँच अंक देखें।',
      'iban-qr-sans-qrr': () => 'QR-IBAN के साथ 27 अंकों का QR संदर्भ अनिवार्य है।',
      'qrr-sans-iban-qr': () => 'QR संदर्भ सिर्फ़ QR-IBAN के साथ इस्तेमाल होता है: “RF…” संदर्भ इस्तेमाल करें या कोई नहीं।',
      'reference-qr': () => 'QR संदर्भ में 27 अंक होने चाहिए, जिनमें सही जाँच अंक हो।',
      'reference-creancier': () => 'लेनदार संदर्भ “RF” से शुरू होना चाहिए और उसकी जाँच सही होनी चाहिए।',
      'reference-inattendue': () => 'यह संदर्भ पहचाना नहीं गया: “RF…” या 27 अंक।',
      montant: () => 'राशि 0.01 और 999 999 999.99 के बीच होनी चाहिए।',
      'champ-requis': (c) => `अनिवार्य फ़ील्ड: ${c}।`,
      'champ-trop-long': (c, d) => `${c}: अधिकतम ${d} अक्षर।`,
      pays: (c) => `${c}: दो अक्षरों का देश कोड, जैसे CH।`,
      caracteres: (c, d) => `${c}: मानक द्वारा अस्वीकृत अक्षर (${d})।`,
      'message-trop-long': () => 'संदेश 140 अक्षरों से ज़्यादा नहीं होना चाहिए।',
    },
    errorPdf: 'यह PDF बदली नहीं जा सकती। अगर वह सुरक्षित है, तो पहले उसे “PDF अनलॉक करें” टूल से अनलॉक करें।',
    suffixe: 'qr-bill',
  },
  ar: {
    modeLabel: 'ماذا تريد أن تفعل؟',
    modeOptions: [
      { value: 'nouvelle', label: 'إنشاء فاتورة QR' },
      { value: 'ajouter', label: 'إضافتها إلى فاتورتي بصيغة PDF' },
    ],
    dropLabel: 'أفلت فاتورتك بصيغة PDF',
    dropHint: 'يُضاف قسم الدفع على صفحة في النهاية، أو في أسفل الصفحة الأخيرة.',
    creancierTitre: 'المستفيد (أنت)',
    debiteurTitre: 'الدافع (اختياري)',
    debiteurHint: 'إذا تُرك فارغًا، يحمل الإيصال إطارًا يُملأ يدويًا.',
    champs: { nom: 'الاسم أو اسم الشركة', rue: 'الشارع', numero: 'الرقم', npa: 'الرمز البريدي', localite: 'البلدة', pays: 'البلد' },
    iban: 'IBAN أو QR-IBAN',
    ibanHint: 'حساب سويسري أو من ليختنشتاين، من 21 حرفًا، يبدأ بـ CH أو LI.',
    qrIbanNote: 'تم التعرف على QR-IBAN: مرجع QR المكوّن من 27 رقمًا إلزامي.',
    montant: 'المبلغ',
    montantHint: 'اختياري: إذا تُرك فارغًا، يكتبه الدافع بنفسه.',
    monnaie: 'العملة',
    reference: 'المرجع',
    referenceHint: (qr) =>
      qr
        ? 'مرجع QR من 27 رقمًا، أو يُولَّد من رقم فاتورتك.'
        : 'اختياري: مرجع الدائن «RF…»، أو يُولَّد من رقم فاتورتك.',
    numeroFacture: 'رقم الفاتورة',
    generer: 'توليد المرجع',
    message: 'رسالة إلى الدافع',
    messageHint: 'اختياري، بحد أقصى 140 حرفًا. مثلًا «فاتورة 2026-114».',
    memoriser: 'حفظ بياناتي على هذا الجهاز',
    langueLabel: 'لغة الإيصال',
    langueHint: 'تنص المعايير السويسرية على الفرنسية والألمانية والإيطالية والإنجليزية.',
    decoupeLabel: 'خطوط القص',
    decoupeHint: 'خطوط ومقصّات للطباعة على ورق غير مثقّب؛ ألغِ التحديد عند الإرسال بصيغة PDF.',
    dernierePageLabel: 'الوضع في أسفل الصفحة الأخيرة',
    dernierePageHint: 'فقط إذا كانت الـ 105 مم السفلية من صفحتك الأخيرة فارغة: فكل ما فيها سيُغطّى.',
    createButton: 'إنشاء فاتورة QR',
    busy: 'جارٍ إنشاء فاتورة QR…',
    bilan: (type) =>
      type === 'QRR'
        ? 'قسم دفع مطابق للمعايير السويسرية للمدفوعات (Swiss Payment Standards)، مع مرجع QR.'
        : type === 'SCOR'
          ? 'قسم دفع مطابق للمعايير السويسرية للمدفوعات (Swiss Payment Standards)، مع مرجع الدائن.'
          : 'قسم دفع مطابق للمعايير السويسرية للمدفوعات (Swiss Payment Standards)، بلا مرجع.',
    erreurs: {
      iban: () => 'رقم IBAN غير صالح: تحقق من الأحرف الـ 21 (CH أو LI) ورقم التحقق.',
      'iban-qr-sans-qrr': () => 'مع QR-IBAN، يكون مرجع QR المكوّن من 27 رقمًا إلزاميًا.',
      'qrr-sans-iban-qr': () => 'لا يُستخدم مرجع QR إلا مع QR-IBAN: استخدم مرجعًا «RF…» أو لا تستخدم أي مرجع.',
      'reference-qr': () => 'يجب أن يتكوّن مرجع QR من 27 رقمًا، ورقم التحقق فيه صحيح.',
      'reference-creancier': () => 'يجب أن يبدأ مرجع الدائن بـ «RF» وأن يكون التحقق منه صحيحًا.',
      'reference-inattendue': () => 'هذا المرجع غير معروف: «RF…» أو 27 رقمًا.',
      montant: () => 'يجب أن يقع المبلغ بين 0.01 و999 999 999.99.',
      'champ-requis': (c) => `حقل إلزامي: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: ${d} حرفًا كحد أقصى.`,
      pays: (c) => `${c}: رمز البلد من حرفين، مثل CH.`,
      caracteres: (c, d) => `${c}: أحرف غير مقبولة في المعيار (${d}).`,
      'message-trop-long': () => 'يجب ألا تتجاوز الرسالة 140 حرفًا.',
    },
    errorPdf: 'لا يمكن تعديل ملف PDF هذا. إذا كان محميًا، فأزل الحماية أولًا بأداة «إزالة كلمة مرور PDF».',
    suffixe: 'qr-bill',
  },
  th: {
    modeLabel: 'คุณต้องการทำอะไร',
    modeOptions: [
      { value: 'nouvelle', label: 'สร้าง QR-bill' },
      { value: 'ajouter', label: 'เพิ่มลงในใบแจ้งหนี้ PDF ของฉัน' },
    ],
    dropLabel: 'วางใบแจ้งหนี้ PDF ของคุณ',
    dropHint: 'ส่วนการชำระเงินจะถูกเพิ่มในหน้าท้ายเอกสาร หรือที่ด้านล่างของหน้าสุดท้าย',
    creancierTitre: 'ผู้รับเงิน (คุณ)',
    debiteurTitre: 'ผู้ชำระเงิน (ไม่บังคับ)',
    debiteurHint: 'หากเว้นว่างไว้ ใบสำคัญจะมีกรอบให้เขียนด้วยมือ',
    champs: { nom: 'ชื่อหรือชื่อนิติบุคคล', rue: 'ถนน', numero: 'เลขที่', npa: 'รหัสไปรษณีย์', localite: 'ท้องถิ่น', pays: 'ประเทศ' },
    iban: 'IBAN หรือ QR-IBAN',
    ibanHint: 'บัญชีสวิสหรือลิกเตนสไตน์ 21 ตัวอักษร ขึ้นต้นด้วย CH หรือ LI',
    qrIbanNote: 'ตรวจพบ QR-IBAN ต้องใช้เลขอ้างอิง QR 27 หลัก',
    montant: 'จำนวนเงิน',
    montantHint: 'ไม่บังคับ หากเว้นว่าง ผู้ชำระเงินจะกรอกเอง',
    monnaie: 'สกุลเงิน',
    reference: 'เลขอ้างอิง',
    referenceHint: (qr) =>
      qr
        ? 'เลขอ้างอิง QR 27 หลัก หรือสร้างจากเลขที่ใบแจ้งหนี้ของคุณ'
        : 'ไม่บังคับ เลขอ้างอิงเจ้าหนี้ “RF…” หรือสร้างจากเลขที่ใบแจ้งหนี้ของคุณ',
    numeroFacture: 'เลขที่ใบแจ้งหนี้',
    generer: 'สร้างเลขอ้างอิง',
    message: 'ข้อความถึงผู้ชำระเงิน',
    messageHint: 'ไม่บังคับ ไม่เกิน 140 ตัวอักษร เช่น “ใบแจ้งหนี้ 2026-114”',
    memoriser: 'จดจำข้อมูลติดต่อของฉันไว้บนอุปกรณ์นี้',
    langueLabel: 'ภาษาของใบสำคัญ',
    langueHint: 'มาตรฐานสวิสกำหนดให้ใช้ภาษาฝรั่งเศส เยอรมัน อิตาลี และอังกฤษ',
    decoupeLabel: 'เส้นตัด',
    decoupeHint: 'เส้นและกรรไกรสำหรับพิมพ์บนกระดาษที่ไม่มีรอยปรุ ยกเลิกการเลือกหากส่งเป็น PDF',
    dernierePageLabel: 'วางที่ด้านล่างของหน้าสุดท้าย',
    dernierePageHint: 'เฉพาะเมื่อพื้นที่ 105 มม. ด้านล่างของหน้าสุดท้ายว่าง เพราะสิ่งที่อยู่ตรงนั้นจะถูกบัง',
    createButton: 'สร้าง QR-bill',
    busy: 'กำลังสร้าง QR-bill…',
    bilan: (type) =>
      type === 'QRR'
        ? 'ส่วนการชำระเงินสอดคล้องกับ Swiss Payment Standards พร้อมเลขอ้างอิง QR'
        : type === 'SCOR'
          ? 'ส่วนการชำระเงินสอดคล้องกับ Swiss Payment Standards พร้อมเลขอ้างอิงเจ้าหนี้'
          : 'ส่วนการชำระเงินสอดคล้องกับ Swiss Payment Standards โดยไม่มีเลขอ้างอิง',
    erreurs: {
      iban: () => 'IBAN ไม่ถูกต้อง โปรดตรวจสอบ 21 ตัวอักษร (CH หรือ LI) และหลักตรวจสอบ',
      'iban-qr-sans-qrr': () => 'เมื่อใช้ QR-IBAN ต้องมีเลขอ้างอิง QR 27 หลัก',
      'qrr-sans-iban-qr': () => 'เลขอ้างอิง QR ใช้ได้กับ QR-IBAN เท่านั้น โปรดใช้เลขอ้างอิง “RF…” หรือไม่ใช้เลขอ้างอิง',
      'reference-qr': () => 'เลขอ้างอิง QR ต้องมี 27 หลัก รวมหลักตรวจสอบที่ถูกต้อง',
      'reference-creancier': () => 'เลขอ้างอิงเจ้าหนี้ต้องขึ้นต้นด้วย “RF” และหลักตรวจสอบต้องถูกต้อง',
      'reference-inattendue': () => 'ไม่รู้จักเลขอ้างอิงนี้ ต้องเป็น “RF…” หรือ 27 หลัก',
      montant: () => 'จำนวนเงินต้องอยู่ระหว่าง 0.01 ถึง 999 999 999.99',
      'champ-requis': (c) => `ต้องกรอกช่อง: ${c}`,
      'champ-trop-long': (c, d) => `${c}: ไม่เกิน ${d} ตัวอักษร`,
      pays: (c) => `${c}: รหัสประเทศสองตัวอักษร เช่น CH`,
      caracteres: (c, d) => `${c}: มีอักขระที่มาตรฐานไม่รับ (${d})`,
      'message-trop-long': () => 'ข้อความต้องไม่เกิน 140 ตัวอักษร',
    },
    errorPdf: 'แก้ไข PDF นี้ไม่ได้ หากถูกป้องกันไว้ โปรดปลดล็อกก่อนด้วยเครื่องมือ “ปลดล็อก PDF”',
    suffixe: 'qr-facture',
  },
  ja: {
    modeLabel: '何をしますか？',
    modeOptions: [
      { value: 'nouvelle', label: 'QR請求書を作成' },
      { value: 'ajouter', label: 'お手持ちのPDF請求書に追加' },
    ],
    dropLabel: 'PDFの請求書をドロップ',
    dropHint: '支払部は、末尾に1ページ追加するか、最後のページの下部に配置されます。',
    creancierTitre: '受取人（ご自身）',
    debiteurTitre: '支払人（任意）',
    debiteurHint: '空欄の場合、受領証には、手書きで記入する枠が表示されます。',
    champs: { nom: '氏名または商号', rue: '通り', numero: '番地', npa: '郵便番号', localite: '市区町村', pays: '国' },
    iban: 'IBANまたはQR-IBAN',
    ibanHint: 'スイスまたはリヒテンシュタインの口座で、21文字、CHまたはLIで始まります。',
    qrIbanNote: 'QR-IBANを認識しました。27桁のQR参照番号が必須です。',
    montant: '金額',
    montantHint: '任意です。空欄の場合は、支払人が記入します。',
    monnaie: '通貨',
    reference: '参照番号',
    referenceHint: (qr) =>
      qr
        ? '27桁のQR参照番号、または請求書番号から生成します。'
        : '任意：「RF…」の債権者参照番号、または請求書番号から生成します。',
    numeroFacture: '請求書番号',
    generer: '参照番号を生成',
    message: '支払人へのメッセージ',
    messageHint: '任意で、最大140文字です。たとえば「請求書 2026-114」。',
    memoriser: 'このデバイスに、入力内容を保存する',
    langueLabel: '受領証の言語',
    langueHint: 'スイスの規格では、フランス語、ドイツ語、イタリア語、英語が定められています。',
    decoupeLabel: '切り取り線',
    decoupeHint: '穴あけのない用紙に印刷するための線とはさみのマークです。PDFで送る場合は、チェックを外してください。',
    dernierePageLabel: '最後のページの下部に配置',
    dernierePageHint: '最後のページの下の105 mmが空いている場合に限ります。そこにあるものは、覆われてしまいます。',
    createButton: 'QR請求書を作成',
    busy: 'QR請求書を作成しています…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Swiss Payment Standardsに準拠した支払部です（QR参照番号付き）。'
        : type === 'SCOR'
          ? 'Swiss Payment Standardsに準拠した支払部です（債権者参照番号付き）。'
          : 'Swiss Payment Standardsに準拠した支払部です（参照番号なし）。',
    erreurs: {
      iban: () => 'IBANが無効です。21文字（CHまたはLI）とチェックディジットをご確認ください。',
      'iban-qr-sans-qrr': () => 'QR-IBANには、27桁のQR参照番号が必須です。',
      'qrr-sans-iban-qr': () => 'QR参照番号は、QR-IBANでのみ使います。「RF…」の参照番号を使うか、参照番号なしにしてください。',
      'reference-qr': () => 'QR参照番号は、正しいチェックディジットを備えた27桁でなければなりません。',
      'reference-creancier': () => '債権者参照番号は「RF」で始まり、検証に通る必要があります。',
      'reference-inattendue': () => 'この参照番号は認識されません。「RF…」または27桁です。',
      montant: () => '金額は、0.01〜999,999,999.99の範囲で入力してください。',
      'champ-requis': (c) => `必須項目：${c}。`,
      'champ-trop-long': (c, d) => `${c}：最大${d}文字です。`,
      pays: (c) => `${c}：2文字の国コードで入力してください。たとえばCHです。`,
      caracteres: (c, d) => `${c}：規格で認められていない文字が含まれています（${d}）。`,
      'message-trop-long': () => 'メッセージは、140文字を超えないようにしてください。',
    },
    errorPdf: 'このPDFは変更できません。保護されている場合は、先に「PDFのロックを解除」ツールで解除してください。',
    suffixe: 'qr-bill',
  },
  uk: {
    modeLabel: 'Що Ви хочете зробити?',
    modeOptions: [
      { value: 'nouvelle', label: 'Створити QR-рахунок' },
      { value: 'ajouter', label: 'Додати його до мого PDF-рахунку' },
    ],
    dropLabel: 'Перетягніть Ваш PDF-рахунок',
    dropHint: 'Платіжна частина додається на сторінці в кінці або внизу останньої сторінки.',
    creancierTitre: 'Одержувач (Ви)',
    debiteurTitre: 'Платник (необовʼязково)',
    debiteurHint: 'Якщо залишити порожнім, на квитанції буде рамка для заповнення від руки.',
    champs: { nom: 'Імʼя або назва', rue: 'Вулиця', numero: '№', npa: 'Поштовий індекс', localite: 'Населений пункт', pays: 'Країна' },
    iban: 'IBAN або QR-IBAN',
    ibanHint: 'Рахунок у Швейцарії чи Ліхтенштейні, 21 символ, починається з CH або LI.',
    qrIbanNote: 'QR-IBAN розпізнано: обовʼязковий 27-значний QR-референс.',
    montant: 'Сума',
    montantHint: 'Необовʼязково: якщо залишити порожнім, платник вписує її сам.',
    monnaie: 'Валюта',
    reference: 'Референс',
    referenceHint: (qr) =>
      qr
        ? '27-значний QR-референс або створений із номера Вашого рахунку.'
        : 'Необовʼязково: референс кредитора «RF…» або створений із номера Вашого рахунку.',
    numeroFacture: '№ рахунку',
    generer: 'Створити референс',
    message: 'Повідомлення платникові',
    messageHint: 'Необовʼязково, щонайбільше 140 символів. Наприклад, «Рахунок 2026-114».',
    memoriser: 'Зберегти мої дані на цьому пристрої',
    langueLabel: 'Мова квитанції',
    langueHint: 'Швейцарські стандарти передбачають французьку, німецьку, італійську та англійську.',
    decoupeLabel: 'Лінії розрізання',
    decoupeHint: 'Лінії й ножиці для друку на неперфорованому папері; зніміть позначку для надсилання у PDF.',
    dernierePageLabel: 'Розмістити внизу останньої сторінки',
    dernierePageHint: 'Лише якщо нижні 105 мм останньої сторінки порожні: усе, що там є, буде закрито.',
    createButton: 'Створити QR-рахунок',
    busy: 'Створення QR-рахунку…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Платіжна частина відповідно до Swiss Payment Standards, із QR-референсом.'
        : type === 'SCOR'
          ? 'Платіжна частина відповідно до Swiss Payment Standards, із референсом кредитора.'
          : 'Платіжна частина відповідно до Swiss Payment Standards, без референсу.',
    erreurs: {
      iban: () => 'IBAN недійсний: перевірте 21 символ (CH або LI) і контрольні цифри.',
      'iban-qr-sans-qrr': () => 'З QR-IBAN обовʼязковий 27-значний QR-референс.',
      'qrr-sans-iban-qr': () => 'QR-референс використовується лише з QR-IBAN: скористайтеся референсом «RF…» або жодним.',
      'reference-qr': () => 'QR-референс має містити 27 цифр із правильною контрольною цифрою.',
      'reference-creancier': () => 'Референс кредитора має починатися з «RF» і пройти перевірку.',
      'reference-inattendue': () => 'Цей референс не розпізнано: «RF…» або 27 цифр.',
      montant: () => 'Сума має бути від 0.01 до 999 999 999.99.',
      'champ-requis': (c) => `Обовʼязкове поле: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: щонайбільше ${d} символів.`,
      pays: (c) => `${c}: двобуквений код країни, наприклад CH.`,
      caracteres: (c, d) => `${c}: символи, не прийняті стандартом (${d}).`,
      'message-trop-long': () => 'Повідомлення не повинно перевищувати 140 символів.',
    },
    errorPdf: 'Цей PDF не можна змінити. Якщо його захищено, спершу зніміть захист інструментом «Зняти пароль із PDF».',
    suffixe: 'shveitsarskyi-qr-rakhunok',
  },
  ko: {
    modeLabel: '무엇을 하시겠습니까?',
    modeOptions: [
      { value: 'nouvelle', label: 'QR 청구서 만들기' },
      { value: 'ajouter', label: '내 PDF 청구서에 추가하기' },
    ],
    dropLabel: 'PDF 청구서를 놓으세요',
    dropHint: '결제 부분은 끝에 새 페이지로 추가되거나 마지막 페이지의 하단에 들어갑니다.',
    creancierTitre: '수취인(본인)',
    debiteurTitre: '납부자(선택 사항)',
    debiteurHint: '비워 두면 영수증에 손으로 적을 수 있는 칸이 표시됩니다.',
    champs: { nom: '이름 또는 상호', rue: '도로명', numero: '번호', npa: '우편번호', localite: '지역', pays: '국가' },
    iban: 'IBAN 또는 QR-IBAN',
    ibanHint: '스위스 또는 리히텐슈타인 계좌이며, CH 또는 LI로 시작하는 21자입니다.',
    qrIbanNote: 'QR-IBAN이 인식되었습니다. 27자리 QR 참조번호가 필수입니다.',
    montant: '금액',
    montantHint: '선택 사항입니다. 비워 두면 납부자가 직접 적습니다.',
    monnaie: '통화',
    reference: '참조번호',
    referenceHint: (qr) =>
      qr
        ? '27자리 QR 참조번호이거나, 청구서 번호로부터 생성됩니다.'
        : '선택 사항입니다. 채권자 참조번호 「RF…」이거나, 청구서 번호로부터 생성됩니다.',
    numeroFacture: '청구서 번호',
    generer: '참조번호 생성',
    message: '납부자에게 보내는 메시지',
    messageHint: '선택 사항이며 최대 140자입니다. 예: 「청구서 2026-114」.',
    memoriser: '내 정보를 이 기기에 저장',
    langueLabel: '영수증 언어',
    langueHint: '스위스 표준은 프랑스어, 독일어, 이탈리아어, 영어를 규정합니다.',
    decoupeLabel: '절취선',
    decoupeHint: '천공되지 않은 용지에 인쇄할 때 쓰는 선과 가위 표시입니다. PDF로 보낼 때는 선택을 해제하세요.',
    dernierePageLabel: '마지막 페이지 하단에 넣기',
    dernierePageHint: '마지막 페이지의 아래쪽 105 mm가 비어 있을 때만 가능합니다. 그 자리에 있는 내용은 가려지게 됩니다.',
    createButton: 'QR 청구서 만들기',
    busy: 'QR 청구서를 만드는 중…',
    bilan: (type) =>
      type === 'QRR'
        ? 'QR 참조번호가 있는, Swiss Payment Standards를 준수하는 결제 부분입니다.'
        : type === 'SCOR'
          ? '채권자 참조번호가 있는, Swiss Payment Standards를 준수하는 결제 부분입니다.'
          : '참조번호가 없는, Swiss Payment Standards를 준수하는 결제 부분입니다.',
    erreurs: {
      iban: () => 'IBAN이 올바르지 않습니다. 21자(CH 또는 LI)와 검증 숫자를 확인해 주세요.',
      'iban-qr-sans-qrr': () => 'QR-IBAN을 사용하면 27자리 QR 참조번호가 필수입니다.',
      'qrr-sans-iban-qr': () => 'QR 참조번호는 QR-IBAN과 함께만 사용합니다. 「RF…」 참조번호를 사용하거나 참조번호를 쓰지 마세요.',
      'reference-qr': () => 'QR 참조번호는 올바른 검증 숫자를 가진 27자리여야 합니다.',
      'reference-creancier': () => '채권자 참조번호는 「RF」로 시작해야 하며 검증을 통과해야 합니다.',
      'reference-inattendue': () => '인식할 수 없는 참조번호입니다. 「RF…」 또는 27자리여야 합니다.',
      montant: () => '금액은 0.01에서 999 999 999.99 사이여야 합니다.',
      'champ-requis': (c) => `필수 입력란입니다: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: 최대 ${d}자입니다.`,
      pays: (c) => `${c}: 두 글자 국가 코드여야 합니다. 예: CH.`,
      caracteres: (c, d) => `${c}: 표준에서 허용하지 않는 문자가 있습니다(${d}).`,
      'message-trop-long': () => '메시지는 140자를 넘을 수 없습니다.',
    },
    errorPdf: '이 PDF는 수정할 수 없습니다. 보호되어 있다면 먼저 「PDF 잠금 해제」 도구로 잠금을 해제해 주세요.',
    suffixe: 'qr-bill',
  },
  ru: {
    modeLabel: 'Что вы хотите сделать?',
    modeOptions: [
      { value: 'nouvelle', label: 'Создать QR-счёт' },
      { value: 'ajouter', label: 'Добавить его к моему PDF-счёту' },
    ],
    dropLabel: 'Перетащите сюда ваш PDF-счёт',
    dropHint: 'Платёжная часть будет добавлена на отдельную страницу в конце или внизу последней страницы.',
    creancierTitre: 'Получатель платежа (вы)',
    debiteurTitre: 'Плательщик (необязательно)',
    debiteurHint: 'Если оставить пустым, на квитанции будет рамка для заполнения от руки.',
    champs: { nom: 'Имя или наименование', rue: 'Улица', numero: 'Дом', npa: 'Индекс (NPA)', localite: 'Населённый пункт', pays: 'Страна' },
    iban: 'IBAN или QR-IBAN',
    ibanHint: 'Счёт в Швейцарии или Лихтенштейне, 21 символ, начинается с CH или LI.',
    qrIbanNote: 'QR-IBAN распознан: обязательна QR-референс из 27 цифр.',
    montant: 'Сумма',
    montantHint: 'Необязательно: если оставить пустым, плательщик впишет её сам.',
    monnaie: 'Валюта',
    reference: 'Референс',
    referenceHint: (qr) =>
      qr
        ? 'QR-референс из 27 цифр или созданный из номера вашего счёта.'
        : 'Необязательно: референс кредитора «RF…» или созданный из номера вашего счёта.',
    numeroFacture: 'Номер счёта',
    generer: 'Создать референс',
    message: 'Сообщение плательщику',
    messageHint: 'Необязательно, не более 140 символов. Например, «Счёт 2026-114».',
    memoriser: 'Запомнить мои данные на этом устройстве',
    langueLabel: 'Язык квитанции',
    langueHint: 'Швейцарские стандарты предусматривают французский, немецкий, итальянский и английский языки.',
    decoupeLabel: 'Линии отреза',
    decoupeHint: 'Линии и ножницы для печати на неперфорированной бумаге; снимите отметку для отправки в PDF.',
    dernierePageLabel: 'Разместить внизу последней страницы',
    dernierePageHint: 'Только если нижние 105 мм вашей последней страницы пусты: то, что там находится, будет закрыто.',
    createButton: 'Создать QR-счёт',
    busy: 'Создание QR-счёта…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Платёжная часть в соответствии со Swiss Payment Standards, с QR-референсом.'
        : type === 'SCOR'
          ? 'Платёжная часть в соответствии со Swiss Payment Standards, с референсом кредитора.'
          : 'Платёжная часть в соответствии со Swiss Payment Standards, без референса.',
    erreurs: {
      iban: () => 'IBAN недействителен: проверьте 21 символ (CH или LI) и контрольную цифру.',
      'iban-qr-sans-qrr': () => 'При использовании QR-IBAN обязателен QR-референс из 27 цифр.',
      'qrr-sans-iban-qr': () => 'QR-референс используется только с QR-IBAN: используйте референс «RF…» или не указывайте его вовсе.',
      'reference-qr': () => 'QR-референс должен состоять из 27 цифр, включая верную контрольную цифру.',
      'reference-creancier': () => 'Референс кредитора должен начинаться с «RF», а его контрольная проверка должна быть верной.',
      'reference-inattendue': () => 'Этот референс не распознан: «RF…» или 27 цифр.',
      montant: () => 'Сумма должна быть от 0.01 до 999 999 999.99.',
      'champ-requis': (c) => `Обязательное поле: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: не более ${d} символов.`,
      pays: (c) => `${c}: код страны из двух букв, например CH.`,
      caracteres: (c, d) => `${c}: символы, не допускаемые стандартом (${d}).`,
      'message-trop-long': () => 'Сообщение не должно превышать 140 символов.',
    },
    errorPdf: 'Этот PDF нельзя изменить. Если он защищён, сначала снимите защиту инструментом «Снять пароль с PDF».',
    suffixe: 'qr-schet',
  },
  zh: {
    modeLabel: '您想做什么？',
    modeOptions: [
      { value: 'nouvelle', label: '创建 QR 账单' },
      { value: 'ajouter', label: '添加到我的 PDF 账单' },
    ],
    dropLabel: '请放入您的 PDF 账单',
    dropHint: '付款部分会添加在末尾的一页上，或添加在最后一页的底部。',
    creancierTitre: '收款人（您）',
    debiteurTitre: '付款人（可选）',
    debiteurHint: '留空时，收据联上会留出一个可手写填写的框。',
    champs: { nom: '姓名或公司名称', rue: '街道', numero: '门牌号', npa: '邮政编码', localite: '城市', pays: '国家' },
    iban: 'IBAN 或 QR-IBAN',
    ibanHint: '瑞士或列支敦士登的账户，共 21 个字符，以 CH 或 LI 开头。',
    qrIbanNote: '已识别为 QR-IBAN：必须填写 27 位数字的 QR 参考号。',
    montant: '金额',
    montantHint: '可选：留空时，由付款人自行填写。',
    monnaie: '币种',
    reference: '参考号',
    referenceHint: (qr) =>
      qr
        ? '27 位数字的 QR 参考号，或根据您的账单编号生成。'
        : '可选：收款人参考号“RF…”，或根据您的账单编号生成。',
    numeroFacture: '账单编号',
    generer: '生成参考号',
    message: '给付款人的留言',
    messageHint: '可选，最多 140 个字符。例如“账单 2026-114”。',
    memoriser: '在此设备上记住我的联系信息',
    langueLabel: '收据联的语言',
    langueHint: '瑞士标准规定的语言为法语、德语、意大利语和英语。',
    decoupeLabel: '裁切线',
    decoupeHint: '用于在无穿孔的纸上打印的细线和剪刀标记；如果以 PDF 形式发送，请取消勾选。',
    dernierePageLabel: '放在最后一页的底部',
    dernierePageHint: '仅当最后一页底部的 105 mm 为空白时才可使用：那里原有的内容会被覆盖。',
    createButton: '创建 QR 账单',
    busy: '正在创建 QR 账单…',
    bilan: (type) =>
      type === 'QRR'
        ? '付款部分符合 Swiss Payment Standards，带有 QR 参考号。'
        : type === 'SCOR'
          ? '付款部分符合 Swiss Payment Standards，带有收款人参考号。'
          : '付款部分符合 Swiss Payment Standards，不带参考号。',
    erreurs: {
      iban: () => 'IBAN 无效：请检查 21 个字符（CH 或 LI）以及校验位。',
      'iban-qr-sans-qrr': () => '使用 QR-IBAN 时，必须填写 27 位数字的 QR 参考号。',
      'qrr-sans-iban-qr': () => 'QR 参考号只能与 QR-IBAN 搭配使用：请使用“RF…”参考号，或不填参考号。',
      'reference-qr': () => 'QR 参考号必须为 27 位数字，且校验位正确。',
      'reference-creancier': () => '收款人参考号必须以“RF”开头，且校验位必须正确。',
      'reference-inattendue': () => '无法识别此参考号：应为“RF…”或 27 位数字。',
      montant: () => '金额必须在 0.01 到 999 999 999.99 之间。',
      'champ-requis': (c) => `必填字段：${c}。`,
      'champ-trop-long': (c, d) => `${c}：最多 ${d} 个字符。`,
      pays: (c) => `${c}：两个字母的国家代码，例如 CH。`,
      caracteres: (c, d) => `${c}：包含标准不接受的字符（${d}）。`,
      'message-trop-long': () => '留言不得超过 140 个字符。',
    },
    errorPdf: '无法修改此 PDF。如果它受到保护，请先用“解除 PDF 密码”工具将其解除。',
    suffixe: 'qr-facture',
  },
  pl: {
    modeLabel: 'Co chcesz zrobić?',
    modeOptions: [
      { value: 'nouvelle', label: 'Utworzyć fakturę QR' },
      { value: 'ajouter', label: 'Dodać ją do mojej faktury PDF' },
    ],
    dropLabel: 'Upuść swoją fakturę PDF',
    dropHint: 'Sekcja płatności zostaje dodana na osobnej stronie na końcu albo w stopce ostatniej strony.',
    creancierTitre: 'Odbiorca (Ty)',
    debiteurTitre: 'Płatnik (opcjonalnie)',
    debiteurHint: 'Pozostawione puste, potwierdzenie pokazuje ramkę do wypełnienia ręcznie.',
    champs: { nom: 'Imię i nazwisko lub nazwa firmy', rue: 'Ulica', numero: 'Nr', npa: 'Kod pocztowy', localite: 'Miejscowość', pays: 'Kraj' },
    iban: 'IBAN lub QR-IBAN',
    ibanHint: 'Konto szwajcarskie lub liechtensteińskie, 21 znaków, zaczynające się od CH lub LI.',
    qrIbanNote: 'Rozpoznano QR-IBAN: wymagany jest 27-cyfrowy numer referencyjny QR.',
    montant: 'Kwota',
    montantHint: 'Opcjonalnie: pozostawione puste, wpisuje ją płatnik.',
    monnaie: 'Waluta',
    reference: 'Numer referencyjny',
    referenceHint: (qr) =>
      qr
        ? '27-cyfrowy numer referencyjny QR, wygenerowany na podstawie numeru Twojej faktury.'
        : 'Opcjonalnie: numer referencyjny wierzyciela „RF…”, wygenerowany na podstawie numeru Twojej faktury.',
    numeroFacture: 'Numer faktury',
    generer: 'Wygeneruj numer referencyjny',
    message: 'Wiadomość do płatnika',
    messageHint: 'Opcjonalnie, maksymalnie 140 znaków. Na przykład „Faktura 2026-114”.',
    memoriser: 'Zapisz moje dane na tym urządzeniu',
    langueLabel: 'Język potwierdzenia',
    langueHint: 'Szwajcarskie normy przewidują francuski, niemiecki, włoski i angielski.',
    decoupeLabel: 'Linie cięcia',
    decoupeHint: 'Linie i ikona nożyczek do druku na nieperforowanym papierze; odznacz, aby wysłać w PDF.',
    dernierePageLabel: 'Umieść w stopce ostatniej strony',
    dernierePageHint: 'Tylko jeśli dolne 105 mm ostatniej strony jest puste: to, co tam się znajduje, zostałoby zakryte.',
    createButton: 'Utwórz fakturę QR',
    busy: 'Tworzenie faktury QR…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Sekcja płatności zgodna ze Swiss Payment Standards, z numerem referencyjnym QR.'
        : type === 'SCOR'
          ? 'Sekcja płatności zgodna ze Swiss Payment Standards, z numerem referencyjnym wierzyciela.'
          : 'Sekcja płatności zgodna ze Swiss Payment Standards, bez numeru referencyjnego.',
    erreurs: {
      iban: () => 'IBAN jest nieprawidłowy: sprawdź 21 znaków (CH lub LI) oraz cyfry kontrolne.',
      'iban-qr-sans-qrr': () => 'Przy QR-IBAN wymagany jest 27-cyfrowy numer referencyjny QR.',
      'qrr-sans-iban-qr': () => 'Numer referencyjny QR używany jest tylko z QR-IBAN: użyj numeru „RF…” albo żadnego.',
      'reference-qr': () => 'Numer referencyjny QR musi mieć 27 cyfr z prawidłową cyfrą kontrolną.',
      'reference-creancier': () => 'Numer referencyjny wierzyciela musi zaczynać się od „RF” i przejść kontrolę.',
      'reference-inattendue': () => 'Ten numer referencyjny nie jest rozpoznawany: „RF…” albo 27 cyfr.',
      montant: () => 'Kwota musi mieścić się między 0.01 a 999 999 999.99.',
      'champ-requis': (c) => `Pole wymagane: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: maksymalnie ${d} znaków.`,
      pays: (c) => `${c}: dwuliterowy kod kraju, na przykład CH.`,
      caracteres: (c, d) => `${c}: znaki niedozwolone przez normę (${d}).`,
      'message-trop-long': () => 'Wiadomość nie może przekraczać 140 znaków.',
    },
    errorPdf: 'Tego pliku PDF nie można zmienić. Jeśli jest zabezpieczony, najpierw odblokuj go narzędziem „Odblokuj plik PDF”.',
    suffixe: 'faktura-qr',
  },
  tr: {
    modeLabel: 'Ne yapmak istiyorsunuz?',
    modeOptions: [
      { value: 'nouvelle', label: 'QR fatura oluştur' },
      { value: 'ajouter', label: 'PDF faturama ekle' },
    ],
    dropLabel: 'PDF faturanızı bırakın',
    dropHint: 'Ödeme bölümü sonda ayrı bir sayfaya veya son sayfanın alt kısmına eklenir.',
    creancierTitre: 'Alacaklı (siz)',
    debiteurTitre: 'Borçlu (isteğe bağlı)',
    debiteurHint: 'Boş bırakılırsa, makbuz elle doldurulacak bir alan gösterir.',
    champs: { nom: 'Ad veya unvan', rue: 'Cadde', numero: 'No.', npa: 'Posta kodu', localite: 'Şehir', pays: 'Ülke' },
    iban: 'IBAN veya QR-IBAN',
    ibanHint: 'CH veya LI ile başlayan, 21 karakterlik bir İsviçre veya Lihtenştayn hesabı.',
    qrIbanNote: 'QR-IBAN tanındı: 27 haneli bir QR referansı zorunludur.',
    montant: 'Tutar',
    montantHint: 'İsteğe bağlı: boş bırakılırsa, borçlu bunu yazar.',
    monnaie: 'Para birimi',
    reference: 'Referans',
    referenceHint: (qr) =>
      qr
        ? '27 haneli QR referansı, ya da fatura numaranızdan oluşturulan referans.'
        : 'İsteğe bağlı: «RF…» alacaklı referansı, ya da fatura numaranızdan oluşturulan referans.',
    numeroFacture: 'Fatura no.',
    generer: 'Referansı oluştur',
    message: 'Borçluya mesaj',
    messageHint: 'İsteğe bağlı, en fazla 140 karakter. Örneğin «Fatura 2026-114».',
    memoriser: 'Verilerimi bu cihazda sakla',
    langueLabel: 'Makbuzun dili',
    langueHint: 'İsviçre standartları Fransızca, Almanca, İtalyanca ve İngilizceyi öngörür.',
    decoupeLabel: 'Kesim çizgileri',
    decoupeHint: 'Delikli olmayan kağıda yazdırmak için çizgiler ve makas simgesi; PDF olarak göndermek için işareti kaldırın.',
    dernierePageLabel: 'Son sayfanın altına yerleştir',
    dernierePageHint: 'Yalnızca son sayfanın alt 105 mm’si boşsa: orada bulunan her şey kapatılır.',
    createButton: 'QR faturayı oluştur',
    busy: 'QR fatura oluşturuluyor…',
    bilan: (type) =>
      type === 'QRR'
        ? 'QR referanslı, İsviçre Ödeme Standartlarına uygun ödeme bölümü.'
        : type === 'SCOR'
          ? 'Alacaklı referanslı, İsviçre Ödeme Standartlarına uygun ödeme bölümü.'
          : 'Referanssız, İsviçre Ödeme Standartlarına uygun ödeme bölümü.',
    erreurs: {
      iban: () => 'IBAN geçerli değil: 21 karakteri (CH veya LI) ve kontrol rakamlarını kontrol edin.',
      'iban-qr-sans-qrr': () => 'Bir QR-IBAN ile 27 haneli bir QR referansı zorunludur.',
      'qrr-sans-iban-qr': () => 'QR referansı yalnızca bir QR-IBAN ile kullanılır: bir «RF…» referansı veya hiçbirini kullanın.',
      'reference-qr': () => 'QR referansı, doğru bir kontrol rakamıyla birlikte 27 hane olmalıdır.',
      'reference-creancier': () => 'Alacaklı referansı «RF» ile başlamalı ve kontrolden geçmelidir.',
      'reference-inattendue': () => 'Bu referans tanınmıyor: «RF…» veya 27 hane.',
      montant: () => 'Tutar 0.01 ile 999 999 999.99 arasında olmalıdır.',
      'champ-requis': (c) => `Zorunlu alan: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: en fazla ${d} karakter.`,
      pays: (c) => `${c}: iki harfli ülke kodu, örneğin CH.`,
      caracteres: (c, d) => `${c}: standart tarafından kabul edilmeyen karakterler (${d}).`,
      'message-trop-long': () => 'Mesaj 140 karakteri aşmamalıdır.',
    },
    errorPdf: 'Bu PDF değiştirilemiyor. Korumalıysa, önce «PDF kilidini aç» aracıyla kilidini açın.',
    suffixe: 'qr-fatura',
  },
  id: {
    modeLabel: 'Apa yang ingin Anda lakukan?',
    modeOptions: [
      { value: 'nouvelle', label: 'Buat tagihan QR' },
      { value: 'ajouter', label: 'Tambahkan ke faktur PDF saya' },
    ],
    dropLabel: 'Letakkan faktur PDF Anda',
    dropHint: 'Bagian pembayaran ditambahkan pada halaman di akhir, atau di bagian bawah halaman terakhir.',
    creancierTitre: 'Penerima (Anda)',
    debiteurTitre: 'Pembayar (opsional)',
    debiteurHint: 'Jika dibiarkan kosong, bukti pembayaran menampilkan kolom untuk diisi tangan.',
    champs: { nom: 'Nama atau nama usaha', rue: 'Jalan', numero: 'No.', npa: 'Kode pos', localite: 'Kota', pays: 'Negara' },
    iban: 'IBAN atau QR-IBAN',
    ibanHint: 'Rekening Swiss atau Liechtenstein, 21 karakter, diawali CH atau LI.',
    qrIbanNote: 'QR-IBAN dikenali: referensi QR 27 digit wajib diisi.',
    montant: 'Jumlah',
    montantHint: 'Opsional: jika dibiarkan kosong, pembayar akan menuliskannya.',
    monnaie: 'Mata uang',
    reference: 'Referensi',
    referenceHint: (qr) =>
      qr
        ? 'Referensi QR 27 digit, atau dibuat dari nomor faktur Anda.'
        : 'Opsional: referensi kreditor «RF…», atau dibuat dari nomor faktur Anda.',
    numeroFacture: 'No. faktur',
    generer: 'Buat referensi',
    message: 'Pesan untuk pembayar',
    messageHint: 'Opsional, maksimal 140 karakter. Misalnya «Faktur 2026-114».',
    memoriser: 'Simpan data saya di perangkat ini',
    langueLabel: 'Bahasa bukti pembayaran',
    langueHint: 'Standar Swiss mencakup bahasa Prancis, Jerman, Italia, dan Inggris.',
    decoupeLabel: 'Garis potong',
    decoupeHint: 'Garis dan gunting untuk dicetak di kertas tanpa perforasi; batalkan centang untuk mengirim dalam PDF.',
    dernierePageLabel: 'Tempatkan di bagian bawah halaman terakhir',
    dernierePageHint: 'Hanya jika 105 mm bagian bawah halaman terakhir kosong: apa pun yang ada di sana akan tertutup.',
    createButton: 'Buat tagihan QR',
    busy: 'Membuat tagihan QR…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Bagian pembayaran sesuai Swiss Payment Standards, dengan referensi QR.'
        : type === 'SCOR'
          ? 'Bagian pembayaran sesuai Swiss Payment Standards, dengan referensi kreditor.'
          : 'Bagian pembayaran sesuai Swiss Payment Standards, tanpa referensi.',
    erreurs: {
      iban: () => 'IBAN tidak valid: periksa 21 karakternya (CH atau LI) dan digit kontrolnya.',
      'iban-qr-sans-qrr': () => 'Dengan QR-IBAN, referensi QR 27 digit wajib diisi.',
      'qrr-sans-iban-qr': () => 'Referensi QR hanya digunakan dengan QR-IBAN: gunakan referensi «RF…» atau tidak sama sekali.',
      'reference-qr': () => 'Referensi QR harus terdiri dari 27 digit dengan digit kontrol yang benar.',
      'reference-creancier': () => 'Referensi kreditor harus dimulai dengan «RF» dan lolos pemeriksaan.',
      'reference-inattendue': () => 'Referensi ini tidak dikenali: «RF…» atau 27 digit.',
      montant: () => 'Jumlah harus antara 0.01 dan 999 999 999.99.',
      'champ-requis': (c) => `Kolom wajib diisi: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: maksimal ${d} karakter.`,
      pays: (c) => `${c}: kode negara dua huruf, misalnya CH.`,
      caracteres: (c, d) => `${c}: karakter tidak diterima oleh standar (${d}).`,
      'message-trop-long': () => 'Pesan tidak boleh melebihi 140 karakter.',
    },
    errorPdf: 'PDF ini tidak dapat diubah. Jika dilindungi, buka kuncinya terlebih dahulu dengan alat «Buka Kunci PDF».',
    suffixe: 'tagihan-qr',
  },
  nl: {
    modeLabel: 'Wat wilt u doen?',
    modeOptions: [
      { value: 'nouvelle', label: 'Een QR-factuur maken' },
      { value: 'ajouter', label: 'Toevoegen aan mijn PDF-factuur' },
    ],
    dropLabel: 'Sleep hier uw PDF-factuur naartoe',
    dropHint: 'Het betalingsgedeelte wordt toegevoegd op een pagina aan het einde, of onderaan de laatste pagina.',
    creancierTitre: 'Begunstigde (u)',
    debiteurTitre: 'Betaler (optioneel)',
    debiteurHint: 'Leeg gelaten, toont het betalingsbewijs een kader om met de hand in te vullen.',
    champs: { nom: 'Naam of bedrijfsnaam', rue: 'Straat', numero: 'Nr.', npa: 'Postcode', localite: 'Plaats', pays: 'Land' },
    iban: 'IBAN of QR-IBAN',
    ibanHint: 'Zwitserse of Liechtensteinse rekening, 21 tekens, beginnend met CH of LI.',
    qrIbanNote: 'QR-IBAN herkend: een QR-referentie van 27 cijfers is verplicht.',
    montant: 'Bedrag',
    montantHint: 'Optioneel: leeg gelaten, vult de betaler het zelf in.',
    monnaie: 'Valuta',
    reference: 'Referentie',
    referenceHint: (qr) =>
      qr
        ? 'QR-referentie van 27 cijfers, of gegenereerd op basis van uw factuurnummer.'
        : 'Optioneel: crediteurreferentie “RF…”, of gegenereerd op basis van uw factuurnummer.',
    numeroFacture: 'Factuurnr.',
    generer: 'Referentie genereren',
    message: 'Bericht aan de betaler',
    messageHint: 'Optioneel, maximaal 140 tekens. Bijvoorbeeld “Factuur 2026-114”.',
    memoriser: 'Mijn gegevens op dit apparaat onthouden',
    langueLabel: 'Taal van het betalingsbewijs',
    langueHint: 'De Zwitserse normen voorzien in Frans, Duits, Italiaans en Engels.',
    decoupeLabel: 'Snijlijnen',
    decoupeHint: 'Lijnen en schaar om af te drukken op niet-geperforeerd papier; schakel uit om als PDF te versturen.',
    dernierePageLabel: 'Onderaan de laatste pagina plaatsen',
    dernierePageHint: 'Alleen als de onderste 105 mm van de laatste pagina leeg zijn: wat daar staat, zou worden bedekt.',
    createButton: 'QR-factuur maken',
    busy: 'QR-factuur wordt gemaakt…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Betalingsgedeelte conform de Swiss Payment Standards, met QR-referentie.'
        : type === 'SCOR'
          ? 'Betalingsgedeelte conform de Swiss Payment Standards, met crediteurreferentie.'
          : 'Betalingsgedeelte conform de Swiss Payment Standards, zonder referentie.',
    erreurs: {
      iban: () => 'De IBAN is niet geldig: controleer de 21 tekens (CH of LI) en de controlecijfers.',
      'iban-qr-sans-qrr': () => 'Met een QR-IBAN is een QR-referentie van 27 cijfers verplicht.',
      'qrr-sans-iban-qr': () => 'Een QR-referentie wordt alleen gebruikt met een QR-IBAN: gebruik een “RF…”-referentie of geen enkele.',
      'reference-qr': () => 'De QR-referentie moet 27 cijfers hebben met een correct controlecijfer.',
      'reference-creancier': () => 'De crediteurreferentie moet beginnen met “RF” en de controle doorstaan.',
      'reference-inattendue': () => 'Deze referentie wordt niet herkend: “RF…” of 27 cijfers.',
      montant: () => 'Het bedrag moet tussen 0,01 en 999.999.999,99 liggen.',
      'champ-requis': (c) => `Verplicht veld: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: maximaal ${d} tekens.`,
      pays: (c) => `${c}: landcode van twee letters, bijvoorbeeld CH.`,
      caracteres: (c, d) => `${c}: tekens die niet door de norm worden geaccepteerd (${d}).`,
      'message-trop-long': () => 'Het bericht mag niet langer zijn dan 140 tekens.',
    },
    errorPdf: 'Deze PDF kan niet worden gewijzigd. Als hij beveiligd is, ontgrendel hem dan eerst met de tool “PDF ontgrendelen”.',
    suffixe: 'qr-factuur',
  },
  vi: {
    modeLabel: 'Bạn muốn làm gì?',
    modeOptions: [
      { value: 'nouvelle', label: 'Tạo một hóa đơn QR' },
      { value: 'ajouter', label: 'Thêm vào hóa đơn PDF của tôi' },
    ],
    dropLabel: 'Thả tệp hóa đơn PDF của bạn vào đây',
    dropHint: 'Phần thanh toán sẽ được thêm vào một trang ở cuối, hoặc ở phía dưới của trang cuối cùng.',
    creancierTitre: 'Người thụ hưởng (bạn)',
    debiteurTitre: 'Người thanh toán (không bắt buộc)',
    debiteurHint: 'Nếu để trống, chứng từ sẽ có một khung để điền tay.',
    champs: { nom: 'Tên hoặc tên công ty', rue: 'Đường', numero: 'Số nhà', npa: 'Mã bưu chính', localite: 'Địa phương', pays: 'Quốc gia' },
    iban: 'IBAN hoặc QR-IBAN',
    ibanHint: 'Tài khoản Thụy Sĩ hoặc Liechtenstein, 21 ký tự, bắt đầu bằng CH hoặc LI.',
    qrIbanNote: 'Đã nhận diện QR-IBAN: bắt buộc phải có một tham chiếu QR gồm 27 chữ số.',
    montant: 'Số tiền',
    montantHint: 'Không bắt buộc: nếu để trống, người thanh toán sẽ tự ghi vào.',
    monnaie: 'Đơn vị tiền tệ',
    reference: 'Tham chiếu',
    referenceHint: (qr) =>
      qr
        ? 'Tham chiếu QR gồm 27 chữ số, hoặc được tạo từ số hóa đơn của bạn.'
        : 'Không bắt buộc: tham chiếu chủ nợ «RF…», hoặc được tạo từ số hóa đơn của bạn.',
    numeroFacture: 'Số hóa đơn',
    generer: 'Tạo tham chiếu',
    message: 'Lời nhắn đến người thanh toán',
    messageHint: 'Không bắt buộc, tối đa 140 ký tự. Ví dụ «Hóa đơn 2026-114».',
    memoriser: 'Lưu thông tin của tôi trên thiết bị này',
    langueLabel: 'Ngôn ngữ của chứng từ',
    langueHint: 'Các tiêu chuẩn của Thụy Sĩ quy định tiếng Pháp, tiếng Đức, tiếng Ý và tiếng Anh.',
    decoupeLabel: 'Đường cắt',
    decoupeHint: 'Đường kẻ và biểu tượng kéo dành cho in trên giấy không đục lỗ; bỏ chọn nếu gửi dưới dạng PDF.',
    dernierePageLabel: 'Đặt ở phía dưới trang cuối cùng',
    dernierePageHint: 'Chỉ khi 105 mm phía dưới của trang cuối cùng còn trống: nội dung ở đó sẽ bị che khuất.',
    createButton: 'Tạo hóa đơn QR',
    busy: 'Đang tạo hóa đơn QR…',
    bilan: (type) =>
      type === 'QRR'
        ? 'Phần thanh toán tuân thủ Swiss Payment Standards, có tham chiếu QR.'
        : type === 'SCOR'
          ? 'Phần thanh toán tuân thủ Swiss Payment Standards, có tham chiếu chủ nợ.'
          : 'Phần thanh toán tuân thủ Swiss Payment Standards, không có tham chiếu.',
    erreurs: {
      iban: () => 'IBAN không hợp lệ: hãy kiểm tra 21 ký tự (CH hoặc LI) và chữ số kiểm tra.',
      'iban-qr-sans-qrr': () => 'Với QR-IBAN, bắt buộc phải có một tham chiếu QR gồm 27 chữ số.',
      'qrr-sans-iban-qr': () => 'Tham chiếu QR chỉ dùng được với QR-IBAN: hãy dùng tham chiếu «RF…» hoặc không dùng tham chiếu nào.',
      'reference-qr': () => 'Tham chiếu QR phải có 27 chữ số, bao gồm một chữ số kiểm tra chính xác.',
      'reference-creancier': () => 'Tham chiếu chủ nợ phải bắt đầu bằng «RF» và phải đúng chữ số kiểm tra.',
      'reference-inattendue': () => 'Tham chiếu này không được nhận diện: «RF…» hoặc 27 chữ số.',
      montant: () => 'Số tiền phải nằm trong khoảng từ 0.01 đến 999 999 999.99.',
      'champ-requis': (c) => `Trường bắt buộc: ${c}.`,
      'champ-trop-long': (c, d) => `${c}: tối đa ${d} ký tự.`,
      pays: (c) => `${c}: mã quốc gia gồm hai chữ cái, ví dụ CH.`,
      caracteres: (c, d) => `${c}: ký tự không được tiêu chuẩn chấp nhận (${d}).`,
      'message-trop-long': () => 'Lời nhắn không được vượt quá 140 ký tự.',
    },
    errorPdf: 'Không thể chỉnh sửa tệp PDF này. Nếu tệp được bảo vệ, hãy mở khóa trước bằng công cụ «Mở khóa PDF».',
    suffixe: 'hoa-don-qr',
  },
}

export const ADRESSE_VIDE: Adresse = { nom: '', rue: '', numero: '', npa: '', localite: '', pays: 'CH' }
export const CHAMPS_ADRESSE: ChampAdresse[] = ['nom', 'rue', 'numero', 'npa', 'localite', 'pays']

/** Langue du justificatif par défaut : celle de la page si les normes la prévoient. */
export function langueParDefaut(lang: Lang): LangueFacture {
  return lang === 'fr' || lang === 'de' || lang === 'it' || lang === 'en' ? lang : 'en'
}

/** Type de référence déduit du compte et de la saisie : la personne n'a pas à le choisir. */
function typeReference(iban: string, reference: string): TypeReference {
  const r = sansEspaces(reference)
  if (ibanValide(iban) && estQrIban(iban)) return 'QRR'
  if (r === '') return 'NON'
  return r.startsWith('RF') ? 'SCOR' : 'NON'
}

export function BlocAdresse({
  titre,
  hint,
  valeur,
  onChange,
  noms,
  prefixe,
}: {
  titre: string
  hint?: string
  valeur: Adresse
  onChange: (a: Adresse) => void
  noms: Record<ChampAdresse, string>
  prefixe: string
}) {
  return (
    <fieldset className="flex flex-col gap-2 rounded-2xl border border-ink-900/10 p-4">
      <legend className="px-1 text-sm font-semibold text-ink-900">{titre}</legend>
      {hint && <p className="text-xs text-ink-500">{hint}</p>}
      <div className="grid grid-cols-6 gap-2">
        {CHAMPS_ADRESSE.map((c) => (
          <label
            key={c}
            className={`flex flex-col gap-1 text-xs text-ink-500 ${
              c === 'nom' ? 'col-span-6' : c === 'rue' ? 'col-span-4' : c === 'numero' ? 'col-span-2' : c === 'localite' ? 'col-span-3' : c === 'pays' ? 'col-span-1' : 'col-span-2'
            }`}
          >
            {noms[c]}
            <TextField
              name={`${prefixe}-${c}`}
              value={valeur[c]}
              maxLength={c === 'pays' ? 2 : undefined}
              onChange={(e) => onChange({ ...valeur, [c]: c === 'pays' ? e.target.value.toUpperCase() : e.target.value })}
              className="w-full"
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function QrFacture() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [mode, setMode] = useState<Mode>('nouvelle')
  const [facture, setFacture] = useState<File | null>(null)
  const [iban, setIban] = useState('')
  const [creancier, setCreancier] = useState<Adresse>(ADRESSE_VIDE)
  const [debiteur, setDebiteur] = useState<Adresse>({ ...ADRESSE_VIDE, pays: '' })
  const [montant, setMontant] = useState('')
  const [monnaie, setMonnaie] = useState<Monnaie>('CHF')
  const [reference, setReference] = useState('')
  const [numero, setNumero] = useState('')
  const [message, setMessage] = useState('')
  const [memoriser, setMemoriser] = useState(false)
  const [langue, setLangue] = useState<LangueFacture>(langueParDefaut(lang))
  const [decoupe, setDecoupe] = useState(true)
  const [dernierePage, setDernierePage] = useState(false)
  const [tente, setTente] = useState(false)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)

  // Coordonnées mémorisées : lues après le premier rendu (le prérendu n'a
  // pas de localStorage), et seulement sur cet appareil.
  useEffect(() => {
    try {
      const brut = window.localStorage.getItem(STOCKAGE_CREANCIER)
      if (!brut) return
      const m = JSON.parse(brut) as { iban: string; creancier: Adresse }
      setIban(m.iban ?? '')
      setCreancier({ ...ADRESSE_VIDE, ...m.creancier })
      setMemoriser(true)
    } catch {
      // Stockage indisponible ou illisible : formulaire vide.
    }
  }, [])

  const qrIban = ibanValide(iban) && estQrIban(iban)
  const type = typeReference(iban, reference)
  const donnees: DonneesQrFacture = {
    iban,
    creancier,
    montant,
    monnaie,
    debiteur: Object.entries(debiteur).some(([k, v]) => k !== 'pays' && v.trim()) ? debiteur : null,
    typeReference: type,
    reference: type === 'NON' ? '' : reference,
    message,
    informationsFacture: '',
  }
  const erreurs = validerQrFacture(donnees)
  // Une saisie qui n'est ni « RF… » ni une référence QR, sans QR-IBAN.
  if (!qrIban && sansEspaces(reference) !== '' && type === 'NON') {
    erreurs.push({ code: 'reference-inattendue', champ: 'reference' })
  }

  const nomChamp = (champ: string): string => {
    const [groupe, cle] = champ.split('.')
    if (cle) {
      const titre = groupe === 'creancier' ? t.creancierTitre : t.debiteurTitre
      return `${titre} — ${t.champs[cle as ChampAdresse]}`
    }
    return { iban: t.iban, montant: t.montant, reference: t.reference, message: t.message }[groupe] ?? groupe
  }

  const generer = () => {
    const ref = qrIban ? genererReferenceQr(numero) : genererReferenceCreancier(numero)
    if (ref) setReference(ref)
  }

  const reset = () => {
    setResult(null)
    setError('')
    setTente(false)
    setState('idle')
  }

  const creer = async () => {
    setTente(true)
    if (erreurs.length > 0) return
    if (mode === 'ajouter' && !facture) return
    try {
      if (memoriser) window.localStorage.setItem(STOCKAGE_CREANCIER, JSON.stringify({ iban, creancier }))
      else window.localStorage.removeItem(STOCKAGE_CREANCIER)
    } catch {
      // Sans stockage, la facture se crée quand même.
    }
    setState('working')
    setError('')
    try {
      const { ajouterAFacture, creerQrFacture } = await import('../../lib/qrfacture-pdf')
      const pdf =
        mode === 'ajouter' && facture
          ? await ajouterAFacture(await readFileBytes(facture), donnees, langue, decoupe, dernierePage)
          : await creerQrFacture(donnees, langue, decoupe)
      setResult(pdf)
      setState('done')
    } catch {
      setError(t.errorPdf)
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

  if (state === 'done' && result) {
    const filename =
      mode === 'ajouter' && facture ? `${baseName(facture.name)}-${t.suffixe}.pdf` : `${t.suffixe}.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={<p className="max-w-md text-sm text-vellum-300">{t.bilan(type)}</p>}
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <OptionRow label={t.modeLabel}>
          <SegmentedControl value={mode} onChange={setMode} options={t.modeOptions} />
        </OptionRow>

        {mode === 'ajouter' &&
          (facture ? (
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <QrCode className="size-4 shrink-0 text-gold-500" />
              <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">{facture.name}</p>
              <button type="button" onClick={() => setFacture(null)} className="cursor-pointer text-xs font-semibold text-gold-600">
                ×
              </button>
            </div>
          ) : (
            <FileDropzone
              accept="application/pdf"
              onFiles={(f) => setFacture(f[0] ?? null)}
              label={t.dropLabel}
              hint={t.dropHint}
              compact
            />
          ))}

        <fieldset className="flex flex-col gap-3 rounded-2xl border border-ink-900/10 p-4">
          <legend className="px-1 text-sm font-semibold text-ink-900">{t.creancierTitre}</legend>
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {t.iban}
            <TextField
              name="iban"
              value={iban}
              onChange={(e) => setIban(e.target.value.toUpperCase())}
              placeholder="CH44 3199 9123 0008 8901 2"
              className="w-full font-mono"
              autoComplete="off"
            />
            <span>{qrIban ? t.qrIbanNote : t.ibanHint}</span>
          </label>
          <div className="grid grid-cols-6 gap-2">
            {CHAMPS_ADRESSE.map((c) => (
              <label
                key={c}
                className={`flex flex-col gap-1 text-xs text-ink-500 ${
                  c === 'nom' ? 'col-span-6' : c === 'rue' ? 'col-span-4' : c === 'numero' ? 'col-span-2' : c === 'localite' ? 'col-span-3' : c === 'pays' ? 'col-span-1' : 'col-span-2'
                }`}
              >
                {t.champs[c]}
                <TextField
                  name={`creancier-${c}`}
                  value={creancier[c]}
                  maxLength={c === 'pays' ? 2 : undefined}
                  onChange={(e) =>
                    setCreancier({ ...creancier, [c]: c === 'pays' ? e.target.value.toUpperCase() : e.target.value })
                  }
                  className="w-full"
                />
              </label>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs text-ink-700">
            <input
              type="checkbox"
              checked={memoriser}
              onChange={(e) => setMemoriser(e.target.checked)}
              className="size-4 rounded border-ink-900/30 accent-gold-500"
            />
            {t.memoriser}
          </label>
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {t.montant}
            <TextField name="montant" value={montant} onChange={(e) => setMontant(e.target.value)} placeholder="1949.75" inputMode="decimal" className="w-full" />
            <span>{t.montantHint}</span>
          </label>
          <OptionRow label={t.monnaie}>
            <SegmentedControl
              value={monnaie}
              onChange={setMonnaie}
              options={[
                { value: 'CHF', label: 'CHF' },
                { value: 'EUR', label: 'EUR' },
              ]}
            />
          </OptionRow>
        </div>

        <div className="flex flex-col gap-2">
          <label className="flex flex-col gap-1 text-xs text-ink-500">
            {t.reference}
            <TextField name="reference" value={reference} onChange={(e) => setReference(e.target.value.toUpperCase())} className="w-full font-mono" autoComplete="off" />
            <span>{t.referenceHint(qrIban)}</span>
          </label>
          <div className="flex flex-wrap items-end gap-2">
            <label className="flex flex-col gap-1 text-xs text-ink-500">
              {t.numeroFacture}
              <TextField name="numero-facture" value={numero} onChange={(e) => setNumero(e.target.value)} className="w-44" />
            </label>
            <Button variant="ghost" onClick={generer} disabled={numero.trim() === ''}>
              {t.generer}
            </Button>
          </div>
        </div>

        <label className="flex flex-col gap-1 text-xs text-ink-500">
          {t.message}
          <TextField name="message" value={message} maxLength={140} onChange={(e) => setMessage(e.target.value)} className="w-full" />
          <span>{t.messageHint}</span>
        </label>

        <BlocAdresse
          titre={t.debiteurTitre}
          hint={t.debiteurHint}
          valeur={debiteur}
          onChange={setDebiteur}
          noms={t.champs}
          prefixe="debiteur"
        />

        <OptionRow label={t.langueLabel} hint={t.langueHint}>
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
        <OptionRow label={t.decoupeLabel} hint={t.decoupeHint}>
          <input type="checkbox" checked={decoupe} onChange={(e) => setDecoupe(e.target.checked)} className="size-4 rounded border-ink-900/30 accent-gold-500" />
        </OptionRow>
        {mode === 'ajouter' && (
          <OptionRow label={t.dernierePageLabel} hint={t.dernierePageHint}>
            <input type="checkbox" checked={dernierePage} onChange={(e) => setDernierePage(e.target.checked)} className="size-4 rounded border-ink-900/30 accent-gold-500" />
          </OptionRow>
        )}

        {tente && erreurs.length > 0 && (
          <div role="alert" className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3">
            <ul className="list-disc pl-5 text-sm text-red-800">
              {erreurs.map((e, i) => (
                <li key={i}>{t.erreurs[e.code](nomChamp(e.champ), e.detail)}</li>
              ))}
            </ul>
          </div>
        )}
        {error && <ErrorNote message={error} />}

        <Button onClick={creer} disabled={mode === 'ajouter' && !facture} className="self-center">
          {t.createButton}
        </Button>
      </div>
    </ToolShell>
  )
}
