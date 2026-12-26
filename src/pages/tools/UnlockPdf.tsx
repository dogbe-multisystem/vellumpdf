import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, Lock, ShieldCheck } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, formatBytes, readFileBytes } from '../../lib/pdf'
import { decryptPdf, looksEncrypted } from '../../lib/qpdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel, TextField } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

const tool = getTool('deverrouiller')!

interface Copy {
  dropLabel: string
  dropLabelReplace: string
  busyMessage: string
  wrongPassword: string
  errorGeneric: string
  encryptedBadge: string
  noEncryptionBadge: string
  passwordPrompt: string
  passwordPlaceholder: string
  unlockButton: string
  legalHint: string
  resultReady: string
  resultRestrictionsOnly: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropLabelReplace: 'Remplacer le PDF',
    busyMessage: 'Analyse du verrou…',
    wrongPassword: 'Mot de passe incorrect',
    errorGeneric:
      'Impossible de déverrouiller ce document. Vérifiez qu’il s’agit bien d’un PDF valide.',
    encryptedBadge: 'Chiffrement détecté',
    noEncryptionBadge: 'Aucun chiffrement apparent',
    passwordPrompt: 'Ce document exige son mot de passe d’ouverture',
    passwordPlaceholder: 'Mot de passe',
    unlockButton: 'Déverrouiller',
    legalHint:
      'Cet outil est destiné aux documents dont vous connaissez le mot de passe ou dont vous êtes l’ayant droit.',
    resultReady:
      'Mot de passe et restrictions retirés — le fichier s’ouvre désormais librement.',
    resultRestrictionsOnly:
      'Ce fichier ne demandait pas de mot de passe d’ouverture — seules des restrictions (impression, copie, modification…) le limitaient. Elles ont été retirées.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropLabelReplace: 'PDF ersetzen',
    busyMessage: 'Sperre wird analysiert…',
    wrongPassword: 'Falsches Passwort',
    errorGeneric:
      'Dieses Dokument kann nicht entsperrt werden. Prüfen Sie, ob es sich tatsächlich um ein gültiges PDF handelt.',
    encryptedBadge: 'Verschlüsselung erkannt',
    noEncryptionBadge: 'Keine Verschlüsselung erkennbar',
    passwordPrompt: 'Dieses Dokument verlangt sein Öffnungspasswort',
    passwordPlaceholder: 'Passwort',
    unlockButton: 'Entsperren',
    legalHint:
      'Dieses Werkzeug ist für Dokumente bestimmt, deren Passwort Sie kennen oder an denen Sie berechtigt sind.',
    resultReady:
      'Passwort und Einschränkungen entfernt — die Datei öffnet sich nun frei.',
    resultRestrictionsOnly:
      'Diese Datei verlangte kein Öffnungspasswort — lediglich Einschränkungen (Drucken, Kopieren, Bearbeiten …) schränkten sie ein. Diese wurden entfernt.',
  },
  it: {
    dropLabel: 'Trascini qui il PDF',
    dropLabelReplace: 'Sostituisci il PDF',
    busyMessage: 'Analisi del blocco…',
    wrongPassword: 'Password errata',
    errorGeneric:
      'Impossibile sbloccare questo documento. Verifichi che sia un PDF valido.',
    encryptedBadge: 'Crittografia rilevata',
    noEncryptionBadge: 'Nessuna crittografia rilevata',
    passwordPrompt: 'Questo documento richiede la sua password di apertura',
    passwordPlaceholder: 'Password',
    unlockButton: 'Sblocca',
    legalHint:
      'Questo strumento è destinato ai documenti di cui Lei conosce la password o di cui è l’avente diritto.',
    resultReady:
      'Password e restrizioni rimosse — il file si apre ora liberamente.',
    resultRestrictionsOnly:
      'Questo file non richiedeva una password di apertura — lo limitavano solo alcune restrizioni (stampa, copia, modifica…). Sono state rimosse.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropLabelReplace: 'Replace the PDF',
    busyMessage: 'Analyzing the lock…',
    wrongPassword: 'Incorrect password',
    errorGeneric: 'This document cannot be unlocked. Check that it is a valid PDF.',
    encryptedBadge: 'Encryption detected',
    noEncryptionBadge: 'No encryption detected',
    passwordPrompt: 'This document requires its opening password',
    passwordPlaceholder: 'Password',
    unlockButton: 'Unlock',
    legalHint:
      'This tool is meant for a PDF you legitimately have access to — one whose password you know, or one you hold the rights to.',
    resultReady: 'Password and restrictions removed — the file now opens freely.',
    resultRestrictionsOnly:
      'This file did not require an opening password — only restrictions (printing, copying, editing…) limited it. They have been removed.',
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    dropLabelReplace: 'Sustituir el PDF',
    busyMessage: 'Analizando el bloqueo…',
    wrongPassword: 'Contraseña incorrecta',
    errorGeneric:
      'No se puede desbloquear este documento. Compruebe que se trate de un PDF válido.',
    encryptedBadge: 'Cifrado detectado',
    noEncryptionBadge: 'No se detectó cifrado',
    passwordPrompt: 'Este documento exige su contraseña de apertura',
    passwordPlaceholder: 'Contraseña',
    unlockButton: 'Desbloquear',
    legalHint:
      'Esta herramienta está pensada para un PDF al que usted tiene acceso legítimo — uno cuya contraseña conoce, o sobre el que posee los derechos.',
    resultReady:
      'Contraseña y restricciones retiradas — el archivo se abre ahora libremente.',
    resultRestrictionsOnly:
      'Este archivo no exigía una contraseña de apertura — solo lo limitaban restricciones (impresión, copia, edición…). Han sido retiradas.',
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    dropLabelReplace: 'Substituir o PDF',
    busyMessage: 'Analisando o bloqueio…',
    wrongPassword: 'Senha incorreta',
    errorGeneric:
      'Não foi possível desbloquear este documento. Verifique se é um PDF válido.',
    encryptedBadge: 'Criptografia detectada',
    noEncryptionBadge: 'Nenhuma criptografia detectada',
    passwordPrompt: 'Este documento exige a senha de abertura',
    passwordPlaceholder: 'Senha',
    unlockButton: 'Desbloquear',
    legalHint:
      'Esta ferramenta é destinada a um PDF ao qual você tem acesso legítimo — um cuja senha você conhece ou sobre o qual detém os direitos.',
    resultReady:
      'Senha e restrições removidas — o arquivo agora abre livremente.',
    resultRestrictionsOnly:
      'Este arquivo não exigia senha de abertura — apenas restrições o limitavam (impressão, cópia, edição…). Elas foram removidas.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropLabelReplace: 'PDF बदलें',
    busyMessage: 'लॉक का विश्लेषण हो रहा है…',
    wrongPassword: 'पासवर्ड गलत है',
    errorGeneric:
      'इस दस्तावेज़ को अनलॉक नहीं किया जा सका। जाँच लें कि यह सचमुच एक मान्य PDF है।',
    encryptedBadge: 'एन्क्रिप्शन मिला',
    noEncryptionBadge: 'कोई एन्क्रिप्शन नहीं दिखता',
    passwordPrompt: 'इस दस्तावेज़ को खोलने के लिए उसका पासवर्ड चाहिए',
    passwordPlaceholder: 'पासवर्ड',
    unlockButton: 'अनलॉक करें',
    legalHint:
      'यह टूल उन दस्तावेज़ों के लिए है जिनका पासवर्ड आप जानते हैं या जिनके आप क़ानूनी अधिकारी हैं।',
    resultReady:
      'पासवर्ड और पाबंदियाँ हटा दी गईं — अब फ़ाइल बिना रुकावट खुलती है।',
    resultRestrictionsOnly:
      'इस फ़ाइल को खोलने के लिए पासवर्ड नहीं चाहिए था — उसे सिर्फ़ कुछ पाबंदियों (प्रिंट, कॉपी, बदलाव…) ने सीमित कर रखा था। उन्हें हटा दिया गया है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropLabelReplace: 'استبدال ملف PDF',
    busyMessage: 'جارٍ تحليل القفل…',
    wrongPassword: 'كلمة المرور غير صحيحة',
    errorGeneric:
      'تعذّرت إزالة كلمة المرور عن هذا المستند. تأكد من أنه ملف PDF صالح.',
    encryptedBadge: 'رُصد تشفير',
    noEncryptionBadge: 'لا يظهر أي تشفير',
    passwordPrompt: 'يتطلب هذا المستند كلمة مرور الفتح',
    passwordPlaceholder: 'كلمة المرور',
    unlockButton: 'إزالة كلمة المرور',
    legalHint:
      'هذه الأداة مخصصة للمستندات التي تعرف كلمة مرورها أو التي تملك فيها حق الاطلاع.',
    resultReady:
      'أُزيلت كلمة المرور والقيود — يُفتح الملف الآن بحرية.',
    resultRestrictionsOnly:
      'لم يكن هذا الملف يطلب كلمة مرور للفتح — بل كانت تقيّده قيود فقط (الطباعة والنسخ والتعديل…). وقد أُزيلت.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropLabelReplace: 'เปลี่ยน PDF',
    busyMessage: 'กำลังวิเคราะห์การล็อก…',
    wrongPassword: 'รหัสผ่านไม่ถูกต้อง',
    errorGeneric:
      'ปลดล็อกเอกสารนี้ไม่ได้ โปรดตรวจสอบว่าเป็น PDF ที่ถูกต้อง',
    encryptedBadge: 'ตรวจพบการเข้ารหัส',
    noEncryptionBadge: 'ไม่พบการเข้ารหัส',
    passwordPrompt: 'เอกสารนี้ต้องใช้รหัสผ่านสำหรับเปิดไฟล์',
    passwordPlaceholder: 'รหัสผ่าน',
    unlockButton: 'ปลดล็อก',
    legalHint:
      'เครื่องมือนี้มีไว้สำหรับเอกสารที่คุณทราบรหัสผ่านหรือเป็นผู้มีสิทธิ์ในเอกสารนั้น',
    resultReady:
      'ลบรหัสผ่านและข้อจำกัดแล้ว ตอนนี้ไฟล์เปิดได้อย่างอิสระ',
    resultRestrictionsOnly:
      'ไฟล์นี้ไม่ต้องใช้รหัสผ่านสำหรับเปิด มีเพียงข้อจำกัด (การพิมพ์ การคัดลอก การแก้ไข และอื่น ๆ) ที่จำกัดการใช้งาน ซึ่งถูกลบแล้ว',
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    dropLabelReplace: 'PDFを置き換える',
    busyMessage: 'ロックを解析しています…',
    wrongPassword: 'パスワードが違います',
    errorGeneric:
      'このドキュメントのロックを解除できませんでした。有効なPDFかどうかご確認ください。',
    encryptedBadge: '暗号化を検出',
    noEncryptionBadge: '暗号化は検出されませんでした',
    passwordPrompt: 'このドキュメントを開くには、パスワードが必要です',
    passwordPlaceholder: 'パスワード',
    unlockButton: 'ロックを解除',
    legalHint:
      'このツールは、正当にアクセスできるPDF、つまりパスワードをご存じか、権利をお持ちのPDFのためのものです。',
    resultReady:
      'パスワードと制限を取り除きました。ファイルは、自由に開けるようになりました。',
    resultRestrictionsOnly:
      'このファイルは、開くためのパスワードを必要としていませんでした。制限（印刷、コピー、編集など）がかかっていただけです。制限は取り除きました。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropLabelReplace: 'Замінити PDF',
    busyMessage: 'Аналіз блокування…',
    wrongPassword: 'Неправильний пароль',
    errorGeneric:
      'Не вдалося розблокувати цей документ. Перевірте, чи це дійсний PDF.',
    encryptedBadge: 'Виявлено шифрування',
    noEncryptionBadge: 'Шифрування не виявлено',
    passwordPrompt: 'Для цього документа потрібен пароль для відкриття',
    passwordPlaceholder: 'Пароль',
    unlockButton: 'Розблокувати',
    legalHint:
      'Цей інструмент призначений для PDF, до якого Ви маєте законний доступ: пароль до якого Ви знаєте або права на який Ви маєте.',
    resultReady:
      'Пароль і обмеження зняті: файл тепер відкривається вільно.',
    resultRestrictionsOnly:
      'Для цього файлу не потрібен був пароль для відкриття: його обмежували лише обмеження (друк, копіювання, редагування…). Їх знято.',
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropLabelReplace: 'PDF 바꾸기',
    busyMessage: '잠금을 분석하는 중…',
    wrongPassword: '비밀번호가 올바르지 않습니다',
    errorGeneric:
      '이 문서의 잠금을 해제할 수 없습니다. 올바른 PDF인지 확인해 주세요.',
    encryptedBadge: '암호화가 감지되었습니다',
    noEncryptionBadge: '암호화가 감지되지 않았습니다',
    passwordPrompt: '이 문서는 열기 비밀번호가 필요합니다',
    passwordPlaceholder: '비밀번호',
    unlockButton: '잠금 해제',
    legalHint:
      '이 도구는 정당하게 접근할 수 있는 PDF, 즉 비밀번호를 알고 있거나 권리를 가진 PDF를 위한 것입니다.',
    resultReady:
      '비밀번호와 제한이 제거되었습니다. 이제 파일이 자유롭게 열립니다.',
    resultRestrictionsOnly:
      '이 파일은 열기 비밀번호가 필요하지 않았고, 인쇄, 복사, 편집 등의 제한만 있었습니다. 제한이 제거되었습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropLabelReplace: 'Заменить PDF',
    busyMessage: 'Анализ защиты…',
    wrongPassword: 'Неверный пароль',
    errorGeneric:
      'Не удалось снять защиту с этого документа. Убедитесь, что это действительно исправный PDF.',
    encryptedBadge: 'Обнаружено шифрование',
    noEncryptionBadge: 'Шифрования явно нет',
    passwordPrompt: 'Для этого документа требуется пароль на открытие',
    passwordPlaceholder: 'Пароль',
    unlockButton: 'Снять защиту',
    legalHint:
      'Этот инструмент предназначен для документов, пароль от которых вам известен или правообладателем которых вы являетесь.',
    resultReady:
      'Пароль и ограничения сняты — теперь файл открывается свободно.',
    resultRestrictionsOnly:
      'Для этого файла не требовался пароль на открытие — его ограничивали только запреты (печать, копирование, изменение…). Они сняты.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropLabelReplace: '更换 PDF',
    busyMessage: '正在分析锁定情况…',
    wrongPassword: '密码不正确',
    errorGeneric:
      '无法解除此文档的密码。请确认它是有效的 PDF。',
    encryptedBadge: '检测到加密',
    noEncryptionBadge: '看不出有加密',
    passwordPrompt: '此文档需要输入打开密码',
    passwordPlaceholder: '密码',
    unlockButton: '解除密码',
    legalHint:
      '此工具适用于您知道密码、或您是合法权利人的文档。',
    resultReady:
      '密码和限制已移除——文件现在可以直接打开。',
    resultRestrictionsOnly:
      '此文件不需要打开密码——只是受到一些限制（打印、复制、修改等）。这些限制已被移除。',
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropLabelReplace: 'Zastąp plik PDF',
    busyMessage: 'Analizowanie zabezpieczenia…',
    wrongPassword: 'Nieprawidłowe hasło',
    errorGeneric:
      'Nie udało się odblokować tego dokumentu. Sprawdź, czy to prawidłowy plik PDF.',
    encryptedBadge: 'Wykryto szyfrowanie',
    noEncryptionBadge: 'Nie wykryto szyfrowania',
    passwordPrompt: 'Ten dokument wymaga hasła otwarcia',
    passwordPlaceholder: 'Hasło',
    unlockButton: 'Odblokuj',
    legalHint:
      'To narzędzie jest przeznaczone dla pliku PDF, do którego masz prawny dostęp — takiego, którego hasło znasz albo do którego posiadasz prawa.',
    resultReady:
      'Hasło i ograniczenia usunięte — plik otwiera się teraz swobodnie.',
    resultRestrictionsOnly:
      'Ten plik nie wymagał hasła otwarcia — ograniczały go jedynie restrykcje (drukowanie, kopiowanie, edycja…). Zostały usunięte.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropLabelReplace: 'PDF’i değiştir',
    busyMessage: 'Kilit inceleniyor…',
    wrongPassword: 'Yanlış parola',
    errorGeneric:
      'Bu belgenin kilidi açılamadı. Geçerli bir PDF olduğundan emin olun.',
    encryptedBadge: 'Şifreleme tespit edildi',
    noEncryptionBadge: 'Şifreleme tespit edilmedi',
    passwordPrompt: 'Bu belge açma parolası gerektiriyor',
    passwordPlaceholder: 'Parola',
    unlockButton: 'Kilidini aç',
    legalHint:
      'Bu araç, meşru erişiminiz olan bir PDF için tasarlanmıştır — parolasını bildiğiniz veya haklarına sahip olduğunuz bir belge.',
    resultReady:
      'Parola ve kısıtlamalar kaldırıldı — dosya artık serbestçe açılıyor.',
    resultRestrictionsOnly:
      'Bu dosya açma parolası gerektirmiyordu — yalnızca kısıtlamalar onu sınırlıyordu (yazdırma, kopyalama, düzenleme…). Bunlar kaldırıldı.',
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    dropLabelReplace: 'Ganti PDF',
    busyMessage: 'Menganalisis perlindungan…',
    wrongPassword: 'Kata sandi salah',
    errorGeneric:
      'Dokumen ini tidak dapat dibuka kuncinya. Periksa apakah berkas ini PDF yang valid.',
    encryptedBadge: 'Enkripsi terdeteksi',
    noEncryptionBadge: 'Tidak ada enkripsi yang terdeteksi',
    passwordPrompt: 'Dokumen ini memerlukan kata sandi pembuka',
    passwordPlaceholder: 'Kata sandi',
    unlockButton: 'Buka kunci',
    legalHint:
      'Alat ini ditujukan untuk PDF yang Anda miliki akses sahnya — yang kata sandinya Anda ketahui atau yang haknya Anda miliki.',
    resultReady:
      'Kata sandi dan pembatasan dihapus — berkas ini kini terbuka secara bebas.',
    resultRestrictionsOnly:
      'Berkas ini tidak memerlukan kata sandi pembuka — hanya pembatasan yang membatasinya (pencetakan, penyalinan, pengeditan…). Pembatasan itu telah dihapus.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropLabelReplace: 'PDF vervangen',
    busyMessage: 'Beveiliging wordt geanalyseerd…',
    wrongPassword: 'Onjuist wachtwoord',
    errorGeneric:
      'Dit document kan niet worden ontgrendeld. Controleer of het een geldige PDF is.',
    encryptedBadge: 'Versleuteling gedetecteerd',
    noEncryptionBadge: 'Geen versleuteling gedetecteerd',
    passwordPrompt: 'Dit document vereist het wachtwoord om te openen',
    passwordPlaceholder: 'Wachtwoord',
    unlockButton: 'Ontgrendelen',
    legalHint:
      'Dit hulpmiddel is bedoeld voor een PDF waartoe u rechtmatig toegang heeft — waarvan u het wachtwoord kent, of waarvan u de rechten bezit.',
    resultReady:
      'Wachtwoord en beperkingen verwijderd — het bestand opent nu vrij.',
    resultRestrictionsOnly:
      'Dit bestand vereiste geen wachtwoord om te openen — alleen beperkingen (afdrukken, kopiëren, bewerken…) legden het aan banden. Deze zijn verwijderd.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropLabelReplace: 'Thay thế PDF',
    busyMessage: 'Đang phân tích khóa bảo vệ…',
    wrongPassword: 'Mật khẩu không đúng',
    errorGeneric:
      'Không thể mở khóa tài liệu này. Hãy kiểm tra xem đây có đúng là một tệp PDF hợp lệ không.',
    encryptedBadge: 'Đã phát hiện mã hóa',
    noEncryptionBadge: 'Không có mã hóa nào',
    passwordPrompt: 'Tài liệu này yêu cầu mật khẩu để mở',
    passwordPlaceholder: 'Mật khẩu',
    unlockButton: 'Mở khóa',
    legalHint:
      'Công cụ này dành cho các tài liệu mà bạn biết mật khẩu hoặc là người có quyền sở hữu hợp pháp.',
    resultReady:
      'Đã gỡ bỏ mật khẩu và các hạn chế — tệp giờ đây mở tự do.',
    resultRestrictionsOnly:
      'Tệp này không yêu cầu mật khẩu mở — chỉ có các hạn chế (in ấn, sao chép, chỉnh sửa…) giới hạn nó. Các hạn chế đó đã được gỡ bỏ.',
  },
}

