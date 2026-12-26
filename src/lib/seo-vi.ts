/**
 * Métadonnées des pages en vietnamien (title, description, h1, resume), même
 * ordre et mêmes chemins canoniques français que les blocs de seo.ts. Tenu à
 * part pour que seo.ts ne dépasse pas une taille lisible.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoViDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Thông tin pháp lý VellumPDF — đơn vị vận hành, lưu trữ, luật áp dụng',
    description:
      'Ai vận hành VellumPDF, trang web được lưu trữ ở đâu, tài liệu của bạn được xử lý ra sao và luật nào được áp dụng. Đơn vị vận hành đặt tại Carouge, Genève.',
    h1: 'Thông tin pháp lý',
    resume:
      'VellumPDF do DOGBE MULTISYSTEM vận hành, một doanh nghiệp cá nhân đặt tại Carouge, bang Genève. Trang này nêu đầy đủ danh tính đơn vị vận hành, địa chỉ bưu điện, địa chỉ liên hệ, nhà cung cấp lưu trữ của trang web và luật áp dụng. Các tài liệu được xử lý bằng VellumPDF không được truyền đi hay lưu trữ: chỉ các tệp của chính trang web mới được lưu trữ.',
  },
  {
    path: '/conditions',
    title: 'Điều khoản sử dụng VellumPDF — gói Cabinet, Thụy Sĩ',
    description:
      'Gói thuê bao hàng năm VellumPDF Cabinet gồm những gì, cách gia hạn và hủy, đơn vị vận hành cam kết điều gì. Luật Thụy Sĩ, tòa án tại Genève.',
    h1: 'Điều khoản sử dụng',
    resume:
      'Điều khoản sử dụng của vellumpdf.ch chi phối việc dùng miễn phí các công cụ PDF và gói thuê bao hàng năm VellumPDF Cabinet: nội dung gói, giá bằng franc Thụy Sĩ thu qua Stripe, gia hạn hàng năm với khả năng hủy bất cứ lúc nào trước khi đến hạn và không mất phí, giao hàng bằng phương thức điện tử, giới hạn trách nhiệm bằng giá trị gói và tòa án có thẩm quyền tại Genève. Đơn vị vận hành là DOGBE MULTISYSTEM, doanh nghiệp cá nhân đặt tại Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — công cụ PDF miễn phí, riêng tư 100%',
    description:
      'Công cụ PDF miễn phí, không giới hạn, ngay trong trình duyệt: gộp, bôi đen, ký, OCR. Tài liệu của bạn không bao giờ rời khỏi thiết bị.',
    h1: 'Công cụ PDF miễn phí',
    resume:
      'VellumPDF là bộ công cụ PDF xử lý hoàn toàn trong trình duyệt của người dùng. Gộp, tách, chuyển đổi, nhận dạng văn bản, bôi đen, ký, mã hóa và sửa văn bản có sẵn đều được thực hiện tại chỗ: không tệp nào được truyền đi, lưu lại hay được máy chủ truy cập. Các công cụ đều miễn phí, không giới hạn dung lượng và không cần tạo tài khoản.',
  },
  {
    path: '/outils',
    title: 'Công cụ PDF miễn phí, xử lý cục bộ — VellumPDF',
    description:
      'Sắp xếp, chuyển đổi, chỉnh sửa, bảo vệ và tối ưu tệp PDF của bạn. Mỗi công cụ chạy ngay trong trình duyệt: không tải lên, không chờ đợi, không cần tài khoản.',
    h1: 'Đầy đủ công cụ, không thỏa hiệp.',
    resume:
      'Bộ công cụ bao trùm việc sắp xếp trang, chuyển đổi, chỉnh sửa, bảo vệ và tối ưu tài liệu PDF. Mỗi công cụ chạy cục bộ ngay trong trình duyệt, không cần tải tệp lên hay đăng ký tài khoản.',
  },
  {
    path: '/tarifs',
    title: 'Giá: miễn phí cho mọi người, gói trả phí tùy chọn — VellumPDF',
    description:
      'Công cụ miễn phí và không giới hạn. VellumPDF Cabinet bổ sung bản công bố xử lý cục bộ, bản cài trên mạng nội bộ và hỗ trợ bằng văn bản.',
    h1: 'Miễn phí cho bạn. Trả phí cho ai cần bằng chứng.',
    resume:
      'Mọi công cụ của VellumPDF đều miễn phí, không hạn mức và không cần tài khoản, vì việc xử lý diễn ra trên thiết bị của người dùng và không phát sinh chi phí máy chủ. Gói trả phí, dành cho các tổ chức chịu nghĩa vụ bảo mật nghề nghiệp, cung cấp bản công bố bằng văn bản về việc xử lý cục bộ để đưa vào sổ đăng ký hoạt động xử lý dữ liệu (nLPD/GDPR), một bản cài đặt được trên mạng nội bộ, nhận diện thương hiệu riêng của khách hàng và hỗ trợ bằng văn bản.',
  },
  {
    path: '/confidentialite',
    title: 'Quyền riêng tư: tệp của bạn ở lại với bạn — VellumPDF',
    description:
      'VellumPDF xử lý PDF ngay trong trình duyệt của bạn. Không tải tệp lên, không máy chủ, không lưu trữ. Có thể kiểm chứng trong mười giây qua tab Network.',
    h1: 'Tài liệu của bạn không liên quan gì đến chúng tôi.',
    resume:
      'Các công cụ của VellumPDF được viết bằng JavaScript và WebAssembly, chạy bởi trình duyệt của người dùng. Chương trình đến với người dùng, chứ không phải ngược lại: tài liệu vẫn nằm trên thiết bị của họ. Kiến trúc này loại bỏ mọi việc truyền dữ liệu cho bên thứ ba và có thể kiểm chứng bằng cách quan sát tab Network của công cụ dành cho nhà phát triển trong lúc xử lý.',
  },
  {
    path: '/attestation',
    title: 'Bản mô tả xử lý PDF cho sổ đăng ký GDPR — VellumPDF',
    description:
      'Tạo miễn phí một bản mô tả việc xử lý cục bộ tệp PDF của bạn, để đưa vào sổ đăng ký. Được tạo ngay trong trình duyệt, chỉ trong vài giây.',
    h1: 'Sổ đăng ký cần một câu trả lời.',
    resume:
      'Trang này tạo ra một bản mô tả xử lý mô tả việc dùng VellumPDF: các thao tác được thực hiện cục bộ, không có bên nhận, không truyền dữ liệu ra ngoài Thụy Sĩ, không lưu trữ. Tài liệu được tạo ngay trong trình duyệt và có thể đưa vào sổ đăng ký hoạt động xử lý dữ liệu. Nó mô tả cách công cụ vận hành và không phải là tư vấn pháp lý cũng như chứng nhận.',
  },
  {
    path: '/faq',
    title: 'Câu hỏi thường gặp — VellumPDF',
    description:
      'Tệp của bạn có được gửi lên máy chủ không? Có thực sự miễn phí không? Việc bôi đen có vĩnh viễn không? Câu trả lời thẳng thắn.',
    h1: 'Mọi điều bạn thắc mắc.',
    resume:
      'Câu trả lời cho các câu hỏi thường gặp về việc xử lý cục bộ, tính miễn phí, giới hạn dung lượng, hoạt động ngoại tuyến, việc bôi đen vĩnh viễn và nhận dạng văn bản mà không cần dịch vụ bên ngoài.',
  },
  {
    path: '/metiers/avocats',
    title: 'Công cụ PDF cho luật sư và văn phòng công chứng — VellumPDF',
    description:
      'Bôi đen một tài liệu, so sánh hai hợp đồng, ký một văn bản mà không có gì rời khỏi văn phòng. Xử lý cục bộ, phù hợp với nghĩa vụ bảo mật.',
    h1: 'Nghĩa vụ bảo mật nghề nghiệp không thể giao cho bên ngoài.',
    resume:
      'Các văn phòng dùng bộ công cụ PDF trực tuyến thông thường đang giao tài liệu của khách hàng cho một nhà cung cấp bên ngoài, đây là hành vi xử lý dữ liệu cần được ghi nhận. VellumPDF thực hiện việc bôi đen, gộp hồ sơ, so sánh phiên bản và ký trực tiếp tại nơi làm việc, loại bỏ việc xử lý bởi bên thứ ba đó. VellumPDF không phải là tư vấn pháp lý hay chứng nhận và không thay thế sổ đăng ký của văn phòng.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Công cụ PDF cho công ty ủy thác và kế toán — VellumPDF',
    description:
      'Xử lý năm mươi hóa đơn cùng lúc, nhận dạng văn bản trên chứng từ quét, lưu trữ — mà không có dữ liệu tài chính nào rời khỏi văn phòng.',
    h1: 'Sổ sách của khách hàng ở lại nhà.',
    resume:
      'Các công ty ủy thác xử lý khối lượng lớn tài liệu mang tên riêng và tài liệu tài chính. VellumPDF cho phép xử lý hàng loạt, nhận dạng văn bản, nén và trích trang ngay tại nơi làm việc, không cần gửi tệp cho nhà cung cấp. VellumPDF không cung cấp tư vấn pháp lý hay chứng nhận.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Công cụ PDF cho nhân sự và bảng lương — VellumPDF',
    description:
      'Phiếu lương, giấy xác nhận công việc, hồ sơ ứng tuyển: bôi đen, sửa và bảo vệ mà không gửi dữ liệu cá nhân này cho một dịch vụ trực tuyến.',
    h1: 'Hồ sơ nhân sự kín đáo nhất là hồ sơ không đi đâu cả.',
    resume:
      'Bộ phận nhân sự xử lý dữ liệu cá nhân nhạy cảm. VellumPDF cho phép bôi đen một hồ sơ, sửa một giấy xác nhận công việc, tách một loạt phiếu lương và bảo vệ một lần gửi, tất cả ngay tại nơi làm việc, không truyền cho nhà cung cấp bên ngoài.',
  },
  {
    path: '/metiers/sante',
    title: 'Công cụ PDF cho phòng khám và bảo hiểm — VellumPDF',
    description:
      'Bôi đen một báo cáo trước khi gửi, làm cho một báo cáo quét có thể tìm kiếm được, gộp một hồ sơ bệnh án — mà không có dữ liệu y tế nào rời khỏi phòng khám.',
    h1: 'Bí mật y khoa không dừng lại ở cửa phòng khám.',
    resume:
      'Dữ liệu y tế nằm trong nhóm nhạy cảm nhất. VellumPDF thực hiện việc bôi đen, nhận dạng văn bản, gộp hồ sơ và bảo vệ tài liệu ngay trên thiết bị của người hành nghề, không truyền cho một dịch vụ bên ngoài. VellumPDF không đưa ra bất kỳ lời khuyên y tế hay chứng nhận nào.',
  },
  {
    path: '/etude',
    title: 'Tệp PDF của bạn đi đâu? Khảo sát lưu lượng mạng — VellumPDF',
    description:
      'Chúng tôi tải cùng một tệp PDF lên iLovePDF, PDF2Go và PDF24 trong khi ghi lại lưu lượng mạng: tệp bị gửi đi ngay khi tải lên, tới các máy chủ tại Đức.',
    h1: 'Tệp PDF của bạn đi đâu?',
    resume:
      'Khảo sát đo lưu lượng mạng thực hiện ngày 29 tháng 8 năm 2026 từ Thụy Sĩ. Cùng một tệp PDF thử nghiệm tổng hợp được tải lên công cụ nén của nhiều dịch vụ PDF trực tuyến, trong một trình duyệt được trang bị công cụ ghi lại từng yêu cầu gửi đi. Kết quả: iLovePDF truyền tệp tới api110.ilovepdf.com (OVH, Đức) ngay khi tải lên, trước cả khi nhấp bất kỳ nút nào; PDF2Go gửi tới www12.pdf2go.com (Hetzner, Nuremberg) kèm một yêu cầu đồng thời tới Microsoft Clarity; PDF24 gửi tới filetools14.pdf24.org (Hetzner, Nuremberg) dù có hiển thị thông báo « Secure ». Smallpdf không thể đo được bằng phương pháp này nên không nằm trong kết luận. VellumPDF, trong cùng phép thử, không phát ra bất kỳ yêu cầu mạng nào: việc xử lý được thực hiện trên thiết bị. Việc xóa tệp mà các dịch vụ này công bố diễn ra sau khi truyền dữ liệu, chứ không thay thế cho việc truyền đó.',
  },
  {
    path: '/alternatives',
    title: 'Lựa chọn thay thế iLovePDF, Smallpdf và Adobe — VellumPDF',
    description:
      'Cùng những thao tác — gộp, nén, chuyển đổi, ký — nhưng tệp của bạn không bao giờ rời khỏi thiết bị. So sánh trung thực với các bộ công cụ trực tuyến.',
    h1: 'Cùng công cụ. Một con đường khác cho tệp của bạn.',
    resume:
      'Trang này so sánh VellumPDF với các bộ công cụ PDF trực tuyến — iLovePDF, Smallpdf, Adobe Acrobat trực tuyến, PDF24. Khác biệt không nằm ở chất lượng mà ở kiến trúc: các dịch vụ này gửi tệp lên máy chủ của họ rồi xóa sau một thời hạn, trong khi VellumPDF xử lý ngay trong trình duyệt, trên thiết bị, không truyền dữ liệu. Hệ quả: không cần tài khoản, không hạn mức, không hình mờ, hoạt động được ngoại tuyến và có thể kiểm chứng đơn giản bằng cách ngắt kết nối mạng.',
  },
  {
    path: '/bourse',
    title: 'Hồ sơ xin học bổng bằng PDF: bôi đen, gộp, nộp — VellumPDF',
    description:
      'Một sao kê ngân hàng tiết lộ nhiều hơn số dư được yêu cầu. Bôi đen phần không cần thiết, gộp tài liệu của từng người vào một PDF, kịp thời hạn. Miễn phí.',
    h1: 'Xin học bổng, trước tiên phải trình sao kê ngân hàng.',
    resume:
      'Học bổng, trợ cấp nhà ở, trợ cấp của bang: biểu mẫu chỉ hỏi một số dư hay một dòng dữ liệu nhưng để chứng minh, lại yêu cầu cả sao kê ngân hàng đầy đủ, tờ khai thuế của cha mẹ, đôi khi cả bản án ly hôn. Tài liệu đến từ nhiều người, ở nhiều định dạng khác nhau, với thời hạn của bang không thể gia hạn. Cả ba tình huống này được giải quyết ngay trong trình duyệt, không cần tài khoản, không hạn mức — và không có gì rời khỏi thiết bị của bạn.',
  },
  {
    path: '/memoire',
    title: 'Luận văn tốt nghiệp dạng PDF/A: gộp, đánh số, chuyển đổi — VellumPDF',
    description:
      'Nội dung chính, phụ lục, bản cam kết đã ký: một tệp duy nhất, đánh số trang liên tục, mục lục chính xác và định dạng PDF/A mà thư viện yêu cầu. Miễn phí.',
    h1: 'Sáng mai phải nộp luận văn, trong một tệp PDF/A duy nhất.',
    resume:
      'Nội dung chính, các phụ lục, bản cam kết trung thực đã ký và giấy xác nhận thực tập đã quét: bốn tài liệu được soạn ở những thời điểm khác nhau, cần được gộp vào một tệp duy nhất trước khi nộp. Phòng đào tạo hay thư viện thường yêu cầu định dạng PDF/A để lưu trữ, đánh số trang liên tục và một mục lục khớp với số trang thực tế — ba yêu cầu mà một trình soạn thảo văn bản không tự giải quyết được. Tất cả diễn ra ngay tại đây, trong trình duyệt, không cần tài khoản và không gửi gì lên máy chủ.',
  },
  {
    path: '/logement',
    title: 'Hồ sơ thuê nhà bằng PDF, sẵn sàng gửi lại — VellumPDF',
    description:
      'Giấy tờ tùy thân chụp bị lệch, mười công ty bất động sản cần gửi, dung lượng tối đa cho mỗi email. Chỉnh thẳng, gộp lại, bôi đen phần thừa. Miễn phí.',
    h1: 'Hồ sơ thuê nhà chỉ chuẩn bị một lần nhưng gửi tới mười nơi.',
    resume:
      'Tại Thụy Sĩ, cùng một hồ sơ thuê nhà thường được gửi tới nhiều công ty bất động sản trong vài ngày: giấy tờ tùy thân, phiếu lương, giấy xác nhận không nợ thuế, đôi khi cả xác nhận từ chủ lao động. Những tài liệu này nhạy cảm, cần vừa trong một tệp PDF duy nhất dưới một dung lượng nhất định, và nên chuẩn bị một lần cho tất cả thay vì làm lại mỗi lần gửi. Ba tình huống cụ thể, giải quyết ngay trong trình duyệt — tài liệu của bạn không đi đâu cả.',
  },
  {
    path: '/candidature',
    title: 'Hồ sơ ứng tuyển bằng PDF: bị từ chối, cần gộp lại — VellumPDF',
    description:
      'Cổng nộp hồ sơ từ chối tệp của bạn? Nén, tách dưới giới hạn, gộp tài liệu vào một PDF duy nhất và bôi đen phần thừa. Miễn phí, không cần tài khoản.',
    h1: 'Cổng nộp hồ sơ từ chối bạn lúc 11 giờ 40 tối.',
    resume:
      'Hồ sơ ứng tuyển, học bổng, xét tuyển, xin thực tập hay xin nhà: ba kiểu từ chối lặp đi lặp lại trên các nền tảng nộp hồ sơ — tệp quá nặng, chỉ chấp nhận một PDF trong khi có nhiều tài liệu, hoặc yêu cầu che thông tin không cần thiết. VellumPDF giải quyết cả ba ngay trong trình duyệt, không cần tài khoản, không hạn mức: nén, tách dưới một giới hạn được đo thực tế chứ không ước tính, gộp theo đúng thứ tự yêu cầu, đánh số trang, bôi đen thực sự xóa văn bản khỏi tệp tạo ra và chuyển sang PDF/A khi việc nộp hồ sơ đòi hỏi. Chứng từ không rời khỏi thiết bị.',
  },
  {
    path: '/etudiants',
    title: 'PDF miễn phí cho sinh viên, không tài khoản, không hạn mức — VellumPDF',
    description:
      'Nén một bài tập nặng, một luận văn kèm phụ lục, làm cho một tài liệu quét có thể tìm kiếm được. Miễn phí, không đăng ký, không gì rời khỏi thiết bị.',
    h1: 'Nộp bài lúc nửa đêm không nên phụ thuộc vào một máy chủ.',
    resume:
      'VellumPDF tập hợp các công cụ PDF miễn phí, không tài khoản, không hạn mức hằng ngày và không hình mờ, được nghĩ ra cho những tình huống thực tế của sinh viên: một cổng nộp bài từ chối tệp quá nặng, phụ lục cần gộp lại đêm trước hạn nộp, một tài liệu quét mà chức năng tìm kiếm không hoạt động. Việc xử lý diễn ra ngay trong trình duyệt, đó là lý do không có giới hạn nào: không có máy chủ nào cần chi trả. Luận văn, tài liệu học tập và hợp đồng thực tập vẫn ở lại trên thiết bị của sinh viên.',
  },
  {
    path: '/ecoles',
    title: 'PDF cho trường học và giáo viên, không cần gửi tệp — VellumPDF',
    description:
      'Ẩn danh một bài kiểm tra, in hai trang trên một tờ, gộp hồ sơ của một học sinh. Không cần cài đặt gì: không dữ liệu học sinh nào rời khỏi máy.',
    h1: 'Bài kiểm tra của học sinh không cần rời khỏi trường.',
    resume:
      'VellumPDF mang công cụ PDF đến với một trường học mà không cần cài đặt gì trên máy tính: chỉ cần một trình duyệt cập nhật, kể cả trên những máy bị khóa quyền cài đặt. Tài liệu của học sinh — học bạ, giấy xác nhận, hồ sơ nhập học, bài kiểm tra — được xử lý cục bộ, loại bỏ việc truyền cho nhà cung cấp bên ngoài và do đó cả bên xử lý cần đưa vào sổ đăng ký hoạt động xử lý dữ liệu. Các công cụ đều miễn phí và không hạn mức; gói Cabinet bổ sung bản công bố bằng văn bản và bản cài đặt trên mạng nội bộ.',
  },
  {
    path: '/outils/lire',
    title: 'Mở tệp PDF miễn phí, không cần tải lên — VellumPDF',
    description:
      'Trình đọc PDF miễn phí mở tài liệu của bạn ngay trong trình duyệt: phóng to, xoay, tìm kiếm, in, mật khẩu. Không tệp nào được gửi lên máy chủ.',
    h1: 'Đọc một tệp PDF',
    resume:
      'VellumPDF mở tài liệu PDF trực tiếp trong trình duyệt, không cần cài đặt phần mềm hay tạo tài khoản: các trang hiển thị lần lượt, có ảnh thu nhỏ để điều hướng, phóng to, khớp theo chiều rộng hoặc cả trang, xoay khung hiển thị và tìm kiếm văn bản trong toàn bộ tài liệu. Các tệp được bảo vệ bằng mật khẩu mở ra khi nhập đúng mật khẩu, và tài liệu gốc có thể được in hoặc tải xuống nguyên trạng. Việc mở và hiển thị được tính toán bởi chính thiết bị của bạn: tệp không được tải lên, lưu lại hay truy cập bởi máy chủ.',
  },
  {
    path: '/outils/formulaire',
    title: 'Điền biểu mẫu PDF miễn phí, không cần gửi đi — VellumPDF',
    description:
      'Điền các trường của một biểu mẫu PDF ngay trong trình duyệt rồi khóa câu trả lời lại. Dữ liệu cá nhân của bạn không bao giờ rời khỏi thiết bị.',
    h1: 'Điền một biểu mẫu PDF',
    resume:
      'VellumPDF mở các trường của một biểu mẫu PDF — văn bản, ô chọn, nút radio, danh sách thả xuống — và cho phép bạn điền trực tiếp ngay trong trình duyệt. Một tùy chọn sau đó khóa các câu trả lời lại, để tài liệu đã gửi không thể bị chỉnh sửa thêm. Biểu mẫu hành chính, hợp đồng, bảng câu hỏi nhân sự: dữ liệu bạn nhập vẫn ở lại trên thiết bị, không máy chủ nào nhìn thấy nó đi qua.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Sửa văn bản trong PDF miễn phí, không cần gửi đi — VellumPDF',
    description:
      'Sửa văn bản đã có sẵn trong một PDF: nhấp vào đoạn cần sửa và viết lại. Văn bản cũ được xóa thật sự khỏi tệp. Miễn phí, ngay trong trình duyệt.',
    h1: 'Sửa văn bản trong một tệp PDF',
    resume:
      'VellumPDF cho phép sửa văn bản có sẵn trong một tài liệu PDF mà không cần cài đặt phần mềm. Mỗi đoạn được phát hiện sẽ trở nên có thể chỉnh sửa: bạn nhấp vào, viết lại, và văn bản gốc bị xóa khỏi tệp tạo ra thay vì chỉ bị che đi. Việc xử lý diễn ra hoàn toàn trong trình duyệt của bạn: tài liệu không bao giờ được truyền tới máy chủ.',
  },
  {
    path: '/outils/caviarder',
    title: 'Bôi đen văn bản trong PDF thực sự, miễn phí — VellumPDF',
    description:
      'Bôi đen văn bản trong PDF nghĩa là xóa văn bản khỏi tệp, không phải che bằng hình chữ nhật đen. VellumPDF làm điều đó ngay trong trình duyệt, không cần tài khoản.',
    h1: 'Bôi đen văn bản trong một tệp PDF',
    resume:
      'Bôi đen văn bản trong một PDF nghĩa là xóa hẳn một đoạn, chứ không phải che nó bằng một hình chữ nhật đen: đó là điều VellumPDF thực hiện, hoàn toàn trong trình duyệt. Trên bản xem trước của mỗi trang, bạn vẽ một hình chữ nhật lên vùng cần che và xác nhận: văn bản được chỉ định biến mất khỏi tệp tạo ra, điều mà chỉ cần sao chép và dán lên vùng đã tô đen là đủ để kiểm chứng. Một chế độ mặc định còn đề xuất phát hiện cùng lúc số IBAN, số AVS, email, số điện thoại hay ngày tháng cần che, kèm bước xem lại trước khi xác nhận. Một tài liệu được quét cũng được che theo cách tương tự; còn việc phát hiện tự động cần một lớp văn bản, có được nếu cần nhờ nhận dạng ký tự. Tệp không bao giờ rời khỏi thiết bị của bạn.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR cho PDF miễn phí, không cần gửi tệp — VellumPDF',
    description:
      'OCR cho PDF: nhận dạng văn bản giúp tài liệu có thể tìm kiếm và sao chép, hỗ trợ hơn một trăm ngôn ngữ, kể cả tiếng Hy Lạp, Kirin, Ả Rập và Trung.',
    h1: 'Nhận dạng văn bản (OCR)',
    resume:
      'Thực hiện OCR cho một tài liệu là trả lại cho nó lớp văn bản có thể tìm kiếm và sao chép: VellumPDF làm việc này từ một PDF đã quét hoặc đơn giản một tấm ảnh JPG hay PNG. Bộ máy nhận dạng chạy ngay trong trình duyệt, với tệp của bạn được lưu trữ trên chính tên miền của VellumPDF thay vì một dịch vụ trí tuệ nhân tạo bên ngoài, và tạo ra một PDF có thể tìm kiếm mà vẫn giữ nguyên bố cục gốc. Hơn một trăm ngôn ngữ được hỗ trợ: tiếng Pháp, Đức, Ý, Anh, Tây Ban Nha và Bồ Đào Nha được VellumPDF phục vụ sẵn, các ngôn ngữ khác (Ba Lan, Hy Lạp, Nga, Ả Rập, Trung, Nhật…) tải mô hình một lần duy nhất, ngay lần dùng đầu tiên, từ kho lưu trữ công khai của dự án Tesseract; lớp văn bản của PDF có thể tìm kiếm áp dụng cho mọi hệ chữ viết, và một tỷ lệ độ tin cậy đi kèm kết quả để cảnh báo một bản quét bị lệch hoặc chất lượng kém. Việc xử lý được thực hiện từng tài liệu một; tệp không rời khỏi thiết bị của bạn.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Mở khóa một PDF được bảo vệ, miễn phí — VellumPDF',
    description:
      'Xóa mật khẩu và các hạn chế của một PDF mà bạn có quyền truy cập hợp pháp. Xử lý cục bộ, không cần gửi tệp đi.',
    h1: 'Mở khóa một tệp PDF',
    resume:
      'Công cụ này xóa mã hóa và các hạn chế của một tài liệu PDF mà bạn biết mật khẩu hoặc là chủ sở hữu hợp pháp. Thao tác được thực hiện ngay trong trình duyệt, tệp không được truyền tới máy chủ.',
  },
  {
    path: '/outils/fusionner',
    title: 'Gộp PDF miễn phí, không cần gửi tệp — VellumPDF',
    description:
      'Gộp PDF, ảnh JPG hoặc PNG và tệp Word hay Excel thành một PDF duy nhất, theo thứ tự bạn chọn. Miễn phí, không giới hạn, không gì rời khỏi thiết bị.',
    h1: 'Gộp PDF',
    resume:
      'Gộp hay hợp nhất nhiều PDF thành một tài liệu duy nhất giúp tập hợp một hồ sơ ứng tuyển, các hóa đơn hay những bản quét rời rạc. Với VellumPDF, bạn tải các tệp lên, sắp xếp lại bằng mũi tên trong danh sách — hoặc để tự động sắp theo tên hay theo ngày — và nhận được một PDF duy nhất theo đúng thứ tự đó. Không có giới hạn dung lượng, không hàng chờ, không cần tạo tài khoản, vì việc ghép được tính toán bởi chính thiết bị của bạn thay vì một máy chủ từ xa. Tệp kết quả không giữ lại siêu dữ liệu hay dấu trang của các tài liệu gốc; hãy tạo lại nếu cần.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Chuyển đổi PDF sang PDF/A miễn phí, cục bộ — VellumPDF',
    description:
      'Chuyển đổi PDF/A-2B để lưu trữ lâu dài, với hai chế độ: đúng chuẩn (tiêu chuẩn ISO 19005-2 được kiểm chứng bằng veraPDF) hoặc trung thành, giữ nguyên văn bản.',
    h1: 'Chuyển đổi sang PDF/A',
    resume:
      'VellumPDF chuẩn bị một tài liệu để lưu trữ lâu dài theo định dạng PDF/A-2B, với lựa chọn giữa chế độ đúng chuẩn — các trang được raster hóa, tuân thủ ISO 19005-2 được kiểm chứng bằng veraPDF — hoặc chế độ trung thành, giữ nguyên văn bản mà không đảm bảo tuân thủ chuẩn. Việc chuyển đổi diễn ra trên thiết bị của bạn, không tệp nào được gửi lên máy chủ.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Gộp một hồ sơ thành PDF miễn phí, cục bộ — VellumPDF',
    description:
      'Gộp tài liệu của bạn thành một PDF duy nhất: trang bìa, mục lục, đánh số trang, dấu trang và dung lượng tối đa theo yêu cầu cổng nộp. Không gì rời khỏi thiết bị.',
    h1: 'Gộp một hồ sơ',
    resume:
      'VellumPDF gộp tài liệu của một hồ sơ ứng tuyển, xin học bổng hay xin nhà thành một tài liệu duy nhất: mỗi phần được chuyển thành PDF — PDF, ảnh chụp từ điện thoại, tệp Word, Excel hay PowerPoint — rồi xếp theo thứ tự đã chọn, sau một trang bìa và, từ hai phần trở lên, một mục lục ghi đúng số trang thực tế của từng phần. Các trang được đánh số, một dấu trang được đặt cho mỗi tài liệu, và tiêu đề được ghi vào siêu dữ liệu. Một cấu hình theo cổng nộp sau đó áp dụng giới hạn riêng: nếu tệp vượt quá dung lượng tối đa đã ghi nhận, VellumPDF sẽ nén theo từng mức và cho biết đã chọn mức nào; nếu thiếu một tài liệu bắt buộc, công cụ từ chối tạo tệp cho đến khi bạn yêu cầu rõ ràng. Mỗi yêu cầu của cổng nộp hiển thị đều ghi rõ địa chỉ trang đã đọc và ngày khảo sát. Tất cả diễn ra trong trình duyệt của bạn: không tài liệu nào được gửi lên máy chủ.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Tách đôi các trang PDF, miễn phí — VellumPDF',
    description:
      'Tách các trang đôi của một cuốn sách hay sổ tay đã quét thành các trang đơn. Trái/phải hoặc trên/dưới, văn bản còn nguyên vẹn, không gửi gì đi.',
    h1: 'Tách đôi các trang',
    resume:
      'Một cuốn sách hay sổ tay đã quét khi mở ra tạo thành một trang PDF chứa hai trang thật. VellumPDF cắt mỗi trang thành hai nửa, trái và phải hoặc trên và dưới, theo thứ tự đọc bạn chọn, và có thể chỉ cắt các trang nằm ngang để giữ nguyên một trang bìa quét riêng lẻ. Không hình ảnh nào bị tính toán lại: mỗi nửa giữ nguyên nội dung gốc, văn bản vẫn có thể chọn được và tệp không rời khỏi thiết bị của bạn.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Tối ưu PDF cho web (linear hóa), miễn phí — VellumPDF',
    description:
      'Linear hóa một PDF để trang đầu hiện ra trên trang web trước khi tải xong toàn bộ tệp. Không mất chất lượng, không gửi tệp đi.',
    h1: 'Tối ưu PDF cho web',
    resume:
      'Một PDF đăng trên trang web thường phải tải xong toàn bộ trước khi trang đầu tiên hiện ra. Việc linear hóa, còn gọi là « Fast Web View », sắp xếp lại tệp để trình xem hiển thị trang đầu tiên ngay từ những byte đầu. VellumPDF thực hiện việc này bằng qpdf, chạy ngay trong trình duyệt của bạn, và nén tệp mà không đụng đến nội dung, văn bản hay dấu trang.',
  },
  {
    path: '/outils/compresser',
    title: 'Nén PDF miễn phí, không cần gửi tệp — VellumPDF',
    description:
      'Nén một PDF để giảm dung lượng, theo mức chất lượng bạn chọn. Xử lý cục bộ và miễn phí: tệp của bạn không rời khỏi thiết bị.',
    h1: 'Nén một tệp PDF',
    resume:
      'Giảm dung lượng một PDF thường để gửi qua email hoặc đáp ứng giới hạn của một biểu mẫu trực tuyến. VellumPDF cung cấp bốn mức: « Khuyến nghị », mức mặc định, chỉ nén lại những hình ảnh quá nặng và giữ văn bản có thể chọn được; « Nhẹ » ghi lại tệp mà không mất dữ liệu; « Cân bằng » và « Tối đa » raster hóa mỗi trang thành ảnh JPEG, giúp giảm dung lượng nhiều hơn nhưng khiến văn bản không còn chọn được — hữu ích cho một bản quét, kém phù hợp cho một tài liệu văn bản. Khác với các công cụ trực tuyến thông thường, không tệp nào được gửi lên máy chủ: nén PDF miễn phí diễn ra hoàn toàn trong trình duyệt của bạn, không tài khoản, không giới hạn dung lượng áp đặt.',
  },
  {
    path: '/outils/diviser',
    title: 'Tách PDF miễn phí, theo khoảng trang — VellumPDF',
    description:
      'Tách một PDF theo khoảng trang, từng trang một, theo khối đều nhau hoặc theo trang lẻ và chẵn. Xử lý cục bộ, miễn phí và không giới hạn.',
    h1: 'Tách một tệp PDF',
    resume:
      'VellumPDF tách một tài liệu PDF thành nhiều tệp riêng biệt theo các khoảng trang bạn chỉ định, ví dụ trang 1 đến 3 vào một tệp và 4 đến 10 vào tệp khác. Mỗi khoảng tạo ra một PDF sạch, sẵn sàng tải xuống ngay. Việc tách được thực hiện trong trình duyệt của bạn, không truyền tài liệu tới máy chủ.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Trích trang từ một PDF miễn phí — VellumPDF',
    description:
      'Chọn các trang cần giữ lại trong một PDF dài và xuất chúng thành tài liệu mới. Xử lý hoàn toàn cục bộ: không tệp nào đi qua máy chủ.',
    h1: 'Trích trang từ một tệp PDF',
    resume:
      'Công cụ này cho phép chọn, trong một tài liệu PDF đôi khi rất dài, chỉ những trang cần thiết và xuất chúng thành một tệp mới. Việc chọn được thực hiện bằng cách chỉ định số trang trước khi xuất. Việc trích trang được tính toán bởi trình duyệt của bạn, không cần gửi trước tài liệu gốc.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Xóa trang khỏi một PDF miễn phí — VellumPDF',
    description:
      'Chọn các trang cần loại bỏ khỏi một PDF; các trang còn lại được giữ nguyên thứ tự. Xử lý cục bộ, miễn phí và không giới hạn, không truyền tệp đi.',
    h1: 'Xóa trang khỏi một tệp PDF',
    resume:
      'Công cụ này cho phép chỉ định các trang của một tài liệu PDF mà bạn muốn loại bỏ, dù là một trang duy nhất hay nhiều khoảng trang. Các trang còn lại giữ nguyên thứ tự gốc trong tệp tạo ra. Việc xóa được tính toán trong trình duyệt của bạn, không cần gửi trước tài liệu.',
  },
  {
    path: '/outils/organiser',
    title: 'Sắp xếp trang PDF miễn phí — VellumPDF',
    description:
      'Sắp xếp một PDF: đổi thứ tự hoặc xóa trang từ ảnh thu nhỏ rồi xuất tệp. Miễn phí, ngay trong trình duyệt, không cần gửi tệp đi.',
    h1: 'Sắp xếp trang của một tệp PDF',
    resume:
      'Sắp xếp một PDF, với VellumPDF, nghĩa là đổi thứ tự hoặc loại bỏ trang dựa trên ảnh thu nhỏ thay vì đoán mò theo số trang. Mỗi trang hiện ra dưới dạng xem trước; bạn kéo nó sang vị trí mới hoặc di chuyển bằng hai mũi tên, một nút xoay một phần tư vòng, một nút khác chèn trang trắng và nút cuối cùng loại bỏ trang, và một trang đã loại bỏ vẫn hiển thị mờ cho đến khi xuất tệp, nơi vẫn có thể khôi phục lại. Cách sắp xếp trực quan này giúp tránh phải đoán nội dung một trang chỉ dựa vào vị trí trong tài liệu. Chỉ riêng việc nhân bản một trang cần một công cụ khác. Việc sắp xếp lại được tính toán cục bộ, ngay trong trình duyệt của bạn, không truyền tệp và không cần tạo tài khoản.',
  },
  {
    path: '/outils/pivoter',
    title: 'Xoay trang PDF miễn phí — VellumPDF',
    description:
      'Chỉnh thẳng một bản quét bị lệch hoặc một trang ngược đầu: xoay toàn bộ tài liệu hoặc chỉ những trang đã chọn. Miễn phí, cục bộ, chỉ trong vài giây.',
    h1: 'Xoay một tệp PDF',
    resume:
      'Công cụ này xoay các trang của một PDF theo góc 90°, 180° hoặc 270°, cho toàn bộ tài liệu hoặc chỉ một số trang đã chọn — hữu ích sau một lần quét bị sai chiều. Việc xoay được áp dụng ngay lập tức trong trình duyệt và tệp tạo ra đã sẵn sàng để tải xuống. Không có gì được gửi lên máy chủ.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Đổi kích thước PDF miễn phí, về khổ A4 — VellumPDF',
    description:
      'Chuyển một PDF khổ A3 sang A4, hoặc đưa mọi trang về cùng một khổ giấy — từ A0 đến A6, Letter hoặc tùy chỉnh. Miễn phí, ngay trong trình duyệt.',
    h1: 'Đổi kích thước một tệp PDF',
    resume:
      'Đổi kích thước một PDF là co giãn mọi trang để chúng dùng chung một khổ giấy — từ A0 đến A6, Letter, một khổ tùy chỉnh hoặc một tỷ lệ riêng —, giúp ví dụ chuyển một PDF khổ A3 sang A4 trước khi in trên máy in văn phòng. Nội dung mỗi trang được co giãn theo cùng tỷ lệ rồi căn giữa với lề đều nhau, không bị kéo méo hay cắt xén; hướng dọc hoặc ngang mặc định theo từng trang, hoặc có thể áp đặt cho tất cả. Công cụ này đặc biệt hữu ích để đồng bộ một tài liệu có các trang không đồng nhất trước khi in. Toàn bộ tính toán diễn ra ngay trong trình duyệt của bạn, miễn phí và không truyền dữ liệu tới máy chủ.',
  },
  {
    path: '/outils/livret',
    title: 'Tạo tập sách nhỏ PDF miễn phí, trực tuyến — VellumPDF',
    description:
      'Xếp hai hoặc bốn trang của một PDF lên mỗi tờ giấy, để in một tài liệu tốn ít giấy hơn. Xử lý cục bộ, miễn phí và không giới hạn.',
    h1: 'Tạo một tập sách nhỏ',
    resume:
      'Công cụ này gộp hai hoặc bốn trang của một tài liệu PDF vào mỗi tờ giấy in, theo đúng thứ tự để đóng thành tập sách nhỏ. Số tờ giấy cần in giảm tương ứng. Việc dàn trang được tính toán trong trình duyệt của bạn, không gửi tài liệu lên máy chủ.',
  },
  {
    path: '/outils/poster',
    title: 'In PDF thành áp phích, miễn phí — VellumPDF',
    description:
      'Phóng to một trang PDF thành lưới các tờ A4, A3 hoặc Letter để in và dán lại, kèm phần chồng mép và dấu cắt. Cục bộ, miễn phí.',
    h1: 'In thành áp phích',
    resume:
      'VellumPDF phóng to một trang PDF và chia thành nhiều tờ A4, A3 hoặc Letter, được ghép lại sau khi in để tạo thành một áp phích khổ lớn — hữu ích khi không có máy in khổ lớn. Phần chồng mép có thể điều chỉnh giữa các tờ giúp việc dán dễ dàng hơn, và các dấu cắt tùy chọn cho biết nơi cắt và cách xếp từng tờ. Việc tính toán diễn ra ngay trong trình duyệt của bạn, không gửi tài liệu lên máy chủ.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Chuẩn bị PDF để in ấn chuyên nghiệp, miễn phí — VellumPDF',
    description:
      'Thêm phần cắt xén tràn lề, dấu cắt và dấu canh chỉnh vào một PDF trước khi gửi cho nhà in. TrimBox và BleedBox được điều chỉnh tự động. Cục bộ, miễn phí.',
    h1: 'Chuẩn bị cho nhà in',
    resume:
      'Công cụ này thêm vào một tài liệu PDF những yếu tố mà một nhà in chuyên nghiệp yêu cầu: phần tràn lề với độ rộng bạn chọn, dấu cắt ở mỗi góc trang và, nếu cần, dấu canh chỉnh cùng thanh màu tham chiếu. Vùng TrimBox và BleedBox của tệp được xác định tự động, cùng với MediaBox được mở rộng. Toàn bộ tính toán diễn ra ngay trong trình duyệt của bạn, không truyền tài liệu tới bất kỳ dịch vụ trực tuyến nào.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Chuyển PDF sang ảnh PNG hoặc JPG, miễn phí — VellumPDF',
    description:
      'Xuất mỗi trang của một PDF thành ảnh PNG hoặc JPG, theo mức chất lượng bạn chọn, gộp trong một tệp ZIP. Chuyển đổi cục bộ và miễn phí.',
    h1: 'PDF sang ảnh',
    resume:
      'VellumPDF chuyển mỗi trang của một PDF thành một tệp ảnh PNG hoặc JPG, với ba mức chất lượng tùy theo mục đích sử dụng, từ gửi nhanh đến in ấn. Kết quả được đóng gói trong một tệp ZIP sẵn sàng tải xuống. Việc chuyển đổi được thực hiện ngay trong trình duyệt của bạn, không qua dịch vụ chuyển đổi trực tuyến.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Trích xuất ảnh từ một PDF miễn phí — VellumPDF',
    description:
      'Lấy lại toàn bộ ảnh được nhúng trong một PDF, mỗi ảnh xuất thành tệp riêng trong một ZIP. Xử lý cục bộ, miễn phí và không giới hạn.',
    h1: 'Trích xuất ảnh từ một tệp PDF',
    resume:
      'Công cụ này duyệt qua một tài liệu PDF và lấy lại từng ảnh được nhúng trong đó, để xuất thành tệp riêng thay vì để nó nằm cố định trong tài liệu. Các ảnh trích xuất được gộp trong một tệp ZIP sẵn sàng tải xuống. Việc trích xuất diễn ra trong trình duyệt của bạn, không truyền PDF tới máy chủ.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Chuyển JPG và PNG sang PDF miễn phí — VellumPDF',
    description:
      'Gộp nhiều ảnh hoặc bản quét JPG và PNG thành một tài liệu PDF duy nhất, theo thứ tự bạn chọn. Miễn phí, không giới hạn, xử lý cục bộ.',
    h1: 'Ảnh sang PDF',
    resume:
      'Công cụ này gộp nhiều tệp ảnh, JPG hoặc PNG, thành một tài liệu PDF được sắp xếp gọn gàng — tiện lợi để gửi một loạt ảnh hay bản quét như một tệp duy nhất. Bạn kéo thả ảnh vào, chỉnh thứ tự và nhận được PDF. Tất cả diễn ra ngay trong trình duyệt của bạn, không truyền dữ liệu tới dịch vụ bên ngoài.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Trích văn bản từ PDF sang .txt, miễn phí — VellumPDF',
    description:
      'Lấy lại toàn bộ văn bản trong một PDF, theo từng trang, thành một tệp .txt có thể tái sử dụng. Trích xuất cục bộ, không gửi tài liệu lên mạng.',
    h1: 'PDF sang văn bản',
    resume:
      'VellumPDF trích văn bản từ một tài liệu PDF và xuất thành một tệp .txt, sắp xếp theo từng trang, để tái sử dụng trong một trình soạn thảo văn bản hay công cụ khác. Việc trích xuất dựa trên văn bản thực sự có trong tệp, không dùng đến dịch vụ trí tuệ nhân tạo bên ngoài. Việc xử lý diễn ra hoàn toàn trong trình duyệt của bạn.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Đếm từ PDF online miễn phí — VellumPDF',
    description:
      'Đếm số từ và ký tự (có hoặc không dấu cách) trong PDF, theo từng trang hoặc một khoảng trang. Miễn phí, không cần đăng ký, tệp không được tải lên đâu cả.',
    h1: 'Đếm từ trong PDF',
    resume:
      'VellumPDF đếm số từ trong PDF, số ký tự có và không có dấu cách cùng số trang, rồi ước tính thời gian đọc và thời gian nói. Kết quả hiển thị theo từng trang và có thể giới hạn trong một khoảng trang, để bỏ qua trang bìa hoặc danh mục tài liệu tham khảo của luận văn. Từ được đếm như trong trình soạn thảo văn bản, còn văn bản tiếng Trung, tiếng Nhật hoặc tiếng Thái được tách thành từ theo từ điển của trình duyệt. PDF được đọc ngay trong trình duyệt của bạn và không gửi đi đâu cả.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Chuyển PDF sang Markdown, miễn phí — VellumPDF',
    description:
      'Biến một PDF thành tệp Markdown có cấu trúc: các tiêu đề được suy ra từ cỡ chữ trong tài liệu. Xử lý cục bộ, miễn phí, không cần gửi tệp.',
    h1: 'PDF sang Markdown',
    resume:
      'VellumPDF phân tích định dạng của một PDF — cỡ chữ, thứ bậc hiển thị — để suy ra cấu trúc tiêu đề và tạo ra một tệp Markdown được sắp xếp gọn gàng, thay vì chỉ một khối văn bản đơn thuần. Kết quả có thể tái sử dụng ngay trong một trình soạn thảo tài liệu hay một công cụ tạo trang web tĩnh. Việc chuyển đổi diễn ra hoàn toàn trong trình duyệt của bạn.',
  },
  {
    path: '/outils/assistant',
    title: 'Tóm tắt PDF miễn phí, xử lý cục bộ — VellumPDF',
    description:
      'Tóm tắt một PDF, đặt câu hỏi cho nó hoặc dịch một đoạn: một mô hình ngôn ngữ nhỏ chạy ngay trên thiết bị của bạn, không gửi tài liệu đi.',
    h1: 'Trợ lý PDF cục bộ',
    resume:
      'VellumPDF tải về một lần duy nhất, ngay trong trình duyệt của bạn, một mô hình ngôn ngữ nhỏ rồi trả lời hoàn toàn trên thiết bị của bạn: tóm tắt, trả lời câu hỏi, trích ngày tháng và số liệu, dịch một đoạn văn bản. Tài liệu không bao giờ được gửi lên máy chủ; chỉ có mô hình, được thông báo dung lượng trước khi bạn nhấp tải về, là đến từ nơi khác. Chất lượng vẫn ở mức của một mô hình nhỏ, không thay thế được một luật sư.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Từ điện thoại sang máy tính: chuyển một PDF — VellumPDF',
    description:
      'Gửi một PDF hay một bản quét từ điện thoại sang máy tính bằng cách quét mã QR: tệp đi thẳng từ thiết bị này sang thiết bị kia, không qua máy chủ hay email.',
    h1: 'Từ điện thoại sang máy tính',
    resume:
      'VellumPDF hiển thị một mã QR trên một thiết bị; thiết bị còn lại quét mã bằng camera, và hai trình duyệt mở một kết nối trực tiếp (WebRTC) để truyền tệp theo cả hai chiều. Chỉ có hai tin nhắn kết nối nhỏ, được mã hóa bằng một khóa mà máy chủ của chúng tôi không bao giờ thấy, đi qua vellumpdf.ch. Mỗi tệp nhận được đều được kiểm tra bằng mã băm SHA-256. Nên dùng cùng một mạng Wi-Fi: một số mạng chặn các kết nối trực tiếp.',
  },
  {
    path: '/outils/editer',
    title: 'Chú thích PDF miễn phí, trực tuyến — VellumPDF',
    description:
      'Thêm văn bản, tô sáng một đoạn, vẽ tự do hoặc đóng dấu một hình ảnh lên PDF, ngay trong trình duyệt. Miễn phí, không cần cài đặt.',
    h1: 'Chú thích một tệp PDF',
    resume:
      'Công cụ này cho phép viết lên một PDF như dùng bút: thêm văn bản tại một vị trí chính xác, tô sáng một đoạn, vẽ tự do bằng tay hoặc đặt một hình ảnh như con dấu. Không cần cài đặt phần mềm nào, việc chú thích diễn ra ngay trên màn hình. Tài liệu đã chú thích được tạo ra trong trình duyệt của bạn, không qua máy chủ.',
  },
  {
    path: '/outils/filigrane',
    title: 'Thêm hình mờ vào PDF miễn phí — VellumPDF',
    description:
      'Thêm hình mờ văn bản hoặc hình ảnh lên các trang PDF: vị trí, lát gạch, kích thước, độ trong suốt, góc xoay, màu và phông chữ tùy chỉnh. Cục bộ, miễn phí.',
    h1: 'Thêm hình mờ',
    resume:
      'VellumPDF thêm một hình mờ dạng văn bản hoặc hình ảnh (một logo, một con dấu) lên toàn bộ trang của một tài liệu PDF hoặc chỉ những trang bạn chọn, với toàn quyền kiểm soát vị trí hoặc dạng lát gạch, kích thước, độ trong suốt, góc xoay, màu sắc, phông chữ và lớp hiển thị, phía trên hoặc phía dưới nội dung. Hữu ích để đánh dấu một bản nháp hay một tài liệu mật trước khi phổ biến. Hình mờ được chèn ngay trong trình duyệt của bạn, không gửi tài liệu đi.',
  },
  {
    path: '/outils/superposer',
    title: 'Chồng hai PDF miễn phí, trực tuyến — VellumPDF',
    description:
      'Áp một PDF thứ hai lên trên hoặc dưới mỗi trang của PDF đầu tiên: giấy tiêu đề, nền trang hoặc khung trang trí. Xử lý cục bộ, miễn phí.',
    h1: 'Chồng hai tệp PDF',
    resume:
      'Chồng hai PDF là áp tài liệu thứ hai lên mỗi trang của tài liệu đầu tiên, phía trên hoặc phía dưới tùy bạn chọn, để tái tạo hiệu ứng của một tờ giấy tiêu đề in sẵn, một nền trang hay một khung trang trí. Ở chế độ « lặp lại trang đầu », cùng một lớp được áp cho toàn bộ tài liệu, bất kể số trang; ở chế độ « từng trang một », lớp phủ đi theo từng trang tương ứng. Nền trang phù hợp hơn khi đặt phía dưới, còn một khung hay một ghi chú nên đặt phía trên để vẫn hiển thị rõ. Cả hai tệp PDF được xử lý hoàn toàn trong trình duyệt của bạn, miễn phí và không gửi lên máy chủ.',
  },
  {
    path: '/outils/numeroter',
    title: 'Đánh số trang PDF miễn phí — VellumPDF',
    description:
      'Thêm số trang vào một PDF: sáu vị trí, định dạng tùy chỉnh, phông chữ, màu sắc, lề và chế độ trang đối xứng. Miễn phí, cục bộ.',
    h1: 'Đánh số trang',
    resume:
      'Công cụ này thêm số trang vào một tài liệu PDF, với sáu vị trí ở trên hoặc dưới, định dạng tùy chỉnh, phông chữ, màu sắc, lề, trang bắt đầu và kết thúc có thể điều chỉnh, cùng chế độ trang đối xứng — như cách một nhà in chuyên nghiệp vẫn làm. Việc đánh số được tính toán và chèn trực tiếp ngay trong trình duyệt của bạn. Không tệp nào được gửi lên máy chủ.',
  },
  {
    path: '/outils/signer',
    title: 'Ký một PDF miễn phí, không cần in — VellumPDF',
    description:
      'Vẽ chữ ký của bạn bằng chuột hoặc ngón tay và đặt chính xác lên trang PDF, không cần in hay quét lại. Miễn phí, xử lý cục bộ.',
    h1: 'Ký một tệp PDF',
    resume:
      'Ký một PDF trực tuyến, với VellumPDF, không cần in cũng không cần quét: bạn vẽ chữ ký ngay trên màn hình, bằng chuột, ngón tay hoặc bút cảm ứng, rồi đặt nó chính xác lên trang. Chữ ký được chèn vào tệp trực tiếp trong trình duyệt, từng trang một, và tài liệu không bao giờ đi qua máy chủ bên ngoài. Nền màn hình nơi bạn vẽ không xuất hiện trong PDF cuối cùng: chỉ nét vẽ được giữ lại, với nền trong suốt. Chữ ký viết tay này không có giá trị của một chữ ký điện tử đủ điều kiện; để làm việc đó, hãy dùng « Ký bằng chứng chỉ số ».',
  },
  {
    path: '/outils/qr-facture',
    title: 'Hóa đơn QR Thụy Sĩ miễn phí, không gửi gì đi — VellumPDF',
    description:
      'Tạo một hóa đơn QR Thụy Sĩ hoặc thêm phần thanh toán vào hóa đơn PDF của bạn: IBAN, QR-IBAN, mã tham chiếu QR hoặc RF. Miễn phí và không gửi gì đi.',
    h1: 'Hóa đơn QR Thụy Sĩ',
    resume:
      'VellumPDF tạo phần thanh toán của một hóa đơn QR Thụy Sĩ, kèm biên nhận và mã QR, theo chuẩn Swiss Payment Standards: địa chỉ có cấu trúc, IBAN hoặc QR-IBAN đã kiểm tra, mã tham chiếu QR 27 chữ số hoặc mã tham chiếu chủ nợ « RF » tính từ số hóa đơn của bạn, và số tiền tùy chọn bằng CHF hoặc EUR. Phần này được thêm vào hóa đơn PDF của bạn hoặc tạo thành một trang riêng. Dữ liệu ngân hàng của bạn không rời khỏi thiết bị.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Tạo hóa đơn Thụy Sĩ có QR-bill miễn phí — VellumPDF',
    description:
      'Tạo hóa đơn Thụy Sĩ trực tuyến: các khoản mục, VAT 8.1 %, tổng tiền và phần thanh toán QR-bill ở cuối trang. Miễn phí, không cần đăng ký, không tải tệp lên.',
    h1: 'Tạo hóa đơn Thụy Sĩ có QR-bill',
    resume:
      'VellumPDF tạo một hóa đơn Thụy Sĩ hoàn chỉnh dưới dạng PDF: thông tin của bạn ở đầu trang, địa chỉ khách hàng nằm trong ô cửa sổ của phong bì C5, bảng các khoản mục, VAT tính theo từng mức thuế suất (8.1 %, 3.8 %, 2.6 % hoặc 0 %), tổng làm tròn đến 5 centime nếu bạn muốn, và phần thanh toán QR-bill ở cuối trang cuối cùng, tuân thủ Swiss Payment Standards. Tham chiếu được tạo từ số hóa đơn. Hóa đơn có thể được lập bằng tiếng Anh, tiếng Pháp, tiếng Đức hoặc tiếng Ý, và mọi phép tính đều được thực hiện ngay trong trình duyệt của bạn.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Tạo biểu mẫu PDF có thể điền, miễn phí — VellumPDF',
    description:
      'Biến một PDF thành biểu mẫu có thể điền: văn bản, ô chọn, danh sách, ngày tháng, chữ ký. Tự động phát hiện trường, không gửi tệp đi.',
    h1: 'Tạo một biểu mẫu PDF',
    resume:
      'VellumPDF biến một PDF, hay một trang trắng, thành một biểu mẫu điền ngay trên màn hình: trường văn bản một hoặc nhiều dòng, ô chọn, nút chọn một, danh sách thả xuống, trường ngày tháng và khu vực chữ ký. Một nút tự động tìm ra các chuỗi gạch dưới hay dấu chấm, các đường kẻ, ô nhỏ và khung trống của một biểu mẫu để in, rồi đặt tên cho mỗi trường theo nhãn của nó. Mỗi trường có thể được tùy chỉnh: tên, bắt buộc hay không, gợi ý, giá trị mặc định, cỡ chữ, số ký tự tối đa, một ký tự trên mỗi ô. Kết quả là một biểu mẫu PDF chuẩn, điền được trong Acrobat Reader, bản xem trước của macOS hay các trình duyệt; tài liệu không bao giờ rời khỏi thiết bị.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Sửa siêu dữ liệu của một PDF miễn phí — VellumPDF',
    description:
      'Xem, sửa hoặc xóa tiêu đề, tác giả, chủ đề, từ khóa và siêu dữ liệu XMP của một PDF trước khi chia sẻ. Cục bộ, miễn phí.',
    h1: 'Siêu dữ liệu của một tệp PDF',
    resume:
      'Công cụ này hiển thị siêu dữ liệu của một tài liệu PDF — tiêu đề, tác giả, chủ đề, từ khóa — và cho phép sửa hoặc xóa trước khi chia sẻ tệp, ví dụ để xóa tên một tác giả hay một phần mềm còn sót lại do sơ suất. Việc chỉnh sửa diễn ra trong trình duyệt của bạn, không truyền tài liệu cho bên thứ ba.',
  },
  {
    path: '/outils/proteger',
    title: 'Bảo vệ một PDF bằng mật khẩu, miễn phí — VellumPDF',
    description:
      'Mã hóa một PDF bằng AES-256 với một mật khẩu và, nếu cần, hạn chế việc in, sao chép hay chỉnh sửa. Xử lý cục bộ, không gửi tệp đi.',
    h1: 'Bảo vệ một tệp PDF',
    resume:
      'VellumPDF mã hóa một tài liệu PDF bằng mật khẩu, theo chuẩn AES-256, và hiển thị theo thời gian thực độ mạnh của mật khẩu bạn đang nhập. Sau khi được bảo vệ, tệp không thể mở lại nếu không có mật khẩu đó. Việc mã hóa được tính toán trong trình duyệt của bạn: cả tài liệu lẫn mật khẩu đều không được truyền tới máy chủ.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Làm sạch một PDF miễn phí, không cần gửi đi — VellumPDF',
    description:
      'Xóa mã JavaScript nhúng, các hành động tự động khi mở tệp và các hành động gắn với liên kết trong PDF. Xử lý cục bộ, miễn phí, không gửi tệp.',
    h1: 'Làm sạch một tệp PDF',
    resume:
      'VellumPDF kiểm tra một tài liệu PDF và xóa mã JavaScript nhúng, các hành động được lập trình để chạy khi mở tệp và các hành động gắn với liên kết có thể nhấp — những cơ chế đôi khi bị lợi dụng cho mục đích xấu. Nội dung hiển thị của tài liệu không bị thay đổi, chỉ những phần tử chủ động này bị loại bỏ. Việc phân tích và làm sạch diễn ra trực tiếp trong trình duyệt của bạn.',
  },
  {
    path: '/outils/comparer',
    title: 'So sánh hai PDF miễn phí, trực tuyến — VellumPDF',
    description:
      'Tải lên hai phiên bản của cùng một tài liệu và xem những gì đã thay đổi, từng từ một ở chế độ văn bản hoặc từng ảnh một ở chế độ hình ảnh.',
    h1: 'So sánh hai tệp PDF',
    resume:
      'Công cụ này so sánh hai phiên bản của một tài liệu PDF và chỉ ra những gì đã được thêm, sửa hay xóa, với hai chế độ đọc: so sánh từng từ cho văn bản, so sánh từng ảnh cho bố cục. Các khác biệt được tô sáng trực tiếp trên trang. Cả hai tệp được xử lý ngay trong trình duyệt của bạn, không gửi lên máy chủ.',
  },
  {
    path: '/outils/lot',
    title: 'Xử lý nhiều PDF miễn phí, theo lô — VellumPDF',
    description:
      'Áp cùng một hình mờ, phép xoay hay mức nén cho cả một lô PDF và tải kết quả về trong một tệp duy nhất. Xử lý cục bộ.',
    h1: 'Xử lý theo lô',
    resume:
      'VellumPDF áp cùng một thao tác — hình mờ, xoay hay nén — cho nhiều tài liệu PDF cùng lúc, giúp tránh phải lặp lại thao tác cho từng tệp. Kết quả được đóng gói trong một tệp nén duy nhất, sẵn sàng tải xuống. Dù xử lý hàng chục tệp, việc xử lý vẫn diễn ra cục bộ, ngay trong trình duyệt của bạn.',
  },
  {
    path: '/outils/chaine',
    title: 'Tạo chuỗi xử lý PDF, miễn phí — VellumPDF',
    description:
      'Xây dựng một quy trình gồm nhiều bước (chỉnh thẳng, nén, đánh số, PDF/A…) rồi áp dụng cho hàng chục tệp. Quy trình được lưu lại, có thể xuất ra. Xử lý cục bộ.',
    h1: 'Chuỗi xử lý',
    resume:
      'VellumPDF cho phép xây dựng một quy trình, một danh sách các bước được sắp xếp theo thứ tự và chọn từ các thao tác của ứng dụng, rồi áp dụng cho nhiều tài liệu PDF cùng lúc, thay vì chỉ một thao tác đơn lẻ như trong xử lý theo lô. Quy trình được lưu ngay trong trình duyệt, có thể đổi tên, xuất thành một tệp văn bản nhỏ có thể chia sẻ và nhập lại ở nơi khác. Mỗi tệp gặp lỗi được ghi rõ tên kèm bước bị lỗi, không bao giờ bị trộn lẫn với những tệp thành công. Việc xử lý, dù với hàng trăm tệp, vẫn diễn ra cục bộ, ngay trong trình duyệt của bạn.',
  },
  {
    path: '/outils/rogner',
    title: 'Cắt lề một PDF miễn phí — VellumPDF',
    description:
      'Cắt lề của một PDF trên toàn bộ các trang, với bản xem trước trực tiếp trước khi xuất tệp. Miễn phí, không giới hạn, ngay trong trình duyệt.',
    h1: 'Cắt lề một tệp PDF',
    resume:
      'Công cụ này cắt lề của một tài liệu PDF trên toàn bộ các trang, với bản xem trước trực tiếp cho thấy kết quả trước khi xác nhận — tiện lợi để loại bỏ viền quét thừa hoặc chỉnh lại bố cục. Việc cắt được tính toán trong trình duyệt của bạn. Không tệp nào được gửi lên máy chủ trong suốt quá trình.',
  },
  {
    path: '/outils/aplatir',
    title: 'Làm phẳng một PDF trực tuyến, miễn phí và không gửi tệp — VellumPDF',
    description:
      'Làm phẳng một PDF hợp nhất biểu mẫu và chú thích vào trang: không thể chỉnh sửa gì thêm và mọi thứ hiển thị giống nhau ở mọi nơi. Miễn phí, ngay trong trình duyệt.',
    h1: 'Làm phẳng một tệp PDF',
    resume:
      'Làm phẳng một PDF hợp nhất các trường biểu mẫu đã điền và các chú thích vào nội dung mỗi trang, tạo ra một tài liệu cố định mà không gì có thể bị thay đổi, bỏ chọn hay di chuyển do sơ suất — công dụng quen thuộc của việc làm phẳng một PDF trước khi lưu trữ một biểu mẫu đã hoàn tất. Thao tác được áp dụng một lần cho toàn bộ tệp và diễn ra hoàn toàn trong trình duyệt của bạn, không gửi lên máy chủ; một PDF được bảo vệ bằng mật khẩu cần được mở khóa trước. Làm phẳng một PDF không giống với việc bảo vệ nó: sao chép văn bản và in vẫn có thể thực hiện được. Kết quả không thể đảo ngược, hãy giữ bản gốc nếu biểu mẫu vẫn cần được chỉnh sửa sau này.',
  },
  {
    path: '/outils/reparer',
    title: 'Sửa một PDF bị hỏng, miễn phí, trực tuyến — VellumPDF',
    description:
      'Dựng lại cấu trúc bên trong của một PDF bị hỏng — bảng tham chiếu được tạo lại — để tệp có thể mở lại được. Xử lý cục bộ, miễn phí.',
    h1: 'Sửa một tệp PDF',
    resume:
      'VellumPDF phân tích một PDF không mở được nữa hoặc báo lỗi và dựng lại bảng tham chiếu nội bộ của nó để tạo ra một tệp hợp lệ trở lại. Nội dung có thể khôi phục — văn bản và hình ảnh — được giữ nguyên trong phạm vi có thể trong quá trình xử lý. Việc sửa chữa diễn ra hoàn toàn trong trình duyệt của bạn, không gửi tài liệu bị hỏng lên máy chủ.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Nâng cao chất lượng PDF quét, làm rõ chữ — VellumPDF',
    description:
      'Làm cho bản quét mờ hoặc ảnh chụp tài liệu dễ đọc: xóa bóng, nền trắng, chữ sắc nét hơn, trang thẳng. Miễn phí, không gửi tệp đi.',
    h1: 'Nâng cao chất lượng PDF quét',
    resume:
      'Một trang chụp trong bóng tối, một bản quét mờ hay một bản photocopy nhạt sẽ dễ đọc trở lại, và bạn thấy kết quả trước khi tạo tệp. Công cụ ước tính màu giấy theo từng vùng và đưa mỗi vùng về màu trắng, trong khi cách chỉnh tương phản thông thường lại làm phần tối đen thêm. Ảnh và mảng màu in trên trang được giữ lại. Việc xử lý diễn ra hoàn toàn trong trình duyệt của bạn, không trang nào được gửi lên máy chủ.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Xóa các trang trắng khỏi một PDF, miễn phí — VellumPDF',
    description:
      'Phát hiện các trang trống của một PDF đã quét và xóa chúng cùng lúc. Độ nhạy có thể điều chỉnh để bỏ qua nhiễu của máy quét. Miễn phí và cục bộ.',
    h1: 'Xóa các trang trắng',
    resume:
      'VellumPDF kiểm tra từng trang của một PDF đã quét, đo tỷ lệ diện tích thực sự có mực bỏ qua một dải ở mép — nơi bộ nạp giấy thường để lại bóng hoặc viền tối — rồi hiển thị các trang trống đã được đánh dấu sẵn trên lưới ảnh thu nhỏ. Một mức độ nhạy cho phép dịch chuyển ranh giới giữa « trang trắng » và « trang gần như trống », và mỗi ô chọn có thể sửa lại bằng tay trước khi xuất tệp. Các trang được giữ lại được sao chép nguyên trạng, không raster hóa hay nén lại: văn bản, chất lượng và dung lượng gốc vẫn nguyên vẹn. Tất cả được tính toán bởi trình duyệt của bạn, không trang nào được gửi lên máy chủ.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Phát hiện trang trùng lặp trong một PDF, miễn phí — VellumPDF',
    description:
      'Tìm các trang bị quét hai lần trong một PDF và chỉ giữ lại một bản. So sánh cả hình ảnh lẫn văn bản, độ dung sai có thể điều chỉnh. Miễn phí, không gửi tệp.',
    h1: 'Phát hiện trang trùng lặp',
    resume:
      'VellumPDF tính toán một dấu vân hình ảnh cho mỗi trang — một chữ ký 64-bit suy ra từ các tần số thấp của ảnh, không bị ảnh hưởng bởi nhiễu máy quét hay lệch vài milimét — rồi nhóm các trang có dấu vân trùng khớp. Khi tài liệu có lớp văn bản, lớp này cũng được so sánh, giúp tránh nhầm hai bản của cùng một biểu mẫu được điền khác nhau. Các nhóm được hiển thị cạnh nhau: bản xuất hiện đầu tiên được giữ lại, các bản sau được đề xuất xóa và vẫn có thể bỏ chọn. Tệp tạo ra giữ nguyên các trang gốc mà không nén lại, và việc phân tích diễn ra hoàn toàn trong trình duyệt của bạn.',
  },
  {
    path: '/outils/redresser',
    title: 'Chỉnh thẳng một PDF đã quét, miễn phí — VellumPDF',
    description:
      'Chỉnh thẳng các trang quét bị lệch hoặc ngược đầu: góc xoay được phát hiện từng trang, sửa chỉ bằng một cú nhấp. Miễn phí, cục bộ, không mất chất lượng.',
    h1: 'Chỉnh thẳng hướng các bản quét',
    resume:
      'VellumPDF xác định chiều đọc của mỗi trang trong một bản quét: sự phân bố các dòng văn bản trước tiên cho biết trang đang nằm ngang hay dựng đứng; để phân biệt chiều đúng với chiều ngược, bộ nhận dạng văn bản đọc một dải trên trang theo cả hai chiều và chọn kết quả chắc chắn hơn. Góc xoay được đề xuất hiện trên mỗi ảnh thu nhỏ, đã áp dụng sẵn trong bản xem trước, và một cú nhấp sẽ xoay thêm một phần tư vòng. Việc chỉnh sửa được ghi vào PDF như một chỉ dẫn hiển thị: không có gì bị raster hóa, không mất chất lượng và thao tác vẫn có thể đảo ngược. Một trang không có văn bản — ảnh, minh họa, trang trắng — không có dòng nào để đo và giữ nguyên không đổi. Bộ máy nhận dạng do chính VellumPDF cung cấp và chạy trên thiết bị của bạn: tài liệu không bao giờ được truyền đi.',
  },
  {
    path: '/outils/scanner',
    title: 'Quét thành PDF miễn phí bằng điện thoại — VellumPDF',
    description:
      'Chụp các trang của bạn bằng camera điện thoại và nhận được một PDF nhiều trang, không cần ứng dụng, không gửi tệp lên máy chủ.',
    h1: 'Quét bằng camera',
    resume:
      'VellumPDF biến camera điện thoại hay máy tính của bạn thành một máy quét: mỗi trang được chụp sẽ thêm vào một danh sách mà bạn có thể sắp xếp lại hay chỉnh sửa trước khi tạo PDF. Một tùy chọn tự động làm sạch nền và tương phản của ảnh, giống như một máy quét thật. Nếu không có camera, việc nhập trực tiếp một ảnh có sẵn có thể thay thế. Không hình ảnh nào rời khỏi thiết bị của bạn: toàn bộ xử lý diễn ra ngay trong trình duyệt.',
  },
  {
    path: '/outils/rechercher',
    title: 'Tìm một từ trong nhiều PDF, miễn phí — VellumPDF',
    description:
      'Lập chỉ mục một thư mục PDF ngay trong trình duyệt và tìm một tên, một số liệu hay một ngày trong tất cả tệp cùng lúc. Không gì được gửi đi, miễn phí.',
    h1: 'Tìm kiếm trong nhiều PDF',
    resume:
      'VellumPDF đọc văn bản của từng trang trong một thư mục PDF được tải lên trình duyệt và sắp xếp thành một chỉ mục IndexedDB, chỉ tồn tại trên thiết bị đó. Một lượt tìm kiếm bỏ qua chữ hoa và dấu sẽ tìm ra một tên, một số liệu hay một ngày trong tất cả tài liệu cùng lúc, kèm một đoạn trích được tô sáng cho mỗi trang. Chỉ mục chỉ chứa văn bản: bản thân các tệp không bao giờ được sao chép, càng không được gửi lên máy chủ, và một nút xóa toàn bộ chỉ mục bất cứ khi nào bạn muốn. Một trang không có văn bản — một bản quét chưa nhận dạng — được đếm và đánh dấu thay vì bị bỏ qua trong im lặng.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Chuyển PDF sang Word miễn phí, không cần gửi tệp — VellumPDF',
    description:
      'Chuyển một PDF sang Word có thể chỉnh sửa: tiêu đề, đoạn văn, chữ đậm và nghiêng được suy ra từ văn bản. Chuyển đổi cục bộ và miễn phí, không gửi tệp đi.',
    h1: 'PDF sang Word',
    resume:
      'VellumPDF chuyển một tài liệu PDF thành một tệp Word (.docx) có thể chỉnh sửa trực tiếp trong Word, LibreOffice hay Pages. Công cụ lấy lại văn bản của tài liệu và suy ra từ đó một cấu trúc — các cấp tiêu đề được phát hiện qua cỡ chữ, đoạn văn được dựng lại, chữ đậm và nghiêng được giữ nguyên — và ngăn mỗi trang PDF bằng một dấu ngắt trang. Đây là việc xuất nội dung chứ không phải sao chép bố cục: cột, bảng, hình ảnh và vị trí chính xác không được tái tạo lại. Việc chuyển đổi được tính toán bởi trình duyệt của bạn, tệp không được gửi đi cũng không được lưu lại.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Chuyển PDF sang Excel miễn phí, cục bộ — VellumPDF',
    description:
      'Trích các bảng biểu từ một PDF sang tệp Excel (.xlsx) hoặc CSV, một trang tính cho mỗi trang, dấu phân cách tùy chọn. Phát hiện cục bộ và miễn phí, không gửi tệp.',
    h1: 'PDF sang Excel',
    resume:
      'VellumPDF xác định các bảng biểu trong một tài liệu PDF dựa trên vị trí văn bản trên trang — các khoảng trắng lặp lại từ dòng này sang dòng khác vẽ nên các cột — và tái tạo chúng thành một sổ làm việc Excel (.xlsx), một trang tính cho mỗi trang, hoặc một tệp CSV với dấu phân cách phù hợp với Excel. Các giá trị viết theo kiểu Thụy Sĩ, như 1’234.50, được nhận dạng là số; các giá trị mơ hồ được giữ nguyên dạng văn bản thay vì bị chuyển đổi sai. Bản xem trước hiển thị các dòng đã phát hiện trước khi tải xuống, và một tài liệu không có lưới đều có thể được xuất theo từng dòng. Tất cả được tính toán trên thiết bị của bạn.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF sang PowerPoint miễn phí, không gửi gì đi — VellumPDF',
    description:
      'Chuyển một PDF sang PowerPoint (.pptx): mỗi trang thành một slide trung thực, kèm văn bản trong phần ghi chú. Miễn phí và không gửi tệp đi.',
    h1: 'PDF sang PowerPoint',
    resume:
      'VellumPDF biến mỗi trang đã chọn của một PDF thành một slide PowerPoint theo đúng khổ trang, dưới dạng ảnh sắc nét: phông chữ, biểu đồ và bố cục giữ nguyên. Văn bản không thể chỉnh sửa trên slide, nhưng được sao chép vào phần ghi chú của người thuyết trình, nơi vẫn đọc và tìm kiếm được. Tất cả được tính toán trong trình duyệt của bạn, không qua máy chủ.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Chuyển Word hoặc Excel sang PDF miễn phí — VellumPDF',
    description:
      'Biến các tệp .docx, .xlsx và .pptx của bạn thành PDF với văn bản có thể chọn được, ngay trong trình duyệt. Miễn phí, không tài khoản, không gửi tài liệu đi.',
    h1: 'Office sang PDF',
    resume:
      'VellumPDF chuyển một tài liệu Word (.docx), một sổ làm việc Excel (.xlsx) hay một bài trình bày PowerPoint (.pptx) sang PDF mà không qua máy chủ. Tệp được đọc đúng như đã soạn — đoạn văn, tiêu đề, chữ đậm và nghiêng, danh sách, bảng biểu, hình ảnh, trang tính, slide — rồi dựng lại thành một PDF với văn bản thật sự: có thể chọn, tìm kiếm được và nhẹ, chứ không phải ảnh chụp màn hình các trang. Bố cục được dựng lại chứ không sao chép: một lá thư, một báo cáo, một trang tính hay một bài trình bày đơn giản sẽ ra kết quả trung thực, một mẫu phức tạp có thể bị lệch. Đầu trang và chân trang xuất hiện trên mỗi trang, kèm số trang; các chú thích được gộp ở cuối; những gì không giữ được — biểu đồ, hình nổi — được liệt kê sau khi chuyển đổi thay vì bị bỏ qua âm thầm. Các định dạng cũ .doc, .xls và .ppt không tương thích: cần lưu lại ở định dạng hiện tại trước. Nhiều tệp có thể được chuyển đổi cùng lúc và nhận lại trong một ZIP. Định dạng OpenDocument của LibreOffice (.odt, .ods, .odp), Markdown và văn bản thuần cũng được hỗ trợ.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Chuyển ODT sang PDF miễn phí (LibreOffice) — VellumPDF',
    description:
      'Chuyển các tệp .odt, .ods và .odp sang PDF với văn bản có thể chọn, đầu trang, chân trang và dấu trang đầy đủ. Miễn phí, không gửi gì đi.',
    h1: 'ODT sang PDF',
    resume:
      'VellumPDF chuyển một văn bản (.odt), một trang tính (.ods) hay một bài trình bày (.odp) ở định dạng OpenDocument, dùng bởi LibreOffice, OpenOffice và Collabora, sang PDF, không cần cài đặt phần mềm hay gửi tệp đi. Kiểu định dạng, tiêu đề, danh sách đánh số, bảng biểu, hình ảnh và liên kết được đọc từ tài liệu và dựng lại thành một PDF với văn bản thật sự, có thể chọn và tìm kiếm. Đầu trang và chân trang, kèm số trang, được giữ nguyên; chú thích cuối trang được gộp ở cuối; các tiêu đề trở thành dấu trang. Biểu đồ, công thức và hình vẽ không được giữ lại: những gì thiếu sẽ được liệt kê sau khi chuyển đổi.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Chuyển Markdown sang PDF miễn phí — VellumPDF',
    description:
      'Chuyển một tệp .md hay Markdown dán vào thành PDF: tiêu đề thành dấu trang, bảng biểu, mã lệnh, danh sách công việc, liên kết có thể nhấp. Không gửi gì đi.',
    h1: 'Markdown sang PDF',
    resume:
      'VellumPDF dàn trang thành PDF một tệp Markdown (.md), hoặc một đoạn văn bản dán vào, ngay trong trình duyệt. Cú pháp kiểu GitHub được hiểu đầy đủ: tiêu đề, danh sách và danh sách công việc, bảng biểu canh chỉnh, trích dẫn, khối mã bằng phông chữ đều nét, văn bản gạch ngang, liên kết có thể nhấp. Bạn chọn khổ giấy (A4, Letter, A5), hướng trang, lề, phông chữ (Helvetica, Times, Courier), cỡ chữ và cách đánh số trang; các tiêu đề trở thành dấu trang của PDF. Ảnh được trích dẫn qua đường dẫn sẽ được đưa vào nếu bạn thả kèm cùng tệp; ảnh trực tuyến không được tải về.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Làm sạch văn bản ChatGPT hoặc AI miễn phí — VellumPDF',
    description:
      'Loại bỏ ký tự vô hình, Markdown còn sót, mã utm và câu của chatbot khỏi văn bản AI. Mỗi chỉnh sửa đều hoàn tác được. Miễn phí, không tải lên.',
    h1: 'Làm sạch văn bản AI',
    resume:
      'VellumPDF làm sạch văn bản sao chép từ ChatGPT, Claude, Gemini hoặc Copilot ngay trong trình duyệt. Công cụ loại bỏ ký tự vô hình (khoảng trắng có độ rộng bằng không, dấu gạch nối mềm, dấu hướng viết), thay các khoảng trắng đặc biệt đặt sai chỗ cùng chữ cái Kirin hoặc Hy Lạp lọt vào từ Latin, xóa phần Markdown còn sót (#, **, dấu đầu dòng), các tham chiếu nguồn bị lạc như 【4:0†source】 hoặc [1], tham số theo dõi như utm_source=chatgpt.com, nhãn nguồn được sao chép cùng câu trả lời, cũng như câu mở đầu và câu kết thúc của chatbot. Mỗi chỉnh sửa đều được liệt kê và hoàn tác bằng một cú nhấp. Các cách diễn đạt thường gặp ở AI được tô sáng như gợi ý, không kèm điểm số: không hiển thị phần trăm «do AI viết», vì những công cụ phát hiện như vậy sai quá thường xuyên.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Chuyển EPUB sang PDF miễn phí — VellumPDF',
    description:
      'Chuyển một sách điện tử EPUB thành PDF phân trang: chương sách, hình ảnh, mục lục thành dấu trang. Miễn phí, không gửi cuốn sách đi.',
    h1: 'EPUB sang PDF',
    resume:
      'VellumPDF chuyển một sách điện tử ở định dạng EPUB thành một PDF phân trang, ngay trong trình duyệt. Các chương được giữ đúng thứ tự đọc, kèm tiêu đề, đoạn văn, danh sách, bảng biểu, hình ảnh và liên kết; mục lục của sách trở thành mục lục có thể nhấp trong PDF. Bạn chọn khổ giấy (A5 mặc định, như một cuốn sách bỏ túi, hoặc A4 và Letter), hướng trang, lề, phông chữ (Times, Helvetica, Courier), cỡ chữ và cách đánh số trang. Bố cục riêng của nhà xuất bản không được giữ lại, và một cuốn sách được bảo vệ bằng DRM không thể chuyển đổi. Tệp không rời khỏi thiết bị của bạn.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Chuyển RTF sang PDF miễn phí — VellumPDF',
    description:
      'Chuyển một tài liệu RTF từ WordPad, TextEdit hay Word thành PDF với văn bản thật sự: định dạng, bảng biểu, hình ảnh. Miễn phí, không gửi tệp.',
    h1: 'RTF sang PDF',
    resume:
      'VellumPDF chuyển một tài liệu ở định dạng RTF (Rich Text Format), dùng bởi WordPad, TextEdit và nhiều phần mềm quản lý, thành PDF, không cần cài đặt phần mềm hay gửi tệp đi. Tài liệu được đọc đúng như đã soạn — phông chữ, đậm, nghiêng, gạch chân, màu sắc, canh lề, thụt lề, danh sách, bảng biểu đơn giản, hình ảnh và liên kết — rồi dựng lại thành một PDF với văn bản thật sự, có thể chọn và tìm kiếm. Bố cục được dựng lại: một lá thư hay một ghi chú sẽ ra kết quả trung thực, một bố cục phức tạp có thể bị lệch. Nhiều tệp có thể được chuyển đổi cùng lúc.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Đánh số Bates miễn phí cho PDF của bạn — VellumPDF',
    description:
      'Đóng dấu số Bates liên tục (tiền tố + bộ đếm) lên một hoặc nhiều PDF, phục vụ việc nộp tài liệu. Xử lý cục bộ, miễn phí, không gửi tệp.',
    h1: 'Đánh số Bates',
    resume:
      'VellumPDF gắn một mã Bates liên tục — tiền tố, bộ đếm với số chữ số cố định, hậu tố tùy chọn — lên mỗi trang của một hoặc nhiều PDF, theo thứ tự bạn sắp xếp tài liệu. Bộ đếm tiếp tục liên tục từ tệp này sang tệp khác, đúng như yêu cầu khi nộp tài liệu tại một văn phòng luật, và bản xem trước hiển thị số đầu và số cuối của mỗi tệp trước khi xác nhận. Việc đánh số được tính toán trực tiếp trong trình duyệt của bạn: tài liệu của bạn, đôi khi mang tính bảo mật, không bao giờ đi qua máy chủ.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Tách một PDF theo dung lượng (MB), miễn phí — VellumPDF',
    description:
      'Tách một PDF thành nhiều phần dưới một dung lượng tối đa (5, 10, 20, 25 MB), để vượt qua giới hạn của tệp đính kèm. Xử lý cục bộ.',
    h1: 'Tách một PDF theo dung lượng',
    resume:
      'VellumPDF tách một PDF nặng thành nhiều tệp, mỗi tệp dưới dung lượng tối đa bạn chọn, tính bằng MB — 10 MB theo mặc định, giới hạn phổ biến nhất cho tệp đính kèm email. Mỗi phần được đo trên tệp thực sự xuất ra, không phải ước tính, và được đóng gói trong một tệp ZIP kèm số trang và dung lượng của từng phần. Một trang đơn lẻ quá nặng để nằm vừa dưới giới hạn sẽ tạo thành phần riêng của nó và được đánh dấu. Việc tách được tính toán trong trình duyệt của bạn, tài liệu không rời khỏi thiết bị của bạn.',
  },
  {
    path: '/outils/signets',
    title: 'Dấu trang PDF miễn phí: mục lục có thể nhấp — VellumPDF',
    description:
      'Đọc, đổi tên và sắp xếp lại dấu trang của một PDF, hoặc tạo mục lục từ đầu. Miễn phí, ngay trong trình duyệt, không gửi gì đi.',
    h1: 'Dấu trang và mục lục của một tệp PDF',
    resume:
      'VellumPDF mở mục lục của một tài liệu PDF và cho phép chỉnh sửa: mỗi dấu trang có thể được đổi tên, trỏ tới trang khác, thụt vào một cấp, di chuyển hoặc xóa. Một tài liệu không có mục lục sẽ bắt đầu từ một danh sách trống, nơi bạn thêm các mục riêng để tạo thành một dàn ý có thể nhấp — tiện lợi cho một báo cáo, một luận văn hay một hợp đồng dài hàng chục trang. Tệp lưu lại vẫn giữ nguyên văn bản, hình ảnh và phông chữ: chỉ cây dấu trang được viết lại. Cả việc đọc lẫn ghi đều diễn ra trên thiết bị của bạn, tài liệu không bao giờ được truyền tới máy chủ.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Tạo mục lục PDF miễn phí — VellumPDF',
    description:
      'VellumPDF phát hiện tiêu đề của một PDF qua cỡ chữ và cách đánh số, đề xuất một cấu trúc có thể chỉnh sửa và ghi thành dấu trang cùng trang mục lục in.',
    h1: 'Tạo một mục lục',
    resume:
      'VellumPDF phân tích lớp văn bản của một PDF để phát hiện tiêu đề: cỡ chữ lớn hơn phần thân văn bản, chữ đậm, cách đánh số (« 1. », « 1.2 », « Điều 3 »), vị trí ở đầu trang. Từ đó hình thành một cấu trúc hai hoặc ba cấp, có thể chỉnh sửa hoàn toàn — đổi tên, đổi cấp, xóa, thêm một mục — trước khi được ghi vào tài liệu dưới dạng dấu trang có thể nhấp. Một tùy chọn còn thêm, ở đầu tệp, một trang mục lục in kèm mỗi tiêu đề và số trang, được dịch chuyển theo các trang được chèn thêm. Việc phân tích và ghi lại diễn ra hoàn toàn trong trình duyệt của bạn.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Quản lý tệp đính kèm của một PDF, miễn phí — VellumPDF',
    description:
      'Liệt kê, trích xuất, thêm hoặc xóa các tệp được nhúng trong một PDF (tên, dung lượng, loại, mô tả). Xử lý hoàn toàn cục bộ, không gửi đi.',
    h1: 'Tệp đính kèm của PDF',
    resume:
      'VellumPDF đọc cơ chế đính kèm của một PDF (cơ chế mà hóa đơn điện tử hay hồ sơ pháp lý thường dùng để nhúng tệp đính kèm) và lập danh sách: tên, dung lượng, loại và mô tả của từng tệp. Mỗi tài liệu được trích xuất riêng lẻ hoặc tất cả cùng lúc trong một ZIP; tệp mới, thuộc bất kỳ loại nào, được thêm vào chỉ bằng cách thả vào, và một tệp đính kèm có sẵn được xóa chỉ bằng một cú nhấp. Không có gì được gửi lên máy chủ: cả việc đọc lẫn ghi PDF đều diễn ra trên thiết bị của bạn.',
  },
  {
    path: '/outils/inspecter',
    title: 'Kiểm tra PDF trước khi gửi, miễn phí — VellumPDF',
    description:
      'Bôi đen sai cách, phiên bản trước đó, siêu dữ liệu, liên kết theo dõi, dấu vết AI, script: một báo cáo trước khi gửi PDF. Không có gì rời khỏi thiết bị.',
    h1: 'Kiểm tra trước khi gửi',
    resume:
      'Trước khi bạn gửi một PDF, VellumPDF cho biết trong một báo cáo duy nhất tài liệu tiết lộ điều gì mà tác giả không hay biết, mà không thay đổi bất cứ điều gì: văn bản vẫn đọc được dưới một hình chữ nhật đen, các phiên bản trước đó do việc lưu tăng dần giữ lại cùng văn bản chúng chứa, siêu dữ liệu (tác giả, phần mềm, ngày tháng), liên kết mang trình theo dõi (tham số chiến dịch, mã nhấp chuột, liên kết bị bộ lọc email viết lại), dấu vết kỹ thuật của một trợ lý AI, JavaScript và các hành động tự động, văn bản vô hình hoặc nằm ngoài trang, tệp đính kèm, trường biểu mẫu, lớp tùy chọn, chú thích cùng tác giả của chúng, và mã hóa. Không có điểm số «do AI viết» nào được tính. Mỗi điểm dẫn tới công cụ VellumPDF giúp khắc phục, và báo cáo được tải xuống dưới dạng PDF kèm dấu vân tay SHA-256 của tệp đã kiểm tra. Việc kiểm tra diễn ra hoàn toàn trong trình duyệt của bạn: tài liệu không bao giờ được tải lên.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Kiểm tra khả năng tiếp cận của một PDF, miễn phí — VellumPDF',
    description:
      'Báo cáo từng điểm một: tiêu đề, ngôn ngữ, văn bản thật hay bản quét, gắn thẻ, văn bản thay thế, độ tương phản, hạn chế. Không gì bị thay đổi hay gửi đi.',
    h1: 'Kiểm tra khả năng tiếp cận',
    resume:
      'VellumPDF đọc một PDF và cho biết một người khiếm thị sẽ nhận được gì từ nó: tài liệu có tiêu đề và yêu cầu hiển thị tiêu đề đó không, có khai báo ngôn ngữ không, có chứa văn bản thật hay chỉ là ảnh của một bản quét, có được gắn thẻ cho trình đọc màn hình không, ảnh có văn bản thay thế không, tiêu đề có được phân cấp không, trường biểu mẫu có mô tả không, độ tương phản có đạt tỷ lệ 4,5:1 theo yêu cầu của WCAG 2.1 không và các hạn chế có cho phép trích xuất văn bản vì mục đích tiếp cận không. Mỗi điểm màu đỏ dẫn tới công cụ của VellumPDF giúp khắc phục khi có sẵn; báo cáo kết thúc bằng danh sách những gì không được kiểm tra và được tải xuống dưới dạng tệp văn bản. Việc phân tích diễn ra hoàn toàn trong trình duyệt của bạn: tài liệu không bao giờ được truyền tới máy chủ.',
  },
  {
    path: '/outils/inventaire',
    title: 'Kiểm kê PDF miễn phí, xuất CSV và Excel — VellumPDF',
    description:
      'Tải lên nhiều PDF và nhận một bảng tổng hợp (số trang, dung lượng, khổ giấy, tác giả, mã hóa, văn bản, tệp đính kèm), xuất được sang CSV hoặc Excel. Cục bộ.',
    h1: 'Kiểm kê PDF',
    resume:
      'VellumPDF phân tích nhiều PDF cùng lúc và trích ra một bảng: số trang, dung lượng, khổ trang, tiêu đề, tác giả, ngày tạo, sự hiện diện của mã hóa, sự hiện diện của lớp văn bản và số tệp đính kèm. Bảng này được xuất sang CSV hoặc một sổ làm việc Excel, tiện lợi để sắp xếp một lô tài liệu nhận được hay lưu trữ. Mỗi tệp được đọc trực tiếp bởi trình duyệt của bạn, không truyền tới máy chủ.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Chuyển một PDF sang thang xám, miễn phí — VellumPDF',
    description:
      'Chuyển một PDF có màu sang thang xám để in rẻ hơn: độ phân giải tùy chọn, xem trước trước/sau. Xử lý cục bộ, không gửi đi.',
    h1: 'Chuyển một PDF sang thang xám',
    resume:
      'VellumPDF loại bỏ màu sắc của một tài liệu PDF bằng cách tính độ sáng cảm nhận của từng điểm ảnh, phương pháp giữ nguyên độ tương phản gốc — một logo xanh lá và nền xanh dương sẽ không bị trở thành cùng một mức xám. Có ba độ phân giải, từ 150 dpi để đọc trên màn hình đến 300 dpi cho in ấn chuyên nghiệp, kèm bản xem trước trước/sau của trang đầu tiên. Tài liệu tạo ra được cấu thành từ hình ảnh: văn bản không còn chọn được, và việc nhận dạng ký tự cho phép làm cho nó tìm kiếm được trở lại. Việc chuyển đổi được tính toán bởi trình duyệt của bạn, không gửi tệp lên máy chủ.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Xóa hình mờ khỏi một PDF, miễn phí — VellumPDF',
    description:
      'Loại bỏ một hình mờ được chồng lên một PDF — con dấu, chữ « BẢN NHÁP », khối lặp lại — mà không gửi gì đi. Miễn phí và cục bộ.',
    h1: 'Xóa hình mờ khỏi một tệp PDF',
    resume:
      'Xóa hình mờ khỏi một PDF, với VellumPDF, là xác định những gì được chồng lên tài liệu — con dấu, lớp mang tên « Bản nháp » hay « Hình mờ », khối lặp lại giống hệt nhau trên gần như mọi trang — rồi loại bỏ nó khỏi luồng nội dung. Mỗi phần tử được phát hiện hiện ra kèm văn bản và các trang bị ảnh hưởng: bạn đánh dấu những gì cần xóa, và một bản xem trước trước/sau xác nhận kết quả trước khi tải xuống. Một hình mờ đã bị hòa vào ảnh của một tài liệu quét thì không thể tách rời hay xóa được nữa. Việc phân tích được tính toán trong trình duyệt của bạn, không gửi lên máy chủ, dành cho các tài liệu mà bạn có quyền sử dụng.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Ký bằng chứng chỉ số, miễn phí — VellumPDF',
    description:
      'Ký PDF bằng chứng chỉ của bạn (.p12/.pfx): chữ ký PAdES được tính trong trình duyệt. Chữ ký điện tử nâng cao, không phải chữ ký đủ điều kiện ZertES/eIDAS.',
    h1: 'Ký bằng chứng chỉ số',
    resume:
      'Công cụ này ký một PDF bằng chứng chỉ do chính bạn cung cấp — một tệp .p12 hay .pfx được bảo vệ bằng mật khẩu — được xử lý hoàn toàn trong trình duyệt của bạn nhờ WebCrypto; khóa riêng và mật khẩu không bao giờ rời khỏi trang và bị xóa khỏi bộ nhớ ngay sau khi chữ ký được áp dụng. Kết quả là một chữ ký mã hóa thực sự theo chuẩn PAdES-B-B, một CMS/SignedData tách biệt tính bằng SHA-256 được tích hợp vào PDF, kèm hình thức hiển thị tùy chọn trên trang bạn chọn (tên, ngày, lý do, địa điểm). Một dấu thời gian RFC 3161 (PAdES-B-T) có sẵn như một tùy chọn, tắt theo mặc định: khi đó chỉ một bản tóm tắt 32 byte của chữ ký được gửi tới một cơ quan cấp dấu thời gian, chuyển tiếp qua vellumpdf.ch — không bao giờ là chính tài liệu. Với chứng chỉ riêng của bạn, kết quả là một chữ ký điện tử nâng cao, chứ không phải chữ ký đủ điều kiện theo luật Thụy Sĩ về chữ ký điện tử (ZertES) hay quy định châu Âu eIDAS: một chữ ký đủ điều kiện đòi hỏi một chứng chỉ đủ điều kiện được lưu trên một thiết bị an toàn — thẻ chip, HSM hay một nhà cung cấp dịch vụ tin cậy đủ điều kiện như Swisscom, SwissSign hay QuoVadis — điều mà một trình duyệt không thể tạo ra từ một tệp .p12. Công cụ này phù hợp cho tài liệu nội bộ, thư từ hay hợp đồng không đòi hỏi hình thức pháp lý đặc biệt, không dành cho các văn bản chịu yêu cầu hình thức viết theo luật Thụy Sĩ.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Kiểm tra chữ ký của một PDF, miễn phí — VellumPDF',
    description:
      'VellumPDF đọc từng chữ ký trong một PDF: người ký, ngày tháng, thuật toán, tính toàn vẹn của nội dung đã ký — không xác thực chuỗi chứng chỉ. Cục bộ.',
    h1: 'Kiểm tra một chữ ký',
    resume:
      'VellumPDF xác định từng trường chữ ký trong một PDF và trình bày chi tiết cho mỗi trường: tên và tổ chức của người ký được đọc từ chứng chỉ, cơ quan cấp chứng chỉ, thời hạn hiệu lực của chứng chỉ, thời điểm ký được ghi trong tài liệu và, nếu có, dấu thời gian RFC 3161 kèm tên cơ quan cấp dấu thời gian, cùng thuật toán băm được sử dụng. Công cụ kiểm tra xem chữ ký mã hóa có thực sự khớp với khoảng byte đã ký hay không — nghĩa là tài liệu có còn nguyên vẹn đối với chữ ký đó hay không — và cho biết liệu có byte nào được thêm vào sau khoảng đó, dấu hiệu cho thấy tài liệu đã bị thay đổi sau khi ký thông qua cập nhật gia tăng, mà không bao giờ khẳng định là giả mạo. Loại chữ ký được nêu rõ: PAdES hoặc định dạng cũ PKCS#7. Giới hạn được nêu rõ: một trình duyệt không có kho lưu trữ các cơ quan tin cậy, vì vậy chuỗi chứng chỉ không thể được xác thực với danh sách các cơ quan được công nhận — công cụ khi đó cho biết chuỗi chứng chỉ không thể xác minh được, chứ không bao giờ khẳng định là không hợp lệ. Toàn bộ tính toán diễn ra trên thiết bị của bạn, không gửi tài liệu đi.',
  },
  {
    path: '/rectangle-noir',
    title: 'Hình chữ nhật đen không che giấu được gì — VellumPDF',
    description:
      'Mở một PDF đã bôi đen bằng hình chữ nhật đen: VellumPDF cho thấy ngay trong trình duyệt văn bản vẫn đọc được bên dưới. Miễn phí, không tài khoản, không gửi gì đi.',
    h1: 'Hình chữ nhật đen không che giấu được gì.',
    resume:
      'Một hình chữ nhật đen đặt lên một cái tên, một ghi chú hay một số liệu không xóa văn bản khỏi tệp: đó chỉ là một hình vẽ được thêm lên trên, thực hiện sau văn bản, và văn bản đó vẫn có thể chọn và sao chép được bên dưới. Trang này minh chứng điều đó ngay trên tài liệu của chính bạn: nó phát hiện các vùng tối, kiểm tra khi hiển thị rằng chúng thực sự mờ đục rồi cho thấy văn bản vẫn còn ẩn bên dưới. Việc phân tích được tính toán bởi trình duyệt, không gửi lên máy chủ, và kết quả dẫn tới công cụ bôi đen thực sự xóa lớp văn bản.',
  },
]
