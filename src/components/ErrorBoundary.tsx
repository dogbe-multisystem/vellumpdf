import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { RefreshCw, TriangleAlert } from 'lucide-react'
import { Button } from './ui'
import { langFromPath, type Lang } from '../lib/i18n'

/**
 * Filet de sécurité de rendu.
 *
 * Les erreurs asynchrones des outils sont déjà gérées page par page, mais une
 * erreur de RENDU (une donnée inattendue issue d'un PDF corrompu qui fait
 * planter le JSX) démonterait tout l'arbre React et laisserait une page
 * blanche — le HTML prérendu ayant été remplacé au montage. Pour un produit
 * vendu sur la fiabilité, c'est le pire scénario visible ; ce composant le
 * remplace par un message sobre et un bouton de rechargement.
 *
 * Composant de classe : React ne propose `getDerivedStateFromError` et
 * `componentDidCatch` que sous cette forme. Les textes sont définis ici car le
 * dictionnaire commun (src/lib/dict.ts) n'a pas de clé pour ce cas.
 */
interface ErrorBoundaryCopy {
  title: string
  body: string
  reload: string
}

const ERROR_COPY: Record<Lang, ErrorBoundaryCopy> = {
  fr: {
    title: 'Une erreur est survenue',
    body: 'Cette page n’a pas pu s’afficher correctement. Vos fichiers n’ont pas quitté votre appareil. Veuillez recharger la page pour reprendre.',
    reload: 'Recharger la page',
  },
  de: {
    title: 'Ein Fehler ist aufgetreten',
    body: 'Diese Seite konnte nicht korrekt angezeigt werden. Ihre Dateien haben Ihr Gerät nicht verlassen. Bitte laden Sie die Seite neu, um fortzufahren.',
    reload: 'Seite neu laden',
  },
  it: {
    title: 'Si è verificato un errore',
    body: 'La pagina non è stata visualizzata correttamente. I Suoi file non hanno lasciato il Suo dispositivo. La invitiamo a ricaricare la pagina per riprendere.',
    reload: 'Ricaricare la pagina',
  },
  en: {
    title: 'Something went wrong',
    body: 'This page could not be displayed correctly. Your files never left your device. Please reload the page to continue.',
    reload: 'Reload the page',
  },
  es: {
    title: 'Se ha producido un error',
    body: 'Esta página no se ha podido mostrar correctamente. Sus archivos no han salido de su dispositivo. Vuelva a cargar la página para continuar.',
    reload: 'Recargar la página',
  },
  pt: {
    title: 'Ocorreu um erro',
    body: 'Esta página não pôde ser exibida corretamente. Seus arquivos não saíram do seu dispositivo. Recarregue a página para continuar.',
    reload: 'Recarregar a página',
  },
  hi: {
    title: 'कोई त्रुटि हुई',
    body: 'यह पृष्ठ ठीक से दिखाया नहीं जा सका। आपकी फ़ाइलें आपके डिवाइस से बाहर नहीं गईं। कृपया पृष्ठ को फिर से लोड करें और दोबारा शुरू करें।',
    reload: 'पृष्ठ फिर से लोड करें',
  },
  ar: {
    title: 'حدث خطأ',
    body: 'تعذّر عرض هذه الصفحة بشكل صحيح. لم تغادر ملفاتك جهازك. يُرجى إعادة تحميل الصفحة للمتابعة.',
    reload: 'إعادة تحميل الصفحة',
  },
  th: {
    title: 'เกิดข้อผิดพลาด',
    body: 'หน้านี้แสดงผลไม่ถูกต้อง ไฟล์ของคุณไม่ได้ออกจากอุปกรณ์ โปรดโหลดหน้าใหม่เพื่อดำเนินการต่อ',
    reload: 'โหลดหน้าใหม่',
  },
  ja: {
    title: 'エラーが発生しました',
    body: 'このページを正しく表示できませんでした。ファイルがお使いのデバイスの外に出ることはありません。ページを再読み込みして続行してください。',
    reload: 'ページを再読み込み',
  },
  uk: {
    title: 'Сталася помилка',
    body: 'Цю сторінку не вдалося коректно відобразити. Ваші файли не залишали Вашого пристрою. Перезавантажте сторінку, щоб продовжити.',
    reload: 'Перезавантажити сторінку',
  },
  ko: {
    title: '오류가 발생했습니다',
    body: '이 페이지를 제대로 표시할 수 없었습니다. 파일은 기기 밖으로 나가지 않았습니다. 계속하려면 페이지를 다시 불러오세요.',
    reload: '페이지 다시 불러오기',
  },
  ru: {
    title: 'Произошла ошибка',
    body: 'Эту страницу не удалось отобразить корректно. Ваши файлы не покидали ваше устройство. Пожалуйста, перезагрузите страницу, чтобы продолжить.',
    reload: 'Перезагрузить страницу',
  },
  zh: {
    title: '出错了',
    body: '此页面未能正常显示。您的文件没有离开您的设备。请刷新页面后继续。',
    reload: '刷新页面',
  },
  pl: {
    title: 'Wystąpił błąd',
    body: 'Nie udało się poprawnie wyświetlić tej strony. Pliki nie opuściły Państwa urządzenia. Proszę odświeżyć stronę, aby kontynuować.',
    reload: 'Odśwież stronę',
  },
  tr: {
    title: 'Bir hata oluştu',
    body: 'Bu sayfa düzgün görüntülenemedi. Dosyalarınız cihazınızdan hiç çıkmadı. Devam etmek için sayfayı yeniden yükleyin.',
    reload: 'Sayfayı yeniden yükle',
  },
  id: {
    title: 'Terjadi kesalahan',
    body: 'Halaman ini tidak dapat ditampilkan dengan benar. Berkas Anda tidak pernah meninggalkan perangkat Anda. Silakan muat ulang halaman untuk melanjutkan.',
    reload: 'Muat ulang halaman',
  },
  nl: {
    title: 'Er is een fout opgetreden',
    body: 'Deze pagina kon niet correct worden weergegeven. Uw bestanden hebben uw apparaat niet verlaten. Herlaad de pagina om verder te gaan.',
    reload: 'Pagina herladen',
  },
  vi: {
    title: 'Đã xảy ra lỗi',
    body: 'Trang này không thể hiển thị đúng cách. Tệp của bạn không hề rời khỏi thiết bị của bạn. Vui lòng tải lại trang để tiếp tục.',
    reload: 'Tải lại trang',
  },
}

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    // Trace locale pour le diagnostic — rien ne quitte le navigateur.
    console.error('VellumPDF — erreur de rendu interceptée :', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    // Composant de classe, donc pas de hook : la langue est lue directement
    // dans l'URL. Au prérendu (Node), pas de window : repli sur le français.
    const chemin = typeof window === 'undefined' ? '/' : window.location.pathname
    const copy = ERROR_COPY[langFromPath(chemin)]

    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-xl flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <TriangleAlert className="size-8 text-gold-500" aria-hidden />
        <h1 className="font-display text-2xl font-semibold text-ink-900">{copy.title}</h1>
        <p className="text-sm leading-relaxed text-ink-500">{copy.body}</p>
        <Button variant="gold" onClick={() => window.location.reload()}>
          <RefreshCw className="size-4" />
          {copy.reload}
        </Button>
      </div>
    )
  }
}
