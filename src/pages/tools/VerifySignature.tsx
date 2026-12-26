/**
 * Rapport de vérification des signatures d'un PDF — lecture seule.
 *
 * Deux règles de rédaction gouvernent cette page :
 *  - jamais de rouge sans preuve. Le rouge n'apparaît que lorsque l'empreinte
 *    scellée ne correspond plus au contenu signé, c'est-à-dire lorsque le
 *    constat est mathématique ;
 *  - jamais « certificat invalide » là où il faut lire « chaîne non
 *    vérifiable » : un navigateur n'a pas de magasin d'autorités de confiance.
 */
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { AlertTriangle, CircleCheck, Clock, FileText, Info, ShieldQuestion } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { formatBytes, readFileBytes } from '../../lib/pdf'
import type { Avertissement, RapportSignatures, SignatureVerifiee } from '../../lib/verifsig'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { BusyPanel, ErrorNote } from '../../components/tool-ui'
import { Button } from '../../components/ui'
import { langFromPath, type Lang } from '../../lib/i18n'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('verifier-signature')!

type Ton = 'vert' | 'ambre' | 'gris' | 'rouge'

interface Copy {
  dropLabel: string
  dropHint: string
  busyMessage: string
  openError: string
  fileInfo: (taille: string) => string
  restart: string
  noneTitle: string
  noneBody: string
  emptyFields: (n: number) => string
  encryptedNote: string
  countTitle: (n: number) => string
  signatureTitle: (n: number) => string
  verdicts: Record<SignatureVerifiee['verdict'], string>
  verdictHints: Record<SignatureVerifiee['verdict'], string>
  labelSigner: string
  labelOrganisation: string
  labelIssuer: string
  labelValidity: string
  labelSerial: string
  labelSigningTime: string
  labelSealedTime: string
  labelDigest: string
  labelSignatureAlgo: string
  labelProfile: string
  labelReason: string
  labelPlace: string
  labelContact: string
  labelField: string
  profiles: Record<SignatureVerifiee['profil'], string>
  badgeIntegrity: string
  badgeIntegrityKo: string
  badgeSignature: string
  badgeSignatureKo: string
  badgeAppended: (n: string) => string
  badgeWhole: string
  badgeChainUnknown: string
  badgeSelfSigned: string
  badgeIssuerPresent: string
  badgeSealedCert: string
  timestampTitle: string
  timestampNone: string
  timestampAuthority: string
  timestampBound: string
  timestampUnbound: string
  chainTitle: string
  chainSelf: string
  trustNote: string
  revocationNote: string
  errorNote: (message: string) => string
  none: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez le PDF à vérifier',
    dropHint: 'Rien n’est modifié : ce rapport se contente de lire le document.',
    busyMessage: 'Vérification des signatures…',
    openError: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    fileInfo: (taille) => `${taille} — analysé sur votre appareil`,
    restart: 'Vérifier un autre document',
    noneTitle: 'Aucune signature cryptographique dans ce document.',
    noneBody:
      'Une signature manuscrite dessinée ou scannée n’en est pas une : elle ne scelle rien et ne permet pas de détecter une modification. Ce document n’en contient pas non plus d’invisible.',
    emptyFields: (n) =>
      `${n} champ${n > 1 ? 's' : ''} de signature ${n > 1 ? 'sont' : 'est'} présent${n > 1 ? 's' : ''} mais vide${n > 1 ? 's' : ''} : le document attend une signature.`,
    encryptedNote:
      'Ce document est chiffré. Les signatures restent lisibles, mais certaines mentions peuvent ne pas s’afficher.',
    countTitle: (n) => `${n} signature${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}`,
    signatureTitle: (n) => `Signature ${n}`,
    verdicts: {
      intacte: 'Document intact',
      'modifie-apres': 'Modifié après signature',
      inconnu: 'Non déterminé',
      echec: 'Le contenu signé a changé',
    },
    verdictHints: {
      intacte:
        'L’empreinte scellée dans la signature correspond exactement au contenu du fichier, et la signature se vérifie avec la clé publique du certificat.',
      'modifie-apres':
        'La partie signée du document est intacte, mais des octets ont été ajoutés ensuite (mise à jour incrémentale). C’est le mécanisme normal d’une deuxième signature, d’un champ rempli ou d’une annotation ajoutée — pas la preuve d’une falsification.',
      inconnu:
        'Cette signature n’a pas pu être analysée entièrement. Elle n’est pas pour autant fausse : voir le détail ci-dessous.',
      echec:
        'Le contenu couvert par cette signature n’est plus celui qui a été scellé. Le fichier a changé depuis, ou la signature ne lui correspond pas.',
    },
    labelSigner: 'Signataire',
    labelOrganisation: 'Organisation',
    labelIssuer: 'Délivré par',
    labelValidity: 'Certificat valable',
    labelSerial: 'Numéro de série',
    labelSigningTime: 'Date déclarée',
    labelSealedTime: 'Date scellée dans la signature',
    labelDigest: 'Empreinte',
    labelSignatureAlgo: 'Algorithme de signature',
    labelProfile: 'Profil',
    labelReason: 'Motif',
    labelPlace: 'Lieu',
    labelContact: 'Contact',
    labelField: 'Champ',
    profiles: {
      pades: 'PAdES (ETSI CAdES détaché)',
      pkcs7: 'PKCS#7 hérité (adbe)',
      inconnu: 'Non reconnu',
    },
    badgeIntegrity: 'Empreinte conforme',
    badgeIntegrityKo: 'Empreinte non conforme',
    badgeSignature: 'Signature vérifiée',
    badgeSignatureKo: 'Signature non vérifiée',
    badgeAppended: (n) => `${n} ajoutés après signature`,
    badgeWhole: 'Couvre tout le fichier',
    badgeChainUnknown: 'Chaîne non vérifiable',
    badgeSelfSigned: 'Certificat auto-signé',
    badgeIssuerPresent: 'Émetteur inclus dans le fichier',
    badgeSealedCert: 'Certificat scellé (ESS)',
    timestampTitle: 'Horodatage',
    timestampNone: 'Aucun horodatage certifié. La date affichée est celle déclarée par le signataire.',
    timestampAuthority: 'Autorité',
    timestampBound: 'Le jeton scelle bien cette signature.',
    timestampUnbound: 'Le jeton ne correspond pas à cette signature.',
    chainTitle: 'Certificats inclus dans la signature',
    chainSelf: 'auto-signé',
    trustNote:
      'Un navigateur n’a pas de magasin d’autorités de confiance : VellumPDF ne peut donc pas dire si l’émetteur du certificat est reconnu. Cela ne rend pas le certificat invalide — vérifiez le nom de l’émetteur vous-même, ou ouvrez le document dans Acrobat Reader, qui dispose de sa propre liste.',
    revocationNote:
      'La révocation du certificat (listes CRL, service OCSP) n’est pas interrogée : cela supposerait d’appeler des serveurs tiers depuis cette page.',
    errorNote: (message) => `Détail technique : ${message}`,
    none: '—',
  },
  de: {
    dropLabel: 'PDF zur Prüfung ablegen',
    dropHint: 'Nichts wird verändert: Dieser Bericht liest das Dokument nur.',
    busyMessage: 'Signaturen werden geprüft…',
    openError: 'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    fileInfo: (taille) => `${taille} — auf Ihrem Gerät analysiert`,
    restart: 'Weiteres Dokument prüfen',
    noneTitle: 'Keine kryptografische Signatur in diesem Dokument.',
    noneBody:
      'Eine gezeichnete oder eingescannte Unterschrift ist keine: Sie versiegelt nichts und erlaubt es nicht, eine Änderung zu erkennen. Auch eine unsichtbare Signatur ist nicht vorhanden.',
    emptyFields: (n) =>
      `${n} Signaturfeld${n > 1 ? 'er sind' : ' ist'} vorhanden, aber leer: Das Dokument wartet auf eine Unterschrift.`,
    encryptedNote:
      'Dieses Dokument ist verschlüsselt. Die Signaturen bleiben lesbar, einzelne Angaben können jedoch fehlen.',
    countTitle: (n) => `${n} Signatur${n > 1 ? 'en' : ''} gefunden`,
    signatureTitle: (n) => `Signatur ${n}`,
    verdicts: {
      intacte: 'Dokument unverändert',
      'modifie-apres': 'Nach der Signatur ergänzt',
      inconnu: 'Nicht bestimmbar',
      echec: 'Der signierte Inhalt hat sich geändert',
    },
    verdictHints: {
      intacte:
        'Der in der Signatur versiegelte Hashwert entspricht genau dem Inhalt der Datei, und die Signatur lässt sich mit dem öffentlichen Schlüssel des Zertifikats prüfen.',
      'modifie-apres':
        'Der signierte Teil des Dokuments ist unverändert, doch danach wurden Bytes angefügt (inkrementelle Aktualisierung). Das ist der normale Vorgang bei einer zweiten Signatur, einem ausgefüllten Feld oder einer hinzugefügten Anmerkung — kein Beweis für eine Verfälschung.',
      inconnu:
        'Diese Signatur konnte nicht vollständig ausgewertet werden. Sie ist deswegen nicht falsch: siehe Einzelheiten unten.',
      echec:
        'Der von dieser Signatur abgedeckte Inhalt ist nicht mehr derjenige, der versiegelt wurde. Die Datei hat sich seither geändert, oder die Signatur gehört nicht zu ihr.',
    },
    labelSigner: 'Unterzeichner',
    labelOrganisation: 'Organisation',
    labelIssuer: 'Ausgestellt von',
    labelValidity: 'Zertifikat gültig',
    labelSerial: 'Seriennummer',
    labelSigningTime: 'Angegebenes Datum',
    labelSealedTime: 'In der Signatur versiegeltes Datum',
    labelDigest: 'Hashverfahren',
    labelSignatureAlgo: 'Signaturverfahren',
    labelProfile: 'Profil',
    labelReason: 'Grund',
    labelPlace: 'Ort',
    labelContact: 'Kontakt',
    labelField: 'Feld',
    profiles: {
      pades: 'PAdES (ETSI CAdES, abgetrennt)',
      pkcs7: 'Älteres PKCS#7 (adbe)',
      inconnu: 'Nicht erkannt',
    },
    badgeIntegrity: 'Hashwert stimmt',
    badgeIntegrityKo: 'Hashwert stimmt nicht',
    badgeSignature: 'Signatur geprüft',
    badgeSignatureKo: 'Signatur nicht geprüft',
    badgeAppended: (n) => `${n} nach der Signatur angefügt`,
    badgeWhole: 'Deckt die ganze Datei ab',
    badgeChainUnknown: 'Kette nicht überprüfbar',
    badgeSelfSigned: 'Selbstsigniertes Zertifikat',
    badgeIssuerPresent: 'Aussteller in der Datei enthalten',
    badgeSealedCert: 'Zertifikat versiegelt (ESS)',
    timestampTitle: 'Zeitstempel',
    timestampNone:
      'Kein zertifizierter Zeitstempel. Das angezeigte Datum ist das vom Unterzeichner angegebene.',
    timestampAuthority: 'Behörde',
    timestampBound: 'Der Zeitstempel gehört zu dieser Signatur.',
    timestampUnbound: 'Der Zeitstempel gehört nicht zu dieser Signatur.',
    chainTitle: 'In der Signatur enthaltene Zertifikate',
    chainSelf: 'selbstsigniert',
    trustNote:
      'Ein Browser hat keinen Speicher vertrauenswürdiger Stellen: VellumPDF kann daher nicht sagen, ob der Aussteller des Zertifikats anerkannt ist. Das macht das Zertifikat nicht ungültig — prüfen Sie den Namen des Ausstellers selbst, oder öffnen Sie das Dokument in Acrobat Reader, der über eine eigene Liste verfügt.',
    revocationNote:
      'Der Widerruf des Zertifikats (CRL-Listen, OCSP-Dienst) wird nicht abgefragt: Das würde Aufrufe an Server Dritter aus dieser Seite heraus voraussetzen.',
    errorNote: (message) => `Technische Einzelheit: ${message}`,
    none: '—',
  },
  it: {
    dropLabel: 'Trascini qui il PDF da verificare',
    dropHint: 'Nulla viene modificato: questo rapporto si limita a leggere il documento.',
    busyMessage: 'Verifica delle firme…',
    openError: 'Impossibile leggere questo PDF. Verifichi che si tratti di un file valido.',
    fileInfo: (taille) => `${taille} — analizzato sul Suo dispositivo`,
    restart: 'Verificare un altro documento',
    noneTitle: 'Nessuna firma crittografica in questo documento.',
    noneBody:
      'Una firma autografa disegnata o scansionata non lo è: non sigilla nulla e non permette di rilevare una modifica. Non è presente nemmeno una firma invisibile.',
    emptyFields: (n) =>
      `${n} camp${n > 1 ? 'i' : 'o'} di firma ${n > 1 ? 'sono presenti ma vuoti' : 'è presente ma vuoto'}: il documento attende una firma.`,
    encryptedNote:
      'Questo documento è cifrato. Le firme restano leggibili, ma alcune indicazioni possono non comparire.',
    countTitle: (n) => `${n} firm${n > 1 ? 'e trovate' : 'a trovata'}`,
    signatureTitle: (n) => `Firma ${n}`,
    verdicts: {
      intacte: 'Documento intatto',
      'modifie-apres': 'Modificato dopo la firma',
      inconnu: 'Non determinato',
      echec: 'Il contenuto firmato è cambiato',
    },
    verdictHints: {
      intacte:
        'L’impronta sigillata nella firma corrisponde esattamente al contenuto del file, e la firma si verifica con la chiave pubblica del certificato.',
      'modifie-apres':
        'La parte firmata del documento è intatta, ma in seguito sono stati aggiunti dei byte (aggiornamento incrementale). È il meccanismo normale di una seconda firma, di un campo compilato o di un’annotazione aggiunta — non la prova di una falsificazione.',
      inconnu:
        'Questa firma non ha potuto essere analizzata per intero. Non per questo è falsa: veda il dettaglio qui sotto.',
      echec:
        'Il contenuto coperto da questa firma non è più quello che è stato sigillato. Il file è cambiato da allora, oppure la firma non gli corrisponde.',
    },
    labelSigner: 'Firmatario',
    labelOrganisation: 'Organizzazione',
    labelIssuer: 'Rilasciato da',
    labelValidity: 'Certificato valido',
    labelSerial: 'Numero di serie',
    labelSigningTime: 'Data dichiarata',
    labelSealedTime: 'Data sigillata nella firma',
    labelDigest: 'Impronta',
    labelSignatureAlgo: 'Algoritmo di firma',
    labelProfile: 'Profilo',
    labelReason: 'Motivo',
    labelPlace: 'Luogo',
    labelContact: 'Contatto',
    labelField: 'Campo',
    profiles: {
      pades: 'PAdES (ETSI CAdES separato)',
      pkcs7: 'PKCS#7 storico (adbe)',
      inconnu: 'Non riconosciuto',
    },
    badgeIntegrity: 'Impronta conforme',
    badgeIntegrityKo: 'Impronta non conforme',
    badgeSignature: 'Firma verificata',
    badgeSignatureKo: 'Firma non verificata',
    badgeAppended: (n) => `${n} aggiunti dopo la firma`,
    badgeWhole: 'Copre l’intero file',
    badgeChainUnknown: 'Catena non verificabile',
    badgeSelfSigned: 'Certificato autofirmato',
    badgeIssuerPresent: 'Emittente incluso nel file',
    badgeSealedCert: 'Certificato sigillato (ESS)',
    timestampTitle: 'Marca temporale',
    timestampNone:
      'Nessuna marca temporale certificata. La data mostrata è quella dichiarata dal firmatario.',
    timestampAuthority: 'Autorità',
    timestampBound: 'La marca sigilla effettivamente questa firma.',
    timestampUnbound: 'La marca non corrisponde a questa firma.',
    chainTitle: 'Certificati inclusi nella firma',
    chainSelf: 'autofirmato',
    trustNote:
      'Un browser non dispone di un archivio di autorità attendibili: VellumPDF non può quindi dire se l’emittente del certificato è riconosciuto. Ciò non rende il certificato invalido — controlli Lei stesso il nome dell’emittente, oppure apra il documento in Acrobat Reader, che dispone di un proprio elenco.',
    revocationNote:
      'La revoca del certificato (elenchi CRL, servizio OCSP) non viene interrogata: richiederebbe di contattare server di terzi da questa pagina.',
    errorNote: (message) => `Dettaglio tecnico: ${message}`,
    none: '—',
  },
  en: {
    dropLabel: 'Drop the PDF you want to check',
    dropHint: 'Nothing is modified: this report only reads the document.',
    busyMessage: 'Checking the signatures…',
    openError: 'This PDF can’t be read. Check that it’s a valid file.',
    fileInfo: (taille) => `${taille} — analysed on your device`,
    restart: 'Check another document',
    noneTitle: 'No cryptographic signature in this document.',
    noneBody:
      'A drawn or scanned handwritten signature is not one: it seals nothing and cannot reveal a change. There is no invisible signature either.',
    emptyFields: (n) =>
      `${n} signature field${n > 1 ? 's are' : ' is'} present but empty: the document is waiting to be signed.`,
    encryptedNote:
      'This document is encrypted. The signatures remain readable, but some details may not appear.',
    countTitle: (n) => `${n} signature${n > 1 ? 's' : ''} found`,
    signatureTitle: (n) => `Signature ${n}`,
    verdicts: {
      intacte: 'Document intact',
      'modifie-apres': 'Modified after signing',
      inconnu: 'Undetermined',
      echec: 'The signed content has changed',
    },
    verdictHints: {
      intacte:
        'The digest sealed in the signature matches the content of the file exactly, and the signature verifies against the public key of the certificate.',
      'modifie-apres':
        'The signed part of the document is intact, but bytes were appended afterwards (incremental update). That is the normal mechanism for a second signature, a filled-in field or an added annotation — not proof of tampering.',
      inconnu:
        'This signature could not be fully analysed. That does not make it false: see the details below.',
      echec:
        'The content covered by this signature is no longer the one that was sealed. The file has changed since, or the signature does not belong to it.',
    },
    labelSigner: 'Signer',
    labelOrganisation: 'Organisation',
    labelIssuer: 'Issued by',
    labelValidity: 'Certificate valid',
    labelSerial: 'Serial number',
    labelSigningTime: 'Declared date',
    labelSealedTime: 'Date sealed in the signature',
    labelDigest: 'Digest',
    labelSignatureAlgo: 'Signature algorithm',
    labelProfile: 'Profile',
    labelReason: 'Reason',
    labelPlace: 'Place',
    labelContact: 'Contact',
    labelField: 'Field',
    profiles: {
      pades: 'PAdES (ETSI CAdES detached)',
      pkcs7: 'Legacy PKCS#7 (adbe)',
      inconnu: 'Not recognised',
    },
    badgeIntegrity: 'Digest matches',
    badgeIntegrityKo: 'Digest does not match',
    badgeSignature: 'Signature verified',
    badgeSignatureKo: 'Signature not verified',
    badgeAppended: (n) => `${n} appended after signing`,
    badgeWhole: 'Covers the whole file',
    badgeChainUnknown: 'Chain not verifiable',
    badgeSelfSigned: 'Self-signed certificate',
    badgeIssuerPresent: 'Issuer included in the file',
    badgeSealedCert: 'Certificate sealed (ESS)',
    timestampTitle: 'Timestamp',
    timestampNone: 'No certified timestamp. The date shown is the one declared by the signer.',
    timestampAuthority: 'Authority',
    timestampBound: 'The token does seal this signature.',
    timestampUnbound: 'The token does not match this signature.',
    chainTitle: 'Certificates included in the signature',
    chainSelf: 'self-signed',
    trustNote:
      'A browser has no trust store, so VellumPDF cannot say whether the issuer of the certificate is recognised. That does not make the certificate invalid — check the issuer’s name yourself, or open the document in Acrobat Reader, which keeps its own list.',
    revocationNote:
      'Certificate revocation (CRL lists, OCSP service) is not queried: that would mean calling third-party servers from this page.',
    errorNote: (message) => `Technical detail: ${message}`,
    none: '—',
  },
  es: {
    dropLabel: 'Suelte el PDF que desea verificar',
    dropHint: 'No se modifica nada: este informe se limita a leer el documento.',
    busyMessage: 'Verificando las firmas…',
    openError: 'No se puede leer este PDF. Compruebe que se trata de un archivo válido.',
    fileInfo: (taille) => `${taille} — analizado en su dispositivo`,
    restart: 'Verificar otro documento',
    noneTitle: 'Este documento no contiene ninguna firma criptográfica.',
    noneBody:
      'Una firma manuscrita dibujada o escaneada no lo es: no sella nada y no permite detectar una modificación. Este documento tampoco contiene ninguna firma invisible.',
    emptyFields: (n) =>
      `${n === 1 ? 'Hay un campo' : `Hay ${n} campos`} de firma ${n === 1 ? 'vacío' : 'vacíos'}: el documento espera una firma.`,
    encryptedNote:
      'Este documento está cifrado. Las firmas siguen siendo legibles, pero es posible que algunas indicaciones no se muestren.',
    countTitle: (n) => `${n} firma${n !== 1 ? 's' : ''} encontrada${n !== 1 ? 's' : ''}`,
    signatureTitle: (n) => `Firma ${n}`,
    verdicts: {
      intacte: 'Documento intacto',
      'modifie-apres': 'Modificado después de la firma',
      inconnu: 'Sin determinar',
      echec: 'El contenido firmado ha cambiado',
    },
    verdictHints: {
      intacte:
        'La huella sellada en la firma corresponde exactamente al contenido del archivo, y la firma se verifica con la clave pública del certificado.',
      'modifie-apres':
        'La parte firmada del documento está intacta, pero se añadieron bytes después (actualización incremental). Es el mecanismo normal de una segunda firma, de un campo rellenado o de una anotación añadida, no una prueba de falsificación.',
      inconnu:
        'Esta firma no se ha podido analizar por completo. No por ello es falsa: vea el detalle más abajo.',
      echec:
        'El contenido cubierto por esta firma ya no es el que se selló. El archivo ha cambiado desde entonces, o la firma no le corresponde.',
    },
    labelSigner: 'Firmante',
    labelOrganisation: 'Organización',
    labelIssuer: 'Emitido por',
    labelValidity: 'Certificado válido',
    labelSerial: 'Número de serie',
    labelSigningTime: 'Fecha declarada',
    labelSealedTime: 'Fecha sellada en la firma',
    labelDigest: 'Huella',
    labelSignatureAlgo: 'Algoritmo de firma',
    labelProfile: 'Perfil',
    labelReason: 'Motivo',
    labelPlace: 'Lugar',
    labelContact: 'Contacto',
    labelField: 'Campo',
    profiles: {
      pades: 'PAdES (ETSI CAdES separada)',
      pkcs7: 'PKCS#7 heredada (adbe)',
      inconnu: 'No reconocido',
    },
    badgeIntegrity: 'Huella conforme',
    badgeIntegrityKo: 'Huella no conforme',
    badgeSignature: 'Firma verificada',
    badgeSignatureKo: 'Firma no verificada',
    badgeAppended: (n) => `${n} añadidos después de la firma`,
    badgeWhole: 'Cubre todo el archivo',
    badgeChainUnknown: 'Cadena no verificable',
    badgeSelfSigned: 'Certificado autofirmado',
    badgeIssuerPresent: 'Emisor incluido en el archivo',
    badgeSealedCert: 'Certificado sellado (ESS)',
    timestampTitle: 'Sello de tiempo',
    timestampNone: 'Ningún sello de tiempo certificado. La fecha mostrada es la declarada por el firmante.',
    timestampAuthority: 'Autoridad',
    timestampBound: 'El token sella efectivamente esta firma.',
    timestampUnbound: 'El token no corresponde a esta firma.',
    chainTitle: 'Certificados incluidos en la firma',
    chainSelf: 'autofirmado',
    trustNote:
      'Un navegador no tiene un almacén de autoridades de confianza: por eso VellumPDF no puede decir si el emisor del certificado está reconocido. Eso no invalida el certificado: compruebe usted mismo el nombre del emisor, o abra el documento en Acrobat Reader, que dispone de su propia lista.',
    revocationNote:
      'No se consulta la revocación del certificado (listas CRL, servicio OCSP): implicaría llamar a servidores de terceros desde esta página.',
    errorNote: (message) => `Detalle técnico: ${message}`,
    none: '—',
  },
  pt: {
    dropLabel: 'Solte o PDF que deseja verificar',
    dropHint: 'Nada é modificado: este relatório apenas lê o documento.',
    busyMessage: 'Verificando as assinaturas…',
    openError: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    fileInfo: (taille) => `${taille} — analisado no seu dispositivo`,
    restart: 'Verificar outro documento',
    noneTitle: 'Este documento não contém nenhuma assinatura criptográfica.',
    noneBody:
      'Uma assinatura manuscrita desenhada ou digitalizada não é uma assinatura criptográfica: não sela nada e não permite detectar uma modificação. Este documento também não contém nenhuma assinatura invisível.',
    emptyFields: (n) =>
      `${n === 1 ? 'Há um campo' : `Há ${n} campos`} de assinatura ${n === 1 ? 'vazio' : 'vazios'}: o documento aguarda uma assinatura.`,
    encryptedNote:
      'Este documento está criptografado. As assinaturas continuam legíveis, mas algumas indicações podem não aparecer.',
    countTitle: (n) => `${n} ${n !== 1 ? 'assinaturas encontradas' : 'assinatura encontrada'}`,
    signatureTitle: (n) => `Assinatura ${n}`,
    verdicts: {
      intacte: 'Documento intacto',
      'modifie-apres': 'Modificado após a assinatura',
      inconnu: 'Não determinado',
      echec: 'O conteúdo assinado mudou',
    },
    verdictHints: {
      intacte:
        'A impressão digital selada na assinatura corresponde exatamente ao conteúdo do arquivo, e a assinatura é verificada com a chave pública do certificado.',
      'modifie-apres':
        'A parte assinada do documento está intacta, mas bytes foram adicionados depois (atualização incremental). É o mecanismo normal de uma segunda assinatura, de um campo preenchido ou de uma anotação adicionada — não é prova de falsificação.',
      inconnu:
        'Esta assinatura não pôde ser analisada por completo. Nem por isso ela é falsa: veja o detalhe abaixo.',
      echec:
        'O conteúdo coberto por esta assinatura não é mais aquele que foi selado. O arquivo mudou desde então, ou a assinatura não corresponde a ele.',
    },
    labelSigner: 'Signatário',
    labelOrganisation: 'Organização',
    labelIssuer: 'Emitido por',
    labelValidity: 'Certificado válido',
    labelSerial: 'Número de série',
    labelSigningTime: 'Data declarada',
    labelSealedTime: 'Data selada na assinatura',
    labelDigest: 'Impressão digital',
    labelSignatureAlgo: 'Algoritmo de assinatura',
    labelProfile: 'Perfil',
    labelReason: 'Motivo',
    labelPlace: 'Local',
    labelContact: 'Contato',
    labelField: 'Campo',
    profiles: {
      pades: 'PAdES (ETSI CAdES destacada)',
      pkcs7: 'PKCS#7 legado (adbe)',
      inconnu: 'Não reconhecido',
    },
    badgeIntegrity: 'Impressão digital conforme',
    badgeIntegrityKo: 'Impressão digital não conforme',
    badgeSignature: 'Assinatura verificada',
    badgeSignatureKo: 'Assinatura não verificada',
    badgeAppended: (n) => `${n} adicionados após a assinatura`,
    badgeWhole: 'Cobre o arquivo inteiro',
    badgeChainUnknown: 'Cadeia não verificável',
    badgeSelfSigned: 'Certificado autoassinado',
    badgeIssuerPresent: 'Emissor incluído no arquivo',
    badgeSealedCert: 'Certificado selado (ESS)',
    timestampTitle: 'Carimbo de tempo',
    timestampNone: 'Nenhum carimbo de tempo certificado. A data exibida é a declarada pelo signatário.',
    timestampAuthority: 'Autoridade',
    timestampBound: 'O token sela de fato esta assinatura.',
    timestampUnbound: 'O token não corresponde a esta assinatura.',
    chainTitle: 'Certificados incluídos na assinatura',
    chainSelf: 'autoassinado',
    trustNote:
      'Um navegador não tem um repositório de autoridades confiáveis: por isso o VellumPDF não pode dizer se o emissor do certificado é reconhecido. Isso não invalida o certificado — verifique você mesmo o nome do emissor, ou abra o documento no Acrobat Reader, que tem a sua própria lista.',
    revocationNote:
      'A revogação do certificado (listas CRL, serviço OCSP) não é consultada: isso exigiria chamar servidores de terceiros a partir desta página.',
    errorNote: (message) => `Detalhe técnico: ${message}`,
    none: '—',
  },
  hi: {
    dropLabel: 'जाँचने वाली PDF यहाँ छोड़ें',
    dropHint: 'कुछ भी बदला नहीं जाता: यह रिपोर्ट सिर्फ़ दस्तावेज़ पढ़ती है।',
    busyMessage: 'हस्ताक्षरों की जाँच हो रही है…',
    openError: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    fileInfo: (taille) => `${taille} — आपके डिवाइस पर विश्लेषित`,
    restart: 'दूसरा दस्तावेज़ जाँचें',
    noneTitle: 'इस दस्तावेज़ में कोई क्रिप्टोग्राफ़िक हस्ताक्षर नहीं है।',
    noneBody:
      'हाथ से बनाया या स्कैन किया हुआ हस्ताक्षर ऐसा नहीं होता: वह कुछ भी सील नहीं करता और किसी बदलाव को पकड़ने नहीं देता। इस दस्तावेज़ में कोई अदृश्य हस्ताक्षर भी नहीं है।',
    emptyFields: (n) =>
      `${n} हस्ताक्षर फ़ील्ड मौजूद हैं पर खाली हैं: दस्तावेज़ को हस्ताक्षर का इंतज़ार है।`,
    encryptedNote:
      'यह दस्तावेज़ एन्क्रिप्टेड है। हस्ताक्षर पढ़े जा सकते हैं, पर कुछ विवरण दिखाई न दें, ऐसा हो सकता है।',
    countTitle: (n) => `${n} हस्ताक्षर मिले`,
    signatureTitle: (n) => `हस्ताक्षर ${n}`,
    verdicts: {
      intacte: 'दस्तावेज़ सही-सलामत',
      'modifie-apres': 'हस्ताक्षर के बाद बदला गया',
      inconnu: 'निर्धारित नहीं',
      echec: 'हस्ताक्षरित सामग्री बदल गई है',
    },
    verdictHints: {
      intacte:
        'हस्ताक्षर में सील किया गया फ़िंगरप्रिंट फ़ाइल की सामग्री से ठीक मेल खाता है, और हस्ताक्षर प्रमाणपत्र की सार्वजनिक कुंजी से सत्यापित होता है।',
      'modifie-apres':
        'दस्तावेज़ का हस्ताक्षरित हिस्सा सही-सलामत है, पर बाद में कुछ बाइट जोड़े गए हैं (क्रमिक अपडेट)। दूसरे हस्ताक्षर, भरे गए फ़ील्ड या जोड़े गए एनोटेशन का यही सामान्य तरीका है — यह जालसाज़ी का सबूत नहीं है।',
      inconnu:
        'इस हस्ताक्षर का पूरा विश्लेषण नहीं हो सका। इसका मतलब यह नहीं कि वह झूठा है: नीचे ब्यौरा देखें।',
      echec:
        'इस हस्ताक्षर के दायरे में आने वाली सामग्री अब वह नहीं है जो सील की गई थी। फ़ाइल तब से बदल गई है, या हस्ताक्षर उससे मेल नहीं खाता।',
    },
    labelSigner: 'हस्ताक्षरकर्ता',
    labelOrganisation: 'संगठन',
    labelIssuer: 'जारीकर्ता',
    labelValidity: 'प्रमाणपत्र की वैधता',
    labelSerial: 'क्रम संख्या',
    labelSigningTime: 'घोषित तारीख़',
    labelSealedTime: 'हस्ताक्षर में सील की गई तारीख़',
    labelDigest: 'फ़िंगरप्रिंट',
    labelSignatureAlgo: 'हस्ताक्षर एल्गोरिद्म',
    labelProfile: 'प्रोफ़ाइल',
    labelReason: 'कारण',
    labelPlace: 'स्थान',
    labelContact: 'संपर्क',
    labelField: 'फ़ील्ड',
    profiles: {
      pades: 'PAdES (ETSI CAdES डिटैच्ड)',
      pkcs7: 'पुराना PKCS#7 (adbe)',
      inconnu: 'पहचाना नहीं गया',
    },
    badgeIntegrity: 'फ़िंगरप्रिंट मेल खाता है',
    badgeIntegrityKo: 'फ़िंगरप्रिंट मेल नहीं खाता',
    badgeSignature: 'हस्ताक्षर सत्यापित',
    badgeSignatureKo: 'हस्ताक्षर सत्यापित नहीं',
    badgeAppended: (n) => `${n} हस्ताक्षर के बाद जोड़े गए`,
    badgeWhole: 'पूरी फ़ाइल को कवर करता है',
    badgeChainUnknown: 'श्रृंखला सत्यापित नहीं हो सकती',
    badgeSelfSigned: 'स्व-हस्ताक्षरित प्रमाणपत्र',
    badgeIssuerPresent: 'जारीकर्ता फ़ाइल में शामिल',
    badgeSealedCert: 'सील किया गया प्रमाणपत्र (ESS)',
    timestampTitle: 'टाइमस्टैंप',
    timestampNone: 'कोई प्रमाणित टाइमस्टैंप नहीं। दिखाई गई तारीख़ हस्ताक्षरकर्ता द्वारा घोषित है।',
    timestampAuthority: 'प्राधिकरण',
    timestampBound: 'टोकन इस हस्ताक्षर को सचमुच सील करता है।',
    timestampUnbound: 'टोकन इस हस्ताक्षर से मेल नहीं खाता।',
    chainTitle: 'हस्ताक्षर में शामिल प्रमाणपत्र',
    chainSelf: 'स्व-हस्ताक्षरित',
    trustNote:
      'ब्राउज़र के पास भरोसेमंद प्राधिकरणों का कोई भंडार नहीं होता: इसलिए VellumPDF यह नहीं बता सकता कि प्रमाणपत्र का जारीकर्ता मान्यता-प्राप्त है या नहीं। इससे प्रमाणपत्र अमान्य नहीं हो जाता — जारीकर्ता का नाम खुद जाँचें, या दस्तावेज़ को Acrobat Reader में खोलें, जिसकी अपनी सूची होती है।',
    revocationNote:
      'प्रमाणपत्र के निरस्तीकरण (CRL सूचियाँ, OCSP सेवा) की पूछताछ नहीं की जाती: इसके लिए इस पृष्ठ से तीसरे पक्ष के सर्वरों को बुलाना पड़ता।',
    errorNote: (message) => `तकनीकी ब्यौरा: ${message}`,
    none: '—',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF المراد التحقق منه',
    dropHint: 'لا يتغيّر أي شيء: يكتفي هذا التقرير بقراءة المستند.',
    busyMessage: 'جارٍ التحقق من التواقيع…',
    openError: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    fileInfo: (taille) => `${taille} — حُلِّل على جهازك`,
    restart: 'التحقق من مستند آخر',
    noneTitle: 'لا يوجد أي توقيع تشفيري في هذا المستند.',
    noneBody:
      'التوقيع بخط اليد المرسوم أو الممسوح ضوئيًا ليس توقيعًا تشفيريًا: فهو لا يختم شيئًا ولا يتيح كشف أي تعديل. ولا يحتوي هذا المستند أيضًا على توقيع غير مرئي.',
    emptyFields: (n) =>
      `حقول التوقيع الفارغة الموجودة: ${n} — ينتظر المستند توقيعًا.`,
    encryptedNote:
      'هذا المستند مشفّر. تبقى التواقيع مقروءة، لكن قد لا تظهر بعض البيانات.',
    countTitle: (n) => `التواقيع التي عُثر عليها: ${n}`,
    signatureTitle: (n) => `التوقيع ${n}`,
    verdicts: {
      intacte: 'المستند سليم',
      'modifie-apres': 'عُدّل بعد التوقيع',
      inconnu: 'غير محدَّد',
      echec: 'تغيّر المحتوى الموقَّع',
    },
    verdictHints: {
      intacte:
        'تطابق البصمة المختومة في التوقيع محتوى الملف تمامًا، ويُتحقق من التوقيع بالمفتاح العام للشهادة.',
      'modifie-apres':
        'الجزء الموقَّع من المستند سليم، لكن أُضيفت بعده بايتات (تحديث تزايدي). وهذه هي الآلية المعتادة لتوقيع ثانٍ أو حقل مُعبَّأ أو تعليق مضاف — وليست دليلًا على تزوير.',
      inconnu:
        'تعذّر تحليل هذا التوقيع بالكامل. وهذا لا يعني أنه مزيّف: انظر التفاصيل أدناه.',
      echec:
        'لم يعد المحتوى الذي يغطيه هذا التوقيع هو الذي خُتم. فقد تغيّر الملف منذ ذلك الحين، أو أن التوقيع لا يخصه.',
    },
    labelSigner: 'الموقِّع',
    labelOrganisation: 'المؤسسة',
    labelIssuer: 'صادرة عن',
    labelValidity: 'صلاحية الشهادة',
    labelSerial: 'الرقم التسلسلي',
    labelSigningTime: 'التاريخ المعلن',
    labelSealedTime: 'التاريخ المختوم في التوقيع',
    labelDigest: 'البصمة',
    labelSignatureAlgo: 'خوارزمية التوقيع',
    labelProfile: 'الملف التعريفي',
    labelReason: 'السبب',
    labelPlace: 'المكان',
    labelContact: 'جهة الاتصال',
    labelField: 'الحقل',
    profiles: {
      pades: 'PAdES (ETSI CAdES منفصل)',
      pkcs7: 'PKCS#7 قديم (adbe)',
      inconnu: 'غير معروف',
    },
    badgeIntegrity: 'البصمة مطابقة',
    badgeIntegrityKo: 'البصمة غير مطابقة',
    badgeSignature: 'التوقيع متحقَّق منه',
    badgeSignatureKo: 'التوقيع غير متحقَّق منه',
    badgeAppended: (n) => `${n} أُضيفت بعد التوقيع`,
    badgeWhole: 'يغطي الملف كله',
    badgeChainUnknown: 'تعذّر التحقق من السلسلة',
    badgeSelfSigned: 'شهادة موقَّعة ذاتيًا',
    badgeIssuerPresent: 'الجهة المُصدِرة مضمَّنة في الملف',
    badgeSealedCert: 'شهادة مختومة (ESS)',
    timestampTitle: 'الختم الزمني',
    timestampNone: 'لا يوجد ختم زمني موثَّق. التاريخ المعروض هو الذي أعلنه الموقِّع.',
    timestampAuthority: 'الجهة',
    timestampBound: 'يختم الرمز هذا التوقيع فعلًا.',
    timestampUnbound: 'لا يطابق الرمز هذا التوقيع.',
    chainTitle: 'الشهادات المضمَّنة في التوقيع',
    chainSelf: 'موقَّعة ذاتيًا',
    trustNote:
      'ليس للمتصفح مخزن لجهات الثقة: لذلك لا يستطيع VellumPDF القول إن كانت الجهة المُصدِرة للشهادة معترفًا بها. وهذا لا يجعل الشهادة غير صالحة — تحقق من اسم الجهة المُصدِرة بنفسك، أو افتح المستند في Acrobat Reader الذي يملك قائمته الخاصة.',
    revocationNote:
      'لا يُستعلم عن إلغاء الشهادة (قوائم CRL وخدمة OCSP): فهذا يفترض الاتصال بخوادم أطراف ثالثة من هذه الصفحة.',
    errorNote: (message) => `تفصيل تقني: ${message}`,
    none: '—',
  },
  th: {
    dropLabel: 'วาง PDF ที่ต้องการตรวจสอบ',
    dropHint: 'ไม่มีสิ่งใดถูกแก้ไข รายงานนี้เพียงอ่านเอกสาร',
    busyMessage: 'กำลังตรวจสอบลายมือชื่อ…',
    openError: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    fileInfo: (taille) => `${taille} — วิเคราะห์บนอุปกรณ์ของคุณ`,
    restart: 'ตรวจสอบเอกสารอื่น',
    noneTitle: 'ไม่มีลายมือชื่อเข้ารหัสลับในเอกสารนี้',
    noneBody:
      'ลายเซ็นที่เขียนด้วยมือ ไม่ว่าจะวาดหรือสแกน ไม่ใช่ลายมือชื่อเข้ารหัสลับ เพราะไม่ได้ผนึกสิ่งใดและตรวจจับการแก้ไขไม่ได้ เอกสารนี้ไม่มีลายมือชื่อที่มองไม่เห็นเช่นกัน',
    emptyFields: (n) =>
      `มีช่องลายมือชื่อ ${n} ช่อง แต่ว่างเปล่า เอกสารกำลังรอลายมือชื่อ`,
    encryptedNote:
      'เอกสารนี้ถูกเข้ารหัส ลายมือชื่อยังอ่านได้ แต่ข้อมูลบางอย่างอาจไม่แสดง',
    countTitle: (n) => `พบลายมือชื่อ ${n} รายการ`,
    signatureTitle: (n) => `ลายมือชื่อที่ ${n}`,
    verdicts: {
      intacte: 'เอกสารสมบูรณ์',
      'modifie-apres': 'แก้ไขหลังลงนาม',
      inconnu: 'ยังไม่ทราบผล',
      echec: 'เนื้อหาที่ลงนามเปลี่ยนไป',
    },
    verdictHints: {
      intacte:
        'ค่าสรุปที่ผนึกอยู่ในลายมือชื่อตรงกับเนื้อหาของไฟล์ทุกประการ และลายมือชื่อตรวจสอบได้ด้วยกุญแจสาธารณะของใบรับรอง',
      'modifie-apres':
        'ส่วนที่ลงนามของเอกสารยังสมบูรณ์ แต่มีไบต์ถูกเพิ่มต่อท้าย (การอัปเดตแบบเพิ่มเติม) ซึ่งเป็นกลไกปกติของการลงนามครั้งที่สอง การกรอกช่อง หรือการเพิ่มคำอธิบายประกอบ ไม่ใช่หลักฐานของการปลอมแปลง',
      inconnu:
        'วิเคราะห์ลายมือชื่อนี้ได้ไม่ครบ แต่ไม่ได้หมายความว่าเป็นของปลอม ดูรายละเอียดด้านล่าง',
      echec:
        'เนื้อหาที่ลายมือชื่อนี้ครอบคลุมไม่ใช่เนื้อหาที่ผนึกไว้อีกต่อไป ไฟล์อาจเปลี่ยนไปแล้ว หรือลายมือชื่อไม่ตรงกับไฟล์',
    },
    labelSigner: 'ผู้ลงนาม',
    labelOrganisation: 'องค์กร',
    labelIssuer: 'ออกโดย',
    labelValidity: 'ใบรับรองมีผล',
    labelSerial: 'เลขที่ซีเรียล',
    labelSigningTime: 'วันที่ที่ระบุ',
    labelSealedTime: 'วันที่ที่ผนึกในลายมือชื่อ',
    labelDigest: 'ค่าสรุป',
    labelSignatureAlgo: 'อัลกอริทึมลายมือชื่อ',
    labelProfile: 'โปรไฟล์',
    labelReason: 'เหตุผล',
    labelPlace: 'สถานที่',
    labelContact: 'ผู้ติดต่อ',
    labelField: 'ช่อง',
    profiles: {
      pades: 'PAdES (ETSI CAdES แบบแยก)',
      pkcs7: 'PKCS#7 แบบเก่า (adbe)',
      inconnu: 'ไม่รู้จัก',
    },
    badgeIntegrity: 'ค่าสรุปถูกต้อง',
    badgeIntegrityKo: 'ค่าสรุปไม่ถูกต้อง',
    badgeSignature: 'ตรวจสอบลายมือชื่อแล้ว',
    badgeSignatureKo: 'ยังไม่ได้ตรวจสอบลายมือชื่อ',
    badgeAppended: (n) => `เพิ่มหลังลงนาม ${n} ไบต์`,
    badgeWhole: 'ครอบคลุมทั้งไฟล์',
    badgeChainUnknown: 'ตรวจสอบสายใบรับรองไม่ได้',
    badgeSelfSigned: 'ใบรับรองที่ลงนามด้วยตนเอง',
    badgeIssuerPresent: 'มีผู้ออกใบรับรองรวมอยู่ในไฟล์',
    badgeSealedCert: 'ใบรับรองที่ผนึกไว้ (ESS)',
    timestampTitle: 'การประทับเวลา',
    timestampNone: 'ไม่มีการประทับเวลาที่ได้รับการรับรอง วันที่ที่แสดงคือวันที่ที่ผู้ลงนามระบุ',
    timestampAuthority: 'หน่วยงาน',
    timestampBound: 'โทเค็นผนึกลายมือชื่อนี้จริง',
    timestampUnbound: 'โทเค็นไม่ตรงกับลายมือชื่อนี้',
    chainTitle: 'ใบรับรองที่รวมอยู่ในลายมือชื่อ',
    chainSelf: 'ลงนามด้วยตนเอง',
    trustNote:
      'เบราว์เซอร์ไม่มีที่เก็บหน่วยงานที่เชื่อถือได้ VellumPDF จึงบอกไม่ได้ว่าผู้ออกใบรับรองเป็นที่ยอมรับหรือไม่ ซึ่งไม่ได้ทำให้ใบรับรองไม่ถูกต้อง โปรดตรวจสอบชื่อผู้ออกด้วยตนเอง หรือเปิดเอกสารใน Acrobat Reader ซึ่งมีรายชื่อของตนเอง',
    revocationNote:
      'ไม่มีการตรวจสอบการเพิกถอนใบรับรอง (รายการ CRL บริการ OCSP) เพราะต้องเรียกเซิร์ฟเวอร์ของบุคคลที่สามจากหน้านี้',
    errorNote: (message) => `รายละเอียดทางเทคนิค: ${message}`,
    none: '—',
  },
  ja: {
    dropLabel: '確認するPDFをここにドロップ',
    dropHint: '何も変更されません。このレポートはドキュメントを読み取るだけです。',
    busyMessage: '署名を確認しています…',
    openError: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    fileInfo: (taille) => `${taille} — お使いのデバイスで解析`,
    restart: '別のドキュメントを確認',
    noneTitle: 'このドキュメントには、暗号署名がありません。',
    noneBody:
      '手書きで描いた、またはスキャンした署名は、暗号署名ではありません。何も封印せず、改変を検出することもできません。このドキュメントには、非表示の署名もありません。',
    emptyFields: (n) =>
      `空の署名フィールドが${n}個あります。ドキュメントは署名を待っています。`,
    encryptedNote:
      'このドキュメントは暗号化されています。署名は読み取れますが、一部の表示が出ない場合があります。',
    countTitle: (n) => `見つかった署名：${n}件`,
    signatureTitle: (n) => `署名${n}`,
    verdicts: {
      intacte: 'ドキュメントは無傷です',
      'modifie-apres': '署名後に変更されています',
      inconnu: '判定できません',
      echec: '署名された内容が変わっています',
    },
    verdictHints: {
      intacte:
        '署名に封印されたフィンガープリントが、ファイルの内容と完全に一致し、署名は証明書の公開鍵で検証されています。',
      'modifie-apres':
        'ドキュメントの署名された部分は無傷ですが、その後にバイトが追加されています（増分更新）。2つ目の署名、入力済みのフィールド、追加された注釈による、通常の仕組みです。偽造の証拠ではありません。',
      inconnu:
        'この署名は、完全には解析できませんでした。だからといって、偽物というわけではありません。下の詳細をご覧ください。',
      echec:
        'この署名が対象としている内容は、封印されたものと異なっています。ファイルがその後に変わったか、署名がファイルと一致していません。',
    },
    labelSigner: '署名者',
    labelOrganisation: '組織',
    labelIssuer: '発行者',
    labelValidity: '証明書の有効期間',
    labelSerial: 'シリアル番号',
    labelSigningTime: '申告された日時',
    labelSealedTime: '署名に封印された日時',
    labelDigest: 'フィンガープリント',
    labelSignatureAlgo: '署名アルゴリズム',
    labelProfile: 'プロファイル',
    labelReason: '理由',
    labelPlace: '場所',
    labelContact: '連絡先',
    labelField: 'フィールド',
    profiles: {
      pades: 'PAdES（ETSI CAdES、分離型）',
      pkcs7: 'PKCS#7（旧形式、adbe）',
      inconnu: '認識できません',
    },
    badgeIntegrity: 'フィンガープリントが一致',
    badgeIntegrityKo: 'フィンガープリントが不一致',
    badgeSignature: '署名を検証済み',
    badgeSignatureKo: '署名を未検証',
    badgeAppended: (n) => `署名後に追加：${n}`,
    badgeWhole: 'ファイル全体を対象',
    badgeChainUnknown: 'チェーンを検証できません',
    badgeSelfSigned: '自己署名証明書',
    badgeIssuerPresent: '発行者がファイルに含まれています',
    badgeSealedCert: '封印された証明書（ESS）',
    timestampTitle: 'タイムスタンプ',
    timestampNone: '認証済みのタイムスタンプはありません。表示されている日時は、署名者が申告したものです。',
    timestampAuthority: '局',
    timestampBound: 'トークンは、確かにこの署名を封印しています。',
    timestampUnbound: 'トークンは、この署名に対応していません。',
    chainTitle: '署名に含まれる証明書',
    chainSelf: '自己署名',
    trustNote:
      'ブラウザーには、信頼できる認証局のストアがありません。そのため、VellumPDFは、証明書の発行者が認められたものかどうかを判断できません。証明書が無効になるわけではありません。発行者の名前をご自身で確認するか、独自の一覧を持つAcrobat Readerでドキュメントを開いてください。',
    revocationNote:
      '証明書の失効（CRLリスト、OCSPサービス）は、確認していません。それには、このページから第三者のサーバーを呼び出す必要があるためです。',
    errorNote: (message) => `技術的な詳細：${message}`,
    none: '—',
  },
  uk: {
    dropLabel: 'Перетягніть PDF, який хочете перевірити',
    dropHint: 'Нічого не змінюється: цей звіт лише читає документ.',
    busyMessage: 'Перевірка підписів…',
    openError: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    fileInfo: (taille) => `${taille} — проаналізовано на Вашому пристрої`,
    restart: 'Перевірити інший документ',
    noneTitle: 'Цей документ не містить жодного криптографічного підпису.',
    noneBody:
      'Рукописний підпис, намальований чи відсканований, не є криптографічним підписом: він нічого не скріплює й не дає змоги виявити зміну. Цей документ також не містить жодного невидимого підпису.',
    emptyFields: (n) =>
      `Порожніх полів підпису: ${n}. Документ очікує на підпис.`,
    encryptedNote:
      'Цей документ зашифровано. Підписи залишаються читабельними, але деякі відомості можуть не зʼявитися.',
    countTitle: (n) => `Знайдено підписів: ${n}`,
    signatureTitle: (n) => `Підпис ${n}`,
    verdicts: {
      intacte: 'Документ неушкоджений',
      'modifie-apres': 'Змінено після підписання',
      inconnu: 'Не визначено',
      echec: 'Підписаний вміст змінився',
    },
    verdictHints: {
      intacte:
        'Відбиток, скріплений у підписі, точно відповідає вмісту файлу, а підпис перевіряється відкритим ключем сертифіката.',
      'modifie-apres':
        'Підписана частина документа неушкоджена, але після неї додано байти (інкрементне оновлення). Це звичайний механізм другого підпису, заповненого поля чи доданої анотації, а не доказ підробки.',
      inconnu:
        'Цей підпис не вдалося проаналізувати повністю. Це ще не означає, що він підроблений: див. подробиці нижче.',
      echec:
        'Вміст, який охоплює цей підпис, уже не той, що був скріплений. Файл відтоді змінився, або підпис йому не відповідає.',
    },
    labelSigner: 'Підписант',
    labelOrganisation: 'Організація',
    labelIssuer: 'Видав',
    labelValidity: 'Сертифікат дійсний',
    labelSerial: 'Серійний номер',
    labelSigningTime: 'Заявлена дата',
    labelSealedTime: 'Дата, скріплена в підписі',
    labelDigest: 'Відбиток',
    labelSignatureAlgo: 'Алгоритм підпису',
    labelProfile: 'Профіль',
    labelReason: 'Причина',
    labelPlace: 'Місце',
    labelContact: 'Контакт',
    labelField: 'Поле',
    profiles: {
      pades: 'PAdES (ETSI CAdES, відокремлений)',
      pkcs7: 'Застарілий PKCS#7 (adbe)',
      inconnu: 'Не розпізнано',
    },
    badgeIntegrity: 'Відбиток збігається',
    badgeIntegrityKo: 'Відбиток не збігається',
    badgeSignature: 'Підпис перевірено',
    badgeSignatureKo: 'Підпис не перевірено',
    badgeAppended: (n) => `Додано після підписання: ${n}`,
    badgeWhole: 'Охоплює весь файл',
    badgeChainUnknown: 'Ланцюг не можна перевірити',
    badgeSelfSigned: 'Самопідписаний сертифікат',
    badgeIssuerPresent: 'Емітента включено у файл',
    badgeSealedCert: 'Сертифікат скріплено (ESS)',
    timestampTitle: 'Позначка часу',
    timestampNone: 'Засвідченої позначки часу немає. Показана дата є заявленою підписантом.',
    timestampAuthority: 'Орган',
    timestampBound: 'Токен справді скріплює цей підпис.',
    timestampUnbound: 'Токен не відповідає цьому підпису.',
    chainTitle: 'Сертифікати, включені в підпис',
    chainSelf: 'самопідписаний',
    trustNote:
      'Браузер не має сховища довірених центрів: тому VellumPDF не може сказати, чи визнано емітента сертифіката. Це не робить сертифікат недійсним: перевірте самі імʼя емітента або відкрийте документ в Acrobat Reader, який має власний список.',
    revocationNote:
      'Відкликання сертифіката (списки CRL, служба OCSP) не перевіряється: для цього довелося б звертатися з цієї сторінки до серверів третіх сторін.',
    errorNote: (message) => `Технічна подробиця: ${message}`,
    none: '—',
  },
  ko: {
    dropLabel: '확인할 PDF를 놓으세요',
    dropHint: '아무것도 수정되지 않습니다. 이 보고서는 문서를 읽기만 합니다.',
    busyMessage: '서명을 확인하는 중…',
    openError: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    fileInfo: (taille) => `${taille} — 사용자의 기기에서 분석했습니다`,
    restart: '다른 문서 확인하기',
    noneTitle: '이 문서에는 암호화 서명이 없습니다.',
    noneBody:
      '그리거나 스캔한 손글씨 서명은 암호화 서명이 아닙니다. 아무것도 봉인하지 못하며 수정 여부를 감지할 수도 없습니다. 이 문서에는 보이지 않는 서명도 없습니다.',
    emptyFields: (n) =>
      `비어 있는 서명 필드가 ${n}개 있습니다. 문서가 서명을 기다리고 있습니다.`,
    encryptedNote:
      '이 문서는 암호화되어 있습니다. 서명은 읽을 수 있지만 일부 표시는 나타나지 않을 수 있습니다.',
    countTitle: (n) => `서명 ${n}개를 찾았습니다`,
    signatureTitle: (n) => `서명 ${n}`,
    verdicts: {
      intacte: '문서가 온전합니다',
      'modifie-apres': '서명 후 수정되었습니다',
      inconnu: '판정할 수 없음',
      echec: '서명된 내용이 바뀌었습니다',
    },
    verdictHints: {
      intacte:
        '서명에 봉인된 지문이 파일의 내용과 정확히 일치하며, 서명은 인증서의 공개 키로 검증됩니다.',
      'modifie-apres':
        '문서에서 서명된 부분은 온전하지만, 이후에 바이트가 추가되었습니다(증분 갱신). 두 번째 서명, 입력된 필드, 추가된 주석에서 일어나는 정상적인 동작이며 위조의 증거는 아닙니다.',
      inconnu:
        '이 서명은 완전히 분석할 수 없었습니다. 그렇다고 서명이 가짜인 것은 아닙니다. 아래 세부 사항을 확인하세요.',
      echec:
        '이 서명이 다루는 내용이 더 이상 봉인된 내용과 같지 않습니다. 그 이후 파일이 바뀌었거나, 서명이 파일과 일치하지 않습니다.',
    },
    labelSigner: '서명자',
    labelOrganisation: '조직',
    labelIssuer: '발급 기관',
    labelValidity: '인증서 유효 기간',
    labelSerial: '일련번호',
    labelSigningTime: '선언된 날짜',
    labelSealedTime: '서명에 봉인된 날짜',
    labelDigest: '지문',
    labelSignatureAlgo: '서명 알고리즘',
    labelProfile: '프로필',
    labelReason: '사유',
    labelPlace: '장소',
    labelContact: '연락처',
    labelField: '필드',
    profiles: {
      pades: 'PAdES(ETSI CAdES 분리형)',
      pkcs7: 'PKCS#7 레거시(adbe)',
      inconnu: '인식되지 않음',
    },
    badgeIntegrity: '지문 일치',
    badgeIntegrityKo: '지문 불일치',
    badgeSignature: '서명 확인됨',
    badgeSignatureKo: '서명 확인되지 않음',
    badgeAppended: (n) => `서명 후 ${n} 추가됨`,
    badgeWhole: '파일 전체를 포함',
    badgeChainUnknown: '체인을 확인할 수 없음',
    badgeSelfSigned: '자체 서명 인증서',
    badgeIssuerPresent: '발급 기관이 파일에 포함됨',
    badgeSealedCert: '봉인된 인증서(ESS)',
    timestampTitle: '타임스탬프',
    timestampNone: '인증된 타임스탬프가 없습니다. 표시된 날짜는 서명자가 선언한 날짜입니다.',
    timestampAuthority: '기관',
    timestampBound: '토큰이 실제로 이 서명을 봉인합니다.',
    timestampUnbound: '토큰이 이 서명과 일치하지 않습니다.',
    chainTitle: '서명에 포함된 인증서',
    chainSelf: '자체 서명',
    trustNote:
      '브라우저에는 신뢰할 수 있는 기관의 저장소가 없습니다. 그래서 VellumPDF는 인증서 발급 기관이 공인된 곳인지 알려 드릴 수 없습니다. 이것이 인증서를 무효로 만들지는 않습니다. 발급 기관의 이름을 직접 확인하거나, 자체 목록을 가진 Acrobat Reader에서 문서를 열어 보세요.',
    revocationNote:
      '인증서 폐기(CRL 목록, OCSP 서비스)는 조회하지 않습니다. 조회하려면 이 페이지에서 제3자 서버를 호출해야 하기 때문입니다.',
    errorNote: (message) => `기술적 세부 사항: ${message}`,
    none: '—',
  },
  ru: {
    dropLabel: 'Перетащите PDF для проверки',
    dropHint: 'Ничего не изменяется: этот отчёт лишь читает документ.',
    busyMessage: 'Проверка подписей…',
    openError: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    fileInfo: (taille) => `${taille} — проанализировано на вашем устройстве`,
    restart: 'Проверить другой документ',
    noneTitle: 'В этом документе нет криптографических подписей.',
    noneBody:
      'Рукописная подпись, нарисованная или отсканированная, таковой не является: она ничего не скрепляет и не позволяет обнаружить изменение. В этом документе нет и невидимой подписи.',
    emptyFields: (n) =>
      `Полей для подписи — ${n} — они есть, но пусты: документ ожидает подписи.`,
    encryptedNote:
      'Этот документ зашифрован. Подписи остаются читаемыми, но некоторые сведения могут не отображаться.',
    countTitle: (n) => `Найдено подписей: ${n}`,
    signatureTitle: (n) => `Подпись ${n}`,
    verdicts: {
      intacte: 'Документ не изменён',
      'modifie-apres': 'Изменён после подписания',
      inconnu: 'Не определено',
      echec: 'Подписанное содержимое изменилось',
    },
    verdictHints: {
      intacte:
        'Хэш, скреплённый в подписи, в точности соответствует содержимому файла, а подпись проверяется открытым ключом сертификата.',
      'modifie-apres':
        'Подписанная часть документа не изменена, но после неё были добавлены байты (инкрементальное обновление). Это обычный механизм второй подписи, заполненного поля или добавленной аннотации — а не доказательство подделки.',
      inconnu:
        'Эту подпись не удалось проанализировать полностью. Это не значит, что она ложная: см. подробности ниже.',
      echec:
        'Содержимое, охваченное этой подписью, больше не совпадает с тем, что было скреплено. Файл с тех пор изменился, либо подпись ему не соответствует.',
    },
    labelSigner: 'Подписант',
    labelOrganisation: 'Организация',
    labelIssuer: 'Выдан',
    labelValidity: 'Сертификат действителен',
    labelSerial: 'Серийный номер',
    labelSigningTime: 'Заявленная дата',
    labelSealedTime: 'Дата, скреплённая в подписи',
    labelDigest: 'Хэш',
    labelSignatureAlgo: 'Алгоритм подписи',
    labelProfile: 'Профиль',
    labelReason: 'Причина',
    labelPlace: 'Место',
    labelContact: 'Контакт',
    labelField: 'Поле',
    profiles: {
      pades: 'PAdES (отделённый ETSI CAdES)',
      pkcs7: 'PKCS#7, устаревший (adbe)',
      inconnu: 'Не распознан',
    },
    badgeIntegrity: 'Хэш совпадает',
    badgeIntegrityKo: 'Хэш не совпадает',
    badgeSignature: 'Подпись проверена',
    badgeSignatureKo: 'Подпись не проверена',
    badgeAppended: (n) => `Добавлено после подписания: ${n}`,
    badgeWhole: 'Охватывает весь файл',
    badgeChainUnknown: 'Цепочку проверить невозможно',
    badgeSelfSigned: 'Самоподписанный сертификат',
    badgeIssuerPresent: 'Издатель включён в файл',
    badgeSealedCert: 'Сертификат скреплён (ESS)',
    timestampTitle: 'Отметка времени',
    timestampNone: 'Заверенной отметки времени нет. Показанная дата — та, которую заявил подписант.',
    timestampAuthority: 'Служба',
    timestampBound: 'Токен действительно скрепляет эту подпись.',
    timestampUnbound: 'Токен не соответствует этой подписи.',
    chainTitle: 'Сертификаты, включённые в подпись',
    chainSelf: 'самоподписанный',
    trustNote:
      'В браузере нет хранилища доверенных центров: поэтому VellumPDF не может сказать, признан ли издатель сертификата. Это не делает сертификат недействительным — проверьте имя издателя сами или откройте документ в Acrobat Reader, у которого есть собственный список.',
    revocationNote:
      'Отзыв сертификата (списки CRL, служба OCSP) не запрашивается: для этого пришлось бы обращаться к сторонним серверам с этой страницы.',
    errorNote: (message) => `Технические подробности: ${message}`,
    none: '—',
  },
  zh: {
    dropLabel: '请放入要验证的 PDF',
    dropHint: '不会做任何修改：此报告只读取文档。',
    busyMessage: '正在验证签名…',
    openError: '无法读取此 PDF。请确认它是有效的文件。',
    fileInfo: (taille) => `${taille}——在您的设备上分析`,
    restart: '验证另一个文档',
    noneTitle: '此文档中没有任何密码学签名。',
    noneBody:
      '手绘或扫描的手写签名并不算签名：它不会为任何内容加封，也无法检测出修改。此文档中也没有不可见的签名。',
    emptyFields: (n) =>
      `有 ${n} 个签名字段，但都是空的：文档在等待签名。`,
    encryptedNote:
      '此文档已加密。签名仍然可以读取，但有些信息可能无法显示。',
    countTitle: (n) => `找到 ${n} 个签名`,
    signatureTitle: (n) => `签名 ${n}`,
    verdicts: {
      intacte: '文档完好无损',
      'modifie-apres': '签名后被修改',
      inconnu: '无法确定',
      echec: '已签名的内容发生了变化',
    },
    verdictHints: {
      intacte:
        '签名中封存的指纹与文件内容完全一致，并且签名可以用证书的公钥验证。',
      'modifie-apres':
        '文档中已签名的部分完好无损，但之后又追加了一些字节（增量更新）。这是添加第二个签名、填写字段或添加批注时的正常机制——并不是篡改的证据。',
      inconnu:
        '无法完整分析此签名。但这并不意味着它是伪造的：详见下文。',
      echec:
        '此签名所覆盖的内容已不再是当初被封存的内容。文件在此之后发生了变化，或者该签名与它不匹配。',
    },
    labelSigner: '签名人',
    labelOrganisation: '机构',
    labelIssuer: '颁发者',
    labelValidity: '证书有效期',
    labelSerial: '序列号',
    labelSigningTime: '声明的日期',
    labelSealedTime: '签名中封存的日期',
    labelDigest: '指纹',
    labelSignatureAlgo: '签名算法',
    labelProfile: '规范',
    labelReason: '签署原因',
    labelPlace: '地点',
    labelContact: '联系方式',
    labelField: '字段',
    profiles: {
      pades: 'PAdES（ETSI CAdES 分离式）',
      pkcs7: '传统 PKCS#7（adbe）',
      inconnu: '无法识别',
    },
    badgeIntegrity: '指纹一致',
    badgeIntegrityKo: '指纹不一致',
    badgeSignature: '签名已验证',
    badgeSignatureKo: '签名未验证',
    badgeAppended: (n) => `签名后追加了 ${n}`,
    badgeWhole: '覆盖整个文件',
    badgeChainUnknown: '证书链无法验证',
    badgeSelfSigned: '自签名证书',
    badgeIssuerPresent: '颁发者已包含在文件中',
    badgeSealedCert: '已封存证书（ESS）',
    timestampTitle: '时间戳',
    timestampNone: '没有认证的时间戳。显示的日期是签名人自行声明的日期。',
    timestampAuthority: '机构',
    timestampBound: '该令牌确实封存了此签名。',
    timestampUnbound: '该令牌与此签名不匹配。',
    chainTitle: '签名中包含的证书',
    chainSelf: '自签名',
    trustNote:
      '浏览器没有受信任的证书颁发机构库：因此 VellumPDF 无法判断证书的颁发者是否被认可。这并不会使证书无效——请您自行核对颁发者的名称，或在 Acrobat Reader 中打开文档，它有自己的受信任列表。',
    revocationNote:
      '不会查询证书的吊销情况（CRL 列表、OCSP 服务）：这需要从此页面调用第三方服务器。',
    errorNote: (message) => `技术信息：${message}`,
    none: '—',
  },
  pl: {
    dropLabel: 'Upuść plik PDF, który chcesz zweryfikować',
    dropHint: 'Nic nie jest zmieniane: ten raport tylko odczytuje dokument.',
    busyMessage: 'Weryfikowanie podpisów…',
    openError: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    fileInfo: (taille) => `${taille} — przeanalizowano na Twoim urządzeniu`,
    restart: 'Zweryfikuj inny dokument',
    noneTitle: 'Ten dokument nie zawiera żadnego podpisu kryptograficznego.',
    noneBody:
      'Odręczny podpis narysowany lub zeskanowany nie jest podpisem kryptograficznym: niczego nie pieczętuje i nie pozwala wykryć zmiany. Ten dokument nie zawiera też żadnego niewidocznego podpisu.',
    emptyFields: (n) =>
      `${n === 1 ? 'Jest jedno puste pole' : `Jest ${n} ${n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'puste pola' : 'pustych pól'}`} podpisu: dokument czeka na podpis.`,
    encryptedNote:
      'Ten dokument jest zaszyfrowany. Podpisy pozostają czytelne, ale niektóre informacje mogą się nie pojawić.',
    countTitle: (n) => (n === 1 ? `${n} znaleziony podpis` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} znalezione podpisy` : `${n} znalezionych podpisów`),
    signatureTitle: (n) => `Podpis ${n}`,
    verdicts: {
      intacte: 'Dokument nienaruszony',
      'modifie-apres': 'Zmieniony po podpisaniu',
      inconnu: 'Nieokreślony',
      echec: 'Podpisana treść uległa zmianie',
    },
    verdictHints: {
      intacte:
        'Odcisk zapieczętowany w podpisie odpowiada dokładnie treści pliku, a podpis jest zweryfikowany kluczem publicznym certyfikatu.',
      'modifie-apres':
        'Podpisana część dokumentu jest nienaruszona, ale później dodano bajty (aktualizacja przyrostowa). To zwykły mechanizm drugiego podpisu, wypełnionego pola lub dodanej adnotacji — nie jest to dowód fałszerstwa.',
      inconnu:
        'Tego podpisu nie udało się w pełni przeanalizować. Nie oznacza to jednak, że jest fałszywy: zobacz szczegóły poniżej.',
      echec:
        'Treść objęta tym podpisem nie jest już tą, która została zapieczętowana. Plik zmienił się od tego czasu albo podpis mu nie odpowiada.',
    },
    labelSigner: 'Podpisujący',
    labelOrganisation: 'Organizacja',
    labelIssuer: 'Wydany przez',
    labelValidity: 'Certyfikat ważny',
    labelSerial: 'Numer seryjny',
    labelSigningTime: 'Zadeklarowana data',
    labelSealedTime: 'Data zapieczętowana w podpisie',
    labelDigest: 'Odcisk cyfrowy',
    labelSignatureAlgo: 'Algorytm podpisu',
    labelProfile: 'Profil',
    labelReason: 'Powód',
    labelPlace: 'Miejsce',
    labelContact: 'Kontakt',
    labelField: 'Pole',
    profiles: {
      pades: 'PAdES (odłączony ETSI CAdES)',
      pkcs7: 'Starszy PKCS#7 (adbe)',
      inconnu: 'Nierozpoznany',
    },
    badgeIntegrity: 'Odcisk zgodny',
    badgeIntegrityKo: 'Odcisk niezgodny',
    badgeSignature: 'Podpis zweryfikowany',
    badgeSignatureKo: 'Podpis niezweryfikowany',
    badgeAppended: (n) => `${n} dodanych po podpisaniu`,
    badgeWhole: 'Obejmuje cały plik',
    badgeChainUnknown: 'Łańcuch niemożliwy do zweryfikowania',
    badgeSelfSigned: 'Certyfikat samopodpisany',
    badgeIssuerPresent: 'Wystawca dołączony do pliku',
    badgeSealedCert: 'Certyfikat zapieczętowany (ESS)',
    timestampTitle: 'Znacznik czasu',
    timestampNone: 'Brak certyfikowanego znacznika czasu. Wyświetlona data jest tą zadeklarowaną przez podpisującego.',
    timestampAuthority: 'Urząd certyfikacji',
    timestampBound: 'Token faktycznie pieczętuje ten podpis.',
    timestampUnbound: 'Token nie odpowiada temu podpisowi.',
    chainTitle: 'Certyfikaty dołączone do podpisu',
    chainSelf: 'samopodpisany',
    trustNote:
      'Przeglądarka nie ma repozytorium zaufanych urzędów: dlatego VellumPDF nie może stwierdzić, czy wystawca certyfikatu jest rozpoznawany. Nie unieważnia to certyfikatu — sam sprawdź nazwę wystawcy albo otwórz dokument w Acrobat Reader, który ma własną listę.',
    revocationNote:
      'Unieważnienie certyfikatu (listy CRL, usługa OCSP) nie jest sprawdzane: wymagałoby to wywołania serwerów osób trzecich z tej strony.',
    errorNote: (message) => `Szczegół techniczny: ${message}`,
    none: '—',
  },
  tr: {
    dropLabel: 'Doğrulamak istediğiniz PDF’i bırakın',
    dropHint: 'Hiçbir şey değiştirilmez: bu rapor belgeyi yalnızca okur.',
    busyMessage: 'İmzalar doğrulanıyor…',
    openError: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    fileInfo: (taille) => `${taille} — cihazınızda incelendi`,
    restart: 'Başka bir belgeyi doğrula',
    noneTitle: 'Bu belge hiçbir kriptografik imza içermiyor.',
    noneBody:
      'Çizilmiş veya taranmış bir el yazısı imza kriptografik bir imza değildir: hiçbir şeyi mühürlemez ve bir değişikliği tespit etmeye izin vermez. Bu belge ayrıca görünmez bir imza da içermiyor.',
    emptyFields: (n) =>
      `${n} boş imza alanı var: belge bir imza bekliyor.`,
    encryptedNote:
      'Bu belge şifrelenmiş. İmzalar okunabilir kalır, ancak bazı bilgiler görünmeyebilir.',
    countTitle: (n) => `${n} imza bulundu`,
    signatureTitle: (n) => `İmza ${n}`,
    verdicts: {
      intacte: 'Belge bozulmamış',
      'modifie-apres': 'İmzadan sonra değiştirilmiş',
      inconnu: 'Belirlenemedi',
      echec: 'İmzalanan içerik değişti',
    },
    verdictHints: {
      intacte:
        'İmzaya mühürlenen parmak izi, dosyanın içeriğiyle tam olarak eşleşiyor ve imza sertifikanın açık anahtarıyla doğrulanıyor.',
      'modifie-apres':
        'Belgenin imzalanan kısmı bozulmamış, ancak sonrasında bayt eklendi (artımlı güncelleme). Bu, ikinci bir imzanın, doldurulmuş bir alanın veya eklenen bir notun normal mekanizmasıdır — sahtecilik kanıtı değildir.',
      inconnu:
        'Bu imza tam olarak analiz edilemedi. Bu onu sahte yapmaz: aşağıdaki ayrıntıya bakın.',
      echec:
        'Bu imzanın kapsadığı içerik artık mühürlenmiş olandan farklı. Dosya o zamandan beri değişti, veya imza ona uymuyor.',
    },
    labelSigner: 'İmzalayan',
    labelOrganisation: 'Kuruluş',
    labelIssuer: 'Veren',
    labelValidity: 'Sertifika geçerliliği',
    labelSerial: 'Seri numarası',
    labelSigningTime: 'Beyan edilen tarih',
    labelSealedTime: 'İmzaya mühürlenen tarih',
    labelDigest: 'Parmak izi',
    labelSignatureAlgo: 'İmza algoritması',
    labelProfile: 'Profil',
    labelReason: 'Neden',
    labelPlace: 'Yer',
    labelContact: 'İletişim',
    labelField: 'Alan',
    profiles: {
      pades: 'PAdES (ayrık ETSI CAdES)',
      pkcs7: 'Eski PKCS#7 (adbe)',
      inconnu: 'Tanınmadı',
    },
    badgeIntegrity: 'Parmak izi uyumlu',
    badgeIntegrityKo: 'Parmak izi uyumsuz',
    badgeSignature: 'İmza doğrulandı',
    badgeSignatureKo: 'İmza doğrulanmadı',
    badgeAppended: (n) => `imzadan sonra ${n} bayt eklendi`,
    badgeWhole: 'Dosyanın tamamını kapsıyor',
    badgeChainUnknown: 'Zincir doğrulanamıyor',
    badgeSelfSigned: 'Kendinden imzalı sertifika',
    badgeIssuerPresent: 'Veren dosyaya dahil',
    badgeSealedCert: 'Mühürlü sertifika (ESS)',
    timestampTitle: 'Zaman damgası',
    timestampNone: 'Onaylı bir zaman damgası yok. Gösterilen tarih imzalayan tarafından beyan edilendir.',
    timestampAuthority: 'Otorite',
    timestampBound: 'Damga gerçekten bu imzayı mühürlüyor.',
    timestampUnbound: 'Damga bu imzayla eşleşmiyor.',
    chainTitle: 'İmzaya dahil edilen sertifikalar',
    chainSelf: 'kendinden imzalı',
    trustNote:
      'Bir tarayıcının güvenilir kök sertifika deposu yoktur: bu nedenle VellumPDF, sertifikayı verenin tanınıp tanınmadığını söyleyemez. Bu, sertifikayı geçersiz kılmaz — verenin adını kendiniz kontrol edin veya kendi listesine sahip Acrobat Reader’da belgeyi açın.',
    revocationNote:
      'Sertifikanın iptali (CRL listeleri, OCSP hizmeti) sorgulanmaz: bu, bu sayfadan üçüncü taraf sunucuları çağırmayı gerektirir.',
    errorNote: (message) => `Teknik ayrıntı: ${message}`,
    none: '—',
  },
  id: {
    dropLabel: 'Letakkan PDF yang ingin diverifikasi',
    dropHint: 'Tidak ada yang diubah: laporan ini hanya membaca dokumen.',
    busyMessage: 'Memverifikasi tanda tangan…',
    openError: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    fileInfo: (taille) => `${taille} — dianalisis di perangkat Anda`,
    restart: 'Verifikasi dokumen lain',
    noneTitle: 'Dokumen ini tidak mengandung tanda tangan kriptografis apa pun.',
    noneBody:
      'Tanda tangan tulisan tangan yang digambar atau dipindai bukan tanda tangan kriptografis: tidak menyegel apa pun dan tidak memungkinkan deteksi perubahan. Dokumen ini juga tidak mengandung tanda tangan tak terlihat apa pun.',
    emptyFields: (n) =>
      `Ada ${n} kolom tanda tangan kosong: dokumen menunggu tanda tangan.`,
    encryptedNote:
      'Dokumen ini terenkripsi. Tanda tangan tetap dapat dibaca, tetapi beberapa keterangan mungkin tidak muncul.',
    countTitle: (n) => `${n} tanda tangan ditemukan`,
    signatureTitle: (n) => `Tanda tangan ${n}`,
    verdicts: {
      intacte: 'Dokumen utuh',
      'modifie-apres': 'Diubah setelah ditandatangani',
      inconnu: 'Tidak dapat ditentukan',
      echec: 'Isi yang ditandatangani telah berubah',
    },
    verdictHints: {
      intacte:
        'Sidik jari yang tersegel dalam tanda tangan sesuai persis dengan isi berkas, dan tanda tangan diverifikasi dengan kunci publik sertifikat.',
      'modifie-apres':
        'Bagian dokumen yang ditandatangani tetap utuh, tetapi byte ditambahkan setelahnya (pembaruan inkremental). Ini mekanisme normal dari tanda tangan kedua, kolom yang diisi, atau anotasi yang ditambahkan — bukan bukti pemalsuan.',
      inconnu:
        'Tanda tangan ini tidak dapat dianalisis sepenuhnya. Itu tidak berarti tanda tangan ini palsu: lihat rincian di bawah.',
      echec:
        'Isi yang tercakup oleh tanda tangan ini tidak lagi sama dengan yang disegel. Berkas telah berubah sejak itu, atau tanda tangannya tidak sesuai dengannya.',
    },
    labelSigner: 'Penandatangan',
    labelOrganisation: 'Organisasi',
    labelIssuer: 'Diterbitkan oleh',
    labelValidity: 'Sertifikat berlaku',
    labelSerial: 'Nomor seri',
    labelSigningTime: 'Tanggal yang dinyatakan',
    labelSealedTime: 'Tanggal tersegel dalam tanda tangan',
    labelDigest: 'Sidik jari',
    labelSignatureAlgo: 'Algoritma tanda tangan',
    labelProfile: 'Profil',
    labelReason: 'Alasan',
    labelPlace: 'Lokasi',
    labelContact: 'Kontak',
    labelField: 'Kolom',
    profiles: {
      pades: 'PAdES (ETSI CAdES terpisah)',
      pkcs7: 'PKCS#7 lama (adbe)',
      inconnu: 'Tidak dikenali',
    },
    badgeIntegrity: 'Sidik jari sesuai',
    badgeIntegrityKo: 'Sidik jari tidak sesuai',
    badgeSignature: 'Tanda tangan terverifikasi',
    badgeSignatureKo: 'Tanda tangan tidak terverifikasi',
    badgeAppended: (n) => `${n} ditambahkan setelah tanda tangan`,
    badgeWhole: 'Mencakup seluruh berkas',
    badgeChainUnknown: 'Rantai tidak dapat diverifikasi',
    badgeSelfSigned: 'Sertifikat ditandatangani sendiri',
    badgeIssuerPresent: 'Penerbit disertakan dalam berkas',
    badgeSealedCert: 'Sertifikat tersegel (ESS)',
    timestampTitle: 'Stempel waktu',
    timestampNone: 'Tidak ada stempel waktu yang disertifikasi. Tanggal yang ditampilkan adalah yang dinyatakan oleh penandatangan.',
    timestampAuthority: 'Otoritas',
    timestampBound: 'Token ini benar-benar menyegel tanda tangan ini.',
    timestampUnbound: 'Token ini tidak sesuai dengan tanda tangan ini.',
    chainTitle: 'Sertifikat yang disertakan dalam tanda tangan',
    chainSelf: 'ditandatangani sendiri',
    trustNote:
      'Peramban tidak memiliki penyimpanan otoritas kepercayaan: itulah sebabnya VellumPDF tidak dapat menyatakan apakah penerbit sertifikat itu diakui. Ini tidak membuat sertifikat itu tidak valid — periksa sendiri nama penerbitnya, atau buka dokumen di Acrobat Reader, yang memiliki daftarnya sendiri.',
    revocationNote:
      'Pencabutan sertifikat (daftar CRL, layanan OCSP) tidak diperiksa: ini akan memerlukan pemanggilan server pihak ketiga dari halaman ini.',
    errorNote: (message) => `Rincian teknis: ${message}`,
    none: '—',
  },
  nl: {
    dropLabel: 'Sleep hier de te controleren PDF naartoe',
    dropHint: 'Er wordt niets gewijzigd: dit rapport leest alleen het document.',
    busyMessage: 'Handtekeningen worden gecontroleerd…',
    openError: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    fileInfo: (taille) => `${taille} — geanalyseerd op uw apparaat`,
    restart: 'Een ander document controleren',
    noneTitle: 'Geen cryptografische handtekening in dit document.',
    noneBody:
      'Een getekende of gescande handgeschreven handtekening is dat niet: ze verzegelt niets en maakt het niet mogelijk een wijziging te detecteren. Dit document bevat ook geen onzichtbare handtekening.',
    emptyFields: (n) =>
      `${n} handtekeningveld${n !== 1 ? 'en zijn' : ' is'} aanwezig maar leeg: het document wacht op een handtekening.`,
    encryptedNote:
      'Dit document is versleuteld. De handtekeningen blijven leesbaar, maar sommige gegevens worden mogelijk niet weergegeven.',
    countTitle: (n) => `${n} handtekening${n !== 1 ? 'en' : ''} gevonden`,
    signatureTitle: (n) => `Handtekening ${n}`,
    verdicts: {
      intacte: 'Document intact',
      'modifie-apres': 'Gewijzigd na ondertekening',
      inconnu: 'Niet vastgesteld',
      echec: 'De ondertekende inhoud is veranderd',
    },
    verdictHints: {
      intacte:
        'De in de handtekening verzegelde vingerafdruk komt exact overeen met de inhoud van het bestand, en de handtekening wordt geverifieerd met de publieke sleutel van het certificaat.',
      'modifie-apres':
        'Het ondertekende deel van het document is intact, maar er zijn nadien bytes toegevoegd (incrementele update). Dat is het normale mechanisme bij een tweede handtekening, een ingevuld veld of een toegevoegde annotatie — geen bewijs van vervalsing.',
      inconnu:
        'Deze handtekening kon niet volledig worden geanalyseerd. Dat maakt haar niet vals: zie de details hieronder.',
      echec:
        'De inhoud die door deze handtekening wordt gedekt, is niet meer die welke werd verzegeld. Het bestand is sindsdien veranderd, of de handtekening hoort er niet bij.',
    },
    labelSigner: 'Ondertekenaar',
    labelOrganisation: 'Organisatie',
    labelIssuer: 'Afgegeven door',
    labelValidity: 'Certificaat geldig',
    labelSerial: 'Serienummer',
    labelSigningTime: 'Opgegeven datum',
    labelSealedTime: 'In de handtekening verzegelde datum',
    labelDigest: 'Vingerafdruk',
    labelSignatureAlgo: 'Handtekeningalgoritme',
    labelProfile: 'Profiel',
    labelReason: 'Reden',
    labelPlace: 'Plaats',
    labelContact: 'Contact',
    labelField: 'Veld',
    profiles: {
      pades: 'PAdES (ETSI CAdES los)',
      pkcs7: 'Verouderd PKCS#7 (adbe)',
      inconnu: 'Niet herkend',
    },
    badgeIntegrity: 'Vingerafdruk conform',
    badgeIntegrityKo: 'Vingerafdruk niet conform',
    badgeSignature: 'Handtekening geverifieerd',
    badgeSignatureKo: 'Handtekening niet geverifieerd',
    badgeAppended: (n) => `${n} toegevoegd na ondertekening`,
    badgeWhole: 'Dekt het hele bestand',
    badgeChainUnknown: 'Keten niet verifieerbaar',
    badgeSelfSigned: 'Zelfondertekend certificaat',
    badgeIssuerPresent: 'Uitgever opgenomen in het bestand',
    badgeSealedCert: 'Verzegeld certificaat (ESS)',
    timestampTitle: 'Tijdstempel',
    timestampNone: 'Geen gecertificeerde tijdstempel. De weergegeven datum is die van de ondertekenaar.',
    timestampAuthority: 'Autoriteit',
    timestampBound: 'Het token verzegelt inderdaad deze handtekening.',
    timestampUnbound: 'Het token komt niet overeen met deze handtekening.',
    chainTitle: 'In de handtekening opgenomen certificaten',
    chainSelf: 'zelfondertekend',
    trustNote:
      'Een browser heeft geen opslagplaats van vertrouwde autoriteiten: VellumPDF kan dus niet zeggen of de uitgever van het certificaat wordt erkend. Dat maakt het certificaat niet ongeldig — controleer zelf de naam van de uitgever, of open het document in Acrobat Reader, dat over een eigen lijst beschikt.',
    revocationNote:
      'De intrekking van het certificaat (CRL-lijsten, OCSP-dienst) wordt niet geraadpleegd: dat zou betekenen dat er externe servers vanaf deze pagina worden aangeroepen.',
    errorNote: (message) => `Technisch detail: ${message}`,
    none: '—',
  },
  vi: {
    dropLabel: 'Thả tệp PDF cần kiểm tra vào đây',
    dropHint: 'Không có gì bị thay đổi: báo cáo này chỉ đọc tài liệu.',
    busyMessage: 'Đang kiểm tra chữ ký…',
    openError: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    fileInfo: (taille) => `${taille} — đã phân tích trên thiết bị của bạn`,
    restart: 'Kiểm tra một tài liệu khác',
    noneTitle: 'Tài liệu này không chứa chữ ký mã hóa nào.',
    noneBody:
      'Một chữ ký viết tay được vẽ hoặc quét không phải là chữ ký mã hóa: nó không niêm phong gì cả và không thể phát hiện việc chỉnh sửa. Tài liệu này cũng không chứa chữ ký vô hình nào.',
    emptyFields: (n) =>
      `Có ${n} trường chữ ký còn trống: tài liệu đang chờ được ký.`,
    encryptedNote:
      'Tài liệu này đã được mã hóa. Các chữ ký vẫn đọc được, nhưng một số thông tin có thể không hiển thị.',
    countTitle: (n) => `Đã tìm thấy ${n} chữ ký`,
    signatureTitle: (n) => `Chữ ký ${n}`,
    verdicts: {
      intacte: 'Tài liệu còn nguyên vẹn',
      'modifie-apres': 'Đã chỉnh sửa sau khi ký',
      inconnu: 'Chưa xác định',
      echec: 'Nội dung đã ký đã bị thay đổi',
    },
    verdictHints: {
      intacte:
        'Dấu vân tay được niêm phong trong chữ ký khớp chính xác với nội dung của tệp, và chữ ký được xác minh bằng khóa công khai của chứng chỉ.',
      'modifie-apres':
        'Phần đã ký của tài liệu vẫn nguyên vẹn, nhưng có thêm byte được bổ sung sau đó (cập nhật tăng dần). Đây là cơ chế bình thường khi có chữ ký thứ hai, một trường được điền, hoặc một chú thích được thêm vào — không phải bằng chứng của việc giả mạo.',
      inconnu:
        'Chữ ký này không thể được phân tích đầy đủ. Điều đó không có nghĩa là nó giả: xem chi tiết bên dưới.',
      echec:
        'Nội dung được bao phủ bởi chữ ký này không còn giống với nội dung đã được niêm phong. Tệp đã thay đổi kể từ đó, hoặc chữ ký không khớp với tệp.',
    },
    labelSigner: 'Người ký',
    labelOrganisation: 'Tổ chức',
    labelIssuer: 'Cấp bởi',
    labelValidity: 'Chứng chỉ có hiệu lực',
    labelSerial: 'Số sê-ri',
    labelSigningTime: 'Ngày được khai báo',
    labelSealedTime: 'Ngày niêm phong trong chữ ký',
    labelDigest: 'Dấu vân tay',
    labelSignatureAlgo: 'Thuật toán chữ ký',
    labelProfile: 'Hồ sơ',
    labelReason: 'Lý do',
    labelPlace: 'Địa điểm',
    labelContact: 'Liên hệ',
    labelField: 'Trường',
    profiles: {
      pades: 'PAdES (ETSI CAdES tách rời)',
      pkcs7: 'PKCS#7 cũ (adbe)',
      inconnu: 'Không được nhận diện',
    },
    badgeIntegrity: 'Dấu vân tay hợp lệ',
    badgeIntegrityKo: 'Dấu vân tay không hợp lệ',
    badgeSignature: 'Chữ ký đã được xác minh',
    badgeSignatureKo: 'Chữ ký chưa được xác minh',
    badgeAppended: (n) => `${n} byte được thêm vào sau chữ ký`,
    badgeWhole: 'Bao phủ toàn bộ tệp',
    badgeChainUnknown: 'Chuỗi không thể xác minh',
    badgeSelfSigned: 'Chứng chỉ tự ký',
    badgeIssuerPresent: 'Đơn vị cấp được đưa vào tệp',
    badgeSealedCert: 'Chứng chỉ được niêm phong (ESS)',
    timestampTitle: 'Đóng dấu thời gian',
    timestampNone: 'Không có dấu thời gian được chứng thực. Ngày hiển thị là ngày do người ký khai báo.',
    timestampAuthority: 'Cơ quan',
    timestampBound: 'Mã thông báo thực sự niêm phong chữ ký này.',
    timestampUnbound: 'Mã thông báo không khớp với chữ ký này.',
    chainTitle: 'Chứng chỉ được đưa vào chữ ký',
    chainSelf: 'tự ký',
    trustNote:
      'Trình duyệt không có kho lưu trữ các cơ quan tin cậy: vì vậy VellumPDF không thể nói liệu đơn vị cấp chứng chỉ có được công nhận hay không. Điều này không làm chứng chỉ mất hiệu lực — hãy tự kiểm tra tên đơn vị cấp, hoặc mở tài liệu trong Acrobat Reader, phần mềm có danh sách riêng của nó.',
    revocationNote:
      'Việc thu hồi chứng chỉ (danh sách CRL, dịch vụ OCSP) không được kiểm tra: điều đó đòi hỏi phải gọi đến máy chủ của bên thứ ba từ trang này.',
    errorNote: (message) => `Chi tiết kỹ thuật: ${message}`,
    none: '—',
  },
}

/**
 * Libellés ajoutés avec les avertissements et l'authentification du jeton
 * d'horodatage (moteur 0.1.2). Ils vivent à part du gros bloc COPY pour que
 * l'exhaustivité des 19 langues reste vérifiée par le compilateur
 * (Record<Lang, …>) sans retoucher chaque bloc de langue.
 */
interface CopyAvertissements {
  /** Jeton d'horodatage dont la signature n'a pas pu être vérifiée. */
  timestampUnauthenticated: string
  /** Points d'attention qui n'invalident pas la signature (verdict inchangé). */
  warnings: Record<Avertissement, string>
}

type Textes = Copy & CopyAvertissements

const AVERT_EN: CopyAvertissements = {
  timestampUnauthenticated:
    'Token not authenticated: its signature could not be verified, so the date and authority it claims prove nothing. The only date available is the one declared by the signer.',
  warnings: {
    sha1: 'This signature relies on SHA-1, an outdated algorithm (collisions have been demonstrated). The document is intact, but the assurance is weaker than with a recent signature.',
    certificat_expire:
      'The signer’s certificate was not valid on the date of signing (expired or not yet in force). The signature is mathematically correct, but check the circumstances with the signer.',
    signataire_absent:
      'The signer’s certificate is not in the file: its name cannot be shown and the signature cannot be verified.',
  },
}

const AVERT: Record<Lang, CopyAvertissements> = {
  fr: {
    timestampUnauthenticated:
      'Jeton non authentifié : sa signature n’a pas pu être vérifiée, donc la date et l’autorité qu’il annonce ne prouvent rien. La seule date disponible est celle déclarée par le signataire.',
    warnings: {
      sha1: 'Cette signature repose sur SHA-1, un algorithme dépassé (des collisions ont été démontrées). Le document est bien intact, mais la garantie est plus faible que celle d’une signature récente.',
      certificat_expire:
        'Le certificat du signataire n’était pas valable à la date de signature (expiré ou pas encore en vigueur). La signature est mathématiquement correcte, mais vérifiez les circonstances auprès du signataire.',
      signataire_absent:
        'Le certificat du signataire n’est pas dans le fichier : son nom ne peut pas être affiché et la signature ne peut pas être vérifiée.',
    },
  },
  de: {
    timestampUnauthenticated:
      'Zeitstempel nicht authentifiziert: Seine Signatur konnte nicht geprüft werden, Datum und Behörde, die er angibt, beweisen daher nichts. Verfügbar ist nur das vom Unterzeichner angegebene Datum.',
    warnings: {
      sha1: 'Diese Signatur beruht auf SHA-1, einem veralteten Algorithmus (Kollisionen wurden nachgewiesen). Das Dokument ist unverändert, die Sicherheit ist aber geringer als bei einer aktuellen Signatur.',
      certificat_expire:
        'Das Zertifikat des Unterzeichners war zum Zeitpunkt der Signatur nicht gültig (abgelaufen oder noch nicht in Kraft). Die Signatur ist mathematisch korrekt; klären Sie die Umstände beim Unterzeichner.',
      signataire_absent:
        'Das Zertifikat des Unterzeichners fehlt in der Datei: Sein Name kann nicht angezeigt und die Signatur nicht geprüft werden.',
    },
  },
  it: {
    timestampUnauthenticated:
      'Marca temporale non autenticata: la sua firma non è stata verificata, quindi la data e l’autorità che dichiara non provano nulla. L’unica data disponibile è quella dichiarata dal firmatario.',
    warnings: {
      sha1: 'Questa firma si basa su SHA-1, un algoritmo superato (sono state dimostrate collisioni). Il documento è integro, ma la garanzia è inferiore a quella di una firma recente.',
      certificat_expire:
        'Il certificato del firmatario non era valido alla data della firma (scaduto o non ancora in vigore). La firma è matematicamente corretta, ma verifichi le circostanze con il firmatario.',
      signataire_absent:
        'Il certificato del firmatario non è nel file: il suo nome non può essere mostrato e la firma non può essere verificata.',
    },
  },
  en: AVERT_EN,
  es: {
    timestampUnauthenticated:
      'Sello de tiempo no autenticado: no se ha podido verificar su firma, por lo que la fecha y la autoridad que indica no prueban nada. La única fecha disponible es la declarada por el firmante.',
    warnings: {
      sha1: 'Esta firma se basa en SHA-1, un algoritmo obsoleto (se han demostrado colisiones). El documento está intacto, pero la garantía es menor que la de una firma reciente.',
      certificat_expire:
        'El certificado del firmante no era válido en la fecha de la firma (caducado o aún no vigente). La firma es matemáticamente correcta, pero compruebe las circunstancias con el firmante.',
      signataire_absent:
        'El certificado del firmante no está en el archivo: no se puede mostrar su nombre ni verificar la firma.',
    },
  },
  pt: {
    timestampUnauthenticated:
      'Carimbo de tempo não autenticado: não foi possível verificar a sua assinatura, pelo que a data e a autoridade que indica não provam nada. A única data disponível é a declarada pelo signatário.',
    warnings: {
      sha1: 'Esta assinatura baseia-se em SHA-1, um algoritmo obsoleto (foram demonstradas colisões). O documento está intacto, mas a garantia é menor do que a de uma assinatura recente.',
      certificat_expire:
        'O certificado do signatário não era válido na data da assinatura (expirado ou ainda não em vigor). A assinatura está matematicamente correta, mas verifique as circunstâncias junto do signatário.',
      signataire_absent:
        'O certificado do signatário não está no ficheiro: o seu nome não pode ser mostrado e a assinatura não pode ser verificada.',
    },
  },
  // Repli anglais explicite : ces langues n'ont pas encore leur traduction
  // des avertissements ; mieux vaut l'anglais qu'un faux sentiment de sécurité.
  hi: AVERT_EN,
  ar: AVERT_EN,
  th: AVERT_EN,
  ja: AVERT_EN,
  uk: AVERT_EN,
  ko: AVERT_EN,
  ru: AVERT_EN,
  zh: AVERT_EN,
  pl: AVERT_EN,
  tr: AVERT_EN,
  id: AVERT_EN,
  nl: AVERT_EN,
  vi: AVERT_EN,
}

const TONS: Record<Ton, string> = {
  vert: 'border-green-700/20 bg-green-50 text-green-900',
  ambre: 'border-gold-400/40 bg-gold-50 text-ink-900',
  gris: 'border-ink-900/10 bg-vellum-100 text-ink-500',
  rouge: 'border-red-800/20 bg-red-50 text-red-900',
}

function Badge({ ton, children }: { ton: Ton; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${TONS[ton]}`}
    >
      {children}
    </span>
  )
}

