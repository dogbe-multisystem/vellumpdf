import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CheckCircle2, Copy, Download, Loader2, ShieldCheck, TriangleAlert, Unplug } from 'lucide-react'
import qrcode from 'qrcode-generator'
import { getTool } from '../../lib/tools'
import { downloadBlob } from '../../lib/pdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { ErrorNote } from '../../components/tool-ui'
import { langFromPath, type Lang } from '../../lib/i18n'
import {
  ErreurTransfert,
  SessionTransfert,
  lireInvitation,
  webrtcDisponible,
  type BilanRelais,
  type CodeErreur,
  type FichierEnvoye,
  type FichierRecu,
} from '../../lib/transfert'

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

const tool = getTool('transfert-appareils')!

type Etape = 'accueil' | 'attente' | 'connexion' | 'connecte' | 'erreur'

interface Copy {
  badge: string
  intro: string
  start: string
  preparing: string
  scan: string
  scanHint: string
  copyLink: string
  linkCopied: string
  waiting: string
  joining: string
  connected: string
  sendLabel: string
  sendHint: string
  sent: string
  received: string
  verified: string
  corrupted: string
  save: string
  disconnect: string
  restart: string
  witness: (b: BilanRelais) => string
  errors: Record<CodeErreur | 'perdu', string>
}

const ko = (n: number) => `${Math.max(1, Math.round(n / 1024))} Ko`
const kb = (n: number) => `${Math.max(1, Math.round(n / 1024))} KB`

