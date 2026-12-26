/**
 * Rapport PDF des différences détectées par l'outil Comparer.
 *
 * Réutilise le moteur de mise en page des documents bureautiques
 * (lib/officeToPdf.ts : paragraphes, polices standard) pour le texte, et
 * dessine directement les aperçus de page (déjà rendus par lib/compare.ts,
 * ou rendus ici pour la version d'origine) avec pdf-lib. Rien n'est envoyé
 * nulle part : tout se passe dans le navigateur, comme le reste de l'outil.
 */
import { formatDate, sanitizeForPdf, todayIso } from './attestation'
import { chargerPdfLib } from './bibliotheques'
import type { Lang } from './i18n'
import {
  A4_H,
  A4_L,
  NOIR,
  assainir,
  fragmentDefaut,
  morceauTexte,
  largeurUtile,
  pageVide,
  paragrapheVide,
  preparerPolices,
  reserver,
  rendreParagraphe,
} from './officeToPdf'
import type { Cadre, Contexte, Fragment, Paragraphe, Polices } from './officeToPdf'
import { openPdfJsDoc, renderPageToCanvas } from './pdf'
import type { PageTextDiff, PageVisualDiff } from './compare'

/** Pluriel ukrainien à trois formes : 1, 21… / 2-4 (sauf 12-14) / le reste. */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/* ------------------------------------------------------------------ */
/* Textes, en six langues                                               */
/* ------------------------------------------------------------------ */

interface CopyRapport {
  titre: string
  sousTitre: (avant: string, apres: string) => string
  genereLe: (date: string) => string
  resumeModifiees: (modifiees: number, total: number) => string
  resumeAjoutsSuppressions: (ajouts: number, suppressions: number) => string
  identique: string
  pageTitre: (n: number) => string
  statut: Record<'modifiee' | 'ajoutee' | 'supprimee', string>
  ajoutes: string
  supprimes: string
  aucunTexte: string
  avantLabel: string
  apresLabel: string
  seulementApres: string
  seulementAvant: string
  noteZones: string
}

