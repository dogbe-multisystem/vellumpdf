/**
 * Montage d'un dossier : plusieurs pièces hétérogènes (PDF, photos, documents
 * bureautiques) assemblées en un seul PDF conforme à ce qu'exige un portail.
 *
 * Ce module ne connaît ni React, ni le DOM, ni `File` : il reçoit des octets
 * déjà lus et renvoie des octets. C'est ce qui le rend vérifiable par un
 * script Node (voir le rapport du chantier) et non seulement à l'œil dans un
 * navigateur.
 *
 * Trois traitements ont malgré tout besoin du navigateur — l'amélioration
 * d'une photo et la conversion WEBP passent par un canvas, la compression par
 * pdf.js, le déchiffrement par le qpdf compilé en WebAssembly. Ils sont donc
 * injectés sous forme de fonctions (`OutilsNavigateur`) plutôt qu'importés :
 * la page les fournit (`dossier-navigateur.ts`), un test peut les remplacer,
 * et leur absence dégrade proprement au lieu de faire échouer le montage.
 */
import type { PDFDocument } from 'pdf-lib'
import type { Lang } from './i18n'
import { chargerPdfLib } from './bibliotheques'
import { loadPdf, savePdf } from './pdf'
import { looksEncrypted } from './qpdf'
import { ecrireOutline, type OutlineEntry } from './outline'
import { creerRedacteur } from './rapport-pdf'
import { fragmentDefaut, largeurDe, police, type Couleur } from './officeToPdf'
import { formatDate } from './attestation'

/* ------------------------------------------------------------------ */
/* Situations et modèles de pièces                                      */
/* ------------------------------------------------------------------ */

export type SituationDossier = 'candidature' | 'bourse' | 'logement' | 'libre'

export interface ModelePiece {
  id: string
  /** Faux = « si applicable » : la pièce peut rester vide sans bloquer. */
  obligatoire: boolean
  nom: Record<Lang, string>
}

/**
 * Listes de pièces proposées par situation. Elles ne prétendent pas remplacer
 * le formulaire du destinataire : ce sont les pièces que ces dossiers
 * réclament le plus souvent en Suisse, et chacune reste retirable.
 */
