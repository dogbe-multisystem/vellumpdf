import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { KeyRound, ShieldCheck } from 'lucide-react'
import { langFromPath, type Lang } from '../lib/i18n'
import { usePremiumStatus, verifyLicenceKey, setLicenceKey, clearLicence } from '../lib/premium'
import { formatDate } from '../lib/attestation'
import { Button } from './ui'
import { ErrorNote } from './tool-ui'

interface Copy {
  loading: string
  title: string
  intro: string
  fieldLabel: string
  fieldPlaceholder: string
  activateButton: string
  activatingButton: string
  invalidKey: string
  expiredKey: string
  activeLicence: (name: string, date: string) => string
  expiredLicence: (name: string, date: string) => string
  changeKey: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    loading: 'Vérification de la licence…',
    title: 'Vous avez déjà votre clé ?',
    intro:
      'Collez la clé reçue par e-mail : elle active sur ce poste l’attestation établie au nom de votre organisation et l’application installable. La clé reste dans votre navigateur et n’est envoyée nulle part.',
    fieldLabel: 'Clé de licence',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Activer',
    activatingButton: 'Vérification…',
    invalidKey: 'Cette clé n’est pas reconnue. Vérifiez qu’elle a été copiée en entier.',
    expiredKey: 'Cette licence a expiré. Contactez-nous pour la renouveler.',
    activeLicence: (name, date) => `Licence : ${name}, expire le ${date}`,
    expiredLicence: (name, date) => `Licence expirée : ${name} (échue le ${date})`,
    changeKey: 'Changer de clé',
  },
  de: {
    loading: 'Lizenz wird geprüft…',
    title: 'Haben Sie Ihren Schlüssel bereits?',
    intro:
      'Fügen Sie den per E-Mail erhaltenen Schlüssel ein: Er aktiviert auf diesem Gerät die auf Ihre Organisation ausgestellte Bestätigung und die installierbare Anwendung. Der Schlüssel bleibt in Ihrem Browser und wird nirgendwohin gesendet.',
    fieldLabel: 'Lizenzschlüssel',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Aktivieren',
    activatingButton: 'Wird geprüft…',
    invalidKey: 'Dieser Schlüssel wird nicht erkannt. Prüfen Sie, ob er vollständig kopiert wurde.',
    expiredKey: 'Diese Lizenz ist abgelaufen. Kontaktieren Sie uns zur Verlängerung.',
    activeLicence: (name, date) => `Lizenz: ${name}, gültig bis ${date}`,
    expiredLicence: (name, date) => `Lizenz abgelaufen: ${name} (bis ${date})`,
    changeKey: 'Schlüssel ändern',
  },
  it: {
    loading: 'Verifica della licenza…',
    title: 'Ha già la Sua chiave?',
    intro:
      'Incolli la chiave ricevuta per e-mail: attiva su questa postazione l’attestazione emessa a nome della Sua organizzazione e l’applicazione installabile. La chiave resta nel Suo browser e non viene inviata da nessuna parte.',
    fieldLabel: 'Chiave di licenza',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Attivare',
    activatingButton: 'Verifica…',
    invalidKey: 'Questa chiave non è riconosciuta. Verifichi di averla copiata per intero.',
    expiredKey: 'Questa licenza è scaduta. Ci contatti per rinnovarla.',
    activeLicence: (name, date) => `Licenza: ${name}, scade il ${date}`,
    expiredLicence: (name, date) => `Licenza scaduta: ${name} (scaduta il ${date})`,
    changeKey: 'Cambiare chiave',
  },
  en: {
    loading: 'Checking the licence…',
    title: 'Already have your key?',
    intro:
      'Paste the key you received by e-mail: it activates, on this device, the confirmation issued in your organization’s name and the installable application. The key stays in your browser and is never sent anywhere.',
    fieldLabel: 'Licence key',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Activate',
    activatingButton: 'Checking…',
    invalidKey: 'This key was not recognized. Check that it was copied in full.',
    expiredKey: 'This licence has expired. Contact us to renew it.',
    activeLicence: (name, date) => `Licence: ${name}, expires on ${date}`,
    expiredLicence: (name, date) => `Licence expired: ${name} (expired on ${date})`,
    changeKey: 'Change key',
  },
  es: {
    loading: 'Comprobando la licencia…',
    title: '¿Ya tiene su clave?',
    intro:
      'Pegue la clave recibida por correo electrónico: activa en este equipo la certificación emitida a nombre de su organización y la aplicación instalable. La clave permanece en su navegador y no se envía a ningún sitio.',
    fieldLabel: 'Clave de licencia',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Activar',
    activatingButton: 'Comprobando…',
    invalidKey: 'Esta clave no se reconoce. Compruebe que se copió por completo.',
    expiredKey: 'Esta licencia ha caducado. Contáctenos para renovarla.',
    activeLicence: (name, date) => `Licencia: ${name}, caduca el ${date}`,
    expiredLicence: (name, date) => `Licencia caducada: ${name} (caducó el ${date})`,
    changeKey: 'Cambiar de clave',
  },
  pt: {
    loading: 'Verificando a licença…',
    title: 'Já tem a sua chave?',
    intro:
      'Cole a chave recebida por e-mail: ela ativa neste computador a certificação emitida em nome da sua organização e o aplicativo instalável. A chave permanece no seu navegador e não é enviada a lugar nenhum.',
    fieldLabel: 'Chave de licença',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Ativar',
    activatingButton: 'Verificando…',
    invalidKey: 'Esta chave não foi reconhecida. Verifique se foi copiada por completo.',
    expiredKey: 'Esta licença expirou. Entre em contato conosco para renová-la.',
    activeLicence: (name, date) => `Licença: ${name}, expira em ${date}`,
    expiredLicence: (name, date) => `Licença expirada: ${name} (expirou em ${date})`,
    changeKey: 'Trocar de chave',
  },
  hi: {
    loading: 'लाइसेंस की जाँच हो रही है…',
    title: 'क्या आपके पास पहले से कुंजी है?',
    intro:
      'ईमेल से मिली कुंजी यहाँ पेस्ट करें: वह इस कंप्यूटर पर आपके संगठन के नाम से बना सत्यापन पत्र और इंस्टॉल होने वाला ऐप सक्रिय कर देती है। कुंजी आपके ब्राउज़र में ही रहती है और कहीं नहीं भेजी जाती।',
    fieldLabel: 'लाइसेंस कुंजी',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'सक्रिय करें',
    activatingButton: 'जाँच हो रही है…',
    invalidKey: 'यह कुंजी पहचानी नहीं गई। जाँच लें कि वह पूरी की पूरी कॉपी हुई है।',
    expiredKey: 'यह लाइसेंस समाप्त हो चुका है। नवीनीकरण के लिए हमसे संपर्क करें।',
    activeLicence: (name, date) => `लाइसेंस: ${name}, ${date} को समाप्त होगा`,
    expiredLicence: (name, date) => `लाइसेंस समाप्त: ${name} (${date} को समाप्त हुआ)`,
    changeKey: 'कुंजी बदलें',
  },
  ar: {
    loading: 'جارٍ التحقق من الترخيص…',
    title: 'هل لديك مفتاحك بالفعل؟',
    intro:
      'الصق المفتاح الذي وصلك بالبريد الإلكتروني: فهو يفعّل على هذا الجهاز الشهادة الصادرة باسم مؤسستك والتطبيق القابل للتثبيت. يبقى المفتاح داخل متصفحك ولا يُرسل إلى أي جهة.',
    fieldLabel: 'مفتاح الترخيص',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'تفعيل',
    activatingButton: 'جارٍ التحقق…',
    invalidKey: 'هذا المفتاح غير معروف. تأكد من نسخه كاملًا.',
    expiredKey: 'انتهت صلاحية هذا الترخيص. راسلنا لتجديده.',
    activeLicence: (name, date) => `الترخيص: ${name}، ينتهي في ${date}`,
    expiredLicence: (name, date) => `ترخيص منتهي الصلاحية: ${name} (انتهى في ${date})`,
    changeKey: 'تغيير المفتاح',
  },
  th: {
    loading: 'กำลังตรวจสอบใบอนุญาต…',
    title: 'มีคีย์อยู่แล้วใช่ไหม',
    intro:
      'วางคีย์ที่ได้รับทางอีเมล คีย์นี้จะเปิดใช้เอกสารรับรองที่ออกในนามองค์กรของคุณและแอปพลิเคชันที่ติดตั้งได้บนเครื่องนี้ คีย์จะอยู่ในเบราว์เซอร์ของคุณและไม่ถูกส่งไปที่ไหน',
    fieldLabel: 'คีย์ใบอนุญาต',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'เปิดใช้งาน',
    activatingButton: 'กำลังตรวจสอบ…',
    invalidKey: 'ไม่รู้จักคีย์นี้ โปรดตรวจสอบว่าคัดลอกมาครบถ้วน',
    expiredKey: 'ใบอนุญาตนี้หมดอายุแล้ว โปรดติดต่อเราเพื่อต่ออายุ',
    activeLicence: (name, date) => `ใบอนุญาต: ${name} หมดอายุวันที่ ${date}`,
    expiredLicence: (name, date) => `ใบอนุญาตหมดอายุ: ${name} (ครบกำหนดวันที่ ${date})`,
    changeKey: 'เปลี่ยนคีย์',
  },
  ja: {
    loading: 'ライセンスを確認しています…',
    title: 'ライセンスキーをお持ちですか？',
    intro:
      'メールで受け取ったキーを貼り付けてください。ご利用の組織の名義で発行された証明書とインストール版アプリが、このパソコンで有効になります。キーはお使いのブラウザー内にとどまり、どこにも送信されません。',
    fieldLabel: 'ライセンスキー',
    fieldPlaceholder: 'VLC1.…',
    activateButton: '有効化',
    activatingButton: '確認中…',
    invalidKey: 'このキーは認識されませんでした。最後までコピーされているかご確認ください。',
    expiredKey: 'このライセンスは有効期限が切れています。更新については、当社までご連絡ください。',
    activeLicence: (name, date) => `ライセンス：${name}、有効期限：${date}`,
    expiredLicence: (name, date) => `期限切れのライセンス：${name}（${date}に期限切れ）`,
    changeKey: 'キーを変更',
  },
  uk: {
    loading: 'Перевірка ліцензії…',
    title: 'Вже маєте ключ?',
    intro:
      'Вставте ключ, отриманий електронною поштою: він активує на цьому компʼютері довідку, оформлену на імʼя Вашої організації, та застосунок для встановлення. Ключ залишається у Вашому браузері й нікуди не надсилається.',
    fieldLabel: 'Ключ ліцензії',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Активувати',
    activatingButton: 'Перевірка…',
    invalidKey: 'Цей ключ не розпізнано. Перевірте, чи його скопійовано повністю.',
    expiredKey: 'Термін дії цієї ліцензії минув. Зверніться до нас, щоб її поновити.',
    activeLicence: (name, date) => `Ліцензія: ${name}, діє до ${date}`,
    expiredLicence: (name, date) => `Ліцензія прострочена: ${name} (термін минув ${date})`,
    changeKey: 'Змінити ключ',
  },
  ko: {
    loading: '라이선스를 확인하는 중…',
    title: '이미 키가 있으신가요?',
    intro:
      '이메일로 받은 키를 붙여넣으세요. 이 컴퓨터에서 조직 이름으로 발급된 확인서와 설치형 앱이 활성화됩니다. 키는 브라우저에만 보관되며 어디에도 전송되지 않습니다.',
    fieldLabel: '라이선스 키',
    fieldPlaceholder: 'VLC1.…',
    activateButton: '활성화',
    activatingButton: '확인하는 중…',
    invalidKey: '이 키를 인식할 수 없습니다. 전체가 복사되었는지 확인해 주세요.',
    expiredKey: '이 라이선스는 만료되었습니다. 갱신하려면 이메일로 문의해 주세요.',
    activeLicence: (name, date) => `라이선스: ${name}, 만료일 ${date}`,
    expiredLicence: (name, date) => `만료된 라이선스: ${name}(만료일 ${date})`,
    changeKey: '키 변경',
  },
  ru: {
    loading: 'Проверка лицензии…',
    title: 'У вас уже есть ключ?',
    intro:
      'Вставьте ключ, полученный по электронной почте: он активирует на этом компьютере подтверждение, оформленное на имя вашей организации, и устанавливаемое приложение. Ключ остаётся в вашем браузере и никуда не отправляется.',
    fieldLabel: 'Лицензионный ключ',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Активировать',
    activatingButton: 'Проверка…',
    invalidKey: 'Этот ключ не распознан. Убедитесь, что он скопирован целиком.',
    expiredKey: 'Срок действия этой лицензии истёк. Свяжитесь с нами, чтобы продлить её.',
    activeLicence: (name, date) => `Лицензия: ${name}, действует до ${date}`,
    expiredLicence: (name, date) => `Лицензия истекла: ${name} (срок истёк ${date})`,
    changeKey: 'Сменить ключ',
  },
  zh: {
    loading: '正在验证许可证…',
    title: '您已经有密钥了吗？',
    intro:
      '请粘贴您通过电子邮件收到的密钥：它会在这台电脑上启用以您所在机构名义出具的证明，以及可安装的应用。密钥只保存在您的浏览器中，不会发送到任何地方。',
    fieldLabel: '许可证密钥',
    fieldPlaceholder: 'VLC1.…',
    activateButton: '激活',
    activatingButton: '正在验证…',
    invalidKey: '无法识别此密钥。请确认它已被完整复制。',
    expiredKey: '此许可证已过期。请与我们联系以续期。',
    activeLicence: (name, date) => `许可证：${name}，有效期至 ${date}`,
    expiredLicence: (name, date) => `许可证已过期：${name}（于 ${date} 到期）`,
    changeKey: '更换密钥',
  },
  pl: {
    loading: 'Sprawdzanie licencji…',
    title: 'Masz już swój klucz?',
    intro:
      'Wklej klucz otrzymany e-mailem: aktywuje on na tym urządzeniu zaświadczenie wystawione na nazwę Państwa organizacji oraz instalowalną aplikację. Klucz pozostaje w przeglądarce i nigdzie nie jest wysyłany.',
    fieldLabel: 'Klucz licencyjny',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Aktywuj',
    activatingButton: 'Sprawdzanie…',
    invalidKey: 'Ten klucz nie został rozpoznany. Proszę sprawdzić, czy został skopiowany w całości.',
    expiredKey: 'Ta licencja wygasła. Prosimy o kontakt w sprawie jej odnowienia.',
    activeLicence: (name, date) => `Licencja: ${name}, ważna do ${date}`,
    expiredLicence: (name, date) => `Licencja wygasła: ${name} (wygasła ${date})`,
    changeKey: 'Zmień klucz',
  },
  tr: {
    loading: 'Lisans kontrol ediliyor…',
    title: 'Anahtarınız zaten var mı?',
    intro:
      'E-posta ile aldığınız anahtarı yapıştırın: bu, kuruluşunuz adına düzenlenen onayı ve kurulabilir uygulamayı bu cihazda etkinleştirir. Anahtar tarayıcınızda kalır ve hiçbir yere gönderilmez.',
    fieldLabel: 'Lisans anahtarı',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Etkinleştir',
    activatingButton: 'Kontrol ediliyor…',
    invalidKey: 'Bu anahtar tanınmadı. Tamamen kopyalandığından emin olun.',
    expiredKey: 'Bu lisansın süresi doldu. Yenilemek için bizimle iletişime geçin.',
    activeLicence: (name, date) => `Lisans: ${name}, son kullanma tarihi ${date}`,
    expiredLicence: (name, date) => `Lisans süresi doldu: ${name} (${date} tarihinde doldu)`,
    changeKey: 'Anahtarı değiştir',
  },
  id: {
    loading: 'Memeriksa lisensi…',
    title: 'Sudah punya kunci Anda?',
    intro:
      'Tempelkan kunci yang Anda terima melalui e-mail: kunci ini mengaktifkan, di perangkat ini, pernyataan yang diterbitkan atas nama organisasi Anda dan aplikasi yang dapat dipasang. Kunci tetap berada di peramban Anda dan tidak pernah dikirim ke mana pun.',
    fieldLabel: 'Kunci lisensi',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Aktifkan',
    activatingButton: 'Memeriksa…',
    invalidKey: 'Kunci ini tidak dikenali. Periksa apakah kunci disalin secara lengkap.',
    expiredKey: 'Lisensi ini telah kedaluwarsa. Hubungi kami untuk memperbaruinya.',
    activeLicence: (name, date) => `Lisensi: ${name}, berlaku sampai ${date}`,
    expiredLicence: (name, date) => `Lisensi kedaluwarsa: ${name} (berakhir pada ${date})`,
    changeKey: 'Ganti kunci',
  },
  nl: {
    loading: 'Licentie wordt gecontroleerd…',
    title: 'Hebt u al uw sleutel?',
    intro:
      'Plak de sleutel die u per e-mail ontving: die activeert op dit apparaat de verklaring die op naam van uw organisatie is opgesteld, en de installeerbare toepassing. De sleutel blijft in uw browser en wordt nergens naartoe verzonden.',
    fieldLabel: 'Licentiesleutel',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Activeren',
    activatingButton: 'Controleren…',
    invalidKey: 'Deze sleutel wordt niet herkend. Controleer of hij volledig is gekopieerd.',
    expiredKey: 'Deze licentie is verlopen. Neem contact met ons op om ze te verlengen.',
    activeLicence: (name, date) => `Licentie: ${name}, verloopt op ${date}`,
    expiredLicence: (name, date) => `Licentie verlopen: ${name} (verlopen op ${date})`,
    changeKey: 'Sleutel wijzigen',
  },
  vi: {
    loading: 'Đang kiểm tra giấy phép…',
    title: 'Bạn đã có mã của mình?',
    intro:
      'Dán mã bạn đã nhận qua email: mã này kích hoạt trên thiết bị này chứng nhận được cấp dưới tên tổ chức của bạn cùng ứng dụng có thể cài đặt. Mã được giữ trong trình duyệt của bạn và không được gửi đi đâu cả.',
    fieldLabel: 'Mã giấy phép',
    fieldPlaceholder: 'VLC1.…',
    activateButton: 'Kích hoạt',
    activatingButton: 'Đang kiểm tra…',
    invalidKey: 'Mã này không được nhận dạng. Hãy kiểm tra xem mã đã được sao chép đầy đủ chưa.',
    expiredKey: 'Giấy phép này đã hết hạn. Hãy liên hệ với chúng tôi để gia hạn.',
    activeLicence: (name, date) => `Giấy phép: ${name}, hết hạn vào ${date}`,
    expiredLicence: (name, date) => `Giấy phép đã hết hạn: ${name} (hết hạn vào ${date})`,
    changeKey: 'Đổi mã',
  },
}