const COPY_RAPPORT: Record<Lang, CopyRapport> = {
  fr: {
    titre: 'Rapport de comparaison',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Généré le ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees > 1 ? 'pages modifiées' : 'page modifiée'} sur ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts > 1 ? 'ajouts' : 'ajout'}, ${suppressions} ${suppressions > 1 ? 'suppressions' : 'suppression'}`,
    identique: 'Les deux documents sont identiques.',
    pageTitre: (n) => `Page ${n}`,
    statut: { modifiee: 'Modifiée', ajoutee: 'Ajoutée', supprimee: 'Supprimée' },
    ajoutes: 'Ajouté :',
    supprimes: 'Supprimé :',
    aucunTexte: 'Aucun changement de texte identifiable sur cette page.',
    avantLabel: 'Avant',
    apresLabel: 'Après',
    seulementApres: 'Cette page n’existe que dans la version modifiée.',
    seulementAvant: 'Cette page n’existe que dans la version d’origine.',
    noteZones: 'Les zones modifiées sont surlignées en or.',
  },
  de: {
    titre: 'Vergleichsbericht',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Erstellt am ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees > 1 ? 'geänderte Seiten' : 'geänderte Seite'} von ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts > 1 ? 'Ergänzungen' : 'Ergänzung'}, ${suppressions} ${suppressions > 1 ? 'Löschungen' : 'Löschung'}`,
    identique: 'Die beiden Dokumente sind identisch.',
    pageTitre: (n) => `Seite ${n}`,
    statut: { modifiee: 'Geändert', ajoutee: 'Hinzugefügt', supprimee: 'Entfernt' },
    ajoutes: 'Hinzugefügt:',
    supprimes: 'Entfernt:',
    aucunTexte: 'Keine erkennbare Textänderung auf dieser Seite.',
    avantLabel: 'Vorher',
    apresLabel: 'Nachher',
    seulementApres: 'Diese Seite existiert nur in der geänderten Version.',
    seulementAvant: 'Diese Seite existiert nur in der ursprünglichen Version.',
    noteZones: 'Die geänderten Bereiche sind golden hervorgehoben.',
  },
  it: {
    titre: 'Rapporto di confronto',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Generato il ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees > 1 ? 'pagine modificate' : 'pagina modificata'} su ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts > 1 ? 'aggiunte' : 'aggiunta'}, ${suppressions} ${suppressions > 1 ? 'eliminazioni' : 'eliminazione'}`,
    identique: 'I due documenti sono identici.',
    pageTitre: (n) => `Pagina ${n}`,
    statut: { modifiee: 'Modificata', ajoutee: 'Aggiunta', supprimee: 'Eliminata' },
    ajoutes: 'Aggiunto:',
    supprimes: 'Eliminato:',
    aucunTexte: 'Nessuna modifica di testo identificabile su questa pagina.',
    avantLabel: 'Prima',
    apresLabel: 'Dopo',
    seulementApres: 'Questa pagina esiste solo nella versione modificata.',
    seulementAvant: 'Questa pagina esiste solo nella versione originale.',
    noteZones: 'Le zone modificate sono evidenziate in oro.',
  },
  en: {
    titre: 'Comparison report',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Generated on ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees > 1 ? 'pages modified' : 'page modified'} out of ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts > 1 ? 'additions' : 'addition'}, ${suppressions} ${suppressions > 1 ? 'deletions' : 'deletion'}`,
    identique: 'The two documents are identical.',
    pageTitre: (n) => `Page ${n}`,
    statut: { modifiee: 'Modified', ajoutee: 'Added', supprimee: 'Removed' },
    ajoutes: 'Added:',
    supprimes: 'Removed:',
    aucunTexte: 'No identifiable text change on this page.',
    avantLabel: 'Before',
    apresLabel: 'After',
    seulementApres: 'This page only exists in the modified version.',
    seulementAvant: 'This page only exists in the original version.',
    noteZones: 'The changed areas are highlighted in gold.',
  },
  es: {
    titre: 'Informe de comparación',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Generado el ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees !== 1 ? 'páginas modificadas' : 'página modificada'} de ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts !== 1 ? 'adiciones' : 'adición'}, ${suppressions} ${suppressions !== 1 ? 'eliminaciones' : 'eliminación'}`,
    identique: 'Los dos documentos son idénticos.',
    pageTitre: (n) => `Página ${n}`,
    statut: { modifiee: 'Modificada', ajoutee: 'Añadida', supprimee: 'Eliminada' },
    ajoutes: 'Añadido:',
    supprimes: 'Eliminado:',
    aucunTexte: 'No hay ningún cambio de texto identificable en esta página.',
    avantLabel: 'Antes',
    apresLabel: 'Después',
    seulementApres: 'Esta página solo existe en la versión modificada.',
    seulementAvant: 'Esta página solo existe en la versión original.',
    noteZones: 'Las zonas modificadas están resaltadas en dorado.',
  },
  pt: {
    titre: 'Relatório de comparação',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Gerado em ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees !== 1 ? 'páginas modificadas' : 'página modificada'} de ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts !== 1 ? 'adições' : 'adição'}, ${suppressions} ${suppressions !== 1 ? 'exclusões' : 'exclusão'}`,
    identique: 'Os dois documentos são idênticos.',
    pageTitre: (n) => `Página ${n}`,
    statut: { modifiee: 'Modificada', ajoutee: 'Adicionada', supprimee: 'Excluída' },
    ajoutes: 'Adicionado:',
    supprimes: 'Excluído:',
    aucunTexte: 'Nenhuma alteração de texto identificável nesta página.',
    avantLabel: 'Antes',
    apresLabel: 'Depois',
    seulementApres: 'Esta página existe apenas na versão modificada.',
    seulementAvant: 'Esta página existe apenas na versão original.',
    noteZones: 'As áreas modificadas estão destacadas em dourado.',
  },
  hi: {
    titre: 'तुलना रिपोर्ट',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `${date} को बनाई गई`,
    resumeModifiees: (modifiees, total) =>
      `${total} में से ${modifiees} पृष्ठ बदले`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} जोड़े गए, ${suppressions} हटाए गए`,
    identique: 'दोनों दस्तावेज़ एक जैसे हैं।',
    pageTitre: (n) => `पृष्ठ ${n}`,
    statut: { modifiee: 'बदला गया', ajoutee: 'जोड़ा गया', supprimee: 'हटाया गया' },
    ajoutes: 'जोड़ा गया:',
    supprimes: 'हटाया गया:',
    aucunTexte: 'इस पृष्ठ पर टेक्स्ट में कोई पहचानने योग्य बदलाव नहीं है।',
    avantLabel: 'पहले',
    apresLabel: 'बाद में',
    seulementApres: 'यह पृष्ठ सिर्फ़ बदले हुए संस्करण में है।',
    seulementAvant: 'यह पृष्ठ सिर्फ़ मूल संस्करण में है।',
    noteZones: 'बदले हुए हिस्से सुनहरे रंग से हाइलाइट किए गए हैं।',
  },
  ar: {
    titre: 'تقرير المقارنة',
    sousTitre: (avant, apres) => `${avant} ← ${apres}`,
    genereLe: (date) => `أُنشئ بتاريخ ${date}`,
    resumeModifiees: (modifiees, total) =>
      `الصفحات المعدّلة: ${modifiees} من ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `الإضافات: ${ajouts}، والحذوفات: ${suppressions}`,
    identique: 'المستندان متطابقان.',
    pageTitre: (n) => `الصفحة ${n}`,
    statut: { modifiee: 'معدّلة', ajoutee: 'مضافة', supprimee: 'محذوفة' },
    ajoutes: 'المضاف:',
    supprimes: 'المحذوف:',
    aucunTexte: 'لا يوجد أي تغيير نصي يمكن تمييزه في هذه الصفحة.',
    avantLabel: 'قبل',
    apresLabel: 'بعد',
    seulementApres: 'هذه الصفحة موجودة في النسخة المعدّلة فقط.',
    seulementAvant: 'هذه الصفحة موجودة في النسخة الأصلية فقط.',
    noteZones: 'المناطق المعدّلة مظلّلة بالذهبي.',
  },
  th: {
    titre: 'รายงานการเปรียบเทียบ',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `สร้างเมื่อ ${date}`,
    resumeModifiees: (modifiees, total) => `แก้ไข ${modifiees} หน้า จากทั้งหมด ${total} หน้า`,
    resumeAjoutsSuppressions: (ajouts, suppressions) => `เพิ่ม ${ajouts} รายการ ลบ ${suppressions} รายการ`,
    identique: 'เอกสารทั้งสองฉบับเหมือนกัน',
    pageTitre: (n) => `หน้า ${n}`,
    statut: { modifiee: 'แก้ไขแล้ว', ajoutee: 'เพิ่มแล้ว', supprimee: 'ลบแล้ว' },
    ajoutes: 'ที่เพิ่ม:',
    supprimes: 'ที่ลบ:',
    aucunTexte: 'ไม่พบการเปลี่ยนแปลงข้อความที่ระบุได้ในหน้านี้',
    avantLabel: 'ก่อน',
    apresLabel: 'หลัง',
    seulementApres: 'หน้านี้มีเฉพาะในเวอร์ชันที่แก้ไข',
    seulementAvant: 'หน้านี้มีเฉพาะในเวอร์ชันต้นฉบับ',
    noteZones: 'พื้นที่ที่แก้ไขถูกไฮไลต์เป็นสีทอง',
  },
  ja: {
    titre: '比較レポート',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `作成日時：${date}`,
    resumeModifiees: (modifiees, total) => `${total}ページ中、${modifiees}ページが変更されました`,
    resumeAjoutsSuppressions: (ajouts, suppressions) => `追加 ${ajouts}件、削除 ${suppressions}件`,
    identique: '2つのドキュメントは同一です。',
    pageTitre: (n) => `${n}ページ`,
    statut: { modifiee: '変更', ajoutee: '追加', supprimee: '削除' },
    ajoutes: '追加：',
    supprimes: '削除：',
    aucunTexte: 'このページには、確認できるテキストの変更はありません。',
    avantLabel: '変更前',
    apresLabel: '変更後',
    seulementApres: 'このページは変更後のバージョンにのみ存在します。',
    seulementAvant: 'このページは元のバージョンにのみ存在します。',
    noteZones: '変更された部分は金色で強調されています。',
  },
  uk: {
    titre: 'Звіт про порівняння',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Створено ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${formaUk(modifiees, 'змінена сторінка', 'змінені сторінки', 'змінених сторінок')} із ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${formaUk(ajouts, 'додавання', 'додавання', 'додавань')}, ${suppressions} ${formaUk(suppressions, 'видалення', 'видалення', 'видалень')}`,
    identique: 'Обидва документи ідентичні.',
    pageTitre: (n) => `Сторінка ${n}`,
    statut: { modifiee: 'Змінено', ajoutee: 'Додано', supprimee: 'Видалено' },
    ajoutes: 'Додано:',
    supprimes: 'Видалено:',
    aucunTexte: 'На цій сторінці не виявлено змін тексту.',
    avantLabel: 'До',
    apresLabel: 'Після',
    seulementApres: 'Ця сторінка є лише у зміненій версії.',
    seulementAvant: 'Ця сторінка є лише в оригінальній версії.',
    noteZones: 'Змінені ділянки виділено золотистим.',
  },
  ko: {
    titre: '비교 보고서',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `생성일: ${date}`,
    resumeModifiees: (modifiees, total) =>
      `전체 ${total}페이지 중 ${modifiees}페이지 수정됨`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `추가 ${ajouts}건, 삭제 ${suppressions}건`,
    identique: '두 문서가 동일합니다.',
    pageTitre: (n) => `${n}페이지`,
    statut: { modifiee: '수정됨', ajoutee: '추가됨', supprimee: '삭제됨' },
    ajoutes: '추가됨:',
    supprimes: '삭제됨:',
    aucunTexte: '이 페이지에서 식별할 수 있는 텍스트 변경이 없습니다.',
    avantLabel: '변경 전',
    apresLabel: '변경 후',
    seulementApres: '이 페이지는 수정된 버전에만 있습니다.',
    seulementAvant: '이 페이지는 원본 버전에만 있습니다.',
    noteZones: '수정된 영역은 금색으로 강조되어 있습니다.',
  },
  ru: {
    titre: 'Отчёт о сравнении',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Создан ${date}`,
    resumeModifiees: (modifiees, total) =>
      `Изменено страниц: ${modifiees} из ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `Добавлено: ${ajouts}, удалено: ${suppressions}`,
    identique: 'Оба документа идентичны.',
    pageTitre: (n) => `Страница ${n}`,
    statut: { modifiee: 'Изменена', ajoutee: 'Добавлена', supprimee: 'Удалена' },
    ajoutes: 'Добавлено:',
    supprimes: 'Удалено:',
    aucunTexte: 'На этой странице не найдено различимых изменений текста.',
    avantLabel: 'До',
    apresLabel: 'После',
    seulementApres: 'Эта страница есть только в изменённой версии.',
    seulementAvant: 'Эта страница есть только в исходной версии.',
    noteZones: 'Изменённые области выделены золотым цветом.',
  },
  zh: {
    titre: '对比报告',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `生成于 ${date}`,
    resumeModifiees: (modifiees, total) => `共 ${total} 页，其中 ${modifiees} 页有修改`,
    resumeAjoutsSuppressions: (ajouts, suppressions) => `${ajouts} 处新增，${suppressions} 处删除`,
    identique: '两个文档完全相同。',
    pageTitre: (n) => `第 ${n} 页`,
    statut: { modifiee: '已修改', ajoutee: '新增', supprimee: '已删除' },
    ajoutes: '新增：',
    supprimes: '删除：',
    aucunTexte: '这一页上没有可识别的文字变化。',
    avantLabel: '修改前',
    apresLabel: '修改后',
    seulementApres: '这一页只存在于修改后的版本中。',
    seulementAvant: '这一页只存在于原始版本中。',
    noteZones: '有修改的区域以金色高亮显示。',
  },
  pl: {
    titre: 'Raport porównania',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Wygenerowano ${date}`,
    resumeModifiees: (modifiees, total) => {
      const m10 = modifiees % 10
      const m100 = modifiees % 100
      const forma =
        modifiees === 1
          ? 'zmieniona strona'
          : m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)
            ? 'zmienione strony'
            : 'zmienionych stron'
      return `${modifiees} ${forma} na ${total}`
    },
    resumeAjoutsSuppressions: (ajouts, suppressions) => {
      const forma = (n: number, jedna: string, kilka: string, wiele: string) => {
        const m10 = n % 10
        const m100 = n % 100
        if (n === 1) return jedna
        if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
        return wiele
      }
      return `${ajouts} ${forma(ajouts, 'dodanie', 'dodania', 'dodań')}, ${suppressions} ${forma(suppressions, 'usunięcie', 'usunięcia', 'usunięć')}`
    },
    identique: 'Oba dokumenty są identyczne.',
    pageTitre: (n) => `Strona ${n}`,
    statut: { modifiee: 'Zmieniona', ajoutee: 'Dodana', supprimee: 'Usunięta' },
    ajoutes: 'Dodano:',
    supprimes: 'Usunięto:',
    aucunTexte: 'Brak możliwej do zidentyfikowania zmiany tekstu na tej stronie.',
    avantLabel: 'Przed',
    apresLabel: 'Po',
    seulementApres: 'Ta strona istnieje tylko w zmienionej wersji.',
    seulementAvant: 'Ta strona istnieje tylko w wersji oryginalnej.',
    noteZones: 'Zmienione obszary są podświetlone na złoto.',
  },
  tr: {
    titre: 'Karşılaştırma raporu',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `${date} tarihinde oluşturuldu`,
    resumeModifiees: (modifiees, total) =>
      `${total} sayfadan ${modifiees} tanesi değiştirildi`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ekleme, ${suppressions} silme`,
    identique: 'İki belge birbirinin aynısı.',
    pageTitre: (n) => `Sayfa ${n}`,
    statut: { modifiee: 'Değiştirildi', ajoutee: 'Eklendi', supprimee: 'Silindi' },
    ajoutes: 'Eklendi:',
    supprimes: 'Silindi:',
    aucunTexte: 'Bu sayfada tanınabilir bir metin değişikliği yok.',
    avantLabel: 'Önce',
    apresLabel: 'Sonra',
    seulementApres: 'Bu sayfa yalnızca değiştirilmiş sürümde bulunuyor.',
    seulementAvant: 'Bu sayfa yalnızca orijinal sürümde bulunuyor.',
    noteZones: 'Değiştirilen alanlar altın renkle vurgulanmıştır.',
  },
  id: {
    titre: 'Laporan perbandingan',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Dibuat pada ${date}`,
    resumeModifiees: (modifiees, total) => `${modifiees} halaman diubah dari ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} penambahan, ${suppressions} penghapusan`,
    identique: 'Kedua dokumen identik.',
    pageTitre: (n) => `Halaman ${n}`,
    statut: { modifiee: 'Diubah', ajoutee: 'Ditambahkan', supprimee: 'Dihapus' },
    ajoutes: 'Ditambahkan:',
    supprimes: 'Dihapus:',
    aucunTexte: 'Tidak ada perubahan teks yang dapat dikenali pada halaman ini.',
    avantLabel: 'Sebelum',
    apresLabel: 'Sesudah',
    seulementApres: 'Halaman ini hanya ada pada versi yang diubah.',
    seulementAvant: 'Halaman ini hanya ada pada versi asli.',
    noteZones: 'Area yang diubah disorot dengan warna emas.',
  },
  nl: {
    titre: 'Vergelijkingsrapport',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Gegenereerd op ${date}`,
    resumeModifiees: (modifiees, total) =>
      `${modifiees} ${modifiees !== 1 ? 'gewijzigde pagina’s' : 'gewijzigde pagina'} van ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) =>
      `${ajouts} ${ajouts !== 1 ? 'toevoegingen' : 'toevoeging'}, ${suppressions} ${suppressions !== 1 ? 'verwijderingen' : 'verwijdering'}`,
    identique: 'De twee documenten zijn identiek.',
    pageTitre: (n) => `Pagina ${n}`,
    statut: { modifiee: 'Gewijzigd', ajoutee: 'Toegevoegd', supprimee: 'Verwijderd' },
    ajoutes: 'Toegevoegd:',
    supprimes: 'Verwijderd:',
    aucunTexte: 'Geen identificeerbare tekstwijziging op deze pagina.',
    avantLabel: 'Voor',
    apresLabel: 'Na',
    seulementApres: 'Deze pagina bestaat alleen in de gewijzigde versie.',
    seulementAvant: 'Deze pagina bestaat alleen in de oorspronkelijke versie.',
    noteZones: 'De gewijzigde zones zijn goudkleurig gemarkeerd.',
  },
  vi: {
    titre: 'Báo cáo so sánh',
    sousTitre: (avant, apres) => `${avant} → ${apres}`,
    genereLe: (date) => `Được tạo vào ${date}`,
    resumeModifiees: (modifiees, total) => `${modifiees} trang đã thay đổi trên tổng số ${total}`,
    resumeAjoutsSuppressions: (ajouts, suppressions) => `${ajouts} bổ sung, ${suppressions} xóa bỏ`,
    identique: 'Hai tài liệu giống hệt nhau.',
    pageTitre: (n) => `Trang ${n}`,
    statut: { modifiee: 'Đã sửa đổi', ajoutee: 'Đã thêm', supprimee: 'Đã xóa' },
    ajoutes: 'Đã thêm:',
    supprimes: 'Đã xóa:',
    aucunTexte: 'Không có thay đổi văn bản nào có thể xác định trên trang này.',
    avantLabel: 'Trước',
    apresLabel: 'Sau',
    seulementApres: 'Trang này chỉ tồn tại trong phiên bản đã sửa đổi.',
    seulementAvant: 'Trang này chỉ tồn tại trong phiên bản gốc.',
    noteZones: 'Các vùng đã thay đổi được tô sáng màu vàng.',
  },
}