export default function UnlockPdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [file, setFile] = useState<File | null>(null)
  const [bytes, setBytes] = useState<Uint8Array | null>(null)
  const [encrypted, setEncrypted] = useState(false)
  const [state, setState] = useState<JobState>('idle')
  const [needsPassword, setNeedsPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [filename, setFilename] = useState('')
  const [viaPassword, setViaPassword] = useState(false)

  const tryUnlock = async (source: Uint8Array, pwd: string, src: File) => {
    setState('working')
    setError('')
    try {
      const res = await decryptPdf(source.slice(), pwd)
      if (res.ok && res.output) {
        setResult(res.output)
        setViaPassword(pwd !== '')
        setFilename(`deverrouille-${baseName(src.name)}.pdf`)
        setNeedsPassword(false)
        setPasswordError('')
        setState('done')
        return
      }
      if (res.code === 2) {
        setNeedsPassword(true)
        setPasswordError(pwd !== '' ? t.wrongPassword : '')
        setState('ready')
        return
      }
      setError(t.errorGeneric)
      setState('ready')
    } catch {
      setError(t.errorGeneric)
      setState('ready')
    }
  }

  const addFile = async (files: File[]) => {
    if (files.length === 0) return
    const f = files[0]
    const raw = await readFileBytes(f)
    setFile(f)
    setBytes(raw)
    setEncrypted(looksEncrypted(raw))
    setPassword('')
    setPasswordError('')
    setError('')
    setResult(null)
    setNeedsPassword(false)
    await tryUnlock(raw, '', f)
  }

  const reset = () => {
    setFile(null)
    setBytes(null)
    setEncrypted(false)
    setResult(null)
    setError('')
    setPasswordError('')
    setPassword('')
    setNeedsPassword(false)
    setState('idle')
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result) {
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={
            <p className="max-w-sm text-sm text-vellum-300">
              {viaPassword ? t.resultReady : t.resultRestrictionsOnly}
            </p>
          }
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={addFile}
          label={file ? t.dropLabelReplace : t.dropLabel}
          compact={!!file}
        />

        {error && <ErrorNote message={error} />}

        {file && (
          <div className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-4 py-3">
            <FileText className="size-4 shrink-0 text-gold-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{file.name}</p>
              <p className="text-xs text-ink-500">{formatBytes(file.size)}</p>
            </div>
            {encrypted ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-xs font-medium text-gold-600">
                <Lock className="size-3.5" />
                {t.encryptedBadge}
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink-900/10 bg-vellum-200/60 px-3 py-1 text-xs font-medium text-ink-500">
                <ShieldCheck className="size-3.5" />
                {t.noEncryptionBadge}
              </span>
            )}
          </div>
        )}

        {file && needsPassword && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!password || !bytes || !file) return
              void tryUnlock(bytes, password, file)
            }}
            className="flex flex-col gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-5"
          >
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink-900">
                {t.passwordPrompt}
              </label>
              <TextField
                type="password"
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setPasswordError('')
                }}
                className="w-full"
                placeholder={t.passwordPlaceholder}
              />
            </div>

            {passwordError && <ErrorNote message={passwordError} />}

            <Button type="submit" disabled={!password} className="self-center">
              {t.unlockButton}
            </Button>

            <p className="text-center text-xs text-ink-500">{t.legalHint}</p>
          </form>
        )}
      </div>
    </ToolShell>
  )
}
