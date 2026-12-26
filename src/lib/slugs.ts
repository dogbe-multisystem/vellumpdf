/**
 * Traduction des segments d'URL.
 *
 * Jusqu'au 10.09.2026, les trois versions traduites servaient le contenu
 * allemand, italien et anglais sous des adresses françaises :
 * `/de/outils/caviarder`, `/en/outils/compresser`. Le titre et le texte
 * étaient traduits, l'adresse non — 213 des 284 URL du site. Le slug n'est pas
 * le premier facteur de classement, mais l'anomalie coûtait un peu partout, et
 * elle était bien moins chère à corriger avec 117 pages indexées qu'un an plus
 * tard.
 *
 * Le chemin FRANÇAIS reste la représentation canonique dans tout le code : les
 * composants continuent d'écrire `withLang('/outils/caviarder', lang)`, et
 * c'est `withLang` qui traduit segment par segment. `stripLang` fait le chemin
 * inverse. Rien d'autre dans l'application n'a besoin de connaître cette table.
 *
 * Règles d'écriture des slugs allemands : jamais de ß (usage suisse), et les
 * trémas sont translittérés (ä → ae) parce qu'une URL accentuée se recopie mal.
 */
import type { Lang } from './i18n.ts'

type Traduits = Record<Exclude<Lang, 'fr'>, string>

/**
 * Un segment français -> son équivalent par langue. Les segments absents de
 * cette table restent identiques dans les quatre langues (`faq` par exemple).
 */