const COPY: Record<Lang, Copy> = {
  fr: {
    badge: 'Vos fichiers vont d’un appareil à l’autre, jamais par nos serveurs',
    intro:
      'Affichez un code QR sur cet appareil, lisez-le avec l’appareil photo de l’autre : les deux se connectent directement et vous échangez des fichiers dans les deux sens. Les fichiers ne passent par aucun serveur.',
    start: 'Afficher le code QR',
    preparing: 'Préparation de la connexion…',
    scan: 'Lisez ce code avec l’appareil photo de l’autre appareil',
    scanHint: 'Le code reste valable cinq minutes. Même Wi-Fi conseillé : certains réseaux d’entreprise ou mobiles bloquent les connexions directes.',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié',
    waiting: 'En attente de l’autre appareil…',
    joining: 'Connexion à l’autre appareil…',
    connected: 'Les deux appareils sont connectés.',
    sendLabel: 'Déposez les fichiers à envoyer',
    sendHint: 'ou touchez pour choisir — ils arrivent sur l’autre appareil',
    sent: 'Envoyés',
    received: 'Reçus',
    verified: 'empreinte SHA-256 vérifiée',
    corrupted: 'fichier incomplet ou altéré — renvoyez-le',
    save: 'Enregistrer',
    disconnect: 'Déconnecter',
    restart: 'Recommencer',
    witness: (b) =>
      `Mise en relation : ${b.requetes} requête${b.requetes > 1 ? 's' : ''} vers vellumpdf.ch, ${ko(b.octetsEnvoyes)} chiffrés que notre serveur ne peut pas lire. Fichiers : 0 octet par nos serveurs — ils vont d’un appareil à l’autre.`,
    errors: {
      relais: 'Le service de mise en relation ne répond pas. Vérifiez votre connexion à Internet et réessayez.',
      delai: 'Personne n’a lu le code à temps. Affichez-en un nouveau.',
      lien: 'Ce lien est incomplet ou périmé. Affichez un nouveau code sur l’autre appareil.',
      connexion:
        'Les deux appareils n’arrivent pas à se joindre directement : ce réseau bloque probablement les connexions directes. Mettez-les sur le même Wi-Fi et réessayez.',
      webrtc: 'Ce navigateur ne permet pas les connexions directes entre appareils. Essayez avec une version récente de Chrome, Safari, Firefox ou Edge.',
      annule: 'Transfert annulé.',
      perdu: 'La connexion avec l’autre appareil a été perdue.',
    },
  },
  de: {
    badge: 'Ihre Dateien gehen von Gerät zu Gerät, nie über unsere Server',
    intro:
      'Zeigen Sie auf diesem Gerät einen QR-Code an und scannen Sie ihn mit der Kamera des anderen: Die beiden verbinden sich direkt, und Sie tauschen Dateien in beide Richtungen aus. Die Dateien laufen über keinen Server.',
    start: 'QR-Code anzeigen',
    preparing: 'Verbindung wird vorbereitet…',
    scan: 'Scannen Sie diesen Code mit der Kamera des anderen Geräts',
    scanHint: 'Der Code ist fünf Minuten gültig. Gleiches WLAN empfohlen: Manche Firmen- oder Mobilfunknetze sperren direkte Verbindungen.',
    copyLink: 'Link kopieren',
    linkCopied: 'Link kopiert',
    waiting: 'Warten auf das andere Gerät…',
    joining: 'Verbindung mit dem anderen Gerät…',
    connected: 'Die beiden Geräte sind verbunden.',
    sendLabel: 'Legen Sie die zu sendenden Dateien ab',
    sendHint: 'oder tippen Sie zum Auswählen — sie kommen auf dem anderen Gerät an',
    sent: 'Gesendet',
    received: 'Empfangen',
    verified: 'SHA-256-Prüfsumme bestätigt',
    corrupted: 'Datei unvollständig oder verändert — bitte erneut senden',
    save: 'Speichern',
    disconnect: 'Trennen',
    restart: 'Neu beginnen',
    witness: (b) =>
      `Verbindungsaufbau: ${b.requetes} Anfrage${b.requetes > 1 ? 'n' : ''} an vellumpdf.ch, ${kb(b.octetsEnvoyes)} verschlüsselt, für unseren Server unlesbar. Dateien: 0 Byte über unsere Server — sie gehen direkt von Gerät zu Gerät.`,
    errors: {
      relais: 'Der Dienst für den Verbindungsaufbau antwortet nicht. Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.',
      delai: 'Der Code wurde nicht rechtzeitig gescannt. Zeigen Sie einen neuen an.',
      lien: 'Dieser Link ist unvollständig oder abgelaufen. Zeigen Sie auf dem anderen Gerät einen neuen Code an.',
      connexion:
        'Die beiden Geräte erreichen sich nicht direkt: Dieses Netz sperrt vermutlich direkte Verbindungen. Verbinden Sie beide mit demselben WLAN und versuchen Sie es erneut.',
      webrtc: 'Dieser Browser erlaubt keine direkten Verbindungen zwischen Geräten. Versuchen Sie es mit einer aktuellen Version von Chrome, Safari, Firefox oder Edge.',
      annule: 'Übertragung abgebrochen.',
      perdu: 'Die Verbindung zum anderen Gerät ist abgebrochen.',
    },
  },
  it: {
    badge: 'I Suoi file vanno da un dispositivo all’altro, mai dai nostri server',
    intro:
      'Mostri un codice QR su questo dispositivo e lo inquadri con la fotocamera dell’altro: i due si collegano direttamente e Lei scambia file in entrambe le direzioni. I file non passano da nessun server.',
    start: 'Mostra il codice QR',
    preparing: 'Preparazione della connessione…',
    scan: 'Inquadri questo codice con la fotocamera dell’altro dispositivo',
    scanHint: 'Il codice resta valido cinque minuti. Stessa rete Wi-Fi consigliata: alcune reti aziendali o mobili bloccano le connessioni dirette.',
    copyLink: 'Copia il link',
    linkCopied: 'Link copiato',
    waiting: 'In attesa dell’altro dispositivo…',
    joining: 'Connessione all’altro dispositivo…',
    connected: 'I due dispositivi sono collegati.',
    sendLabel: 'Depositi i file da inviare',
    sendHint: 'oppure tocchi per sceglierli — arrivano sull’altro dispositivo',
    sent: 'Inviati',
    received: 'Ricevuti',
    verified: 'impronta SHA-256 verificata',
    corrupted: 'file incompleto o alterato — lo invii di nuovo',
    save: 'Salva',
    disconnect: 'Scollega',
    restart: 'Ricomincia',
    witness: (b) =>
      `Messa in contatto: ${b.requetes} richiest${b.requetes > 1 ? 'e' : 'a'} verso vellumpdf.ch, ${kb(b.octetsEnvoyes)} cifrati che il nostro server non può leggere. File: 0 byte dai nostri server — vanno da un dispositivo all’altro.`,
    errors: {
      relais: 'Il servizio di messa in contatto non risponde. Verifichi la connessione a Internet e riprovi.',
      delai: 'Nessuno ha inquadrato il codice in tempo. Ne mostri uno nuovo.',
      lien: 'Questo link è incompleto o scaduto. Mostri un nuovo codice sull’altro dispositivo.',
      connexion:
        'I due dispositivi non riescono a raggiungersi direttamente: questa rete blocca probabilmente le connessioni dirette. Li colleghi alla stessa rete Wi-Fi e riprovi.',
      webrtc: 'Questo browser non consente connessioni dirette tra dispositivi. Provi con una versione recente di Chrome, Safari, Firefox o Edge.',
      annule: 'Trasferimento annullato.',
      perdu: 'La connessione con l’altro dispositivo si è interrotta.',
    },
  },
  en: {
    badge: 'Your files go from device to device, never through our servers',
    intro:
      'Show a QR code on this device and scan it with the other one’s camera: the two connect directly and you exchange files in both directions. The files go through no server.',
    start: 'Show the QR code',
    preparing: 'Preparing the connection…',
    scan: 'Scan this code with the other device’s camera',
    scanHint: 'The code stays valid for five minutes. Same Wi-Fi recommended: some company or mobile networks block direct connections.',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    waiting: 'Waiting for the other device…',
    joining: 'Connecting to the other device…',
    connected: 'The two devices are connected.',
    sendLabel: 'Drop the files to send',
    sendHint: 'or tap to choose — they arrive on the other device',
    sent: 'Sent',
    received: 'Received',
    verified: 'SHA-256 checksum verified',
    corrupted: 'file incomplete or altered — send it again',
    save: 'Save',
    disconnect: 'Disconnect',
    restart: 'Start again',
    witness: (b) =>
      `Pairing: ${b.requetes} request${b.requetes > 1 ? 's' : ''} to vellumpdf.ch, ${kb(b.octetsEnvoyes)} encrypted, unreadable by our server. Files: 0 bytes through our servers — they go from one device to the other.`,
    errors: {
      relais: 'The pairing service is not responding. Check your internet connection and try again.',
      delai: 'Nobody scanned the code in time. Show a new one.',
      lien: 'This link is incomplete or expired. Show a new code on the other device.',
      connexion:
        'The two devices cannot reach each other directly: this network probably blocks direct connections. Put both on the same Wi-Fi and try again.',
      webrtc: 'This browser does not allow direct connections between devices. Try a recent version of Chrome, Safari, Firefox or Edge.',
      annule: 'Transfer cancelled.',
      perdu: 'The connection with the other device was lost.',
    },
  },
  es: {
    badge: 'Sus archivos van de un dispositivo a otro, nunca por nuestros servidores',
    intro:
      'Muestre un código QR en este dispositivo, léalo con la cámara del otro: ambos se conectan directamente y usted intercambia archivos en ambos sentidos. Los archivos no pasan por ningún servidor.',
    start: 'Mostrar el código QR',
    preparing: 'Preparando la conexión…',
    scan: 'Lea este código con la cámara del otro dispositivo',
    scanHint: 'El código sigue siendo válido durante cinco minutos. Se recomienda la misma red Wi-Fi: algunas redes corporativas o móviles bloquean las conexiones directas.',
    copyLink: 'Copiar el enlace',
    linkCopied: 'Enlace copiado',
    waiting: 'Esperando al otro dispositivo…',
    joining: 'Conectando con el otro dispositivo…',
    connected: 'Los dos dispositivos están conectados.',
    sendLabel: 'Suelte los archivos que desea enviar',
    sendHint: 'o toque para elegirlos — llegan al otro dispositivo',
    sent: 'Enviados',
    received: 'Recibidos',
    verified: 'huella SHA-256 verificada',
    corrupted: 'archivo incompleto o alterado — vuelva a enviarlo',
    save: 'Guardar',
    disconnect: 'Desconectar',
    restart: 'Empezar de nuevo',
    witness: (b) =>
      `Emparejamiento: ${b.requetes} solicitud${b.requetes !== 1 ? 'es' : ''} a vellumpdf.ch, ${kb(b.octetsEnvoyes)} cifrados que nuestro servidor no puede leer. Archivos: 0 bytes por nuestros servidores — van de un dispositivo a otro.`,
    errors: {
      relais: 'El servicio de emparejamiento no responde. Compruebe su conexión a Internet e inténtelo de nuevo.',
      delai: 'Nadie ha leído el código a tiempo. Muestre uno nuevo.',
      lien: 'Este enlace está incompleto o ha caducado. Muestre un código nuevo en el otro dispositivo.',
      connexion:
        'Los dos dispositivos no logran conectarse directamente: es probable que esta red bloquee las conexiones directas. Conéctelos a la misma Wi-Fi e inténtelo de nuevo.',
      webrtc: 'Este navegador no permite conexiones directas entre dispositivos. Pruebe con una versión reciente de Chrome, Safari, Firefox o Edge.',
      annule: 'Transferencia cancelada.',
      perdu: 'Se ha perdido la conexión con el otro dispositivo.',
    },
  },
  pt: {
    badge: 'Seus arquivos vão de um dispositivo para outro, nunca pelos nossos servidores',
    intro:
      'Exiba um código QR neste dispositivo e leia-o com a câmera do outro: os dois se conectam diretamente e você troca arquivos nos dois sentidos. Os arquivos não passam por nenhum servidor.',
    start: 'Exibir o código QR',
    preparing: 'Preparando a conexão…',
    scan: 'Leia este código com a câmera do outro dispositivo',
    scanHint: 'O código é válido por cinco minutos. Recomenda-se a mesma rede Wi-Fi: algumas redes corporativas ou móveis bloqueiam as conexões diretas.',
    copyLink: 'Copiar o link',
    linkCopied: 'Link copiado',
    waiting: 'Aguardando o outro dispositivo…',
    joining: 'Conectando ao outro dispositivo…',
    connected: 'Os dois dispositivos estão conectados.',
    sendLabel: 'Solte os arquivos que deseja enviar',
    sendHint: 'ou toque para escolhê-los — eles chegam no outro dispositivo',
    sent: 'Enviados',
    received: 'Recebidos',
    verified: 'impressão digital SHA-256 verificada',
    corrupted: 'arquivo incompleto ou alterado — envie-o novamente',
    save: 'Salvar',
    disconnect: 'Desconectar',
    restart: 'Recomeçar',
    witness: (b) =>
      `Pareamento: ${b.requetes} ${b.requetes !== 1 ? 'solicitações' : 'solicitação'} a vellumpdf.ch, ${kb(b.octetsEnvoyes)} criptografados que o nosso servidor não consegue ler. Arquivos: 0 bytes pelos nossos servidores — eles vão de um dispositivo para outro.`,
    errors: {
      relais: 'O serviço de pareamento não responde. Verifique a sua conexão com a internet e tente novamente.',
      delai: 'Ninguém leu o código a tempo. Exiba um novo.',
      lien: 'Este link está incompleto ou expirou. Exiba um novo código no outro dispositivo.',
      connexion:
        'Os dois dispositivos não conseguem se conectar diretamente: esta rede provavelmente bloqueia as conexões diretas. Conecte-os à mesma rede Wi-Fi e tente novamente.',
      webrtc: 'Este navegador não permite conexões diretas entre dispositivos. Tente com uma versão recente do Chrome, Safari, Firefox ou Edge.',
      annule: 'Transferência cancelada.',
      perdu: 'A conexão com o outro dispositivo foi perdida.',
    },
  },
  hi: {
    badge: 'आपकी फ़ाइलें एक डिवाइस से दूसरे तक जाती हैं, हमारे सर्वरों से कभी नहीं',
    intro:
      'इस डिवाइस पर एक QR कोड दिखाएँ, उसे दूसरे डिवाइस के कैमरे से स्कैन करें: दोनों सीधे जुड़ जाते हैं और आप दोनों दिशाओं में फ़ाइलें भेज सकते हैं। फ़ाइलें किसी सर्वर से होकर नहीं गुज़रतीं।',
    start: 'QR कोड दिखाएँ',
    preparing: 'कनेक्शन तैयार हो रहा है…',
    scan: 'इस कोड को दूसरे डिवाइस के कैमरे से स्कैन करें',
    scanHint: 'कोड पाँच मिनट तक मान्य रहता है। एक ही Wi-Fi बेहतर है: कुछ कंपनी या मोबाइल नेटवर्क सीधे कनेक्शन रोक देते हैं।',
    copyLink: 'लिंक कॉपी करें',
    linkCopied: 'लिंक कॉपी हो गया',
    waiting: 'दूसरे डिवाइस का इंतज़ार…',
    joining: 'दूसरे डिवाइस से जुड़ रहा है…',
    connected: 'दोनों डिवाइस जुड़ गए हैं।',
    sendLabel: 'भेजने वाली फ़ाइलें छोड़ें',
    sendHint: 'या चुनने के लिए टैप करें — वे दूसरे डिवाइस पर पहुँचती हैं',
    sent: 'भेजी गईं',
    received: 'मिलीं',
    verified: 'SHA-256 फ़िंगरप्रिंट सत्यापित',
    corrupted: 'फ़ाइल अधूरी या बदली हुई है — दोबारा भेजें',
    save: 'सहेजें',
    disconnect: 'डिस्कनेक्ट करें',
    restart: 'फिर से शुरू करें',
    witness: (b) =>
      `कनेक्शन बनाना: vellumpdf.ch को ${b.requetes} अनुरोध, ${ko(b.octetsEnvoyes)} एन्क्रिप्टेड, जिन्हें हमारा सर्वर पढ़ नहीं सकता। फ़ाइलें: हमारे सर्वरों से 0 बाइट — वे एक डिवाइस से दूसरे तक जाती हैं।`,
    errors: {
      relais: 'कनेक्शन जोड़ने वाली सेवा जवाब नहीं दे रही। अपना इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।',
      delai: 'किसी ने समय पर कोड स्कैन नहीं किया। नया कोड दिखाएँ।',
      lien: 'यह लिंक अधूरा या पुराना है। दूसरे डिवाइस पर नया कोड दिखाएँ।',
      connexion:
        'दोनों डिवाइस सीधे एक-दूसरे तक नहीं पहुँच पा रहे: यह नेटवर्क संभवतः सीधे कनेक्शन रोकता है। उन्हें एक ही Wi-Fi पर लाएँ और फिर कोशिश करें।',
      webrtc: 'यह ब्राउज़र डिवाइसों के बीच सीधे कनेक्शन की अनुमति नहीं देता। Chrome, Safari, Firefox या Edge के किसी नए संस्करण के साथ कोशिश करें।',
      annule: 'ट्रांसफ़र रद्द किया गया।',
      perdu: 'दूसरे डिवाइस से कनेक्शन टूट गया।',
    },
  },
  ar: {
    badge: 'تنتقل ملفاتك من جهاز إلى آخر، ولا تمر أبدًا عبر خوادمنا',
    intro:
      'اعرض رمز QR على هذا الجهاز، واقرأه بكاميرا الجهاز الآخر: يتصل الجهازان مباشرة وتتبادلان الملفات في الاتجاهين. لا تمر الملفات عبر أي خادم.',
    start: 'عرض رمز QR',
    preparing: 'جارٍ تحضير الاتصال…',
    scan: 'اقرأ هذا الرمز بكاميرا الجهاز الآخر',
    scanHint: 'يبقى الرمز صالحًا خمس دقائق. يُنصح باستخدام شبكة Wi-Fi نفسها: فبعض شبكات الشركات أو الهاتف المحمول تحجب الاتصالات المباشرة.',
    copyLink: 'نسخ الرابط',
    linkCopied: 'تم نسخ الرابط',
    waiting: 'بانتظار الجهاز الآخر…',
    joining: 'جارٍ الاتصال بالجهاز الآخر…',
    connected: 'الجهازان متصلان.',
    sendLabel: 'أفلت الملفات المراد إرسالها',
    sendHint: 'أو المس للاختيار — تصل إلى الجهاز الآخر',
    sent: 'المُرسَلة',
    received: 'المُستلَمة',
    verified: 'تم التحقق من بصمة SHA-256',
    corrupted: 'ملف غير مكتمل أو معدَّل — أعد إرساله',
    save: 'حفظ',
    disconnect: 'قطع الاتصال',
    restart: 'البدء من جديد',
    witness: (b) =>
      `الربط بين الجهازين: ${formaAr(b.requetes, 'طلب واحد', 'طلبان', 'طلبات', 'طلبًا')} إلى vellumpdf.ch، و${Math.max(1, Math.round(b.octetsEnvoyes / 1024))} ك.ب مشفّرة لا يستطيع خادمنا قراءتها. الملفات: 0 بايت عبر خوادمنا — فهي تنتقل من جهاز إلى آخر.`,
    errors: {
      relais: 'خدمة الربط لا تستجيب. تحقق من اتصالك بالإنترنت وأعد المحاولة.',
      delai: 'لم يقرأ أحد الرمز في الوقت المناسب. اعرض رمزًا جديدًا.',
      lien: 'هذا الرابط غير مكتمل أو منتهي الصلاحية. اعرض رمزًا جديدًا على الجهاز الآخر.',
      connexion:
        'يتعذّر على الجهازين الوصول إلى بعضهما مباشرة: على الأرجح تحجب هذه الشبكة الاتصالات المباشرة. صِلهما بشبكة Wi-Fi نفسها وأعد المحاولة.',
      webrtc: 'لا يتيح هذا المتصفح الاتصالات المباشرة بين الأجهزة. جرّب إصدارًا حديثًا من Chrome أو Safari أو Firefox أو Edge.',
      annule: 'أُلغي النقل.',
      perdu: 'فُقد الاتصال بالجهاز الآخر.',
    },
  },
  th: {
    badge: 'ไฟล์ของคุณไปจากอุปกรณ์หนึ่งสู่อีกอุปกรณ์หนึ่ง ไม่เคยผ่านเซิร์ฟเวอร์ของเรา',
    intro:
      'แสดงคิวอาร์โค้ดบนอุปกรณ์นี้ แล้วสแกนด้วยกล้องของอีกเครื่อง ทั้งสองเครื่องจะเชื่อมต่อกันโดยตรง และคุณแลกเปลี่ยนไฟล์ได้ทั้งสองทิศทาง ไฟล์ไม่ผ่านเซิร์ฟเวอร์ใดเลย',
    start: 'แสดงคิวอาร์โค้ด',
    preparing: 'กำลังเตรียมการเชื่อมต่อ…',
    scan: 'สแกนโค้ดนี้ด้วยกล้องของอีกอุปกรณ์',
    scanHint: 'โค้ดมีผลห้านาที แนะนำให้ใช้ Wi-Fi เดียวกัน เพราะเครือข่ายขององค์กรหรือมือถือบางแห่งบล็อกการเชื่อมต่อโดยตรง',
    copyLink: 'คัดลอกลิงก์',
    linkCopied: 'คัดลอกลิงก์แล้ว',
    waiting: 'กำลังรออีกอุปกรณ์…',
    joining: 'กำลังเชื่อมต่อกับอีกอุปกรณ์…',
    connected: 'อุปกรณ์ทั้งสองเชื่อมต่อกันแล้ว',
    sendLabel: 'วางไฟล์ที่ต้องการส่ง',
    sendHint: 'หรือแตะเพื่อเลือก ไฟล์จะไปถึงอีกอุปกรณ์',
    sent: 'ส่งแล้ว',
    received: 'ได้รับแล้ว',
    verified: 'ตรวจสอบค่าแฮช SHA-256 แล้ว',
    corrupted: 'ไฟล์ไม่สมบูรณ์หรือถูกเปลี่ยนแปลง โปรดส่งใหม่',
    save: 'บันทึก',
    disconnect: 'ตัดการเชื่อมต่อ',
    restart: 'เริ่มใหม่',
    witness: (b) =>
      `การเชื่อมต่อ: ${b.requetes} คำขอไปยัง vellumpdf.ch ข้อมูลเข้ารหัส ${kb(b.octetsEnvoyes)} ซึ่งเซิร์ฟเวอร์ของเราอ่านไม่ได้ ไฟล์: 0 ไบต์ผ่านเซิร์ฟเวอร์ของเรา เพราะไฟล์ไปจากอุปกรณ์หนึ่งสู่อีกอุปกรณ์หนึ่ง`,
    errors: {
      relais: 'บริการเชื่อมต่อไม่ตอบสนอง โปรดตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองอีกครั้ง',
      delai: 'ไม่มีใครสแกนโค้ดทันเวลา โปรดแสดงโค้ดใหม่',
      lien: 'ลิงก์นี้ไม่สมบูรณ์หรือหมดอายุ โปรดแสดงโค้ดใหม่บนอีกอุปกรณ์',
      connexion:
        'อุปกรณ์ทั้งสองเชื่อมต่อกันโดยตรงไม่ได้ เครือข่ายนี้น่าจะบล็อกการเชื่อมต่อโดยตรง โปรดใช้ Wi-Fi เดียวกันแล้วลองอีกครั้ง',
      webrtc: 'เบราว์เซอร์นี้ไม่รองรับการเชื่อมต่อโดยตรงระหว่างอุปกรณ์ โปรดลองใช้ Chrome, Safari, Firefox หรือ Edge เวอร์ชันล่าสุด',
      annule: 'ยกเลิกการถ่ายโอนแล้ว',
      perdu: 'การเชื่อมต่อกับอีกอุปกรณ์ขาดหาย',
    },
  },
  ja: {
    badge: 'ファイルはデバイスからデバイスへ移動し、当社のサーバーを経由することはありません',
    intro:
      'このデバイスにQRコードを表示し、もう一方のデバイスのカメラで読み取ってください。2つのデバイスが直接つながり、双方向でファイルをやり取りできます。ファイルがサーバーを経由することはありません。',
    start: 'QRコードを表示',
    preparing: '接続を準備しています…',
    scan: 'もう一方のデバイスのカメラで、このコードを読み取ってください',
    scanHint: 'コードの有効期限は5分です。同じWi-Fiネットワークをおすすめします。企業ネットワークや携帯回線の一部は、直接接続をブロックします。',
    copyLink: 'リンクをコピー',
    linkCopied: 'リンクをコピーしました',
    waiting: 'もう一方のデバイスを待っています…',
    joining: 'もう一方のデバイスに接続しています…',
    connected: '2つのデバイスが接続されました。',
    sendLabel: '送信するファイルをドロップ',
    sendHint: 'またはタップして選択します。もう一方のデバイスに届きます',
    sent: '送信済み',
    received: '受信済み',
    verified: 'SHA-256フィンガープリントを確認済み',
    corrupted: 'ファイルが不完全か、改変されています。もう一度送信してください',
    save: '保存',
    disconnect: '切断',
    restart: 'やり直す',
    witness: (b) =>
      `ペアリング：vellumpdf.chへのリクエスト${b.requetes}件、当社のサーバーが読み取れない暗号化データ${kb(b.octetsEnvoyes)}。ファイル：当社のサーバーを経由するデータは0バイト。ファイルはデバイスからデバイスへ移動します。`,
    errors: {
      relais: 'ペアリングサービスが応答しません。インターネット接続をご確認のうえ、もう一度お試しください。',
      delai: 'コードが時間内に読み取られませんでした。新しいコードを表示してください。',
      lien: 'このリンクは不完全か、有効期限が切れています。もう一方のデバイスで、新しいコードを表示してください。',
      connexion:
        '2つのデバイスが直接接続できません。このネットワークは、おそらく直接接続をブロックしています。両方を同じWi-Fiネットワークにつないで、もう一度お試しください。',
      webrtc: 'このブラウザーでは、デバイス間の直接接続を利用できません。Chrome、Safari、Firefox、Edgeの新しいバージョンでお試しください。',
      annule: '転送をキャンセルしました。',
      perdu: 'もう一方のデバイスとの接続が失われました。',
    },
  },
  uk: {
    badge: 'Ваші файли йдуть з одного пристрою на інший, ніколи через наші сервери',
    intro:
      'Покажіть QR-код на цьому пристрої й зчитайте його камерою іншого: обидва зʼєднуються напряму, і Ви обмінюєтеся файлами в обидва боки. Файли не проходять через жоден сервер.',
    start: 'Показати QR-код',
    preparing: 'Підготовка зʼєднання…',
    scan: 'Зчитайте цей код камерою іншого пристрою',
    scanHint: 'Код дійсний пʼять хвилин. Рекомендується та сама мережа Wi-Fi: деякі корпоративні чи мобільні мережі блокують прямі зʼєднання.',
    copyLink: 'Скопіювати посилання',
    linkCopied: 'Посилання скопійовано',
    waiting: 'Очікування іншого пристрою…',
    joining: 'Підключення до іншого пристрою…',
    connected: 'Обидва пристрої зʼєднано.',
    sendLabel: 'Перетягніть файли, які хочете надіслати',
    sendHint: 'або торкніться, щоб їх вибрати: вони надходять на інший пристрій',
    sent: 'Надіслано',
    received: 'Отримано',
    verified: 'відбиток SHA-256 перевірено',
    corrupted: 'файл неповний або змінений: надішліть його ще раз',
    save: 'Зберегти',
    disconnect: 'Відʼєднати',
    restart: 'Почати спочатку',
    witness: (b) =>
      `Зіставлення: запитів до vellumpdf.ch: ${b.requetes}, ${kb(b.octetsEnvoyes)} зашифрованих даних, які наш сервер не може прочитати. Файли: 0 байтів через наші сервери: вони йдуть з одного пристрою на інший.`,
    errors: {
      relais: 'Служба зіставлення не відповідає. Перевірте Ваше зʼєднання з інтернетом і спробуйте ще раз.',
      delai: 'Ніхто не зчитав код вчасно. Покажіть новий.',
      lien: 'Це посилання неповне або недійсне. Покажіть новий код на іншому пристрої.',
      connexion:
        'Обидва пристрої не можуть зʼєднатися напряму: ця мережа, імовірно, блокує прямі зʼєднання. Підключіть їх до тієї самої мережі Wi-Fi й спробуйте ще раз.',
      webrtc: 'Цей браузер не дозволяє прямих зʼєднань між пристроями. Спробуйте з новою версією Chrome, Safari, Firefox чи Edge.',
      annule: 'Передавання скасовано.',
      perdu: 'Зʼєднання з іншим пристроєм втрачено.',
    },
  },
  ko: {
    badge: '파일은 한 기기에서 다른 기기로 전달되며, 저희 서버를 거치지 않습니다',
    intro:
      '이 기기에 QR 코드를 표시하고 다른 기기의 카메라로 읽으세요. 두 기기가 직접 연결되어 양방향으로 파일을 주고받을 수 있습니다. 파일은 어떤 서버도 거치지 않습니다.',
    start: 'QR 코드 표시',
    preparing: '연결을 준비하는 중…',
    scan: '다른 기기의 카메라로 이 코드를 읽으세요',
    scanHint: '코드는 5분 동안 유효합니다. 같은 Wi-Fi 네트워크를 권장합니다. 일부 회사망이나 모바일망은 직접 연결을 차단합니다.',
    copyLink: '링크 복사',
    linkCopied: '링크를 복사했습니다',
    waiting: '다른 기기를 기다리는 중…',
    joining: '다른 기기에 연결하는 중…',
    connected: '두 기기가 연결되었습니다.',
    sendLabel: '보낼 파일을 놓으세요',
    sendHint: '또는 탭하여 선택하세요. 파일이 다른 기기에 도착합니다',
    sent: '보낸 파일',
    received: '받은 파일',
    verified: 'SHA-256 지문 확인됨',
    corrupted: '파일이 불완전하거나 변경되었습니다. 다시 보내 주세요',
    save: '저장',
    disconnect: '연결 해제',
    restart: '다시 시작',
    witness: (b) =>
      `페어링: vellumpdf.ch에 대한 요청 ${b.requetes}건, 저희 서버가 읽을 수 없는 암호화된 데이터 ${kb(b.octetsEnvoyes)}. 파일: 저희 서버를 거친 데이터 0바이트 — 파일은 한 기기에서 다른 기기로 전달됩니다.`,
    errors: {
      relais: '페어링 서비스가 응답하지 않습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',
      delai: '제때 코드를 읽은 사람이 없습니다. 새 코드를 표시해 주세요.',
      lien: '이 링크가 불완전하거나 만료되었습니다. 다른 기기에서 새 코드를 표시해 주세요.',
      connexion:
        '두 기기가 직접 연결되지 않습니다. 이 네트워크가 직접 연결을 차단하는 것 같습니다. 두 기기를 같은 Wi-Fi 네트워크에 연결하고 다시 시도해 주세요.',
      webrtc: '이 브라우저는 기기 간 직접 연결을 지원하지 않습니다. 최신 버전의 Chrome, Safari, Firefox 또는 Edge에서 시도해 보세요.',
      annule: '전송이 취소되었습니다.',
      perdu: '다른 기기와의 연결이 끊어졌습니다.',
    },
  },
  ru: {
    badge: 'ваши файлы идут с одного устройства на другое, а не через наши серверы',
    intro:
      'Покажите QR-код на этом устройстве, считайте его камерой другого: оба устройства соединятся напрямую, и вы сможете обмениваться файлами в обе стороны. Файлы не проходят ни через какой сервер.',
    start: 'Показать QR-код',
    preparing: 'Подготовка соединения…',
    scan: 'Считайте этот код камерой другого устройства',
    scanHint: 'Код действителен пять минут. Лучше использовать одну сеть Wi-Fi: некоторые корпоративные и мобильные сети блокируют прямые соединения.',
    copyLink: 'Скопировать ссылку',
    linkCopied: 'Ссылка скопирована',
    waiting: 'Ожидание другого устройства…',
    joining: 'Соединение с другим устройством…',
    connected: 'Оба устройства соединены.',
    sendLabel: 'Перетащите файлы для отправки',
    sendHint: 'или нажмите, чтобы выбрать — они придут на другое устройство',
    sent: 'Отправлено',
    received: 'Получено',
    verified: 'хэш SHA-256 проверен',
    corrupted: 'файл неполный или изменён — отправьте его снова',
    save: 'Сохранить',
    disconnect: 'Отключить',
    restart: 'Начать заново',
    witness: (b) =>
      `Установление связи: запросов к vellumpdf.ch — ${b.requetes}, ${ko(b.octetsEnvoyes)} в зашифрованном виде, которые наш сервер прочитать не может. Файлы: 0 байт через наши серверы — они идут с устройства на устройство.`,
    errors: {
      relais: 'Служба установления связи не отвечает. Проверьте подключение к интернету и повторите попытку.',
      delai: 'Никто не считал код вовремя. Покажите новый.',
      lien: 'Эта ссылка неполная или устарела. Покажите новый код на другом устройстве.',
      connexion:
        'Два устройства не могут соединиться напрямую: эта сеть, скорее всего, блокирует прямые соединения. Подключите их к одной сети Wi-Fi и повторите попытку.',
      webrtc: 'Этот браузер не позволяет прямые соединения между устройствами. Попробуйте свежую версию Chrome, Safari, Firefox или Edge.',
      annule: 'Передача отменена.',
      perdu: 'Соединение с другим устройством потеряно.',
    },
  },
  zh: {
    badge: '您的文件在设备之间直接传输，绝不经过我们的服务器',
    intro:
      '在这台设备上显示二维码，用另一台设备的相机扫描：两台设备会直接连接，并可双向传输文件。文件不会经过任何服务器。',
    start: '显示二维码',
    preparing: '正在准备连接…',
    scan: '请用另一台设备的相机扫描此二维码',
    scanHint: '二维码五分钟内有效。建议使用同一个 Wi-Fi：有些企业网络或移动网络会阻止直接连接。',
    copyLink: '复制链接',
    linkCopied: '链接已复制',
    waiting: '正在等待另一台设备…',
    joining: '正在连接另一台设备…',
    connected: '两台设备已连接。',
    sendLabel: '请放入要发送的文件',
    sendHint: '或点按选择——它们会出现在另一台设备上',
    sent: '已发送',
    received: '已接收',
    verified: '已验证 SHA-256 指纹',
    corrupted: '文件不完整或已被改动——请重新发送',
    save: '保存',
    disconnect: '断开连接',
    restart: '重新开始',
    witness: (b) =>
      `建立连接：向 vellumpdf.ch 发出 ${b.requetes} 个请求，共 ${kb(b.octetsEnvoyes)} 的加密数据，我们的服务器无法读取。文件：经我们服务器传输的为 0 字节——它们在设备之间直接传输。`,
    errors: {
      relais: '连接服务没有响应。请检查您的网络连接，然后重试。',
      delai: '没有人在规定时间内扫描二维码。请重新显示一个新的二维码。',
      lien: '此链接不完整或已过期。请在另一台设备上重新显示一个新的二维码。',
      connexion:
        '两台设备无法直接连通：此网络很可能阻止了直接连接。请把它们连到同一个 Wi-Fi，然后重试。',
      webrtc: '此浏览器不支持设备之间的直接连接。请尝试使用较新版本的 Chrome、Safari、Firefox 或 Edge。',
      annule: '传输已取消。',
      perdu: '与另一台设备的连接已中断。',
    },
  },
  pl: {
    badge: 'Twoje pliki przechodzą z jednego urządzenia na drugie, nigdy przez nasze serwery',
    intro:
      'Wyświetl kod QR na tym urządzeniu i zeskanuj go kamerą drugiego: oba urządzenia łączą się bezpośrednio, a Ty wymieniasz pliki w obie strony. Pliki nie przechodzą przez żaden serwer.',
    start: 'Wyświetl kod QR',
    preparing: 'Przygotowywanie połączenia…',
    scan: 'Zeskanuj ten kod kamerą drugiego urządzenia',
    scanHint: 'Kod jest ważny przez pięć minut. Zalecana jest ta sama sieć Wi-Fi: niektóre sieci firmowe lub komórkowe blokują bezpośrednie połączenia.',
    copyLink: 'Skopiuj link',
    linkCopied: 'Link skopiowany',
    waiting: 'Oczekiwanie na drugie urządzenie…',
    joining: 'Łączenie z drugim urządzeniem…',
    connected: 'Oba urządzenia są połączone.',
    sendLabel: 'Upuść pliki, które chcesz wysłać',
    sendHint: 'albo dotknij, aby je wybrać — trafią na drugie urządzenie',
    sent: 'Wysłane',
    received: 'Odebrane',
    verified: 'zweryfikowany odcisk SHA-256',
    corrupted: 'plik niekompletny lub zmieniony — wyślij go ponownie',
    save: 'Zapisz',
    disconnect: 'Rozłącz',
    restart: 'Zacznij od nowa',
    witness: (b) =>
      `Parowanie: ${b.requetes} ${b.requetes === 1 ? 'zapytanie' : b.requetes % 10 >= 2 && b.requetes % 10 <= 4 && !(b.requetes % 100 >= 12 && b.requetes % 100 <= 14) ? 'zapytania' : 'zapytań'} do vellumpdf.ch, ${kb(b.octetsEnvoyes)} zaszyfrowanych, których nasz serwer nie potrafi odczytać. Pliki: 0 bajtów przez nasze serwery — przechodzą z jednego urządzenia na drugie.`,
    errors: {
      relais: 'Usługa parowania nie odpowiada. Sprawdź swoje połączenie internetowe i spróbuj ponownie.',
      delai: 'Nikt nie zeskanował kodu na czas. Wyświetl nowy.',
      lien: 'Ten link jest niekompletny albo wygasł. Wyświetl nowy kod na drugim urządzeniu.',
      connexion:
        'Oba urządzenia nie mogą połączyć się bezpośrednio: ta sieć prawdopodobnie blokuje bezpośrednie połączenia. Połącz je z tą samą siecią Wi-Fi i spróbuj ponownie.',
      webrtc: 'Ta przeglądarka nie pozwala na bezpośrednie połączenia między urządzeniami. Spróbuj z aktualną wersją Chrome, Safari, Firefox lub Edge.',
      annule: 'Transfer anulowany.',
      perdu: 'Połączenie z drugim urządzeniem zostało utracone.',
    },
  },
  tr: {
    badge: 'Dosyalarınız bir cihazdan diğerine gider, asla sunucularımızdan geçmez',
    intro:
      'Bu cihazda bir QR kodu gösterin ve diğerinin kamerasıyla okutun: ikisi doğrudan bağlanır ve dosyaları iki yönde de değiş tokuş edersiniz. Dosyalar hiçbir sunucudan geçmez.',
    start: 'QR kodunu göster',
    preparing: 'Bağlantı hazırlanıyor…',
    scan: 'Bu kodu diğer cihazın kamerasıyla okutun',
    scanHint: 'Kod beş dakika geçerlidir. Aynı Wi-Fi ağı önerilir: bazı kurumsal veya mobil ağlar doğrudan bağlantıları engeller.',
    copyLink: 'Bağlantıyı kopyala',
    linkCopied: 'Bağlantı kopyalandı',
    waiting: 'Diğer cihaz bekleniyor…',
    joining: 'Diğer cihaza bağlanılıyor…',
    connected: 'İki cihaz bağlandı.',
    sendLabel: 'Göndermek istediğiniz dosyaları bırakın',
    sendHint: 'veya seçmek için dokunun — diğer cihaza ulaşırlar',
    sent: 'Gönderilenler',
    received: 'Alınanlar',
    verified: 'SHA-256 parmak izi doğrulandı',
    corrupted: 'eksik veya değiştirilmiş dosya — yeniden gönderin',
    save: 'Kaydet',
    disconnect: 'Bağlantıyı kes',
    restart: 'Yeniden başla',
    witness: (b) =>
      `Eşleştirme: vellumpdf.ch’ye ${b.requetes} istek, sunucumuzun okuyamadığı ${kb(b.octetsEnvoyes)} şifreli veri. Dosyalar: sunucularımızdan 0 bayt — bir cihazdan diğerine giderler.`,
    errors: {
      relais: 'Eşleştirme hizmeti yanıt vermiyor. İnternet bağlantınızı kontrol edin ve tekrar deneyin.',
      delai: 'Kimse kodu zamanında okutmadı. Yeni bir tane gösterin.',
      lien: 'Bu bağlantı eksik veya süresi doldu. Diğer cihazda yeni bir kod gösterin.',
      connexion:
        'İki cihaz doğrudan bağlanamıyor: bu ağ muhtemelen doğrudan bağlantıları engelliyor. İkisini aynı Wi-Fi ağına bağlayın ve tekrar deneyin.',
      webrtc: 'Bu tarayıcı cihazlar arasında doğrudan bağlantıya izin vermiyor. Chrome, Safari, Firefox veya Edge’in güncel bir sürümünü deneyin.',
      annule: 'Aktarım iptal edildi.',
      perdu: 'Diğer cihazla bağlantı kayboldu.',
    },
  },
  id: {
    badge: 'Berkas Anda berpindah dari satu perangkat ke perangkat lain, tidak pernah melalui server kami',
    intro:
      'Tampilkan kode QR di perangkat ini dan baca dengan kamera perangkat lain: keduanya langsung terhubung dan Anda dapat bertukar berkas dalam kedua arah. Berkas tidak melewati server mana pun.',
    start: 'Tampilkan kode QR',
    preparing: 'Menyiapkan koneksi…',
    scan: 'Baca kode ini dengan kamera perangkat lain',
    scanHint: 'Kode ini berlaku selama lima menit. Disarankan menggunakan jaringan Wi-Fi yang sama: beberapa jaringan perusahaan atau seluler memblokir koneksi langsung.',
    copyLink: 'Salin tautan',
    linkCopied: 'Tautan disalin',
    waiting: 'Menunggu perangkat lain…',
    joining: 'Menghubungkan ke perangkat lain…',
    connected: 'Kedua perangkat telah terhubung.',
    sendLabel: 'Letakkan berkas yang ingin dikirim',
    sendHint: 'atau ketuk untuk memilihnya — berkas akan tiba di perangkat lain',
    sent: 'Terkirim',
    received: 'Diterima',
    verified: 'sidik jari SHA-256 terverifikasi',
    corrupted: 'berkas tidak lengkap atau berubah — kirim ulang',
    save: 'Simpan',
    disconnect: 'Putuskan sambungan',
    restart: 'Mulai lagi',
    witness: (b) =>
      `Pemasangan: ${b.requetes} permintaan ke vellumpdf.ch, ${kb(b.octetsEnvoyes)} terenkripsi yang tidak dapat dibaca server kami. Berkas: 0 byte melalui server kami — berkas berpindah langsung dari satu perangkat ke perangkat lain.`,
    errors: {
      relais: 'Layanan pemasangan tidak merespons. Periksa koneksi internet Anda dan coba lagi.',
      delai: 'Tidak ada yang membaca kode tepat waktu. Tampilkan kode baru.',
      lien: 'Tautan ini tidak lengkap atau telah kedaluwarsa. Tampilkan kode baru di perangkat lain.',
      connexion:
        'Kedua perangkat tidak dapat terhubung secara langsung: jaringan ini kemungkinan memblokir koneksi langsung. Hubungkan keduanya ke jaringan Wi-Fi yang sama dan coba lagi.',
      webrtc: 'Peramban ini tidak mengizinkan koneksi langsung antar perangkat. Coba dengan versi terbaru Chrome, Safari, Firefox, atau Edge.',
      annule: 'Transfer dibatalkan.',
      perdu: 'Koneksi dengan perangkat lain terputus.',
    },
  },
  nl: {
    badge: 'Uw bestanden gaan rechtstreeks van apparaat naar apparaat, nooit via onze servers',
    intro:
      'Toon een QR-code op dit apparaat en scan deze met de camera van het andere: beide verbinden rechtstreeks en u wisselt bestanden in beide richtingen uit. De bestanden gaan door geen enkele server.',
    start: 'QR-code tonen',
    preparing: 'Verbinding wordt voorbereid…',
    scan: 'Scan deze code met de camera van het andere apparaat',
    scanHint: 'De code blijft vijf minuten geldig. Zelfde wifi aanbevolen: sommige bedrijfs- of mobiele netwerken blokkeren rechtstreekse verbindingen.',
    copyLink: 'Link kopiëren',
    linkCopied: 'Link gekopieerd',
    waiting: 'Wachten op het andere apparaat…',
    joining: 'Verbinding maken met het andere apparaat…',
    connected: 'Beide apparaten zijn verbonden.',
    sendLabel: 'Sleep hier de te verzenden bestanden naartoe',
    sendHint: 'of tik om te kiezen — ze komen aan op het andere apparaat',
    sent: 'Verzonden',
    received: 'Ontvangen',
    verified: 'SHA-256-vingerafdruk geverifieerd',
    corrupted: 'bestand onvolledig of gewijzigd — verstuur het opnieuw',
    save: 'Opslaan',
    disconnect: 'Verbinding verbreken',
    restart: 'Opnieuw beginnen',
    witness: (b) =>
      `Koppeling: ${b.requetes} verzoek${b.requetes !== 1 ? 'en' : ''} aan vellumpdf.ch, ${kb(b.octetsEnvoyes)} versleuteld, onleesbaar voor onze server. Bestanden: 0 bytes via onze servers — ze gaan rechtstreeks van het ene apparaat naar het andere.`,
    errors: {
      relais: 'De koppelingsdienst reageert niet. Controleer uw internetverbinding en probeer het opnieuw.',
      delai: 'Niemand heeft de code op tijd gescand. Toon een nieuwe.',
      lien: 'Deze link is onvolledig of verlopen. Toon een nieuwe code op het andere apparaat.',
      connexion:
        'De twee apparaten kunnen elkaar niet rechtstreeks bereiken: dit netwerk blokkeert waarschijnlijk rechtstreekse verbindingen. Zet beide op hetzelfde wifinetwerk en probeer het opnieuw.',
      webrtc: 'Deze browser staat geen rechtstreekse verbindingen tussen apparaten toe. Probeer een recente versie van Chrome, Safari, Firefox of Edge.',
      annule: 'Overdracht geannuleerd.',
      perdu: 'De verbinding met het andere apparaat is verbroken.',
    },
  },
  vi: {
    badge: 'Tệp của bạn đi thẳng từ thiết bị này sang thiết bị kia, không bao giờ qua máy chủ của chúng tôi',
    intro:
      'Hiển thị một mã QR trên thiết bị này, quét mã đó bằng camera của thiết bị kia: hai thiết bị sẽ kết nối trực tiếp và bạn có thể trao đổi tệp theo cả hai chiều. Tệp không đi qua bất kỳ máy chủ nào.',
    start: 'Hiển thị mã QR',
    preparing: 'Đang chuẩn bị kết nối…',
    scan: 'Quét mã này bằng camera của thiết bị kia',
    scanHint: 'Mã có hiệu lực trong năm phút. Nên dùng cùng mạng Wi-Fi: một số mạng công ty hoặc mạng di động chặn kết nối trực tiếp.',
    copyLink: 'Sao chép liên kết',
    linkCopied: 'Đã sao chép liên kết',
    waiting: 'Đang chờ thiết bị kia…',
    joining: 'Đang kết nối với thiết bị kia…',
    connected: 'Cả hai thiết bị đã được kết nối.',
    sendLabel: 'Thả các tệp cần gửi vào đây',
    sendHint: 'hoặc chạm để chọn — tệp sẽ đến thiết bị kia',
    sent: 'Đã gửi',
    received: 'Đã nhận',
    verified: 'đã xác minh mã băm SHA-256',
    corrupted: 'tệp không đầy đủ hoặc đã bị thay đổi — hãy gửi lại',
    save: 'Lưu',
    disconnect: 'Ngắt kết nối',
    restart: 'Bắt đầu lại',
    witness: (b) =>
      `Kết nối: ${b.requetes} yêu cầu đến vellumpdf.ch, ${kb(b.octetsEnvoyes)} đã mã hóa mà máy chủ của chúng tôi không thể đọc được. Tệp: 0 byte qua máy chủ của chúng tôi — chúng đi thẳng từ thiết bị này sang thiết bị kia.`,
    errors: {
      relais: 'Dịch vụ kết nối không phản hồi. Hãy kiểm tra kết nối internet của bạn và thử lại.',
      delai: 'Không ai quét mã kịp thời gian. Hãy hiển thị một mã mới.',
      lien: 'Liên kết này không đầy đủ hoặc đã hết hạn. Hãy hiển thị một mã mới trên thiết bị kia.',
      connexion:
        'Hai thiết bị không thể kết nối trực tiếp với nhau: mạng này có lẽ đang chặn các kết nối trực tiếp. Hãy đưa cả hai vào cùng một mạng Wi-Fi và thử lại.',
      webrtc: 'Trình duyệt này không cho phép kết nối trực tiếp giữa các thiết bị. Hãy thử với một phiên bản Chrome, Safari, Firefox hoặc Edge gần đây.',
      annule: 'Đã hủy việc truyền tệp.',
      perdu: 'Kết nối với thiết bị kia đã bị mất.',
    },
  },
}