/**
 * Saisie et activation de la clé de licence VellumPDF Cabinet — l'unique point
 * d'entrée de la clé depuis que plus aucun outil n'est verrouillé (les outils
 * sont tous gratuits ; la licence n'active que ce qui les entoure :
 * attestation nominative, PWA installable). Monté sur la page Attestation.
 * Jamais de prix codé en dur ici : il vit uniquement sur /tarifs.
 */
export function LicenceActivation() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const status = usePremiumStatus()
  const [input, setInput] = useState('')
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')

  const activate = async () => {
    if (checking || !input.trim()) return
    setChecking(true)
    setError('')
    const licence = await verifyLicenceKey(input)
    if (!licence) {
      setError(t.invalidKey)
      setChecking(false)
      return
    }
    if (!licence.active) {
      setError(t.expiredKey)
      setChecking(false)
      return
    }
    await setLicenceKey(input)
    setChecking(false)
    setInput('')
  }

  if (status.state === 'checking') {
    return <p className="py-4 text-center text-sm text-ink-500">{t.loading}</p>
  }

  if (status.state === 'active') {
    return (
      <div className="mx-auto flex max-w-xl flex-wrap items-center justify-between gap-2 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-2.5 text-xs text-ink-700">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <ShieldCheck className="size-3.5 text-gold-600" />
          {t.activeLicence(status.licence.n, formatDate(status.licence.exp, lang))}
        </span>
        <button
          onClick={() => clearLicence()}
          className="cursor-pointer text-ink-500 underline decoration-ink-500/30 underline-offset-2 transition hover:text-ink-900"
        >
          {t.changeKey}
        </button>
      </div>
    )
  }

  const expiredLicence = status.state === 'expired' ? status.licence : null

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-ink-900/8 bg-white p-6 text-left shadow-card">
      <p className="font-display text-lg font-semibold text-ink-900">{t.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-500">{t.intro}</p>

      {expiredLicence && (
        <p className="mt-4 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-2 text-xs text-gold-700">
          {t.expiredLicence(expiredLicence.n, formatDate(expiredLicence.exp, lang))}
        </p>
      )}

      <label className="mt-5 block">
        <span className="mb-1.5 block text-xs font-semibold text-ink-700">{t.fieldLabel}</span>
        <div className="flex gap-2">
          <span className="flex items-center rounded-xl border border-ink-900/10 bg-vellum-100/60 px-3 text-ink-500">
            <KeyRound className="size-4" />
          </span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && activate()}
            placeholder={t.fieldPlaceholder}
            spellCheck={false}
            autoComplete="off"
            className="w-full rounded-xl border border-ink-900/10 bg-white px-3 py-2.5 font-mono text-sm text-ink-900 outline-none transition focus:border-gold-400"
          />
        </div>
      </label>

      {error && (
        <div className="mt-3">
          <ErrorNote message={error} />
        </div>
      )}

      <Button onClick={activate} disabled={checking || !input.trim()} className="mt-5 w-full">
        {checking ? t.activatingButton : t.activateButton}
      </Button>
    </div>
  )
}