/* ------------------------------------------------------------------ */
/* Entrée / sortie                                                      */
/* ------------------------------------------------------------------ */

export interface ParametresRapportComparaison {
  avantNom: string
  apresNom: string
  avantBytes: Uint8Array
  apresBytes: Uint8Array
  textDiffs: PageTextDiff[]
  visualDiffs: PageVisualDiff[]
  lang: Lang
}

function base64VersOctets(b64: string): Uint8Array {
  const bin = atob(b64.split(',').pop() ?? '')
  const o = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) o[i] = bin.charCodeAt(i)
  return o
}

const MARGE = 56.7
const CADRE: Cadre = { largeur: A4_L, hauteur: A4_H, margeG: MARGE, margeD: MARGE, margeH: MARGE, margeB: MARGE }

// Les textes comparés viennent de PDF quelconques : `morceauTexte` les
// prépare pour les polices chargées par `preparerPolices` (grec, cyrillique,
// arabe, hébreu, chinois…), au lieu de les réduire à WinAnsi.
function paragrapheTitre(pol: Polices, texte: string, taille: number, espaceApres = 10): Paragraphe {
  const p = paragrapheVide()
  const f: Fragment = { ...fragmentDefaut(taille), gras: true }
  p.morceaux = [morceauTexte(pol, f, texte)]
  p.espaceApres = espaceApres
  return p
}