function Ligne({ label, valeur }: { label: string; valeur: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-ink-900/8 py-2 last:border-b-0 sm:flex-row sm:justify-between sm:gap-6">
      <dt className="text-xs text-ink-500">{label}</dt>
      <dd className="text-sm text-ink-900 sm:text-right">{valeur}</dd>
    </div>
  )
}

const TON_VERDICT: Record<SignatureVerifiee['verdict'], Ton> = {
  intacte: 'vert',
  'modifie-apres': 'ambre',
  inconnu: 'gris',
  echec: 'rouge',
}

function CarteSignature({
  signature,
  t,
  lang,
}: {
  signature: SignatureVerifiee
  t: Textes
  lang: Lang
}) {
  const cert = signature.certificat
  const date = (d: Date | null) => (d ? d.toLocaleString(lang) : t.none)
  const jour = (d: Date | null) => (d ? d.toLocaleDateString(lang) : t.none)
  const ton = TON_VERDICT[signature.verdict]
  const Icone =
    signature.verdict === 'intacte'
      ? CircleCheck
      : signature.verdict === 'echec'
        ? AlertTriangle
        : signature.verdict === 'modifie-apres'
          ? Info
          : ShieldQuestion

  return (
    <article className="rounded-2xl border border-ink-900/10 bg-white p-5 shadow-card md:p-6">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink-900">
            {t.signatureTitle(signature.numero)}
          </h3>
          <p className="text-sm text-ink-500">
            {cert?.nomCommun || signature.nomDeclare || t.none}
          </p>
        </div>
        <Badge ton={ton}>
          <Icone className="size-3.5" />
          {t.verdicts[signature.verdict]}
        </Badge>
      </header>

      <p className="mb-4 text-sm leading-relaxed text-ink-500">
        {t.verdictHints[signature.verdict]}
      </p>

      {signature.avertissements.length > 0 && (
        <ul className="mb-4 flex flex-col gap-2">
          {signature.avertissements.map((avertissement) => (
            <li
              key={avertissement}
              className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm ${TONS.ambre}`}
            >
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold-500" />
              <span>{t.warnings[avertissement]}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge ton={signature.documentIntact ? 'vert' : 'rouge'}>
          {signature.documentIntact ? t.badgeIntegrity : t.badgeIntegrityKo}
        </Badge>
        <Badge ton={signature.signatureValide ? 'vert' : signature.documentIntact ? 'gris' : 'rouge'}>
          {signature.signatureValide ? t.badgeSignature : t.badgeSignatureKo}
        </Badge>
        {signature.octetsApres > 0 ? (
          <Badge ton="ambre">{t.badgeAppended(formatBytes(signature.octetsApres, lang))}</Badge>
        ) : (
          <Badge ton="vert">{t.badgeWhole}</Badge>
        )}
        <Badge ton="gris">{t.badgeChainUnknown}</Badge>
        {cert?.autoSigne && <Badge ton="ambre">{t.badgeSelfSigned}</Badge>}
        {signature.emetteurPresent && <Badge ton="gris">{t.badgeIssuerPresent}</Badge>}
        {signature.certificatScelle && <Badge ton="gris">{t.badgeSealedCert}</Badge>}
      </div>

      <dl className="mb-4">
        <Ligne label={t.labelSigner} valeur={cert?.nomCommun || signature.nomDeclare || t.none} />
        {cert?.organisation && <Ligne label={t.labelOrganisation} valeur={cert.organisation} />}
        <Ligne label={t.labelIssuer} valeur={cert?.emetteur || t.none} />
        <Ligne
          label={t.labelValidity}
          valeur={cert ? `${jour(cert.valideDu)} → ${jour(cert.valideAu)}` : t.none}
        />
        {cert?.numeroSerie && (
          <Ligne
            label={t.labelSerial}
            valeur={<span className="font-mono text-xs">{cert.numeroSerie}</span>}
          />
        )}
        <Ligne label={t.labelSigningTime} valeur={date(signature.dateDeclaree)} />
        {signature.dateAttribut && (
          <Ligne label={t.labelSealedTime} valeur={date(signature.dateAttribut)} />
        )}
        <Ligne label={t.labelDigest} valeur={signature.algorithmeEmpreinte || t.none} />
        <Ligne label={t.labelSignatureAlgo} valeur={signature.algorithmeSignature || t.none} />
        <Ligne
          label={t.labelProfile}
          valeur={`${t.profiles[signature.profil]}${signature.subFilter ? ` — ${signature.subFilter}` : ''}`}
        />
        {signature.motif && <Ligne label={t.labelReason} valeur={signature.motif} />}
        {signature.lieu && <Ligne label={t.labelPlace} valeur={signature.lieu} />}
        {signature.contact && <Ligne label={t.labelContact} valeur={signature.contact} />}
        {signature.nomChamp && <Ligne label={t.labelField} valeur={signature.nomChamp} />}
      </dl>

      <section className="rounded-xl bg-vellum-100/60 px-4 py-3">
        <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold text-ink-900">
          <Clock className="size-4 text-gold-500" />
          {t.timestampTitle}
        </h4>
        {signature.horodatage?.verifie ? (
          <div className="text-sm text-ink-500">
            <p className="text-ink-900">{date(signature.horodatage.date)}</p>
            <p className="mt-0.5">
              {t.timestampAuthority} : {signature.horodatage.autorite || t.none} —{' '}
              {signature.horodatage.algorithme}
            </p>
            {signature.horodatage.lieALaSignature !== null && (
              <p className="mt-0.5">
                {signature.horodatage.lieALaSignature ? t.timestampBound : t.timestampUnbound}
              </p>
            )}
          </div>
        ) : signature.horodatage ? (
          <div className="text-sm text-ink-500">
            <p className="text-ink-900">{t.timestampUnauthenticated}</p>
            {signature.horodatage.raison && (
              <p className="mt-1 text-xs">{t.errorNote(signature.horodatage.raison)}</p>
            )}
          </div>
        ) : (
          <p className="text-sm text-ink-500">{t.timestampNone}</p>
        )}
      </section>

      {signature.chaine.length > 0 && (
        <section className="mt-3">
          <h4 className="mb-1 text-sm font-semibold text-ink-900">{t.chainTitle}</h4>
          <ul className="text-sm text-ink-500">
            {signature.chaine.map((c) => (
              <li key={`${c.numeroSerie}-${c.nomCommun}`} className="py-0.5">
                {c.nomCommun || c.organisation || t.none}
                {c.autoSigne ? ` (${t.chainSelf})` : c.emetteur ? ` ← ${c.emetteur}` : ''}
              </li>
            ))}
          </ul>
        </section>
      )}

      {signature.erreur && (
        <p className="mt-3 text-xs text-ink-500">{t.errorNote(signature.erreur)}</p>
      )}
    </article>
  )
}

export default function VerifySignature() {
  const lang = langFromPath(useLocation().pathname)
  const t: Textes = { ...COPY[lang], ...AVERT[lang] }

  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [rapport, setRapport] = useState<RapportSignatures | null>(null)
  const [nomFichier, setNomFichier] = useState('')

  const analyser = async (fichiers: File[]) => {
    const choisi = fichiers[0]
    if (!choisi) return
    setError('')
    setState('working')
    try {
      const bytes = await readFileBytes(choisi)
      const { verifierSignatures } = await import('../../lib/verifsig')
      setRapport(await verifierSignatures(bytes))
      setNomFichier(choisi.name)
      setState('done')
    } catch {
      setError(t.openError)
      setState('idle')
    }
  }

  const reinitialiser = () => {
    setRapport(null)
    setNomFichier('')
    setError('')
    setState('idle')
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-6">
        {state !== 'done' && (
          <FileDropzone
            accept="application/pdf"
            onFiles={analyser}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {state === 'done' && rapport && (
          <>
            <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
              <FileText className="size-4 shrink-0 text-gold-500" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{nomFichier}</p>
                <p className="text-xs text-ink-500">
                  {t.fileInfo(formatBytes(rapport.tailleFichier, lang))}
                </p>
              </div>
            </div>

            {rapport.chiffre && (
              <p className="rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-sm text-ink-500">
                {t.encryptedNote}
              </p>
            )}

            {rapport.signatures.length === 0 ? (
              <div className="rounded-2xl border border-ink-900/10 bg-white p-6 shadow-card">
                <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-semibold text-ink-900">
                  <ShieldQuestion className="size-5 text-ink-500" />
                  {t.noneTitle}
                </h3>
                <p className="text-sm leading-relaxed text-ink-500">{t.noneBody}</p>
                {rapport.champsVides > 0 && (
                  <p className="mt-2 text-sm text-ink-500">{t.emptyFields(rapport.champsVides)}</p>
                )}
              </div>
            ) : (
              <>
                <h2 className="font-display text-xl font-semibold text-ink-900">
                  {t.countTitle(rapport.signatures.length)}
                </h2>
                <div className="flex flex-col gap-5">
                  {rapport.signatures.map((signature) => (
                    <CarteSignature
                      key={signature.numero}
                      signature={signature}
                      t={t}
                      lang={lang}
                    />
                  ))}
                </div>
                {rapport.champsVides > 0 && (
                  <p className="text-sm text-ink-500">{t.emptyFields(rapport.champsVides)}</p>
                )}
              </>
            )}

            <div className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-xs text-ink-500">
              <Info className="mt-0.5 size-4 shrink-0 text-gold-500" />
              <div>
                <p>{t.trustNote}</p>
                <p className="mt-2">{t.revocationNote}</p>
              </div>
            </div>

            <div className="flex justify-center">
              <Button variant="ghost" onClick={reinitialiser}>
                {t.restart}
              </Button>
            </div>
          </>
        )}
      </div>
    </ToolShell>
  )
}