export const MODELES_PIECES: Record<Exclude<SituationDossier, 'libre'>, ModelePiece[]> = {
  candidature: [
    {
      id: 'identite',
      obligatoire: true,
      nom: {
        fr: 'Pièce d’identité',
        de: 'Ausweisdokument',
        it: 'Documento d’identità',
        en: 'Identity document',
        es: 'Documento de identidad',
        pt: 'Documento de identidade',
        hi: 'पहचान पत्र',
        ar: 'بطاقة الهوية',
        th: 'บัตรประจำตัว',
        ja: '身分証明書',
        uk: 'Посвідчення особи',
        ko: '신분증',
        ru: 'Документ, удостоверяющий личность',
        zh: '身份证件',
        pl: 'Dokument tożsamości',
        tr: 'Kimlik belgesi',
        id: 'Dokumen identitas',
        nl: 'Identiteitsbewijs',
        vi: 'Giấy tờ tùy thân',
      },
    },
    {
      id: 'cv',
      obligatoire: true,
      nom: {
        fr: 'Curriculum vitæ',
        de: 'Lebenslauf',
        it: 'Curriculum vitae',
        en: 'Curriculum vitae',
        es: 'Curriculum vitae',
        pt: 'Currículo',
        hi: 'बायोडाटा (सीवी)',
        ar: 'السيرة الذاتية',
        th: 'ประวัติย่อ (CV)',
        ja: '履歴書',
        uk: 'Резюме',
        ko: '이력서',
        ru: 'Резюме (CV)',
        zh: '个人简历',
        pl: 'Życiorys (CV)',
        tr: 'Özgeçmiş',
        id: 'Riwayat hidup',
        nl: 'Curriculum vitae',
        vi: 'Sơ yếu lý lịch (CV)',
      },
    },
    {
      id: 'lettre',
      obligatoire: true,
      nom: {
        fr: 'Lettre de motivation',
        de: 'Motivationsschreiben',
        it: 'Lettera motivazionale',
        en: 'Cover letter',
        es: 'Carta de presentación',
        pt: 'Carta de apresentação',
        hi: 'कवर लेटर',
        ar: 'رسالة التحفيز',
        th: 'จดหมายแสดงเจตจำนง',
        ja: '志望動機書（カバーレター）',
        uk: 'Мотиваційний лист',
        ko: '자기소개서',
        ru: 'Мотивационное письмо',
        zh: '动机信',
        pl: 'List motywacyjny',
        tr: 'Ön yazı',
        id: 'Surat lamaran',
        nl: 'Motivatiebrief',
        vi: 'Thư động lực',
      },
    },
    {
      id: 'diplomes',
      obligatoire: true,
      nom: {
        fr: 'Diplômes et relevés de notes',
        de: 'Diplome und Notenausweise',
        it: 'Diplomi e certificati di voti',
        en: 'Diplomas and transcripts',
        es: 'Diplomas y expedientes académicos',
        pt: 'Diplomas e históricos escolares',
        hi: 'डिग्री और मार्कशीट',
        ar: 'الشهادات الدراسية وكشوف الدرجات',
        th: 'ประกาศนียบัตรและใบแสดงผลการเรียน',
        ja: '卒業証書と成績証明書',
        uk: 'Дипломи та академічні довідки',
        ko: '학위증명서 및 성적증명서',
        ru: 'Дипломы и выписки оценок',
        zh: '学位证书与成绩单',
        pl: 'Dyplomy i wykazy ocen',
        tr: 'Diplomalar ve transkriptler',
        id: 'Ijazah dan transkrip nilai',
        nl: 'Diploma’s en cijferlijsten',
        vi: 'Bằng cấp và bảng điểm',
      },
    },
    {
      id: 'certificats-travail',
      obligatoire: false,
      nom: {
        fr: 'Certificats de travail',
        de: 'Arbeitszeugnisse',
        it: 'Certificati di lavoro',
        en: 'Employment references',
        es: 'Certificados de trabajo',
        pt: 'Referências de trabalho',
        hi: 'कार्य प्रमाण पत्र',
        ar: 'شهادات العمل',
        th: 'หนังสือรับรองการทำงาน',
        ja: '職務上の推薦状',
        uk: 'Рекомендації з місць роботи',
        ko: '근무 증명서',
        ru: 'Справки с места работы',
        zh: '工作证明',
        pl: 'Referencje z pracy',
        tr: 'İş referansları',
        id: 'Surat keterangan kerja',
        nl: 'Arbeidsreferenties',
        vi: 'Giấy chứng nhận kinh nghiệm làm việc',
      },
    },
    {
      id: 'photo',
      obligatoire: false,
      nom: {
        fr: 'Photographie',
        de: 'Foto',
        it: 'Fotografia',
        en: 'Photograph',
        es: 'Fotografía',
        pt: 'Fotografia',
        hi: 'फ़ोटो',
        ar: 'صورة شخصية',
        th: 'รูปถ่าย',
        ja: '顔写真',
        uk: 'Фотографія',
        ko: '사진',
        ru: 'Фотография',
        zh: '照片',
        pl: 'Zdjęcie',
        tr: 'Fotoğraf',
        id: 'Foto',
        nl: 'Foto',
        vi: 'Ảnh chân dung',
      },
    },
  ],
  bourse: [
    {
      id: 'demande-signee',
      obligatoire: true,
      nom: {
        fr: 'Demande signée',
        de: 'Unterzeichnetes Gesuch',
        it: 'Domanda firmata',
        en: 'Signed application form',
        es: 'Solicitud firmada',
        pt: 'Pedido assinado',
        hi: 'हस्ताक्षरित आवेदन',
        ar: 'طلب موقَّع',
        th: 'คำขอที่ลงนามแล้ว',
        ja: '署名済みの申込書',
        uk: 'Підписана заява',
        ko: '서명한 신청서',
        ru: 'Подписанное заявление',
        zh: '已签名的申请',
        pl: 'Podpisany wniosek',
        tr: 'İmzalı başvuru formu',
        id: 'Formulir permohonan yang ditandatangani',
        nl: 'Ondertekende aanvraag',
        vi: 'Đơn đã ký',
      },
    },
    {
      id: 'attestation-inscription',
      obligatoire: true,
      nom: {
        fr: 'Attestation d’inscription',
        de: 'Immatrikulationsbestätigung',
        it: 'Attestato d’iscrizione',
        en: 'Proof of enrolment',
        es: 'Certificado de matrícula',
        pt: 'Comprovante de matrícula',
        hi: 'नामांकन प्रमाण पत्र',
        ar: 'شهادة تسجيل',
        th: 'หนังสือรับรองการลงทะเบียนเรียน',
        ja: '在籍証明書',
        uk: 'Довідка про зарахування',
        ko: '재학 증명서',
        ru: 'Справка о зачислении',
        zh: '在读证明',
        pl: 'Zaświadczenie o zapisaniu na studia',
        tr: 'Kayıt belgesi',
        id: 'Bukti pendaftaran',
        nl: 'Inschrijvingsbewijs',
        vi: 'Giấy chứng nhận nhập học',
      },
    },
    {
      id: 'budget',
      obligatoire: true,
      nom: {
        fr: 'Budget',
        de: 'Budget',
        it: 'Preventivo',
        en: 'Budget',
        es: 'Presupuesto',
        pt: 'Orçamento',
        hi: 'बजट',
        ar: 'الميزانية',
        th: 'งบประมาณ',
        ja: '予算書',
        uk: 'Бюджет',
        ko: '예산안',
        ru: 'Бюджет',
        zh: '预算',
        pl: 'Budżet',
        tr: 'Bütçe',
        id: 'Anggaran',
        nl: 'Begroting',
        vi: 'Ngân sách',
      },
    },
    {
      id: 'revenus-parents',
      obligatoire: true,
      nom: {
        fr: 'Avis de taxation ou justificatifs de revenus des parents',
        de: 'Steuerveranlagung oder Einkommensnachweise der Eltern',
        it: 'Avviso di tassazione o giustificativi di reddito dei genitori',
        en: 'Parents’ tax assessment or proof of income',
        es: 'Declaración de impuestos o justificantes de ingresos de los padres',
        pt: 'Declaração de imposto ou comprovantes de renda dos pais',
        hi: 'माता-पिता का कर निर्धारण नोटिस या आय का प्रमाण',
        ar: 'إشعار التقدير الضريبي أو مستندات إثبات دخل الوالدين',
        th: 'ใบแจ้งการประเมินภาษีหรือหลักฐานรายได้ของผู้ปกครอง',
        ja: '両親の納税申告書または収入証明書',
        uk: 'Податкове повідомлення або підтвердження доходів батьків',
        ko: '부모님의 세금 사정 통지서 또는 소득 증빙 서류',
        ru: 'Налоговое уведомление или документы о доходах родителей',
        zh: '父母的税务评估通知或收入证明',
        pl: 'Decyzja podatkowa lub zaświadczenia o dochodach rodziców',
        tr: 'Ebeveynlerin vergi beyannamesi veya gelir belgeleri',
        id: 'Surat ketetapan pajak atau bukti penghasilan orang tua',
        nl: 'Belastingaangifte of inkomensbewijzen van de ouders',
        vi: 'Thông báo thuế hoặc giấy tờ chứng minh thu nhập của cha mẹ',
      },
    },
    {
      id: 'bail',
      obligatoire: false,
      nom: {
        fr: 'Contrat de bail',
        de: 'Mietvertrag',
        it: 'Contratto di locazione',
        en: 'Rental agreement',
        es: 'Contrato de alquiler',
        pt: 'Contrato de aluguel',
        hi: 'किरायानामा',
        ar: 'عقد الإيجار',
        th: 'สัญญาเช่า',
        ja: '賃貸借契約書',
        uk: 'Договір оренди',
        ko: '임대차 계약서',
        ru: 'Договор аренды',
        zh: '租赁合同',
        pl: 'Umowa najmu',
        tr: 'Kira sözleşmesi',
        id: 'Kontrak sewa',
        nl: 'Huurcontract',
        vi: 'Hợp đồng thuê nhà',
      },
    },
    {
      id: 'releves',
      obligatoire: false,
      nom: {
        fr: 'Relevés bancaires',
        de: 'Kontoauszüge',
        it: 'Estratti conto',
        en: 'Bank statements',
        es: 'Extractos bancarios',
        pt: 'Extratos bancários',
        hi: 'बैंक स्टेटमेंट',
        ar: 'كشوف الحساب المصرفي',
        th: 'รายการเดินบัญชีธนาคาร',
        ja: '銀行の取引明細書',
        uk: 'Банківські виписки',
        ko: '은행 거래 내역서',
        ru: 'Банковские выписки',
        zh: '银行对账单',
        pl: 'Wyciągi bankowe',
        tr: 'Banka ekstreleri',
        id: 'Rekening koran bank',
        nl: 'Bankafschriften',
        vi: 'Sao kê ngân hàng',
      },
    },
  ],
  logement: [
    {
      id: 'formulaire-regie',
      obligatoire: true,
      nom: {
        fr: 'Formulaire de candidature de la régie',
        de: 'Anmeldeformular der Verwaltung',
        it: 'Modulo di candidatura dell’agenzia',
        en: 'Letting agency application form',
        es: 'Formulario de solicitud de la agencia inmobiliaria',
        pt: 'Formulário de solicitação da imobiliária',
        hi: 'रियल एस्टेट एजेंसी का आवेदन फ़ॉर्म',
        ar: 'استمارة ترشح الوكالة العقارية',
        th: 'แบบฟอร์มใบสมัครของบริษัทจัดการอสังหาริมทรัพย์',
        ja: '不動産会社の申込用紙',
        uk: 'Анкета кандидата від агентства нерухомості',
        ko: '부동산 관리 업체의 입주 신청서',
        ru: 'Анкета кандидата от агентства недвижимости',
        zh: '房产中介的申请表',
        pl: 'Formularz zgłoszeniowy zarządcy nieruchomości',
        tr: 'Emlakçının başvuru formu',
        id: 'Formulir permohonan dari agen properti',
        nl: 'Aanvraagformulier van de vastgoedbeheerder',
        vi: 'Mẫu đơn đăng ký của văn phòng quản lý bất động sản',
      },
    },
    {
      id: 'identite-permis',
      obligatoire: true,
      nom: {
        fr: 'Pièce d’identité ou permis de séjour',
        de: 'Ausweisdokument oder Aufenthaltsbewilligung',
        it: 'Documento d’identità o permesso di soggiorno',
        en: 'Identity document or residence permit',
        es: 'Documento de identidad o permiso de residencia',
        pt: 'Documento de identidade ou autorização de residência',
        hi: 'पहचान पत्र या निवास परमिट',
        ar: 'بطاقة الهوية أو تصريح الإقامة',
        th: 'บัตรประจำตัวหรือใบอนุญาตพำนัก',
        ja: '身分証明書または滞在許可証',
        uk: 'Посвідчення особи або дозвіл на проживання',
        ko: '신분증 또는 체류 허가증',
        ru: 'Документ, удостоверяющий личность, или вид на жительство',
        zh: '身份证件或居留许可',
        pl: 'Dokument tożsamości lub zezwolenie na pobyt',
        tr: 'Kimlik belgesi veya oturma izni',
        id: 'Dokumen identitas atau izin tinggal',
        nl: 'Identiteitsbewijs of verblijfsvergunning',
        vi: 'Giấy tờ tùy thân hoặc giấy phép cư trú',
      },
    },
    {
      id: 'poursuites',
      obligatoire: true,
      nom: {
        fr: 'Extrait du registre des poursuites',
        de: 'Betreibungsregisterauszug',
        it: 'Estratto del registro delle esecuzioni',
        en: 'Debt collection register extract',
        es: 'Extracto del registro de ejecuciones (deudas)',
        pt: 'Certidão do registro de cobranças (dívidas)',
        hi: 'ऋण वसूली रजिस्टर का उद्धरण',
        ar: 'مستخرج سجل الملاحقات بالديون',
        th: 'หนังสือรับรองจากทะเบียนการบังคับคดีหนี้',
        ja: '債権回収登録簿の証明書（債務の有無）',
        uk: 'Виписка з реєстру стягнень',
        ko: '채무 집행 등록부 발급 증명서',
        ru: 'Выписка из реестра взысканий',
        zh: '强制执行登记册摘录',
        pl: 'Wyciąg z rejestru postępowań egzekucyjnych',
        tr: 'İcra kayıtları belgesi (borçlar)',
        id: 'Surat keterangan bebas tunggakan (catatan utang)',
        nl: 'Uittreksel uit het betalingsachterstandenregister (schulden)',
        vi: 'Trích lục sổ đăng ký truy đòi nợ (công nợ)',
      },
    },
    {
      id: 'rc-menage',
      obligatoire: false,
      nom: {
        fr: 'Attestation d’assurance responsabilité civile ménage',
        de: 'Nachweis der Privathaftpflichtversicherung',
        it: 'Attestato di assicurazione responsabilità civile',
        en: 'Personal liability insurance certificate',
        es: 'Certificado de seguro de responsabilidad civil del hogar',
        pt: 'Comprovante de seguro de responsabilidade civil residencial',
        hi: 'घरेलू देयता बीमा का प्रमाण पत्र',
        ar: 'شهادة تأمين المسؤولية المدنية للأسرة',
        th: 'หนังสือรับรองการประกันความรับผิดต่อบุคคลภายนอกของครัวเรือน',
        ja: '住宅の賠償責任保険の加入証明書',
        uk: 'Довідка про страхування цивільної відповідальності домогосподарства',
        ko: '가정 배상책임보험 가입 증명서',
        ru: 'Страховой полис гражданской ответственности домохозяйства',
        zh: '家庭责任保险证明',
        pl: 'Zaświadczenie o ubezpieczeniu OC w życiu prywatnym',
        tr: 'Konut sorumluluk sigortası belgesi',
        id: 'Bukti asuransi tanggung jawab pribadi rumah tangga',
        nl: 'Bewijs van particuliere aansprakelijkheidsverzekering',
        vi: 'Giấy chứng nhận bảo hiểm trách nhiệm dân sự gia đình',
      },
    },
    {
      id: 'fiches-salaire',
      obligatoire: true,
      nom: {
        fr: 'Trois dernières fiches de salaire',
        de: 'Die drei letzten Lohnabrechnungen',
        it: 'Le ultime tre buste paga',
        en: 'Last three payslips',
        es: 'Últimas tres nóminas',
        pt: 'Últimos três contracheques',
        hi: 'पिछली तीन सैलरी स्लिप',
        ar: 'كشوف الرواتب الثلاثة الأخيرة',
        th: 'สลิปเงินเดือนสามเดือนล่าสุด',
        ja: '直近3か月分の給与明細',
        uk: 'Три останні розрахункові листки',
        ko: '최근 3개월 급여명세서',
        ru: 'Три последних расчётных листка',
        zh: '最近三张工资单',
        pl: 'Trzy ostatnie odcinki wypłaty',
        tr: 'Son üç maaş bordrosu',
        id: 'Tiga slip gaji terakhir',
        nl: 'Laatste drie loonstroken',
        vi: 'Ba phiếu lương gần nhất',
      },
    },
    {
      id: 'contrat-travail',
      obligatoire: false,
      nom: {
        fr: 'Contrat de travail',
        de: 'Arbeitsvertrag',
        it: 'Contratto di lavoro',
        en: 'Employment contract',
        es: 'Contrato de trabajo',
        pt: 'Contrato de trabalho',
        hi: 'रोज़गार अनुबंध',
        ar: 'عقد العمل',
        th: 'สัญญาจ้างงาน',
        ja: '雇用契約書',
        uk: 'Трудовий договір',
        ko: '근로계약서',
        ru: 'Трудовой договор',
        zh: '劳动合同',
        pl: 'Umowa o pracę',
        tr: 'İş sözleşmesi',
        id: 'Kontrak kerja',
        nl: 'Arbeidsovereenkomst',
        vi: 'Hợp đồng lao động',
      },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Pièces déposées                                                      */
/* ------------------------------------------------------------------ */

export type TypeSource = 'pdf' | 'image' | 'office'

export interface SourcePiece {
  type: TypeSource
  /** Nom du fichier d'origine, affiché dans le compte rendu. */
  nom: string
  bytes: Uint8Array
  /** Renseigné pour `type === 'image'` : 'image/png', 'image/jpeg', 'image/webp'. */
  mime?: string
}

export interface PieceDossier {
  id: string
  /** Intitulé affiché sur la page de garde et dans le sommaire. */
  titre: string
  obligatoire: boolean
  /** `null` tant qu'aucun fichier n'a été déposé pour cette pièce. */
  source: SourcePiece | null
}

/* ------------------------------------------------------------------ */
/* Outils fournis par le navigateur                                     */
/* ------------------------------------------------------------------ */

export interface OutilsNavigateur {
  /** Redresse et nettoie une photo ; renvoie du PNG. Canvas requis. */
  ameliorerImage?: (bytes: Uint8Array, mime: string) => Promise<Uint8Array>
  /** Convertit un WEBP en PNG — pdf-lib n'embarque pas le WEBP. Canvas requis. */
  webpVersPng?: (bytes: Uint8Array) => Promise<Uint8Array>
  /** Rastérise tout le document pour le rendre plus léger. pdf.js + canvas. */
  compresser?: (bytes: Uint8Array, dpi: number, qualiteJpeg: number) => Promise<Uint8Array>
  /**
   * Retire la protection d'un PDF chiffré sans mot de passe d'ouverture.
   * Renvoie `null` quand un mot de passe est réellement exigé.
   */
  dechiffrer?: (bytes: Uint8Array) => Promise<Uint8Array | null>
}

/* ------------------------------------------------------------------ */
/* Profils de portail                                                   */
/* ------------------------------------------------------------------ */

export interface ContraintesPortail {
  tailleMaxMo: number | null
  pdfAExige: boolean | null
  chiffrementInterdit: boolean | null
  unSeulFichier: boolean | null
  /** Motif de nom de fichier, avec les jetons {nom}, {situation} et {date}. */
  motifNom: string | null
}

/* ------------------------------------------------------------------ */
/* Options et compte rendu                                              */
/* ------------------------------------------------------------------ */

export interface OptionsDossier {
  situation: SituationDossier
  langue: Lang
  /** Titre porté par la page de garde et par les métadonnées du PDF. */
  titre: string
  /** Nom du candidat, facultatif : vide, la ligne disparaît de la page de garde. */
  nomCandidat?: string
  /** Date du jour au format AAAA-MM-JJ, fournie par l'appelant (jamais lue ici). */
  dateIso: string
  contraintes: ContraintesPortail
  /** Produire malgré une pièce obligatoire manquante. */
  produireQuandMeme?: boolean
  /** Passer les photos par le nettoyage de scan avant de les convertir. */
  ameliorerPhotos?: boolean
  outils?: OutilsNavigateur
}

export interface LignePiece {
  titre: string
  /** Nom du fichier déposé, `null` si la pièce est absente. */
  fichier: string | null
  obligatoire: boolean
  incluse: boolean
  /** Numéro de la première page imprimée, 1-based. `null` si absente. */
  premierePage: number | null
  pages: number
  /** Vrai quand la protection du PDF a dû être retirée pour l'assembler. */
  protectionRetiree: boolean
}

export interface RapportCompression {
  appliquee: boolean
  dpi: number | null
  qualiteJpeg: number | null
  tailleAvant: number
  tailleApres: number
}

export interface RapportDossier {
  pieces: LignePiece[]
  /** Titres des pièces obligatoires restées vides. */
  manquantesObligatoires: string[]
  pagesTotal: number
  /** Nombre de pages de sommaire ; 0 quand il n'y en a pas. */
  pagesSommaire: number
  tailleFinale: number
  /** Limite retenue, en octets ; `null` si aucune contrainte. */
  limiteOctets: number | null
  tientDansLaLimite: boolean
  compression: RapportCompression
  pdfA: boolean
  /** Vrai quand PDF/A était exigé mais n'a pas pu être produit. */
  pdfAEchoue: boolean
  nomFichier: string
  /** Les photos devaient être améliorées mais l'outil n'était pas disponible. */
  ameliorationIndisponible: boolean
}

export type CodeErreurDossier =
  | 'aucune-piece'
  | 'pieces-obligatoires-manquantes'
  | 'piece-chiffree'
  | 'piece-illisible'
  | 'format-non-pris-en-charge'

export interface ErreurDossier extends Error {
  code: CodeErreurDossier
  /** Intitulés des pièces concernées, pour un message précis. */
  pieces: string[]
}

function erreur(code: CodeErreurDossier, pieces: string[], message: string): ErreurDossier {
  const e = new Error(message) as ErreurDossier
  e.code = code
  e.pieces = pieces
  return e
}

export type EtapeDossier = 'conversion' | 'assemblage' | 'pdfa' | 'compression'

export type SuiviDossier = (fraction: number, etape: EtapeDossier, detail?: string) => void

/* ------------------------------------------------------------------ */
/* Mise en page de la page de garde et du sommaire                      */
/* ------------------------------------------------------------------ */

const A4: [number, number] = [595.28, 841.89]
const MARGE = 56
const INTERLIGNE_SOMMAIRE = 20
const TAILLE_LIGNE_SOMMAIRE = 11
const TAILLE_TITRE_SOMMAIRE = 18
const ESPACE_APRES_TITRE = 34
/** Un sommaire n'apparaît qu'au-delà de ce nombre de pièces incluses. */
const SEUIL_SOMMAIRE = 2
/** Marge basse des numéros de page, alignée sur l'outil « Numéroter ». */
const MARGE_NUMERO = 28
const TAILLE_NUMERO = 9

/** Libellés des deux pages fabriquées par VellumPDF, dans les quatre langues. */
const LIBELLES: Record<
  Lang,
  { sommaire: string; piecesJointes: string; etabliLe: string; page: string }
> = {
  fr: {
    sommaire: 'Sommaire',
    piecesJointes: 'Pièces du dossier',
    etabliLe: 'Établi le',
    page: 'Page',
  },
  de: {
    sommaire: 'Inhaltsverzeichnis',
    piecesJointes: 'Unterlagen des Dossiers',
    etabliLe: 'Erstellt am',
    page: 'Seite',
  },
  it: {
    sommaire: 'Indice',
    piecesJointes: 'Documenti del dossier',
    etabliLe: 'Redatto il',
    page: 'Pagina',
  },
  en: {
    sommaire: 'Contents',
    piecesJointes: 'Documents in this file',
    etabliLe: 'Compiled on',
    page: 'Page',
  },
  es: {
    sommaire: 'Índice',
    piecesJointes: 'Documentos del expediente',
    etabliLe: 'Elaborado el',
    page: 'Página',
  },
  pt: {
    sommaire: 'Sumário',
    piecesJointes: 'Documentos do dossiê',
    etabliLe: 'Elaborado em',
    page: 'Página',
  },
  hi: {
    sommaire: 'विषय-सूची',
    piecesJointes: 'फ़ाइल के दस्तावेज़',
    etabliLe: 'तैयार करने की तिथि:',
    page: 'पृष्ठ',
  },
  ar: {
    sommaire: 'الفهرس',
    piecesJointes: 'مستندات ملف الطلب',
    etabliLe: 'أُعدّ بتاريخ',
    page: 'الصفحة',
  },
  th: {
    sommaire: 'สารบัญ',
    piecesJointes: 'เอกสารในแฟ้ม',
    etabliLe: 'จัดทำเมื่อ',
    page: 'หน้า',
  },
  ja: {
    sommaire: '目次',
    piecesJointes: '書類一式に含まれる書類',
    etabliLe: '作成日',
    page: 'ページ',
  },
  uk: {
    sommaire: 'Зміст',
    piecesJointes: 'Документи досьє',
    etabliLe: 'Складено',
    page: 'Сторінка',
  },
  ko: {
    sommaire: '목차',
    piecesJointes: '서류 묶음의 문서',
    etabliLe: '작성일',
    page: '페이지',
  },
  ru: {
    sommaire: 'Оглавление',
    piecesJointes: 'Документы досье',
    etabliLe: 'Составлено',
    page: 'Страница',
  },
  zh: {
    sommaire: '目录',
    piecesJointes: '材料清单',
    etabliLe: '制作日期',
    page: '页',
  },
  pl: {
    sommaire: 'Spis treści',
    piecesJointes: 'Dokumenty dokumentacji',
    etabliLe: 'Sporządzono dnia',
    page: 'Strona',
  },
  tr: {
    sommaire: 'İçindekiler',
    piecesJointes: 'Dosyanın belgeleri',
    etabliLe: 'Düzenlenme tarihi',
    page: 'Sayfa',
  },
  id: {
    sommaire: 'Daftar isi',
    piecesJointes: 'Dokumen berkas',
    etabliLe: 'Dibuat pada',
    page: 'Halaman',
  },
  nl: {
    sommaire: 'Inhoudsopgave',
    piecesJointes: 'Documenten van het dossier',
    etabliLe: 'Opgesteld op',
    page: 'Pagina',
  },
  vi: {
    sommaire: 'Mục lục',
    piecesJointes: 'Giấy tờ trong hồ sơ',
    etabliLe: 'Lập ngày',
    page: 'Trang',
  },
}

/** Lignes du sommaire tenant sur la première page (celle qui porte le titre). */
function lignesPremierePage(): number {
  const dispo = A4[1] - 2 * MARGE - TAILLE_TITRE_SOMMAIRE - ESPACE_APRES_TITRE
  return Math.max(1, Math.floor(dispo / INTERLIGNE_SOMMAIRE))
}

/** Lignes du sommaire sur les pages suivantes. */
function lignesPageSuivante(): number {
  return Math.max(1, Math.floor((A4[1] - 2 * MARGE) / INTERLIGNE_SOMMAIRE))
}

/**
 * Nombre de pages de sommaire, connu AVANT de dessiner quoi que ce soit.
 *
 * C'est la condition pour que les numéros imprimés dans le sommaire soient
 * justes : ils comptent les pages de garde et de sommaire elles-mêmes, donc
 * il faut connaître leur nombre avant de composer la première ligne.
 */
export function pagesDeSommaire(nbEntrees: number): number {
  if (nbEntrees <= SEUIL_SOMMAIRE) return 0
  if (nbEntrees <= lignesPremierePage()) return 1
  const reste = nbEntrees - lignesPremierePage()
  return 1 + Math.ceil(reste / lignesPageSuivante())
}

interface EntreeSommaire {
  titre: string
  /** Numéro de page imprimé, 1-based. */
  page: number
}

/* ------------------------------------------------------------------ */
/* Conversion d'une pièce en PDF                                        */
/* ------------------------------------------------------------------ */

const MARGE_IMAGE = 36

/** Convertit une image en une page A4 portrait, image centrée et ajustée. */
async function imageVersPdf(
  source: SourcePiece,
  outils: OutilsNavigateur,
  ameliorer: boolean,
): Promise<{ bytes: Uint8Array; ameliorationIndisponible: boolean }> {
  const { PDFDocument } = await chargerPdfLib()
  const doc = await PDFDocument.create()

  let octets = source.bytes
  let mime = source.mime ?? 'image/png'
  let ameliorationIndisponible = false

  if (mime === 'image/webp') {
    if (!outils.webpVersPng) {
      throw erreur('format-non-pris-en-charge', [source.nom], `${source.nom} : WEBP sans canvas`)
    }
    octets = await outils.webpVersPng(octets)
    mime = 'image/png'
  }

  if (ameliorer) {
    if (outils.ameliorerImage) {
      octets = await outils.ameliorerImage(octets, mime)
      mime = 'image/png'
    } else {
      ameliorationIndisponible = true
    }
  }

  const image =
    mime === 'image/jpeg' || mime === 'image/jpg'
      ? await doc.embedJpg(octets)
      : await doc.embedPng(octets)

  const page = doc.addPage(A4)
  const { width, height } = image.scaleToFit(A4[0] - MARGE_IMAGE * 2, A4[1] - MARGE_IMAGE * 2)
  page.drawImage(image, {
    x: (A4[0] - width) / 2,
    y: (A4[1] - height) / 2,
    width,
    height,
  })
  return { bytes: await doc.save({ useObjectStreams: true }), ameliorationIndisponible }
}

interface PieceConvertie {
  piece: PieceDossier
  bytes: Uint8Array
  protectionRetiree: boolean
  ameliorationIndisponible: boolean
}

/** Ramène une pièce, quel que soit son format d'origine, à un PDF lisible. */
async function convertirPiece(
  piece: PieceDossier,
  options: OptionsDossier,
): Promise<PieceConvertie> {
  const source = piece.source!
  const outils = options.outils ?? {}

  if (source.type === 'image') {
    const { bytes, ameliorationIndisponible } = await imageVersPdf(
      source,
      outils,
      options.ameliorerPhotos === true,
    )
    return { piece, bytes, protectionRetiree: false, ameliorationIndisponible }
  }

  if (source.type === 'office') {
    // Import à la demande : 78 Ko de convertisseur que seul un dépôt Word,
    // Excel ou PowerPoint justifie de télécharger.
    const { officeToPdf } = await import('./officeToPdf')
    try {
      const { pdf } = await officeToPdf({ name: source.nom, bytes: source.bytes })
      return { piece, bytes: pdf, protectionRetiree: false, ameliorationIndisponible: false }
    } catch (e) {
      throw erreur('format-non-pris-en-charge', [piece.titre], String(e))
    }
  }

  if (!looksEncrypted(source.bytes)) {
    return {
      piece,
      bytes: source.bytes,
      protectionRetiree: false,
      ameliorationIndisponible: false,
    }
  }

  // Document chiffré : soit qpdf lève la restriction (aucun mot de passe
  // d'ouverture), soit il faut le dire — un PDF protégé assemblé tel quel
  // donnerait des pages vides sans le moindre message.
  if (!outils.dechiffrer) {
    throw erreur('piece-chiffree', [piece.titre], `${piece.titre} : document chiffré`)
  }
  const clair = await outils.dechiffrer(source.bytes)
  if (!clair) {
    throw erreur('piece-chiffree', [piece.titre], `${piece.titre} : mot de passe exigé`)
  }
  return { piece, bytes: clair, protectionRetiree: true, ameliorationIndisponible: false }
}

/* ------------------------------------------------------------------ */
/* Nom du fichier produit                                               */
/* ------------------------------------------------------------------ */

/** Ramène un texte libre à ce qu'un système de fichiers accepte partout. */
function assainirNom(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Nom du fichier final : le motif du portail s'il en impose un, sinon
 * `dossier-<situation>-<date>.pdf`. Les jetons reconnus sont {nom},
 * {situation} et {date} ; tout autre texte du motif est repris tel quel.
 */
export function nomDeFichier(options: OptionsDossier): string {
  const nom = assainirNom(options.nomCandidat?.trim() || 'dossier')
  const situation = options.situation === 'libre' ? 'dossier' : options.situation
  const motif = options.contraintes.motifNom
  const brut = motif
    ? motif
        .replace(/\{nom\}/g, nom)
        .replace(/\{situation\}/g, situation)
        .replace(/\{date\}/g, options.dateIso)
    : `dossier-${situation}-${options.dateIso}`
  const sansExtension = brut.replace(/\.pdf$/i, '')
  return `${assainirNom(sansExtension) || 'dossier'}.pdf`
}

/* ------------------------------------------------------------------ */
/* Montage                                                              */
/* ------------------------------------------------------------------ */

/** Paliers de compression, du plus fidèle au plus agressif. */
const PALIERS_COMPRESSION: readonly { dpi: number; qualite: number }[] = [
  { dpi: 200, qualite: 0.8 },
  { dpi: 150, qualite: 0.72 },
  { dpi: 120, qualite: 0.6 },
  { dpi: 96, qualite: 0.5 },
  { dpi: 72, qualite: 0.4 },
]

const OCTETS_PAR_MO = 1024 * 1024

/** Écrit la page de garde. */
async function dessinerPageDeGarde(
  doc: PDFDocument,
  options: OptionsDossier,
  nbPieces: number,
): Promise<void> {
  const l = LIBELLES[options.langue]
  const nom = options.nomCandidat?.trim() ?? ''
  const etabli = `${l.etabliLe} ${formatDate(options.dateIso, options.langue)}`
  const r = await creerRedacteur(doc, options.langue, [options.titre, nom, etabli, l.piecesJointes], { marge: MARGE })
  const gris: Couleur = { r: 0.38, g: 0.36, b: 0.33 }
  r.espace(40)
  r.paragraphe(options.titre, { taille: 26, gras: true, couleur: ENCRE_DOSSIER, espaceApres: 14 })
  if (nom) r.paragraphe(nom, { taille: 14, couleur: ENCRE_DOSSIER, espaceApres: 10 })
  r.paragraphe(etabli, { taille: 11, couleur: gris, espaceApres: 26 })
  const y = r.ctx.y
  r.page.drawLine({
    start: { x: MARGE, y },
    end: { x: A4[0] - MARGE, y },
    thickness: 0.8,
    color: r.ctx.rgb(gris.r, gris.g, gris.b),
  })
  r.espace(30)
  r.paragraphe(`${l.piecesJointes} (${nbPieces})`, { taille: 13, gras: true, couleur: ENCRE_DOSSIER })
}

const ENCRE_DOSSIER: Couleur = { r: 0.1, g: 0.09, b: 0.08 }

/** Écrit les pages de sommaire, déjà paginées. */
async function dessinerSommaire(
  doc: PDFDocument,
  entrees: EntreeSommaire[],
  langue: Lang,
  nbPages: number,
): Promise<void> {
  const l = LIBELLES[langue]
  const pages = Array.from({ length: nbPages }, () => doc.addPage(A4))
  const r = await creerRedacteur(doc, langue, [l.sommaire, ...entrees.map((e) => e.titre)], { marge: MARGE, page: pages[0] })
  const encre: Couleur = { r: 0.15, g: 0.14, b: 0.12 }
  // Les pages du sommaire sont créées d'avance (leur nombre entre dans la
  // pagination) : on les remplit soi-même, le rédacteur n'en ouvre pas.
  r.ctx.coupe = true
  let index = 0
  r.paragraphe(l.sommaire, { taille: TAILLE_TITRE_SOMMAIRE, gras: true, couleur: encre, espaceApres: ESPACE_APRES_TITRE - TAILLE_TITRE_SOMMAIRE * 0.32 })

  for (const [i, entree] of entrees.entries()) {
    if (r.ctx.y - INTERLIGNE_SOMMAIRE < MARGE && index + 1 < pages.length) {
      index++
      r.ctx.page = pages[index]
      r.ctx.y = A4[1] - MARGE
    }
    // Titre tronqué à la ligne, numéro de page contre la marge opposée.
    const numero = String(entree.page)
    const fNumero = fragmentDefaut(TAILLE_LIGNE_SOMMAIRE)
    const largeurNumero = largeurDe(r.pol, fNumero, numero)
    const y = r.ctx.y
    const titre = `${i + 1}. ${entree.titre}`.replace(/\s+/g, ' ')
    const cadre = r.ctx.cadre
    r.ctx.cadre = r.rtl ? { ...cadre, margeG: cadre.margeG + largeurNumero + 14 } : { ...cadre, margeD: cadre.margeD + largeurNumero + 14 }
    r.paragraphe(titre, { taille: TAILLE_LIGNE_SOMMAIRE, couleur: encre, espaceApres: 0, interligne: 1.15 })
    r.ctx.cadre = cadre
    r.page.drawText(numero, {
      x: r.rtl ? MARGE : A4[0] - MARGE - largeurNumero,
      y: y - TAILLE_LIGNE_SOMMAIRE,
      size: TAILLE_LIGNE_SOMMAIRE,
      font: police(r.pol, fNumero),
      color: r.ctx.rgb(encre.r, encre.g, encre.b),
    })
    r.ctx.y = Math.min(r.ctx.y, y - INTERLIGNE_SOMMAIRE)
  }
}

/**
 * Numérote les pages en bas au centre, la page de garde exceptée.
 *
 * Le numéro imprimé est le rang réel dans le document, sommaire compris :
 * c'est la seule façon pour que « pièce 3, page 12 » se vérifie en feuilletant.
 */
async function numeroterPages(doc: PDFDocument): Promise<void> {
  const { StandardFonts, rgb } = await chargerPdfLib()
  const police = await doc.embedFont(StandardFonts.Helvetica)
  const couleur = rgb(0.25, 0.23, 0.2)
  const pages = doc.getPages()
  const total = pages.length
  pages.forEach((page, i) => {
    if (i === 0) return
    const texte = `${i + 1} / ${total}`
    const largeur = police.widthOfTextAtSize(texte, TAILLE_NUMERO)
    const { width } = page.getSize()
    page.drawText(texte, {
      x: width / 2 - largeur / 2,
      y: MARGE_NUMERO,
      size: TAILLE_NUMERO,
      font: police,
      color: couleur,
    })
  })
}

/** Métadonnées et signets, réappliqués après chaque reconstruction du document. */
async function poserSignetsEtMetadonnees(
  bytes: Uint8Array,
  signets: OutlineEntry[],
  options: OptionsDossier,
): Promise<Uint8Array> {
  const doc = await loadPdf(bytes)
  doc.setTitle(options.titre)
  doc.setProducer('VellumPDF')
  doc.setCreator('VellumPDF — vellumpdf.ch')
  const nom = options.nomCandidat?.trim()
  if (nom) doc.setAuthor(nom)
  await ecrireOutline(doc, signets)
  return savePdf(doc)
}

/**
 * Monte le dossier : convertit chaque pièce, ajoute page de garde et sommaire,
 * fusionne, numérote, pose les signets, applique PDF/A si le portail l'exige
 * et compresse jusqu'à tenir sous la limite annoncée.
 *
 * Lève une `ErreurDossier` de code `pieces-obligatoires-manquantes` tant
 * qu'une pièce obligatoire est vide — sauf si `produireQuandMeme` est vrai.
 */
export async function monterDossier(
  pieces: PieceDossier[],
  options: OptionsDossier,
  onProgress?: SuiviDossier,
): Promise<{ pdf: Uint8Array; rapport: RapportDossier }> {
  const fournies = pieces.filter((p) => p.source !== null)
  const manquantes = pieces.filter((p) => p.obligatoire && p.source === null).map((p) => p.titre)

  if (manquantes.length > 0 && options.produireQuandMeme !== true) {
    throw erreur(
      'pieces-obligatoires-manquantes',
      manquantes,
      `pièces obligatoires manquantes : ${manquantes.join(', ')}`,
    )
  }
  if (fournies.length === 0) {
    throw erreur('aucune-piece', [], 'aucune pièce déposée')
  }

  // 1) Chaque pièce devient un PDF.
  const converties: PieceConvertie[] = []
  for (const [i, piece] of fournies.entries()) {
    onProgress?.(((i + 0.5) / fournies.length) * 0.45, 'conversion', piece.titre)
    // eslint-disable-next-line no-await-in-loop
    converties.push(await convertirPiece(piece, options))
  }

  // 2) Combien de pages chacune apporte-t-elle ? La réponse décide de la
  // pagination du sommaire, donc elle doit venir avant tout dessin.
  const { PDFDocument } = await chargerPdfLib()
  const documents: PDFDocument[] = []
  for (const convertie of converties) {
    try {
      // eslint-disable-next-line no-await-in-loop
      documents.push(await PDFDocument.load(convertie.bytes))
    } catch (e) {
      throw erreur('piece-illisible', [convertie.piece.titre], String(e))
    }
  }

  onProgress?.(0.5, 'assemblage')

  const nbSommaire = pagesDeSommaire(converties.length)
  const prefixe = 1 + nbSommaire

  const debuts: number[] = []
  let curseur = prefixe
  for (const doc of documents) {
    debuts.push(curseur)
    curseur += doc.getPageCount()
  }

  const entrees: EntreeSommaire[] = converties.map((c, i) => ({
    titre: c.piece.titre,
    page: debuts[i] + 1,
  }))

  // 3) Page de garde, sommaire, puis les pièces dans l'ordre.
  const final = await PDFDocument.create()
  await dessinerPageDeGarde(final, options, converties.length)
  if (nbSommaire > 0) await dessinerSommaire(final, entrees, options.langue, nbSommaire)
  for (const doc of documents) {
    // eslint-disable-next-line no-await-in-loop
    const copiees = await final.copyPages(doc, doc.getPageIndices())
    for (const page of copiees) final.addPage(page)
  }

  await numeroterPages(final)

  const signets: OutlineEntry[] = converties.map((c, i) => ({
    title: c.piece.titre,
    pageIndex: debuts[i],
    level: 0,
  }))

  let sortie = await poserSignetsEtMetadonnees(
    await savePdf(final),
    signets,
    options,
  )
  const pagesTotal = final.getPageCount()
  const tailleAvantCompression = sortie.byteLength

  // 4) PDF/A si le portail l'exige. La conversion « fidèle » de pdfa.ts ne
  // garantit pas la conformité : le compte rendu le dit, il ne la promet pas.
  const pdfAExige = options.contraintes.pdfAExige === true
  let pdfA = false
  let pdfAEchoue = false
  const versPdfA = async (octets: Uint8Array): Promise<Uint8Array> => {
    const { convertToPdfA } = await import('./pdfa')
    const { bytes } = await convertToPdfA(octets)
    return bytes
  }
  if (pdfAExige) {
    onProgress?.(0.7, 'pdfa')
    try {
      sortie = await versPdfA(sortie)
      pdfA = true
    } catch {
      pdfAEchoue = true
    }
  }

  // 5) Taille : on compresse par paliers jusqu'à passer, et on retient le
  // palier employé pour pouvoir le dire.
  const limiteOctets =
    options.contraintes.tailleMaxMo !== null
      ? Math.round(options.contraintes.tailleMaxMo * OCTETS_PAR_MO)
      : null

  const compression: RapportCompression = {
    appliquee: false,
    dpi: null,
    qualiteJpeg: null,
    tailleAvant: tailleAvantCompression,
    tailleApres: sortie.byteLength,
  }

  const compresser = options.outils?.compresser
  if (limiteOctets !== null && sortie.byteLength > limiteOctets && compresser) {
    const depart = sortie
    for (const [i, palier] of PALIERS_COMPRESSION.entries()) {
      onProgress?.(0.75 + (i / PALIERS_COMPRESSION.length) * 0.24, 'compression', `${palier.dpi} dpi`)
      // eslint-disable-next-line no-await-in-loop
      let essai = await compresser(depart, palier.dpi, palier.qualite)
      // La rastérisation reconstruit le document : signets et métadonnées
      // sont à reposer, sinon le dossier arrive sans son sommaire cliquable.
      // eslint-disable-next-line no-await-in-loop
      essai = await poserSignetsEtMetadonnees(essai, signets, options)
      if (pdfAExige && !pdfAEchoue) {
        try {
          // eslint-disable-next-line no-await-in-loop
          essai = await versPdfA(essai)
        } catch {
          pdfAEchoue = true
          pdfA = false
        }
      }
      sortie = essai
      compression.appliquee = true
      compression.dpi = palier.dpi
      compression.qualiteJpeg = palier.qualite
      compression.tailleApres = essai.byteLength
      if (essai.byteLength <= limiteOctets) break
    }
  } else {
    compression.tailleApres = sortie.byteLength
  }

  onProgress?.(1, 'compression')

  const rapport: RapportDossier = {
    pieces: pieces.map((piece) => {
      const index = converties.findIndex((c) => c.piece.id === piece.id)
      if (index === -1) {
        return {
          titre: piece.titre,
          fichier: null,
          obligatoire: piece.obligatoire,
          incluse: false,
          premierePage: null,
          pages: 0,
          protectionRetiree: false,
        }
      }
      return {
        titre: piece.titre,
        fichier: converties[index].piece.source!.nom,
        obligatoire: piece.obligatoire,
        incluse: true,
        premierePage: debuts[index] + 1,
        pages: documents[index].getPageCount(),
        protectionRetiree: converties[index].protectionRetiree,
      }
    }),
    manquantesObligatoires: manquantes,
    pagesTotal,
    pagesSommaire: nbSommaire,
    tailleFinale: sortie.byteLength,
    limiteOctets,
    tientDansLaLimite: limiteOctets === null || sortie.byteLength <= limiteOctets,
    compression,
    pdfA,
    pdfAEchoue,
    nomFichier: nomDeFichier(options),
    ameliorationIndisponible: converties.some((c) => c.ameliorationIndisponible),
  }

  return { pdf: sortie, rapport }
}