function paragrapheTexte(pol: Polices, texte: string, opts?: Partial<Fragment>): Paragraphe {
  const p = paragrapheVide()
  const f: Fragment = { ...fragmentDefaut(10.5), ...opts }
  p.morceaux = [morceauTexte(pol, f, texte)]
  p.espaceApres = 4
  return p
}

/** Une entrée « + passage » ou « – passage », colorée comme dans l'écran Comparer. */
function paragrapheDiff(pol: Polices, prefixe: string, texte: string, couleur: Fragment['couleur'], barre: boolean): Paragraphe {
  const p = paragrapheVide()
  const f: Fragment = { ...fragmentDefaut(10), couleur, barre, souligne: !barre }
  p.morceaux = [morceauTexte(pol, f, texte)]
  p.retrait = 14
  p.espaceApres = 3
  p.marqueur = { texte: prefixe, f: { ...fragmentDefaut(10), couleur, gras: true } }
  return p
}

const VERT: Fragment['couleur'] = { r: 0.11, g: 0.45, b: 0.2 }
const ROUGE: Fragment['couleur'] = { r: 0.7, g: 0.14, b: 0.14 }
const GRIS: Fragment['couleur'] = { r: 0.45, g: 0.45, b: 0.47 }

/** Rendu plein d'une page en PNG (pdf.js), pour l'aperçu « avant » du rapport. */
async function rendrePagePng(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfjsDoc: any,
  pageIndex: number,
  scale: number,
): Promise<{ dataUrl: string; largeur: number; hauteur: number } | null> {
  if (pageIndex >= pdfjsDoc.numPages) return null
  const { canvas } = await renderPageToCanvas(pdfjsDoc, pageIndex, scale)
  return { dataUrl: canvas.toDataURL('image/png'), largeur: canvas.width, hauteur: canvas.height }
}