/** Code QR dessiné en SVG : net à toute taille, sans image ni canvas. */
function CodeQr({ texte }: { texte: string }) {
  const { taille, chemin } = useMemo(() => {
    const qr = qrcode(0, 'M')
    qr.addData(texte)
    qr.make()
    const n = qr.getModuleCount()
    let d = ''
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`
    }
    return { taille: n + 8, chemin: d }
  }, [texte])
  return (
    <svg
      viewBox={`0 0 ${taille} ${taille}`}
      className="size-64 max-w-full rounded-2xl bg-white"
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR"
    >
      <rect width={taille} height={taille} fill="#fff" />
      <path d={chemin} fill="#0f1a17" />
    </svg>
  )
}

function Progression({ fait, total }: { fait: number; total: number }) {
  const p = total > 0 ? Math.min(100, Math.round((fait / total) * 100)) : 100
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-900/10">
      <div className="h-full bg-gold-400 transition-[width]" style={{ width: `${p}%` }} />
    </div>
  )
}

export default function TransfertAppareils() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [etape, setEtape] = useState<Etape>('accueil')
  const [lien, setLien] = useState('')
  const [copie, setCopie] = useState(false)
  const [erreur, setErreur] = useState('')
  const [envoyes, setEnvoyes] = useState<FichierEnvoye[]>([])
  const [recus, setRecus] = useState<FichierRecu[]>([])
  const [bilan, setBilan] = useState<BilanRelais | null>(null)
  const session = useRef<SessionTransfert | null>(null)

  const nouvelleSession = () => {
    session.current?.fermer()
    const s = new SessionTransfert({
      connecte: () => {
        setBilan({ ...s.bilanRelais })
        setEtape('connecte')
      },
      deconnecte: () => {
        if (session.current !== s) return
        setErreur(t.errors.perdu)
        setEtape('erreur')
      },
      envoye: (f) => setEnvoyes((l) => [...l.filter((x) => x.id !== f.id), f]),
      recu: (f) => setRecus((l) => [...l.filter((x) => x.id !== f.id), f]),
    })
    session.current = s
    setEnvoyes([])
    setRecus([])
    setBilan(null)
    setErreur('')
    return s
  }

  const echec = (e: unknown) => {
    const code: CodeErreur = e instanceof ErreurTransfert ? e.code : 'connexion'
    if (code === 'annule') return
    setErreur(t.errors[code])
    setEtape('erreur')
  }

  // Page ouverte depuis le code QR : on rejoint aussitôt, puis on efface la
  // clé de la barre d'adresse (et de l'historique) — elle a servi.
  useEffect(() => {
    const inv = lireInvitation(window.location.hash)
    if (!window.location.hash) return
    history.replaceState(null, '', window.location.pathname + window.location.search)
    if (!inv) {
      setErreur(COPY[lang].errors.lien)
      setEtape('erreur')
      return
    }
    setEtape('connexion')
    nouvelleSession()
      .rejoindre(inv)
      .catch(echec)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => () => session.current?.fermer(), [])

  const afficherCode = async () => {
    if (!webrtcDisponible()) {
      setErreur(t.errors.webrtc)
      setEtape('erreur')
      return
    }
    setEtape('attente')
    setLien('')
    try {
      const s = nouvelleSession()
      const base = window.location.origin + window.location.pathname
      const { lien, connexion } = await s.ouvrir(base)
      setLien(lien)
      await connexion
    } catch (e) {
      echec(e)
    }
  }

  const copierLien = async () => {
    try {
      await navigator.clipboard.writeText(lien)
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    } catch {
      // Presse-papiers refusé : le code QR reste là.
    }
  }

  const deconnecter = () => {
    const s = session.current
    session.current = null
    s?.fermer()
    setEtape('accueil')
  }

  if (etape === 'accueil') {
    return (
      <ToolShell tool={tool} privacyLabel={t.badge}>
        <div className="flex flex-col items-center gap-6 py-6 text-center">
          <p className="max-w-lg text-ink-600">{t.intro}</p>
          <Button onClick={afficherCode}>{t.start}</Button>
        </div>
      </ToolShell>
    )
  }

  if (etape === 'attente' || etape === 'connexion') {
    return (
      <ToolShell tool={tool} privacyLabel={t.badge}>
        <div className="flex flex-col items-center gap-5 py-4 text-center">
          {etape === 'attente' && lien ? (
            <>
              <p className="font-medium text-ink-900">{t.scan}</p>
              <CodeQr texte={lien} />
              <button
                type="button"
                onClick={copierLien}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-ink-600 underline underline-offset-4 hover:text-ink-900"
              >
                <Copy className="size-3.5" aria-hidden />
                <span role="status" aria-live="polite">{copie ? t.linkCopied : t.copyLink}</span>
              </button>
              <p className="max-w-md text-xs text-ink-500">{t.scanHint}</p>
              <p className="inline-flex items-center gap-2 text-sm text-ink-600">
                <Loader2 className="size-4 animate-spin" aria-hidden /> {t.waiting}
              </p>
            </>
          ) : (
            <p className="inline-flex items-center gap-2 text-ink-600">
              <Loader2 className="size-4 animate-spin" aria-hidden />
              {etape === 'attente' ? t.preparing : t.joining}
            </p>
          )}
        </div>
      </ToolShell>
    )
  }

  if (etape === 'erreur') {
    return (
      <ToolShell tool={tool} privacyLabel={t.badge}>
        <div className="flex flex-col items-center gap-5 py-4">
          <ErrorNote message={erreur} />
          <Button variant="ghost" onClick={deconnecter}>
            {t.restart}
          </Button>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool} privacyLabel={t.badge}>
      <div className="flex flex-col gap-5">
        <p className="inline-flex items-center gap-2 font-medium text-ink-900">
          <CheckCircle2 className="size-5 text-gold-500" aria-hidden /> {t.connected}
        </p>

        <FileDropzone
          accept="*"
          multiple
          onFiles={(files) => void session.current?.envoyer(files)}
          label={t.sendLabel}
          hint={t.sendHint}
          compact={envoyes.length > 0 || recus.length > 0}
        />

        {recus.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-ink-900">{t.received}</h2>
            {recus.map((f) => (
              <div key={f.id} className="flex flex-col gap-1.5 rounded-xl border border-ink-900/8 p-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm text-ink-800">{f.nom}</span>
                  {f.blob && f.verifie && (
                    <Button
                      variant="gold"
                      className="shrink-0"
                      onClick={() => downloadBlob(f.blob!, f.nom, f.type || 'application/octet-stream')}
                    >
                      <Download className="size-4" aria-hidden /> {t.save}
                    </Button>
                  )}
                </div>
                {!f.blob && <Progression fait={f.recus} total={f.taille} />}
                {f.blob &&
                  (f.verifie ? (
                    <span className="inline-flex items-center gap-1 text-xs text-ink-500">
                      <ShieldCheck className="size-3.5 text-gold-500" aria-hidden /> {t.verified}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-red-700">
                      <TriangleAlert className="size-3.5" aria-hidden /> {t.corrupted}
                    </span>
                  ))}
              </div>
            ))}
          </section>
        )}

        {envoyes.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-ink-900">{t.sent}</h2>
            {envoyes.map((f) => (
              <div key={f.id} className="flex flex-col gap-1.5 rounded-xl border border-ink-900/8 p-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm text-ink-800">{f.nom}</span>
                  {f.termine && <CheckCircle2 className="size-4 shrink-0 text-gold-500" aria-hidden />}
                </div>
                {!f.termine && <Progression fait={f.envoyes} total={f.taille} />}
              </div>
            ))}
          </section>
        )}

        {bilan && (
          <p className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-500">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-gold-500" aria-hidden />
            <span>{t.witness(bilan)}</span>
          </p>
        )}

        <div>
          <Button variant="ghost" onClick={deconnecter}>
            <Unplug className="size-4" aria-hidden /> {t.disconnect}
          </Button>
        </div>
      </div>
    </ToolShell>
  )
}