export const SEGMENTS: Record<string, Traduits> = {
  // --- pages de premier niveau
  outils: { de: 'werkzeuge', it: 'strumenti', en: 'tools', es: 'herramientas', pt: 'ferramentas', hi: 'tools', ar: 'tools', th: 'tools', ja: 'tools', uk: 'instrumenty', ko: 'tools', ru: 'instrumenty', zh: 'tools', pl: 'narzedzia', tr: 'araclar', id: 'alat', nl: 'tools', vi: 'cong-cu' },
  tarifs: { de: 'preise', it: 'prezzi', en: 'pricing', es: 'precios', pt: 'precos', hi: 'pricing', ar: 'pricing', th: 'pricing', ja: 'pricing', uk: 'tsiny', ko: 'pricing', ru: 'tarify', zh: 'pricing', pl: 'cennik', tr: 'fiyatlandirma', id: 'harga', nl: 'prijzen', vi: 'gia' },
  confidentialite: { de: 'datenschutz', it: 'privacy', en: 'privacy', es: 'privacidad', pt: 'privacidade', hi: 'privacy', ar: 'privacy', th: 'privacy', ja: 'privacy', uk: 'konfidentsiinist', ko: 'privacy', ru: 'konfidentsialnost', zh: 'privacy', pl: 'prywatnosc', tr: 'gizlilik', id: 'privasi', nl: 'privacy', vi: 'bao-mat' },
  conditions: { de: 'agb', it: 'condizioni', en: 'terms', es: 'condiciones', pt: 'termos', hi: 'terms', ar: 'terms', th: 'terms', ja: 'terms', uk: 'umovy', ko: 'terms', ru: 'usloviya', zh: 'terms', pl: 'regulamin', tr: 'kosullar', id: 'syarat-ketentuan', nl: 'voorwaarden', vi: 'dieu-khoan' },
  'mentions-legales': { de: 'impressum', it: 'note-legali', en: 'legal-notice', es: 'aviso-legal', pt: 'aviso-legal', hi: 'legal-notice', ar: 'legal-notice', th: 'legal-notice', ja: 'legal-notice', uk: 'pravova-informatsiia', ko: 'legal-notice', ru: 'pravovaya-informatsiya', zh: 'legal-notice', pl: 'nota-prawna', tr: 'yasal-bilgiler', id: 'pemberitahuan-hukum', nl: 'colofon', vi: 'thong-tin-phap-ly' },
  attestation: { de: 'bescheinigung', it: 'attestazione', en: 'attestation', es: 'certificado', pt: 'certificado', hi: 'attestation', ar: 'attestation', th: 'attestation', ja: 'attestation', uk: 'dovidka', ko: 'attestation', ru: 'podtverzhdenie', zh: 'attestation', pl: 'zaswiadczenie', tr: 'sertifika', id: 'sertifikat', nl: 'certificaat', vi: 'giay-chung-nhan' },
  etude: { de: 'studie', it: 'studio', en: 'study', es: 'estudio', pt: 'estudo', hi: 'study', ar: 'study', th: 'study', ja: 'study', uk: 'doslidzhennia', ko: 'study', ru: 'issledovanie', zh: 'study', pl: 'badanie', tr: 'arastirma', id: 'studi', nl: 'onderzoek', vi: 'nghien-cuu' },
  alternatives: { de: 'alternativen', it: 'alternative', en: 'alternatives', es: 'alternativas', pt: 'alternativas', hi: 'alternatives', ar: 'alternatives', th: 'alternatives', ja: 'alternatives', uk: 'alternatyvy', ko: 'alternatives', ru: 'alternativy', zh: 'alternatives', pl: 'alternatywy', tr: 'alternatifler', id: 'alternatif', nl: 'alternatieven', vi: 'giai-phap-thay-the' },
  etudiants: { de: 'studierende', it: 'studenti', en: 'students', es: 'estudiantes', pt: 'estudantes', hi: 'students', ar: 'students', th: 'students', ja: 'students', uk: 'studenty', ko: 'students', ru: 'studenty', zh: 'students', pl: 'studenci', tr: 'ogrenciler', id: 'mahasiswa', nl: 'studenten', vi: 'sinh-vien' },
  ecoles: { de: 'schulen', it: 'scuole', en: 'schools', es: 'escuelas', pt: 'escolas', hi: 'schools', ar: 'schools', th: 'schools', ja: 'schools', uk: 'shkoly', ko: 'schools', ru: 'shkoly', zh: 'schools', pl: 'szkoly', tr: 'okullar', id: 'sekolah', nl: 'scholen', vi: 'truong-hoc' },
  candidature: { de: 'bewerbung', it: 'candidatura', en: 'application', es: 'solicitud-de-empleo', pt: 'candidatura', hi: 'application', ar: 'application', th: 'application', ja: 'application', uk: 'zaiavka-na-robotu', ko: 'application', ru: 'zayavka-kandidata', zh: 'application', pl: 'podanie-o-prace', tr: 'is-basvurusu', id: 'lamaran', nl: 'sollicitatie', vi: 'ho-so-xin-viec' },
  bourse: { de: 'stipendium', it: 'borsa-di-studio', en: 'scholarship', es: 'beca', pt: 'bolsa-de-estudos', hi: 'scholarship', ar: 'scholarship', th: 'scholarship', ja: 'scholarship', uk: 'stypendiia', ko: 'scholarship', ru: 'stipendiya', zh: 'scholarship', pl: 'stypendium', tr: 'burs', id: 'beasiswa', nl: 'studiebeurs', vi: 'hoc-bong' },
  memoire: { de: 'abschlussarbeit', it: 'tesi', en: 'thesis', es: 'tesis', pt: 'tcc-dissertacao', hi: 'thesis', ar: 'thesis', th: 'thesis', ja: 'thesis', uk: 'dyplomna-robota', ko: 'thesis', ru: 'diplomnaya-rabota', zh: 'thesis', pl: 'praca-dyplomowa', tr: 'tez', id: 'skripsi-tesis', nl: 'scriptie', vi: 'luan-van' },
  logement: { de: 'wohnungsbewerbung', it: 'domanda-di-affitto', en: 'rental-application', es: 'solicitud-de-alquiler', pt: 'aluguel', hi: 'rental-application', ar: 'rental-application', th: 'rental-application', ja: 'rental-application', uk: 'orenda-zhytla', ko: 'rental-application', ru: 'arenda-zhilya', zh: 'rental-application', pl: 'wniosek-o-najem', tr: 'kira-basvurusu', id: 'sewa', nl: 'huuraanvraag', vi: 'ho-so-thue-nha' },
  'rectangle-noir': { de: 'schwarzes-rechteck', it: 'rettangolo-nero', en: 'black-box', es: 'rectangulo-negro', pt: 'retangulo-preto', hi: 'black-box', ar: 'black-box', th: 'black-box', ja: 'black-box', uk: 'chornyi-priamokutnyk', ko: 'black-box', ru: 'chernyy-pryamougolnik', zh: 'black-box', pl: 'czarny-prostokat', tr: 'siyah-dikdortgen', id: 'kotak-hitam', nl: 'zwarte-rechthoek', vi: 'hinh-chu-nhat-den' },

  // --- pages métier
  metiers: { de: 'branchen', it: 'settori', en: 'industries', es: 'sectores', pt: 'setores', hi: 'industries', ar: 'industries', th: 'industries', ja: 'industries', uk: 'haluzi', ko: 'industries', ru: 'otrasli', zh: 'industries', pl: 'branze', tr: 'sektorler', id: 'sektor', nl: 'branches', vi: 'nganh-nghe' },
  avocats: { de: 'anwaelte', it: 'avvocati', en: 'lawyers', es: 'abogados', pt: 'advogados', hi: 'lawyers', ar: 'lawyers', th: 'lawyers', ja: 'lawyers', uk: 'advokaty', ko: 'lawyers', ru: 'yuristy', zh: 'lawyers', pl: 'prawnicy', tr: 'avukatlar', id: 'pengacara', nl: 'advocaten', vi: 'luat-su' },
  fiduciaires: { de: 'treuhaender', it: 'fiduciarie', en: 'accountants', es: 'asesorias', pt: 'contabilidade', hi: 'accountants', ar: 'accountants', th: 'accountants', ja: 'accountants', uk: 'bukhhalteri', ko: 'accountants', ru: 'bukhgaltery', zh: 'accountants', pl: 'biura-rachunkowe', tr: 'muhasebeciler', id: 'akuntan', nl: 'accountants', vi: 'ke-toan' },
  'ressources-humaines': { de: 'personalwesen', it: 'risorse-umane', en: 'human-resources', es: 'recursos-humanos', pt: 'recursos-humanos', hi: 'human-resources', ar: 'human-resources', th: 'human-resources', ja: 'human-resources', uk: 'kadry', ko: 'human-resources', ru: 'otdel-kadrov', zh: 'human-resources', pl: 'dzial-kadr', tr: 'insan-kaynaklari', id: 'sumber-daya-manusia', nl: 'personeelszaken', vi: 'nhan-su' },
  sante: { de: 'gesundheitswesen', it: 'sanita', en: 'healthcare', es: 'salud', pt: 'saude', hi: 'healthcare', ar: 'healthcare', th: 'healthcare', ja: 'healthcare', uk: 'okhorona-zdorovia', ko: 'healthcare', ru: 'zdravookhranenie', zh: 'healthcare', pl: 'ochrona-zdrowia', tr: 'saglik', id: 'kesehatan', nl: 'gezondheidszorg', vi: 'y-te' },

  // --- outils : lecture et édition
  lire: { de: 'pdf-lesen', it: 'leggere-pdf', en: 'read-pdf', es: 'leer-pdf', pt: 'ler-pdf', hi: 'read-pdf', ar: 'read-pdf', th: 'read-pdf', ja: 'read-pdf', uk: 'chytaty-pdf', ko: 'read-pdf', ru: 'otkryt-pdf', zh: 'read-pdf', pl: 'czytaj-pdf', tr: 'pdf-oku', id: 'baca-pdf', nl: 'pdf-lezen', vi: 'doc-pdf' },
  editer: { de: 'pdf-bearbeiten', it: 'modificare-pdf', en: 'edit-pdf', es: 'editar-pdf', pt: 'editar-pdf', hi: 'edit-pdf', ar: 'edit-pdf', th: 'edit-pdf', ja: 'edit-pdf', uk: 'redahuvaty-pdf', ko: 'edit-pdf', ru: 'redaktirovat-pdf', zh: 'edit-pdf', pl: 'edytuj-pdf', tr: 'pdf-duzenle', id: 'edit-pdf', nl: 'pdf-bewerken', vi: 'chinh-sua-pdf' },
  'modifier-texte': { de: 'pdf-text-bearbeiten', it: 'modificare-testo-pdf', en: 'edit-pdf-text', es: 'editar-texto-pdf', pt: 'editar-texto-pdf', hi: 'edit-pdf-text', ar: 'edit-pdf-text', th: 'edit-pdf-text', ja: 'edit-pdf-text', uk: 'redahuvaty-tekst-pdf', ko: 'edit-pdf-text', ru: 'izmenit-tekst-pdf', zh: 'edit-pdf-text', pl: 'edytuj-tekst-pdf', tr: 'pdf-metin-duzenle', id: 'edit-teks-pdf', nl: 'pdf-tekst-bewerken', vi: 'sua-van-ban-pdf' },
  formulaire: { de: 'pdf-formular-ausfuellen', it: 'compilare-modulo-pdf', en: 'fill-pdf-form', es: 'rellenar-formulario-pdf', pt: 'preencher-formulario-pdf', hi: 'fill-pdf-form', ar: 'fill-pdf-form', th: 'fill-pdf-form', ja: 'fill-pdf-form', uk: 'zapovnyty-formu-pdf', ko: 'fill-pdf-form', ru: 'zapolnit-formu-pdf', zh: 'fill-pdf-form', pl: 'wypelnij-formularz-pdf', tr: 'pdf-form-doldur', id: 'isi-formulir-pdf', nl: 'pdf-formulier-invullen', vi: 'dien-mau-pdf' },

  // --- outils : assemblage
  fusionner: { de: 'pdf-zusammenfuegen', it: 'unire-pdf', en: 'merge-pdf', es: 'unir-pdf', pt: 'juntar-pdf', hi: 'merge-pdf', ar: 'merge-pdf', th: 'merge-pdf', ja: 'merge-pdf', uk: 'obiednaty-pdf', ko: 'merge-pdf', ru: 'obedinit-pdf', zh: 'merge-pdf', pl: 'polacz-pdf', tr: 'pdf-birlestir', id: 'gabung-pdf', nl: 'pdf-samenvoegen', vi: 'gop-pdf' },
  diviser: { de: 'pdf-teilen', it: 'dividere-pdf', en: 'split-pdf', es: 'dividir-pdf', pt: 'dividir-pdf', hi: 'split-pdf', ar: 'split-pdf', th: 'split-pdf', ja: 'split-pdf', uk: 'rozdilyty-pdf', ko: 'split-pdf', ru: 'razdelit-pdf', zh: 'split-pdf', pl: 'podziel-pdf', tr: 'pdf-bol', id: 'pisah-pdf', nl: 'pdf-splitsen', vi: 'chia-pdf' },
  'diviser-par-taille': {
    de: 'pdf-nach-groesse-teilen',
    it: 'dividere-pdf-per-dimensione',
    en: 'split-pdf-by-size', es: 'dividir-pdf-por-tamano', pt: 'dividir-pdf-por-tamanho',
    hi: 'split-pdf-by-size',
    ar: 'split-pdf-by-size',
    th: 'split-pdf-by-size',
    ja: 'split-pdf-by-size',
    uk: 'rozdilyty-pdf-za-rozmirom',
    ko: 'split-pdf-by-size',
    ru: 'razdelit-pdf-po-razmeru',
    zh: 'split-pdf-by-size',
    pl: 'podziel-pdf-wedlug-rozmiaru',
    tr: 'pdf-boyuta-gore-bol',
    id: 'pisah-ukuran-pdf',
    nl: 'pdf-splitsen-op-grootte', vi: 'chia-pdf-theo-dung-luong',
  },
  'extraire-pages': { de: 'seiten-extrahieren', it: 'estrarre-pagine', en: 'extract-pages', es: 'extraer-paginas', pt: 'extrair-paginas', hi: 'extract-pages', ar: 'extract-pages', th: 'extract-pages', ja: 'extract-pages', uk: 'vytiahnuty-storinky', ko: 'extract-pages', ru: 'izvlech-stranitsy-pdf', zh: 'extract-pages', pl: 'wyodrebnij-strony', tr: 'sayfa-cikar', id: 'ekstrak-halaman', nl: 'paginas-extraheren', vi: 'trich-trang-pdf' },
  'supprimer-pages': { de: 'seiten-loeschen', it: 'eliminare-pagine', en: 'delete-pages', es: 'eliminar-paginas', pt: 'excluir-paginas', hi: 'delete-pages', ar: 'delete-pages', th: 'delete-pages', ja: 'delete-pages', uk: 'vydalyty-storinky', ko: 'delete-pages', ru: 'udalit-stranitsy-pdf', zh: 'delete-pages', pl: 'usun-strony', tr: 'sayfa-sil', id: 'hapus-halaman', nl: 'paginas-verwijderen', vi: 'xoa-trang-pdf' },
  organiser: { de: 'seiten-sortieren', it: 'organizzare-pagine', en: 'organize-pages', es: 'organizar-paginas', pt: 'organizar-paginas', hi: 'organize-pages', ar: 'organize-pages', th: 'organize-pages', ja: 'organize-pages', uk: 'vporiadkuvaty-storinky', ko: 'organize-pages', ru: 'uporyadochit-stranitsy-pdf', zh: 'organize-pages', pl: 'uporzadkuj-strony', tr: 'sayfa-duzenle', id: 'atur-halaman', nl: 'paginas-ordenen', vi: 'sap-xep-trang-pdf' },
  pivoter: { de: 'pdf-drehen', it: 'ruotare-pdf', en: 'rotate-pdf', es: 'rotar-pdf', pt: 'girar-pdf', hi: 'rotate-pdf', ar: 'rotate-pdf', th: 'rotate-pdf', ja: 'rotate-pdf', uk: 'povernuty-pdf', ko: 'rotate-pdf', ru: 'povernut-pdf', zh: 'rotate-pdf', pl: 'obroc-pdf', tr: 'pdf-dondur', id: 'putar-pdf', nl: 'pdf-draaien', vi: 'xoay-pdf' },
  rogner: { de: 'pdf-zuschneiden', it: 'ritagliare-pdf', en: 'crop-pdf', es: 'recortar-pdf', pt: 'cortar-pdf', hi: 'crop-pdf', ar: 'crop-pdf', th: 'crop-pdf', ja: 'crop-pdf', uk: 'obrizaty-pdf', ko: 'crop-pdf', ru: 'obrezat-pdf', zh: 'crop-pdf', pl: 'przytnij-pdf', tr: 'pdf-kirp', id: 'pangkas-pdf', nl: 'pdf-bijsnijden', vi: 'cat-xen-pdf' },
  redimensionner: { de: 'pdf-groesse-aendern', it: 'ridimensionare-pdf', en: 'resize-pdf', es: 'redimensionar-pdf', pt: 'redimensionar-pdf', hi: 'resize-pdf', ar: 'resize-pdf', th: 'resize-pdf', ja: 'resize-pdf', uk: 'zminyty-rozmir-pdf', ko: 'resize-pdf', ru: 'izmenit-razmer-pdf', zh: 'resize-pdf', pl: 'zmien-rozmiar-pdf', tr: 'pdf-boyutlandir', id: 'ubah-ukuran-pdf', nl: 'pdf-formaat-wijzigen', vi: 'doi-kich-thuoc-pdf' },
  lot: { de: 'pdf-stapelverarbeitung', it: 'elaborazione-batch-pdf', en: 'batch-pdf', es: 'pdf-por-lotes', pt: 'pdf-em-lote', hi: 'batch-pdf', ar: 'batch-pdf', th: 'batch-pdf', ja: 'batch-pdf', uk: 'paketna-obrobka-pdf', ko: 'batch-pdf', ru: 'paketnaya-obrabotka-pdf', zh: 'batch-pdf', pl: 'przetwarzanie-wsadowe-pdf', tr: 'pdf-toplu-islem', id: 'pdf-massal', nl: 'pdf-batchverwerking', vi: 'xu-ly-hang-loat-pdf' },
  chaine: {
    de: 'pdf-verarbeitungskette',
    it: 'catena-di-elaborazione-pdf',
    en: 'pdf-workflow', es: 'flujo-pdf', pt: 'fluxo-pdf',
    hi: 'pdf-workflow',
    ar: 'pdf-workflow',
    th: 'pdf-workflow',
    ja: 'pdf-workflow',
    uk: 'lantsiuh-pdf',
    ko: 'pdf-workflow',
    ru: 'tsepochka-obrabotki-pdf',
    zh: 'pdf-workflow',
    pl: 'przeplyw-pdf',
    tr: 'pdf-is-akisi',
    id: 'alur-pdf',
    nl: 'pdf-workflow', vi: 'quy-trinh-xu-ly-pdf',
  },

  // --- outils : poids et qualité
  compresser: { de: 'pdf-komprimieren', it: 'comprimere-pdf', en: 'compress-pdf', es: 'comprimir-pdf', pt: 'comprimir-pdf', hi: 'compress-pdf', ar: 'compress-pdf', th: 'compress-pdf', ja: 'compress-pdf', uk: 'stysnuty-pdf', ko: 'compress-pdf', ru: 'szhat-pdf', zh: 'compress-pdf', pl: 'kompresuj-pdf', tr: 'pdf-sikistir', id: 'kompres-pdf', nl: 'pdf-comprimeren', vi: 'nen-pdf' },
  'optimiser-web': { de: 'pdf-fuers-web-optimieren', it: 'ottimizzare-pdf-web', en: 'optimize-pdf-for-web', es: 'optimizar-pdf-web', pt: 'otimizar-pdf-web', hi: 'optimize-pdf-for-web', ar: 'optimize-pdf-for-web', th: 'optimize-pdf-for-web', ja: 'optimize-pdf-for-web', uk: 'optymizuvaty-pdf-dlia-vebu', ko: 'optimize-pdf-for-web', ru: 'optimizirovat-pdf-dlya-veba', zh: 'optimize-pdf-for-web', pl: 'optymalizuj-pdf-do-sieci', tr: 'pdf-web-icin-optimize-et', id: 'optimasi-pdf-web', nl: 'pdf-optimaliseren-voor-web', vi: 'toi-uu-pdf-cho-web' },
  'couper-en-deux': { de: 'pdf-seiten-halbieren', it: 'dividere-pagine-a-meta', en: 'split-pages-in-half', es: 'dividir-paginas-mitad', pt: 'dividir-paginas-ao-meio', hi: 'split-pages-in-half', ar: 'split-pages-in-half', th: 'split-pages-in-half', ja: 'split-pages-in-half', uk: 'rozrizaty-storinky-navpil', ko: 'split-pages-in-half', ru: 'razrezat-stranitsy-popolam', zh: 'split-pages-in-half', pl: 'podziel-strony-na-pol', tr: 'sayfalari-ikiye-bol', id: 'potong-dua-halaman', nl: 'paginas-doormidden-splitsen', vi: 'chia-doi-trang-pdf' },
  aplatir: { de: 'pdf-verflachen', it: 'appiattire-pdf', en: 'flatten-pdf', es: 'aplanar-pdf', pt: 'achatar-pdf', hi: 'flatten-pdf', ar: 'flatten-pdf', th: 'flatten-pdf', ja: 'flatten-pdf', uk: 'zvesty-shary-pdf', ko: 'flatten-pdf', ru: 'svesti-sloi-pdf', zh: 'flatten-pdf', pl: 'splaszcz-pdf', tr: 'pdf-duzlestir', id: 'ratakan-pdf', nl: 'pdf-afvlakken', vi: 'lam-phang-pdf' },
  nettoyer: { de: 'pdf-bereinigen', it: 'pulire-pdf', en: 'clean-pdf', es: 'limpiar-pdf', pt: 'limpar-pdf', hi: 'clean-pdf', ar: 'clean-pdf', th: 'clean-pdf', ja: 'clean-pdf', uk: 'ochystyty-pdf', ko: 'clean-pdf', ru: 'ochistit-pdf', zh: 'clean-pdf', pl: 'wyczysc-pdf', tr: 'pdf-temizle', id: 'bersihkan-pdf', nl: 'pdf-opschonen', vi: 'lam-sach-pdf' },
  'nettoyer-texte-ia': { de: 'ki-text-bereinigen', it: 'pulire-testo-ia', en: 'clean-ai-text', es: 'limpiar-texto-ia', pt: 'limpar-texto-ia', hi: 'clean-ai-text', ar: 'clean-ai-text', th: 'clean-ai-text', ja: 'clean-ai-text', uk: 'ochystyty-tekst-shi', ko: 'clean-ai-text', ru: 'ochistit-tekst-ii', zh: 'clean-ai-text', pl: 'wyczysc-tekst-ai', tr: 'yapay-zeka-metni-temizle', id: 'bersihkan-teks-ai', nl: 'ai-tekst-opschonen', vi: 'lam-sach-van-ban-ai' },
  reparer: { de: 'pdf-reparieren', it: 'riparare-pdf', en: 'repair-pdf', es: 'reparar-pdf', pt: 'reparar-pdf', hi: 'repair-pdf', ar: 'repair-pdf', th: 'repair-pdf', ja: 'repair-pdf', uk: 'vidnovyty-pdf', ko: 'repair-pdf', ru: 'vosstanovit-pdf', zh: 'repair-pdf', pl: 'napraw-pdf', tr: 'pdf-onar', id: 'perbaiki-pdf', nl: 'pdf-repareren', vi: 'sua-loi-pdf' },
  'niveaux-de-gris': { de: 'pdf-in-graustufen', it: 'pdf-in-scala-di-grigi', en: 'grayscale-pdf', es: 'pdf-escala-de-grises', pt: 'pdf-em-tons-de-cinza', hi: 'grayscale-pdf', ar: 'grayscale-pdf', th: 'grayscale-pdf', ja: 'grayscale-pdf', uk: 'pdf-u-vidtinkakh-siroho', ko: 'grayscale-pdf', ru: 'pdf-v-ottenki-serogo', zh: 'grayscale-pdf', pl: 'skala-szarosci-pdf', tr: 'pdf-gri-tonlama', id: 'pdf-skala-abu-abu', nl: 'pdf-naar-grijswaarden', vi: 'pdf-thang-xam' },

  // --- outils : scans
  ocr: { de: 'pdf-ocr', it: 'ocr-pdf', en: 'pdf-ocr', es: 'ocr-pdf', pt: 'ocr-pdf', hi: 'pdf-ocr', ar: 'pdf-ocr', th: 'pdf-ocr', ja: 'pdf-ocr', uk: 'ocr-pdf', ko: 'pdf-ocr', ru: 'raspoznavanie-teksta-pdf', zh: 'pdf-ocr', pl: 'ocr-pdf', tr: 'pdf-ocr', id: 'ocr-pdf', nl: 'pdf-ocr', vi: 'ocr-pdf' },
  scanner: { de: 'dokument-scannen', it: 'scansionare-documento', en: 'scan-document', es: 'escanear-documento', pt: 'digitalizar-documento', hi: 'scan-document', ar: 'scan-document', th: 'scan-document', ja: 'scan-document', uk: 'skanuvaty-dokument', ko: 'scan-document', ru: 'skanirovat-dokument', zh: 'scan-document', pl: 'skanuj-dokument', tr: 'belge-tara', id: 'pindai-dokumen', nl: 'document-scannen', vi: 'quet-tai-lieu' },
  'ameliorer-scan': { de: 'scan-verbessern', it: 'migliorare-scansione', en: 'enhance-scan', es: 'mejorar-escaneo', pt: 'melhorar-digitalizacao', hi: 'enhance-scan', ar: 'enhance-scan', th: 'enhance-scan', ja: 'enhance-scan', uk: 'polipshyty-skan', ko: 'enhance-scan', ru: 'uluchshit-skan', zh: 'enhance-scan', pl: 'popraw-skan', tr: 'taramayi-iyilestir', id: 'perbaiki-hasil-pindai', nl: 'scan-verbeteren', vi: 'cai-thien-ban-quet' },
  redresser: { de: 'scan-geraderichten', it: 'raddrizzare-scansione', en: 'deskew-scan', es: 'enderezar-escaneo', pt: 'endireitar-digitalizacao', hi: 'deskew-scan', ar: 'deskew-scan', th: 'deskew-scan', ja: 'deskew-scan', uk: 'vyrivniaty-skan', ko: 'deskew-scan', ru: 'vyrovnyat-skan', zh: 'deskew-scan', pl: 'wyprostuj-skan', tr: 'taramayi-duzelt', id: 'luruskan-hasil-pindai', nl: 'scan-rechtzetten', vi: 'chinh-thang-ban-quet' },
  'pages-blanches': {
    de: 'leere-seiten-entfernen',
    it: 'rimuovere-pagine-bianche',
    en: 'remove-blank-pages', es: 'eliminar-paginas-en-blanco', pt: 'remover-paginas-em-branco',
    hi: 'remove-blank-pages',
    ar: 'remove-blank-pages',
    th: 'remove-blank-pages',
    ja: 'remove-blank-pages',
    uk: 'vydalyty-porozhni-storinky',
    ko: 'remove-blank-pages',
    ru: 'udalit-pustye-stranitsy',
    zh: 'remove-blank-pages',
    pl: 'usun-puste-strony',
    tr: 'bos-sayfalari-kaldir',
    id: 'hapus-halaman-kosong',
    nl: 'lege-paginas-verwijderen', vi: 'loai-bo-trang-trang',
  },
  'pages-en-double': {
    de: 'doppelte-seiten-entfernen',
    it: 'rimuovere-pagine-duplicate',
    en: 'remove-duplicate-pages', es: 'eliminar-paginas-duplicadas', pt: 'remover-paginas-duplicadas',
    hi: 'remove-duplicate-pages',
    ar: 'remove-duplicate-pages',
    th: 'remove-duplicate-pages',
    ja: 'remove-duplicate-pages',
    uk: 'vydalyty-dublikaty-storinok',
    ko: 'remove-duplicate-pages',
    ru: 'nayti-dublikaty-stranits',
    zh: 'remove-duplicate-pages',
    pl: 'usun-duplikaty-stron',
    tr: 'yinelenen-sayfalari-kaldir',
    id: 'hapus-halaman-duplikat',
    nl: 'dubbele-paginas-verwijderen', vi: 'xoa-trang-trung-lap',
  },

  // --- outils : conversions
  'pdf-vers-word': { de: 'pdf-in-word', it: 'pdf-in-word', en: 'pdf-to-word', es: 'pdf-a-word', pt: 'pdf-para-word', hi: 'pdf-to-word', ar: 'pdf-to-word', th: 'pdf-to-word', ja: 'pdf-to-word', uk: 'pdf-u-word', ko: 'pdf-to-word', ru: 'pdf-v-word', zh: 'pdf-to-word', pl: 'pdf-na-word', tr: 'pdf-word', id: 'pdf-ke-word', nl: 'pdf-naar-word', vi: 'pdf-sang-word' },
  'pdf-vers-excel': { de: 'pdf-in-excel', it: 'pdf-in-excel', en: 'pdf-to-excel', es: 'pdf-a-excel', pt: 'pdf-para-excel', hi: 'pdf-to-excel', ar: 'pdf-to-excel', th: 'pdf-to-excel', ja: 'pdf-to-excel', uk: 'pdf-u-excel', ko: 'pdf-to-excel', ru: 'pdf-v-excel', zh: 'pdf-to-excel', pl: 'pdf-na-excel', tr: 'pdf-excel', id: 'pdf-ke-excel', nl: 'pdf-naar-excel', vi: 'pdf-sang-excel' },
  'pdf-vers-powerpoint': { de: 'pdf-in-powerpoint', it: 'pdf-in-powerpoint', en: 'pdf-to-powerpoint', es: 'pdf-a-powerpoint', pt: 'pdf-para-powerpoint', hi: 'pdf-to-powerpoint', ar: 'pdf-to-powerpoint', th: 'pdf-to-powerpoint', ja: 'pdf-to-powerpoint', uk: 'pdf-u-powerpoint', ko: 'pdf-to-powerpoint', ru: 'pdf-v-powerpoint', zh: 'pdf-to-powerpoint', pl: 'pdf-na-powerpoint', tr: 'pdf-powerpoint', id: 'pdf-ke-powerpoint', nl: 'pdf-naar-powerpoint', vi: 'pdf-sang-powerpoint' },
  'office-vers-pdf': { de: 'office-in-pdf', it: 'office-in-pdf', en: 'office-to-pdf', es: 'office-a-pdf', pt: 'office-para-pdf', hi: 'office-to-pdf', ar: 'office-to-pdf', th: 'office-to-pdf', ja: 'office-to-pdf', uk: 'office-u-pdf', ko: 'office-to-pdf', ru: 'office-v-pdf', zh: 'office-to-pdf', pl: 'office-na-pdf', tr: 'office-pdf', id: 'office-ke-pdf', nl: 'office-naar-pdf', vi: 'office-sang-pdf' },
  'odt-vers-pdf': { de: 'odt-in-pdf', it: 'odt-in-pdf', en: 'odt-to-pdf', es: 'odt-a-pdf', pt: 'odt-para-pdf', hi: 'odt-to-pdf', ar: 'odt-to-pdf', th: 'odt-to-pdf', ja: 'odt-to-pdf', uk: 'odt-u-pdf', ko: 'odt-to-pdf', ru: 'odt-v-pdf', zh: 'odt-to-pdf', pl: 'odt-na-pdf', tr: 'odt-pdf', id: 'odt-ke-pdf', nl: 'odt-naar-pdf', vi: 'odt-sang-pdf' },
  'epub-vers-pdf': { de: 'epub-in-pdf', it: 'epub-in-pdf', en: 'epub-to-pdf', es: 'epub-a-pdf', pt: 'epub-para-pdf', hi: 'epub-to-pdf', ar: 'epub-to-pdf', th: 'epub-to-pdf', ja: 'epub-to-pdf', uk: 'epub-u-pdf', ko: 'epub-to-pdf', ru: 'epub-v-pdf', zh: 'epub-to-pdf', pl: 'epub-na-pdf', tr: 'epub-pdf', id: 'epub-ke-pdf', nl: 'epub-naar-pdf', vi: 'epub-sang-pdf' },
  'rtf-vers-pdf': { de: 'rtf-in-pdf', it: 'rtf-in-pdf', en: 'rtf-to-pdf', es: 'rtf-a-pdf', pt: 'rtf-para-pdf', hi: 'rtf-to-pdf', ar: 'rtf-to-pdf', th: 'rtf-to-pdf', ja: 'rtf-to-pdf', uk: 'rtf-u-pdf', ko: 'rtf-to-pdf', ru: 'rtf-v-pdf', zh: 'rtf-to-pdf', pl: 'rtf-na-pdf', tr: 'rtf-pdf', id: 'rtf-ke-pdf', nl: 'rtf-naar-pdf', vi: 'rtf-sang-pdf' },
  'markdown-vers-pdf': { de: 'markdown-in-pdf', it: 'markdown-in-pdf', en: 'markdown-to-pdf', es: 'markdown-a-pdf', pt: 'markdown-para-pdf', hi: 'markdown-to-pdf', ar: 'markdown-to-pdf', th: 'markdown-to-pdf', ja: 'markdown-to-pdf', uk: 'markdown-u-pdf', ko: 'markdown-to-pdf', ru: 'markdown-v-pdf', zh: 'markdown-to-pdf', pl: 'markdown-na-pdf', tr: 'markdown-pdf', id: 'markdown-ke-pdf', nl: 'markdown-naar-pdf', vi: 'markdown-sang-pdf' },
  'pdf-vers-images': { de: 'pdf-in-bilder', it: 'pdf-in-immagini', en: 'pdf-to-images', es: 'pdf-a-imagen', pt: 'pdf-para-imagem', hi: 'pdf-to-images', ar: 'pdf-to-images', th: 'pdf-to-images', ja: 'pdf-to-images', uk: 'pdf-u-zobrazhennia', ko: 'pdf-to-images', ru: 'pdf-v-izobrazheniya', zh: 'pdf-to-images', pl: 'pdf-na-obrazy', tr: 'pdf-gorsele', id: 'pdf-ke-gambar', nl: 'pdf-naar-afbeeldingen', vi: 'pdf-sang-hinh-anh' },
  'images-vers-pdf': { de: 'bilder-in-pdf', it: 'immagini-in-pdf', en: 'images-to-pdf', es: 'imagen-a-pdf', pt: 'imagem-para-pdf', hi: 'images-to-pdf', ar: 'images-to-pdf', th: 'images-to-pdf', ja: 'images-to-pdf', uk: 'zobrazhennia-u-pdf', ko: 'images-to-pdf', ru: 'izobrazheniya-v-pdf', zh: 'images-to-pdf', pl: 'obrazy-na-pdf', tr: 'gorselden-pdf', id: 'gambar-ke-pdf', nl: 'afbeeldingen-naar-pdf', vi: 'hinh-anh-sang-pdf' },
  'extraire-images': { de: 'bilder-extrahieren', it: 'estrarre-immagini', en: 'extract-images', es: 'extraer-imagenes', pt: 'extrair-imagens', hi: 'extract-images', ar: 'extract-images', th: 'extract-images', ja: 'extract-images', uk: 'vytiahnuty-zobrazhennia', ko: 'extract-images', ru: 'izvlech-izobrazheniya-iz-pdf', zh: 'extract-images', pl: 'wyodrebnij-obrazy', tr: 'gorsel-cikar', id: 'ekstrak-gambar', nl: 'afbeeldingen-extraheren', vi: 'trich-xuat-hinh-anh' },
  'pdf-vers-texte': { de: 'pdf-in-text', it: 'pdf-in-testo', en: 'pdf-to-text', es: 'pdf-a-texto', pt: 'pdf-para-texto', hi: 'pdf-to-text', ar: 'pdf-to-text', th: 'pdf-to-text', ja: 'pdf-to-text', uk: 'pdf-u-tekst', ko: 'pdf-to-text', ru: 'pdf-v-tekst', zh: 'pdf-to-text', pl: 'pdf-na-tekst', tr: 'pdf-metne', id: 'pdf-ke-teks', nl: 'pdf-naar-tekst', vi: 'pdf-sang-van-ban' },
  'compter-mots': { de: 'woerter-zaehlen', it: 'contare-parole', en: 'pdf-word-counter', es: 'contar-palabras-pdf', pt: 'contar-palavras-pdf', hi: 'pdf-word-counter', ar: 'pdf-word-counter', th: 'pdf-word-counter', ja: 'pdf-word-counter', uk: 'pidrakhunok-sliv-pdf', ko: 'pdf-word-counter', ru: 'podschet-slov-pdf', zh: 'pdf-word-counter', pl: 'licznik-slow-pdf', tr: 'pdf-kelime-sayaci', id: 'hitung-kata-pdf', nl: 'woorden-tellen-pdf', vi: 'dem-tu-pdf' },
  'pdf-vers-markdown': { de: 'pdf-in-markdown', it: 'pdf-in-markdown', en: 'pdf-to-markdown', es: 'pdf-a-markdown', pt: 'pdf-para-markdown', hi: 'pdf-to-markdown', ar: 'pdf-to-markdown', th: 'pdf-to-markdown', ja: 'pdf-to-markdown', uk: 'pdf-u-markdown', ko: 'pdf-to-markdown', ru: 'pdf-v-markdown', zh: 'pdf-to-markdown', pl: 'pdf-na-markdown', tr: 'pdf-markdown', id: 'pdf-ke-markdown', nl: 'pdf-naar-markdown', vi: 'pdf-sang-markdown' },
  assistant: { de: 'pdf-assistent', it: 'assistente-pdf', en: 'pdf-assistant', es: 'asistente-pdf', pt: 'assistente-pdf', hi: 'pdf-assistant', ar: 'pdf-assistant', th: 'pdf-assistant', ja: 'pdf-assistant', uk: 'pdf-asystent', ko: 'pdf-assistant', ru: 'pomoshchnik-pdf', zh: 'pdf-assistant', pl: 'asystent-pdf', tr: 'pdf-asistani', id: 'asisten-pdf', nl: 'pdf-assistent', vi: 'tro-ly-pdf' },
  'transfert-appareils': { de: 'handy-zu-computer', it: 'telefono-computer', en: 'phone-to-computer', es: 'telefono-a-computadora', pt: 'celular-para-computador', hi: 'phone-to-computer', ar: 'phone-to-computer', th: 'phone-to-computer', ja: 'phone-to-computer', uk: 'telefon-na-komputer', ko: 'phone-to-computer', ru: 'telefon-na-kompyuter', zh: 'phone-to-computer', pl: 'telefon-na-komputer', tr: 'telefondan-bilgisayara', id: 'ponsel-ke-komputer', nl: 'telefoon-naar-computer', vi: 'dien-thoai-sang-may-tinh' },
  'pdf-a': { de: 'pdf-a-konvertieren', it: 'convertire-in-pdf-a', en: 'convert-to-pdfa', es: 'convertir-a-pdfa', pt: 'converter-para-pdfa', hi: 'convert-to-pdfa', ar: 'convert-to-pdfa', th: 'convert-to-pdfa', ja: 'convert-to-pdfa', uk: 'peretvoryty-v-pdfa', ko: 'convert-to-pdfa', ru: 'preobrazovat-v-pdf-a', zh: 'convert-to-pdfa', pl: 'konwertuj-do-pdfa', tr: 'pdf-a-donustur', id: 'ubah-ke-pdfa', nl: 'converteren-naar-pdfa', vi: 'chuyen-sang-pdfa' },
  'monter-un-dossier': {
    de: 'dossier-zusammenstellen',
    it: 'preparare-un-dossier',
    en: 'assemble-a-dossier', es: 'preparar-un-expediente', pt: 'montar-um-dossie',
    hi: 'assemble-a-dossier',
    ar: 'assemble-a-dossier',
    th: 'assemble-a-dossier',
    ja: 'assemble-a-dossier',
    uk: 'zibraty-dosye',
    ko: 'assemble-a-dossier',
    ru: 'sobrat-dose',
    zh: 'assemble-a-dossier',
    pl: 'przygotuj-dokumentacje',
    tr: 'dosya-olustur',
    id: 'susun-dosir',
    nl: 'dossier-samenstellen', vi: 'lap-ho-so',
  },

  // --- outils : confidentialité et signature
  caviarder: { de: 'pdf-schwaerzen', it: 'oscurare-pdf', en: 'redact-pdf', es: 'censurar-pdf', pt: 'ocultar-texto-pdf', hi: 'redact-pdf', ar: 'redact-pdf', th: 'redact-pdf', ja: 'redact-pdf', uk: 'prykhovaty-dani-pdf', ko: 'redact-pdf', ru: 'skryt-dannye-pdf', zh: 'redact-pdf', pl: 'zaczernij-pdf', tr: 'pdf-karart', id: 'sensor-pdf', nl: 'pdf-zwartlakken', vi: 'boi-den-pdf' },
  proteger: { de: 'pdf-schuetzen', it: 'proteggere-pdf', en: 'protect-pdf', es: 'proteger-pdf', pt: 'proteger-pdf', hi: 'protect-pdf', ar: 'protect-pdf', th: 'protect-pdf', ja: 'protect-pdf', uk: 'zakhystyty-pdf-parolem', ko: 'protect-pdf', ru: 'zashchitit-pdf', zh: 'protect-pdf', pl: 'zabezpiecz-pdf', tr: 'pdf-koru', id: 'lindungi-pdf', nl: 'pdf-beveiligen', vi: 'bao-ve-pdf' },
  deverrouiller: { de: 'pdf-passwort-entfernen', it: 'sbloccare-pdf', en: 'unlock-pdf', es: 'desbloquear-pdf', pt: 'desbloquear-pdf', hi: 'unlock-pdf', ar: 'unlock-pdf', th: 'unlock-pdf', ja: 'unlock-pdf', uk: 'zniaty-parol-pdf', ko: 'unlock-pdf', ru: 'snyat-parol-pdf', zh: 'unlock-pdf', pl: 'odblokuj-pdf', tr: 'pdf-kilidini-ac', id: 'buka-kunci-pdf', nl: 'pdf-ontgrendelen', vi: 'mo-khoa-pdf' },
  metadonnees: { de: 'pdf-metadaten', it: 'metadati-pdf', en: 'pdf-metadata', es: 'metadatos-pdf', pt: 'metadados-pdf', hi: 'pdf-metadata', ar: 'pdf-metadata', th: 'pdf-metadata', ja: 'pdf-metadata', uk: 'metadani-pdf', ko: 'pdf-metadata', ru: 'metadannye-pdf', zh: 'pdf-metadata', pl: 'metadane-pdf', tr: 'pdf-meta-verileri', id: 'metadata-pdf', nl: 'pdf-metadata', vi: 'sieu-du-lieu-pdf' },
  signer: { de: 'pdf-unterschreiben', it: 'firmare-pdf', en: 'sign-pdf', es: 'firmar-pdf', pt: 'assinar-pdf', hi: 'sign-pdf', ar: 'sign-pdf', th: 'sign-pdf', ja: 'sign-pdf', uk: 'pidpysaty-pdf', ko: 'sign-pdf', ru: 'podpisat-pdf', zh: 'sign-pdf', pl: 'podpisz-pdf', tr: 'pdf-imzala', id: 'tanda-tangan-pdf', nl: 'pdf-ondertekenen', vi: 'ky-pdf' },
  'qr-facture': { de: 'qr-rechnung-erstellen', it: 'creare-qr-fattura', en: 'swiss-qr-bill', es: 'factura-qr-suiza', pt: 'fatura-qr-suica', hi: 'swiss-qr-bill', ar: 'swiss-qr-bill', th: 'swiss-qr-bill', ja: 'swiss-qr-bill', uk: 'shveitsarskyi-qr-rakhunok', ko: 'swiss-qr-bill', ru: 'shveytsarskiy-qr-schet', zh: 'swiss-qr-bill', pl: 'szwajcarska-faktura-qr', tr: 'isvicre-qr-fatura', id: 'faktur-qr-swiss', nl: 'zwitserse-qr-factuur', vi: 'hoa-don-qr-thuy-si' },
  'creer-facture': { de: 'rechnung-erstellen', it: 'creare-fattura', en: 'swiss-invoice-generator', es: 'crear-factura-suiza', pt: 'criar-fatura-suica', hi: 'swiss-invoice-generator', ar: 'swiss-invoice-generator', th: 'swiss-invoice-generator', ja: 'swiss-invoice-generator', uk: 'stvoryty-shveitsarskyi-rakhunok', ko: 'swiss-invoice-generator', ru: 'sozdat-shveytsarskiy-schet', zh: 'swiss-invoice-generator', pl: 'utworz-szwajcarska-fakture', tr: 'isvicre-faturasi-olustur', id: 'buat-faktur-swiss', nl: 'zwitserse-factuur-maken', vi: 'tao-hoa-don-thuy-si' },
  'creer-formulaire': { de: 'pdf-formular-erstellen', it: 'creare-modulo-pdf', en: 'create-pdf-form', es: 'crear-formulario-pdf', pt: 'criar-formulario-pdf', hi: 'create-pdf-form', ar: 'create-pdf-form', th: 'create-pdf-form', ja: 'create-pdf-form', uk: 'stvoryty-formu-pdf', ko: 'create-pdf-form', ru: 'sozdat-formu-pdf', zh: 'create-pdf-form', pl: 'utworz-formularz-pdf', tr: 'pdf-form-olustur', id: 'buat-formulir-pdf', nl: 'pdf-formulier-maken', vi: 'tao-mau-pdf' },
  'signer-certificat': {
    de: 'pdf-mit-zertifikat-signieren',
    it: 'firmare-pdf-con-certificato',
    en: 'sign-pdf-with-certificate', es: 'firmar-pdf-con-certificado', pt: 'assinar-pdf-com-certificado',
    hi: 'sign-pdf-with-certificate',
    ar: 'sign-pdf-with-certificate',
    th: 'sign-pdf-with-certificate',
    ja: 'sign-pdf-with-certificate',
    uk: 'pidpysaty-pdf-sertyfikatom',
    ko: 'sign-pdf-with-certificate',
    ru: 'podpisat-pdf-sertifikatom',
    zh: 'sign-pdf-with-certificate',
    pl: 'podpisz-pdf-certyfikatem',
    tr: 'sertifikayla-pdf-imzala',
    id: 'tanda-tangan-sertifikat-pdf',
    nl: 'pdf-ondertekenen-met-certificaat', vi: 'ky-pdf-bang-chung-chi',
  },
  'verifier-signature': {
    de: 'pdf-signatur-pruefen',
    it: 'verificare-firma-pdf',
    en: 'verify-pdf-signature', es: 'verificar-firma-pdf', pt: 'verificar-assinatura-pdf',
    hi: 'verify-pdf-signature',
    ar: 'verify-pdf-signature',
    th: 'verify-pdf-signature',
    ja: 'verify-pdf-signature',
    uk: 'pereviryty-pidpys-pdf',
    ko: 'verify-pdf-signature',
    ru: 'proverit-podpis-pdf',
    zh: 'verify-pdf-signature',
    pl: 'sprawdz-podpis-pdf',
    tr: 'pdf-imza-dogrula',
    id: 'periksa-tanda-tangan-pdf',
    nl: 'pdf-handtekening-verifieren', vi: 'xac-minh-chu-ky-pdf',
  },

  // --- outils : mise en page et repères
  filigrane: { de: 'wasserzeichen-hinzufuegen', it: 'aggiungere-filigrana', en: 'add-watermark', es: 'anadir-marca-de-agua', pt: 'adicionar-marca-dagua', hi: 'add-watermark', ar: 'add-watermark', th: 'add-watermark', ja: 'add-watermark', uk: 'dodaty-vodianyi-znak', ko: 'add-watermark', ru: 'vodyanoy-znak', zh: 'add-watermark', pl: 'dodaj-znak-wodny', tr: 'filigran-ekle', id: 'tambah-tanda-air', nl: 'watermerk-toevoegen', vi: 'them-hinh-mo' },
  'retirer-filigrane': {
    de: 'wasserzeichen-entfernen',
    it: 'rimuovere-filigrana',
    en: 'remove-watermark', es: 'quitar-marca-de-agua', pt: 'remover-marca-dagua',
    hi: 'remove-watermark',
    ar: 'remove-watermark',
    th: 'remove-watermark',
    ja: 'remove-watermark',
    uk: 'vydalyty-vodianyi-znak',
    ko: 'remove-watermark',
    ru: 'udalit-vodyanoy-znak',
    zh: 'remove-watermark',
    pl: 'usun-znak-wodny',
    tr: 'filigran-kaldir',
    id: 'hapus-tanda-air',
    nl: 'watermerk-verwijderen', vi: 'xoa-hinh-mo',
  },
  numeroter: { de: 'seitenzahlen-hinzufuegen', it: 'numerare-pagine', en: 'add-page-numbers', es: 'numerar-paginas', pt: 'numerar-paginas', hi: 'add-page-numbers', ar: 'add-page-numbers', th: 'add-page-numbers', ja: 'add-page-numbers', uk: 'pronumeruvaty-storinky', ko: 'add-page-numbers', ru: 'numeratsiya-stranits', zh: 'add-page-numbers', pl: 'numeruj-strony', tr: 'sayfa-numarasi-ekle', id: 'beri-nomor-halaman', nl: 'paginanummers-toevoegen', vi: 'danh-so-trang' },
  'numerotation-bates': {
    de: 'bates-nummerierung',
    it: 'numerazione-bates',
    en: 'bates-numbering', es: 'numeracion-bates', pt: 'numeracao-bates',
    hi: 'bates-numbering',
    ar: 'bates-numbering',
    th: 'bates-numbering',
    ja: 'bates-numbering',
    uk: 'numeratsiia-bates',
    ko: 'bates-numbering',
    ru: 'numeratsiya-beytsa',
    zh: 'bates-numbering',
    pl: 'numeracja-bates',
    tr: 'bates-numaralandirma',
    id: 'penomoran-bates',
    nl: 'bates-nummering', vi: 'danh-so-bates',
  },
  signets: { de: 'pdf-lesezeichen', it: 'segnalibri-pdf', en: 'pdf-bookmarks', es: 'marcadores-pdf', pt: 'marcadores-pdf', hi: 'pdf-bookmarks', ar: 'pdf-bookmarks', th: 'pdf-bookmarks', ja: 'pdf-bookmarks', uk: 'zakladky-pdf', ko: 'pdf-bookmarks', ru: 'zakladki-pdf', zh: 'pdf-bookmarks', pl: 'zakladki-pdf', tr: 'pdf-yer-imleri', id: 'markah-pdf', nl: 'pdf-bladwijzers', vi: 'danh-dau-trang-pdf' },
  'table-des-matieres': { de: 'inhaltsverzeichnis', it: 'indice-pdf', en: 'table-of-contents', es: 'indice-pdf', pt: 'sumario-pdf', hi: 'table-of-contents', ar: 'table-of-contents', th: 'table-of-contents', ja: 'table-of-contents', uk: 'zmist-pdf', ko: 'table-of-contents', ru: 'oglavlenie-pdf', zh: 'table-of-contents', pl: 'spis-tresci-pdf', tr: 'pdf-icindekiler', id: 'daftar-isi-pdf', nl: 'inhoudsopgave', vi: 'muc-luc-pdf' },
  'pieces-jointes': { de: 'pdf-anhaenge', it: 'allegati-pdf', en: 'pdf-attachments', es: 'adjuntos-pdf', pt: 'anexos-pdf', hi: 'pdf-attachments', ar: 'pdf-attachments', th: 'pdf-attachments', ja: 'pdf-attachments', uk: 'vkladennia-pdf', ko: 'pdf-attachments', ru: 'vlozheniya-pdf', zh: 'pdf-attachments', pl: 'zalaczniki-pdf', tr: 'pdf-ekleri', id: 'lampiran-pdf', nl: 'pdf-bijlagen', vi: 'tep-dinh-kem-pdf' },
  superposer: { de: 'pdf-ueberlagern', it: 'sovrapporre-pdf', en: 'overlay-pdf', es: 'superponer-pdf', pt: 'sobrepor-pdf', hi: 'overlay-pdf', ar: 'overlay-pdf', th: 'overlay-pdf', ja: 'overlay-pdf', uk: 'nakladannia-pdf', ko: 'overlay-pdf', ru: 'nalozhit-pdf', zh: 'overlay-pdf', pl: 'nakladaj-pdf', tr: 'pdf-bindir', id: 'tumpangkan-pdf', nl: 'pdf-overlay', vi: 'chong-lop-pdf' },
  comparer: { de: 'pdf-vergleichen', it: 'confrontare-pdf', en: 'compare-pdf', es: 'comparar-pdf', pt: 'comparar-pdf', hi: 'compare-pdf', ar: 'compare-pdf', th: 'compare-pdf', ja: 'compare-pdf', uk: 'porivniaty-pdf', ko: 'compare-pdf', ru: 'sravnit-pdf', zh: 'compare-pdf', pl: 'porownaj-pdf', tr: 'pdf-karsilastir', id: 'bandingkan-pdf', nl: 'pdf-vergelijken', vi: 'so-sanh-pdf' },
  inspecter: { de: 'pdf-untersuchen', it: 'ispezionare-pdf', en: 'inspect-pdf', es: 'inspeccionar-pdf', pt: 'inspecionar-pdf', hi: 'inspect-pdf', ar: 'inspect-pdf', th: 'inspect-pdf', ja: 'inspect-pdf', uk: 'inspektsiia-pdf', ko: 'inspect-pdf', ru: 'proverka-konfidentsialnosti-pdf', zh: 'inspect-pdf', pl: 'zbadaj-pdf', tr: 'pdf-incele', id: 'periksa-pdf', nl: 'pdf-inspecteren', vi: 'kiem-tra-pdf' },
  accessibilite: {
    de: 'pdf-barrierefreiheit-pruefen',
    it: 'verificare-accessibilita-pdf',
    en: 'check-pdf-accessibility', es: 'comprobar-accesibilidad-pdf', pt: 'verificar-acessibilidade-pdf',
    hi: 'check-pdf-accessibility',
    ar: 'check-pdf-accessibility',
    th: 'check-pdf-accessibility',
    ja: 'check-pdf-accessibility',
    uk: 'dostupnist-pdf',
    ko: 'check-pdf-accessibility',
    ru: 'proverka-dostupnosti-pdf',
    zh: 'check-pdf-accessibility',
    pl: 'sprawdz-dostepnosc-pdf',
    tr: 'pdf-erisilebilirlik-kontrolu',
    id: 'periksa-aksesibilitas-pdf',
    nl: 'pdf-toegankelijkheid-controleren', vi: 'kiem-tra-kha-nang-tiep-can-pdf',
  },
  inventaire: { de: 'pdf-inventar', it: 'inventario-pdf', en: 'pdf-inventory', es: 'inventario-pdf', pt: 'inventario-pdf', hi: 'pdf-inventory', ar: 'pdf-inventory', th: 'pdf-inventory', ja: 'pdf-inventory', uk: 'inventaryzatsiia-pdf', ko: 'pdf-inventory', ru: 'opis-pdf', zh: 'pdf-inventory', pl: 'inwentarz-pdf', tr: 'pdf-envanteri', id: 'inventaris-pdf', nl: 'pdf-inventaris', vi: 'danh-muc-pdf' },

  // --- outils : impression
  livret: { de: 'broschuere-erstellen', it: 'creare-libretto', en: 'make-booklet', es: 'crear-folleto', pt: 'criar-livreto', hi: 'make-booklet', ar: 'make-booklet', th: 'make-booklet', ja: 'make-booklet', uk: 'stvoryty-buklet', ko: 'make-booklet', ru: 'sozdat-buklet', zh: 'make-booklet', pl: 'utworz-broszure', tr: 'kitapcik-olustur', id: 'buat-buklet', nl: 'boekje-maken', vi: 'tao-tap-gap' },
  poster: { de: 'poster-erstellen', it: 'creare-poster', en: 'make-poster', es: 'crear-poster', pt: 'criar-poster', hi: 'make-poster', ar: 'make-poster', th: 'make-poster', ja: 'make-poster', uk: 'stvoryty-poster', ko: 'make-poster', ru: 'pechat-plakata', zh: 'make-poster', pl: 'utworz-plakat', tr: 'poster-olustur', id: 'cetak-poster', nl: 'poster-maken', vi: 'tao-poster' },
  imprimerie: { de: 'druckvorstufe', it: 'prestampa', en: 'print-ready', es: 'listo-para-imprenta', pt: 'pronto-para-grafica', hi: 'print-ready', ar: 'print-ready', th: 'print-ready', ja: 'print-ready', uk: 'pidhotovka-do-druku', ko: 'print-ready', ru: 'podgotovka-k-tipografii', zh: 'print-ready', pl: 'przygotuj-do-druku', tr: 'baski-icin-hazir', id: 'siap-cetak', nl: 'drukklaar', vi: 'san-sang-in-an' },
  rechercher: { de: 'pdf-durchsuchen', it: 'cercare-nei-pdf', en: 'search-pdfs', es: 'buscar-en-pdfs', pt: 'pesquisar-em-pdfs', hi: 'search-pdfs', ar: 'search-pdfs', th: 'search-pdfs', ja: 'search-pdfs', uk: 'poshuk-u-pdf', ko: 'search-pdfs', ru: 'poisk-po-pdf', zh: 'search-pdfs', pl: 'przeszukaj-pdf', tr: 'pdf-arama', id: 'cari-di-pdf', nl: 'pdfs-doorzoeken', vi: 'tim-kiem-trong-pdf' },
}

/** Index inverse par langue : slug traduit -> segment français canonique. */
const INVERSE: Record<string, Record<string, string>> = {}
for (const [fr, traductions] of Object.entries(SEGMENTS)) {
  for (const [lang, slug] of Object.entries(traductions)) {
    ;(INVERSE[lang] ??= {})[slug] = fr
  }
}

/** Traduit un segment français vers `lang` ; inchangé s'il n'est pas dans la table. */
export function segmentVers(segment: string, lang: Lang): string {
  if (lang === 'fr') return segment
  return SEGMENTS[segment]?.[lang] ?? segment
}

/** Ramène un segment de `lang` vers le français ; inchangé s'il est inconnu. */
export function segmentDepuis(segment: string, lang: Lang): string {
  if (lang === 'fr') return segment
  return INVERSE[lang]?.[segment] ?? segment
}