export async function genererRapportComparaison(params: ParametresRapportComparaison): Promise<Uint8Array> {
  // `apresBytes` n'est pas relu ici : l'aperçu « après » vient déjà de
  // `visualDiff.dataUrl` (rendu par compareVisual dans ComparePdf.tsx), qui
  // porte aussi la teinte des zones modifiées.
  const { avantNom, apresNom, avantBytes, textDiffs, visualDiffs, lang } = params
  const t = COPY_RAPPORT[lang]

  const { PDFDocument, rgb } = await chargerPdfLib()
  const doc = await PDFDocument.create()
  doc.setProducer('VellumPDF')
  doc.setTitle(sanitizeForPdf(t.titre))
  // Polices des écritures présentes dans les passages comparés et les noms
  // de fichiers, chargées seulement si besoin (voir officeToPdf.ts).
  const pol = await preparerPolices(doc, [avantNom, apresNom, JSON.stringify(textDiffs)])

  const ctx: Contexte = {
    doc,
    pol,
    cadre: CADRE,
    page: doc.addPage([CADRE.largeur, CADRE.hauteur]),
    y: CADRE.hauteur - CADRE.margeH,
    rgb,
  }

  const pages = textDiffs.map((textDiff, i) => {
    const visualDiff = visualDiffs[i]
    let statut: 'modifiee' | 'ajoutee' | 'supprimee' | 'identique' = 'identique'
    if (visualDiff.seulementDans === 'apres') statut = 'ajoutee'
    else if (visualDiff.seulementDans === 'avant') statut = 'supprimee'
    else if (visualDiff.modifiee) statut = 'modifiee'
    return { pageIndex: i, statut, textDiff, visualDiff }
  })
  const modifiees = pages.filter((p) => p.statut !== 'identique')

  // --- En-tête -------------------------------------------------------
  rendreParagraphe(ctx, paragrapheTitre(pol, t.titre, 20, 4))
  rendreParagraphe(ctx, paragrapheTexte(pol, t.sousTitre(avantNom, apresNom), { gras: true, taille: 11.5, couleur: NOIR } as Partial<Fragment>))
  rendreParagraphe(ctx, paragrapheTexte(pol, t.genereLe(formatDate(todayIso(), lang)), { couleur: GRIS }))
  ctx.y -= 4
  if (modifiees.length === 0) {
    rendreParagraphe(ctx, paragrapheTexte(pol, t.identique, { gras: true }))
  } else {
    const totalAjouts = textDiffs.reduce((s, d) => s + d.ajouts, 0)
    const totalSuppressions = textDiffs.reduce((s, d) => s + d.suppressions, 0)
    rendreParagraphe(ctx, paragrapheTexte(pol, t.resumeModifiees(modifiees.length, pages.length), { gras: true, taille: 12 }))
    rendreParagraphe(ctx, paragrapheTexte(pol, t.resumeAjoutsSuppressions(totalAjouts, totalSuppressions), { couleur: GRIS }))
  }
  ctx.y -= 6

  if (modifiees.length > 0) {
    const avantDoc = await openPdfJsDoc(avantBytes)
    try {
      for (const p of modifiees) {
        reserver(ctx, 60)
        if (!pageVide(ctx)) ctx.y -= 6
        rendreParagraphe(
          ctx,
          paragrapheTitre(pol, `${t.pageTitre(p.pageIndex + 1)} — ${t.statut[p.statut as 'modifiee' | 'ajoutee' | 'supprimee']}`, 13, 6),
        )

        const ajoutes = p.textDiff.tokens.filter((tok) => tok.op === 'ajout')
        const supprimes = p.textDiff.tokens.filter((tok) => tok.op === 'suppression')
        if (ajoutes.length === 0 && supprimes.length === 0) {
          rendreParagraphe(ctx, paragrapheTexte(pol, t.aucunTexte, { couleur: GRIS, italique: true }))
        } else {
          if (ajoutes.length > 0) {
            rendreParagraphe(ctx, paragrapheTexte(pol, t.ajoutes, { gras: true, taille: 9.5 }))
            for (const tok of ajoutes) rendreParagraphe(ctx, paragrapheDiff(pol, '+', tok.text, VERT, false))
          }
          if (supprimes.length > 0) {
            rendreParagraphe(ctx, paragrapheTexte(pol, t.supprimes, { gras: true, taille: 9.5 }))
            for (const tok of supprimes) rendreParagraphe(ctx, paragrapheDiff(pol, '–', tok.text, ROUGE, true))
          }
        }

        // Aperçus visuels : les deux pages côte à côte quand elles existent
        // toutes les deux, une seule sinon (page ajoutée/supprimée).
        ctx.y -= 4
        const dispo = largeurUtile(ctx.cadre)
        const gap = 12
        const hauteurMax = 230

        const apresImg = await doc.embedPng(base64VersOctets(p.visualDiff.dataUrl))
        const avantRendu = p.statut === 'modifiee' ? await rendrePagePng(avantDoc, p.pageIndex, 1.5) : null
        const avantImg = avantRendu ? await doc.embedPng(base64VersOctets(avantRendu.dataUrl)) : null

        const colonnes = avantImg ? 2 : 1
        const largeurCase = colonnes === 2 ? (dispo - gap) / 2 : Math.min(dispo, hauteurMax * 0.8)
        const echelleA = avantImg ? Math.min(largeurCase / avantImg.width, hauteurMax / avantImg.height, 1) : 0
        const echelleB = Math.min(largeurCase / apresImg.width, hauteurMax / apresImg.height, 1)
        const hA = avantImg ? avantImg.height * echelleA : 0
        const hB = apresImg.height * echelleB
        const hImg = Math.max(hA, hB)

        reserver(ctx, hImg + 22)
        const xA = ctx.cadre.margeG
        const xB = colonnes === 2 ? ctx.cadre.margeG + largeurCase + gap : ctx.cadre.margeG
        const yHaut = ctx.y
        if (avantImg) {
          const l = avantImg.width * echelleA
          ctx.page.drawImage(avantImg, { x: xA + (largeurCase - l) / 2, y: yHaut - hA, width: l, height: hA })
        }
        const lB = apresImg.width * echelleB
        ctx.page.drawImage(apresImg, { x: xB + (largeurCase - lB) / 2, y: yHaut - hB, width: lB, height: hB })
        ctx.y = yHaut - hImg - 2

        // Légendes.
        const fLegende = pol.obtenir('sans', false, false)
        const couleurLeg = rgb(GRIS.r, GRIS.g, GRIS.b)
        if (avantImg) {
          ctx.page.drawText(assainir(t.avantLabel), { x: xA, y: ctx.y - 9, size: 8.5, font: fLegende, color: couleurLeg })
          ctx.page.drawText(assainir(t.apresLabel), { x: xB, y: ctx.y - 9, size: 8.5, font: fLegende, color: couleurLeg })
        } else {
          const texteSeul = p.statut === 'ajoutee' ? t.seulementApres : t.seulementAvant
          ctx.page.drawText(assainir(texteSeul), { x: xA, y: ctx.y - 9, size: 8.5, font: fLegende, color: couleurLeg })
        }
        ctx.y -= 14
        ctx.page.drawText(assainir(t.noteZones), { x: ctx.cadre.margeG, y: ctx.y - 9, size: 8, font: fLegende, color: couleurLeg })
        ctx.y -= 22
      }
    } finally {
      await avantDoc.loadingTask.destroy()
    }
  }

  if (doc.getPageCount() === 0) doc.addPage([A4_L, A4_H])
  return doc.save({ useObjectStreams: false })
}
