/* ==========================================================================
   IELTS CORE: 42-Module Zero-Scroll 5-Step Causal Deck + SVG Diagrams
   Target: Working adults (Band 4.5-5.0 -> 6.0+) on iPhone 13 (390x844 pt)
   Pedagogy: Cause-and-effect everyday Vietnamese, zero rote memorization,
   zero math jargon, zero gamification, auto Error-Log on wrong quiz answer.
   ========================================================================== */

window.IELTS_DECK_42 = (function () {
  'use strict';

  const SVGS = {
    tenses3: `<svg viewBox="0 0 340 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ chọn thì theo trục thời gian">
      <line x1="16" y1="48" x2="324" y2="48" stroke="#CBD5E1" stroke-width="2"/>
      <rect x="14" y="16" width="96" height="64" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="62" y="39" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">ĐÃ QUA (2000-20)</text>
      <text x="62" y="57" text-anchor="middle" fill="#64748B" font-size="11">Quá khứ đơn</text>
      <text x="62" y="72" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">rose / fell</text>
      <rect x="122" y="16" width="96" height="64" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="170" y="39" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">KHÔNG NĂM / MỞ BÀI</text>
      <text x="170" y="57" text-anchor="middle" fill="#64748B" font-size="11">Hiện tại đơn</text>
      <text x="170" y="72" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">shows / stands at</text>
      <rect x="230" y="16" width="96" height="64" rx="6" fill="#FFFFFF" stroke="#C83E37" stroke-width="1.5"/>
      <text x="278" y="39" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">TƯƠNG LAI (2035)</text>
      <text x="278" y="57" text-anchor="middle" fill="#64748B" font-size="11">Dự báo bị động</text>
      <text x="278" y="72" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">is projected to</text>
    </svg>`,

    slopes4: `<svg viewBox="0 0 340 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ 4 cấp độ dốc biểu đồ">
      <line x1="16" y1="102" x2="324" y2="102" stroke="#E2E8F0" stroke-width="1.5"/>
      <path d="M26 96 L56 22" stroke="#C83E37" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="56" cy="22" r="3.5" fill="#C83E37"/>
      <text x="42" y="15" text-anchor="middle" fill="#C83E37" font-size="10.5" font-weight="700">rocket (không adv)</text>
      <path d="M104 96 L146 38" stroke="#1E3A5F" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="146" cy="38" r="3.5" fill="#1E3A5F"/>
      <text x="128" y="30" text-anchor="middle" fill="#1E3A5F" font-size="10.5" font-weight="700">rose sharply</text>
      <path d="M182 96 L236 62" stroke="#1E3A5F" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="236" cy="62" r="3.5" fill="#1E3A5F"/>
      <text x="212" y="53" text-anchor="middle" fill="#1E3A5F" font-size="10.5" font-weight="700">rose steadily</text>
      <path d="M262 84 L320 80" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="320" cy="80" r="3.5" fill="#64748B"/>
      <text x="292" y="71" text-anchor="middle" fill="#64748B" font-size="10.5" font-weight="700">remained steady</text>
      <text x="42" y="115" text-anchor="middle" fill="#64748B" font-size="10">Dựng đứng</text>
      <text x="128" y="115" text-anchor="middle" fill="#64748B" font-size="10">Dốc gắt</text>
      <text x="212" y="115" text-anchor="middle" fill="#64748B" font-size="10">Đều đặn</text>
      <text x="292" y="115" text-anchor="middle" fill="#64748B" font-size="10">Đi ngang</text>
    </svg>`,

    mapsSplit: `<svg viewBox="0 0 340 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ chia không gian bản đồ Bắc Nam và in vs to">
      <rect x="16" y="14" width="196" height="84" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <line x1="16" y1="56" x2="212" y2="56" stroke="#C83E37" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="114" y="34" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">BODY 1: NỬA BẮC (in the north)</text>
      <text x="114" y="48" text-anchor="middle" fill="#64748B" font-size="10">Nằm BÊN TRONG ranh giới thị trấn</text>
      <text x="114" y="76" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">BODY 2: NỬA NAM (in the south)</text>
      <text x="114" y="90" text-anchor="middle" fill="#64748B" font-size="10">Quét gọn từng nửa, không nhảy cóc</text>
      <rect x="228" y="28" width="96" height="56" rx="6" fill="#FFFFFF" stroke="#C83E37" stroke-width="1.5"/>
      <text x="276" y="51" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">to the east of</text>
      <text x="276" y="67" text-anchor="middle" fill="#64748B" font-size="10">Tách rời bên ngoài</text>
    </svg>`,

    processFlow: `<svg viewBox="0 0 340 94" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Luồng quy trình tuyến tính bị động">
      <rect x="10" y="20" width="96" height="54" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="58" y="42" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">1. Sơ chế</text>
      <text x="58" y="59" text-anchor="middle" fill="#64748B" font-size="10.5">are sorted</text>
      <path d="M108 47 L122 47" stroke="#C83E37" stroke-width="2"/>
      <rect x="122" y="20" width="96" height="54" rx="6" fill="#FFFFFF" stroke="#C83E37" stroke-width="1.5"/>
      <text x="170" y="42" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">Once + has been V3</text>
      <text x="170" y="59" text-anchor="middle" fill="#64748B" font-size="10.5">after which + is V3</text>
      <path d="M218 47 L232 47" stroke="#C83E37" stroke-width="2"/>
      <rect x="234" y="20" width="96" height="54" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="282" y="42" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">2. Thành phẩm</text>
      <text x="282" y="59" text-anchor="middle" fill="#64748B" font-size="10.5">is packaged</text>
    </svg>`,

    peeChain: `<svg viewBox="0 0 340 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Chuỗi lập luận nhân quả P-E-E + Result">
      <rect x="8" y="18" width="74" height="52" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="45" y="40" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">1. Point</text>
      <text x="45" y="56" text-anchor="middle" fill="#64748B" font-size="10">Luận điểm</text>
      <rect x="92" y="18" width="74" height="52" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="129" y="40" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">2. Explain</text>
      <text x="129" y="56" text-anchor="middle" fill="#64748B" font-size="10">Cơ chế vì sao</text>
      <rect x="176" y="18" width="74" height="52" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="213" y="40" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">3. Example</text>
      <text x="213" y="56" text-anchor="middle" fill="#64748B" font-size="10">Thực tế gần</text>
      <rect x="260" y="18" width="72" height="52" rx="6" fill="#FFFFFF" stroke="#C83E37" stroke-width="1.5"/>
      <text x="296" y="40" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">4. Result</text>
      <text x="296" y="56" text-anchor="middle" fill="#64748B" font-size="10">Chốt về đề</text>
    </svg>`,

    outweighBars: `<svg viewBox="0 0 340 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tỷ lệ độ sâu Body 1 và Body 2 dạng Outweigh">
      <rect x="14" y="16" width="136" height="24" rx="4" fill="#F8FAFC" stroke="#64748B" stroke-width="1.5"/>
      <text x="22" y="32" fill="#1E3A5F" font-size="11" font-weight="700">Body 1: Mặt yếu (~80 từ)</text>
      <text x="160" y="32" fill="#64748B" font-size="10.5">Admittedly, 1 hạn chế</text>
      <rect x="14" y="50" width="218" height="26" rx="4" fill="#FFFFFF" stroke="#C83E37" stroke-width="1.8"/>
      <text x="22" y="67" fill="#C83E37" font-size="11" font-weight="700">Body 2: Mặt mạnh hơn (~115 từ)</text>
      <text x="240" y="67" fill="#1E3A5F" font-size="10.5" font-weight="700">Áp đảo rõ</text>
    </svg>`,

    tfngLogic: `<svg viewBox="0 0 340 94" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ phân biệt FALSE và NOT GIVEN">
      <rect x="10" y="16" width="100" height="62" rx="6" fill="#FFFFFF" stroke="#1E3A5F" stroke-width="1.5"/>
      <text x="60" y="38" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">TRUE / YES</text>
      <text x="60" y="56" text-anchor="middle" fill="#64748B" font-size="10">Khớp ý bằng từ</text>
      <text x="60" y="69" text-anchor="middle" fill="#64748B" font-size="10">paraphrase khác</text>
      <rect x="120" y="16" width="100" height="62" rx="6" fill="#FFFFFF" stroke="#C83E37" stroke-width="1.5"/>
      <text x="170" y="38" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">FALSE / NO</text>
      <text x="170" y="56" text-anchor="middle" fill="#64748B" font-size="10">Có bằng chứng</text>
      <text x="170" y="69" text-anchor="middle" fill="#C83E37" font-size="10" font-weight="700">NGƯỢC trực tiếp</text>
      <rect x="230" y="16" width="100" height="62" rx="6" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
      <text x="280" y="38" text-anchor="middle" fill="#1E3A5F" font-size="11" font-weight="700">NOT GIVEN</text>
      <text x="280" y="56" text-anchor="middle" fill="#64748B" font-size="10">Không đủ dữ kiện</text>
      <text x="280" y="69" text-anchor="middle" fill="#64748B" font-size="10">để bác hay nhận</text>
    </svg>`,

    narrativeArc: `<svg viewBox="0 0 340 98" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Đường cong kể chuyện 4 chặng Part 2">
      <path d="M24 74 C80 72, 130 56, 196 24 C236 24, 274 52, 316 62" stroke="#C83E37" stroke-width="2.5" fill="none"/>
      <circle cx="28" cy="74" r="4" fill="#1E3A5F"/>
      <text x="36" y="90" text-anchor="middle" fill="#1E3A5F" font-size="10.5" font-weight="700">1. Setting (20s)</text>
      <circle cx="112" cy="58" r="4" fill="#1E3A5F"/>
      <text x="114" y="76" text-anchor="middle" fill="#1E3A5F" font-size="10.5" font-weight="700">2. Build-up (35s)</text>
      <circle cx="196" cy="24" r="4.5" fill="#C83E37"/>
      <text x="196" y="15" text-anchor="middle" fill="#C83E37" font-size="11" font-weight="700">3. Climax (40s)</text>
      <circle cx="312" cy="61" r="4" fill="#1E3A5F"/>
      <text x="292" y="82" text-anchor="middle" fill="#1E3A5F" font-size="10.5" font-weight="700">4. Reflection (25s)</text>
    </svg>`
  };

  const DECKS = [
    // ==================== TRỤ CỘT 0: BÀI 1 - 15 ====================
    {
      num: 1, id: 'g-tenses', alias: 'grammar-chart-tenses', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'THÌ TRONG TASK 1', title: 'Bài 1. Thì trong biểu đồ Task 1',
      sub: 'Chọn đúng thì trong 3 giây để không rớt GRA xuống Band 5.',
      step1: {
        headline: 'Sai thì 1 chỗ là trượt tay, nhưng lúc quá khứ lúc hiện tại cả bài là lỗi hệ thống -> khóa GRA Band 5.',
        points: [
          'Câu Mở bài luôn ở Hiện tại đơn (illustrates / compares) vì biểu đồ đang nằm ngay trước mặt người đọc.',
          'Số liệu năm đã qua (1990-2010) bắt buộc chia Quá khứ đơn vì sự việc đã khép lại hoàn toàn.'
        ]
      },
      step2: {
        svg: SVGS.tenses3,
        rows: [
          ['rise -> rose', 'fall -> fell (đừng nhầm felt)', 'overtake -> overtook (vượt mặt)'],
          ['grow -> grew', 'build -> was built (bị động)', 'project -> is projected to']
        ],
        note: 'rise và fall là tự bản thân số liệu tăng/giảm -> tuyệt đối không ghép was/were phía trước.'
      },
      step3: {
        wrong: 'In 2015, car sales were rose sharply, and the chart showed three countries.',
        right: 'The chart shows three countries. In 2015, car sales rose sharply.',
        why: 'Sales tự tăng chứ không ai "tác động làm nó được tăng", nên viết were rose là thừa bị động. Còn câu giới thiệu biểu đồ phải dùng shows.'
      },
      step4: {
        b50: 'The graph showed power use from 2000 to 2030. In 2030, solar will goes up to 50%.',
        b65: 'The graph **illustrates** electricity consumption from 2000 to 2030. By 2030, solar output **is projected to climb** to 50%.',
        why: 'Tách bạch rõ câu giới thiệu (illustrates) và năm tương lai chưa xảy ra (is projected to climb).'
      },
      step5: {
        q: 'Đề biểu đồ có khung thời gian 2005 - 2035. Cách chia thì nào hợp lý nhất?',
        opts: [
          'Chia quá khứ đơn cho cả bài để đồng nhất.',
          'Mở bài hiện tại đơn; mốc 2005-nay quá khứ đơn; mốc tới 2035 dùng is projected to.',
          'Dùng will cho toàn bộ các câu có con số.'
        ],
        ans: 1, errCode: 'W-T',
        okWhy: 'Chuẩn xác: mỗi mốc thời gian phản ánh đúng bản chất sự thật đã qua hay dự đoán chưa xảy ra.',
        errWhy: 'Năm 2035 chưa xảy ra nên không dùng quá khứ; năm 2005 đã qua nên không dùng will.'
      }
    },
    {
      num: 2, id: 'g4', alias: 'grammar-comparison', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'SO SÁNH SỐ LIỆU', title: 'Bài 2. Cấu trúc so sánh số liệu',
      sub: 'Thoát lỗi liệt kê từng con số rời rạc khiến TA bị kẹt ở Band 5.',
      step1: {
        headline: 'Đề Task 1 luôn yêu cầu "make comparisons". Kể từng nước A là 60%, B là 20% bị chấm là liệt kê cơ học (TA Band 5).',
        points: [
          'Mỗi câu số liệu nên gắn ít nhất 1 mối quan hệ: cao hơn bao nhiêu, gấp mấy lần, hoặc đi ngược chiều nhau.',
          'Khi so sánh 2 chủ thể, phải so cùng loại: "tỷ lệ của nữ" so với "tỷ lệ của nam" (that of men), không so tỷ lệ với đàn ông.'
        ]
      },
      step2: {
        rows: [
          ['Gấp bội', 'twice / three times as high as B', 'more than double that of B'],
          ['Đối chiếu gọn', 'stood at 40%, compared with 20% for B', 'An toàn cho mọi biểu đồ'],
          ['Ngược chiều', 'While A rose sharply, B remained stable.', 'Ăn điểm cả so sánh lẫn câu phức']
        ],
        note: 'that of thay cho danh từ số ít đứng trước (the rate); those of thay cho danh từ số nhiều (the figures).'
      },
      step3: {
        wrong: 'The spending of Country A was more double than Country B.',
        right: 'The spending of Country A was more than double that of Country B.',
        why: 'Không tồn tại cấu trúc more double than. Và phải có that of (= the spending of) để không đem "tiền chi tiêu" đi so trực tiếp với "một quốc gia".'
      },
      step4: {
        b50: 'Online shopping was 45%. In-store shopping was 55%. Bus users increased, train users stayed the same.',
        b65: 'Online shopping **accounted for** 45% of purchases, **compared with** 55% for physical stores. **Whereas** bus ridership climbed, train usage **remained stable**.',
        why: 'Gộp 4 câu đơn rời rạc thành 2 câu đối chiếu sắc nét bằng compared with và whereas.'
      },
      step5: {
        q: 'Câu nào dưới đây so sánh đúng bản chất logic tiếng Anh?',
        opts: [
          'The unemployment rate of youth was higher than older workers.',
          'The unemployment rate of youth was higher than that of older workers.',
          'The unemployment rate of youth was more higher than older workers.'
        ],
        ans: 1, errCode: 'W-CC',
        okWhy: 'Đúng: chữ "that" đại diện cho "the unemployment rate", giúp hai vế cân xứng cùng là tỷ lệ thất nghiệp.',
        errWhy: 'Thiếu "that of" khiến câu biến thành đem một con số tỷ lệ đi so cao thấp với con người (older workers).'
      }
    },
    {
      num: 3, id: 'g-superlatives', alias: 'grammar-superlatives', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'SO SÁNH NHẤT & TỶ TRỌNG', title: 'Bài 3. So sánh nhất & tỷ trọng',
      sub: 'Gọi tên hạng mục dẫn đầu và đứng cuối mà không lặp chữ percentage.',
      step1: {
        headline: 'Overview và đầu Body luôn cần chỉ ra cực đại và cực tiểu. Lặp chữ "percentage" 8 lần làm tụt LR.',
        points: [
          'Đã là "nhất" thì chỉ có duy nhất một đối tượng xác định -> bắt buộc có mạo từ "the" đứng trước (the largest, the least).',
          'Xoay vòng 4 danh từ thay thế nhau: proportion, share, figure, rate.'
        ]
      },
      step2: {
        rows: [
          ['Dẫn đầu', 'accounted for the largest share at 40%', 'Nhớ giới từ FOR sau account'],
          ['Đứng thứ hai', 'ranked second at 30%, followed by C (22%)', 'Nối mượt 2 hạng mục kế nhau'],
          ['Thấp nhất', 'represented the smallest proportion at 8%', 'Thay thế tốt cho was lowest']
        ],
        note: 'Tính từ ngắn đã có đuôi -est (highest) thì không bao giờ thêm most phía trước.'
      },
      step3: {
        wrong: 'Housing accounted 40% and was most highest expense.',
        right: 'Housing accounted for 40% and was the highest expense.',
        why: 'Account đi với for mới mang nghĩa "chiếm tỷ lệ". Còn highest bản thân đã là cao nhất, ghép thêm most bị trùng lặp nghĩa.'
      },
      step4: {
        b50: 'Food percentage was 30%. Leisure percentage was smallest at 10%.',
        b65: 'Food **ranked second** at 30% of household budgets, while leisure **represented the smallest proportion** at just 10%.',
        why: 'Thay chuỗi percentage khô khan bằng cụm động từ chỉ tỷ trọng tự nhiên.'
      },
      step5: {
        q: 'Chọn câu mô tả hạng mục nhỏ nhất không mắc lỗi ngữ pháp:',
        opts: [
          'Transport represented smallest share at 9%.',
          'Transport accounted 9%, which was the most lowest figure.',
          'Transport represented the smallest share at just 9%.'
        ],
        ans: 2, errCode: 'W-AR',
        okWhy: 'Đủ mạo từ "the" trước so sánh nhất và dùng ngoại động từ represented đi thẳng với tân ngữ.',
        errWhy: 'Thiếu mạo từ "the" trước so sánh nhất hoặc thừa chữ "most" trước tính từ đuôi -est.'
      }
    },
    {
      num: 4, id: 'g1', alias: 'grammar-passive-maps', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'BỊ ĐỘNG QUÁ KHỨ MAPS', title: 'Bài 4. Bị động quá khứ cho Task 1 Maps',
      sub: 'Ngôi trường không tự phá chính nó: hiểu rõ khi nào bị động, khi nào chủ động.',
      step1: {
        headline: 'Công trình nhà cửa do con người xây/phá nên phải chịu tác động (was/were + V3). Chỉ những gì đứng yên không đổi mới dùng chủ động.',
        points: [
          'Phá cũ xây mới, mở rộng, cải tạo: luôn là was/were + V3/ed (was demolished, were constructed).',
          'Giữ nguyên vị trí: remain và stay là tự nó giữ trạng thái đó -> luôn chia chủ động (remained unchanged).'
        ]
      },
      step2: {
        svg: SVGS.mapsSplit,
        rows: [
          ['Phá đi xây mới', 'was demolished to make way for...', 'was replaced by...'],
          ['Đổi công năng', 'was converted / transformed into...', 'Giữ khung nhà, đổi mục đích'],
          ['Không thay đổi', 'remained unchanged (CHỦ ĐỘNG)', 'Cấm viết was remained!']
        ],
        note: 'Kiểm tra số ít/nhiều của công trình: A new park WAS built, nhưng New houses WERE added.'
      },
      step3: {
        wrong: 'The old factory demolished in 2015, while the park was remained unchanged.',
        right: 'The old factory was demolished in 2015, while the park remained unchanged.',
        why: 'Nhà máy không có tay chân tự phá mình nên cần was demolished. Ngược lại remain là nội động từ chỉ trạng thái sẵn có nên không bao giờ chia bị động.'
      },
      step4: {
        b50: 'People cut down trees in the north and built a supermarket. The school stayed there.',
        b65: 'The northern woodland **was cleared to make way for** a supermarket, whereas the primary school **remained in its original location**.',
        why: 'Đưa công trình lên làm chủ ngữ bị động giúp câu mang đúng văn phong học thuật khách quan.'
      },
      step5: {
        q: 'Câu nào mô tả bản đồ năm 2000 -> 2020 chuẩn xác hoàn toàn?',
        opts: [
          'The old cinema was converted into a modern gym, while the river remained unchanged.',
          'The old cinema converted into a modern gym, while the river was remained unchanged.',
          'The old cinema was convert into a modern gym, and the river stayed.'
        ],
        ans: 0, errCode: 'W-T',
        okWhy: 'Đúng cả 2 vế: rạp chiếu phim được cải tạo (bị động V3) và con sông tự giữ nguyên (chủ động).',
        errWhy: 'Sai bản chất tác động: công trình bị cải tạo phải có was + V3, còn remain tuyệt đối không có was.'
      }
    },
    {
      num: 5, id: 'g-passive-proc', alias: 'grammar-passive-present', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'BỊ ĐỘNG QUY TRÌNH PROCESS', title: 'Bài 5. Bị động hiện tại đơn cho Process',
      sub: 'Phân biệt quy trình nhà máy (bị động) với vòng đời tự nhiên (chủ động).',
      step1: {
        headline: 'Quy trình diễn ra lặp đi lặp lại theo quy luật nên luôn dùng Hiện tại đơn. Bị động hay chủ động tùy vào "ai làm".',
        points: [
          'Quy trình nhân tạo (sản xuất gạch, tái chế nhựa): nguyên liệu bị máy móc/con người xử lý -> is / are + V3/ed.',
          'Quy trình tự nhiên (vòng đời ếch, mưa bay hơi): tự thiên nhiên vận hành -> chủ động (water evaporates, eggs hatch).'
        ]
      },
      step2: {
        svg: SVGS.processFlow,
        rows: [
          ['Nhân tạo (số ít)', 'The liquid glass is poured into moulds.', 'is + V3/ed'],
          ['Nhân tạo (số nhiều)', 'Bottles are collected, sorted and washed.', 'Cả 3 động từ đều phải V3/ed'],
          ['Tự nhiên', 'The tadpole grows legs and becomes a frog.', 'Chủ động V(s/es)']
        ],
        note: 'Khi nối 2-3 động từ bị động chung một chữ are, học sinh rất hay quên -ed ở động từ thứ 2 và thứ 3.'
      },
      step3: {
        wrong: 'Plastic bottles are collect, sort and wash before water is evaporated naturally.',
        right: 'Plastic bottles are collected, sorted and washed. In nature, water evaporates under sunlight.',
        why: 'Sau are thì cả 3 hành động tác động lên chai nhựa đều phải ở dạng V3/ed. Còn nước tự bốc hơi dưới nắng nên dùng chủ động evaporates.'
      },
      step4: {
        b50: 'Workers pick tea leaves by hand. Then workers dry them in the sun.',
        b65: 'First, ripe tea leaves **are picked** by hand and **dried** under the sun.',
        why: 'Bỏ chủ ngữ thừa "workers" vì quy trình quan tâm tới lá trà đi qua các công đoạn nào.'
      },
      step5: {
        q: 'Trong bài quy trình làm sữa và vòng đời cá hồi, cặp nào chia đúng?',
        opts: [
          'The milk is pasteurised / Salmon eggs are hatched into fry.',
          'The milk is pasteurised and packaged / Salmon eggs hatch into small fry.',
          'The milk pasteurises / Salmon eggs hatch into small fry.'
        ],
        ans: 1, errCode: 'W-T',
        okWhy: 'Sữa do máy tiệt trùng/đóng hộp (bị động), còn trứng cá hồi tự nở trong tự nhiên (chủ động).',
        errWhy: 'Trứng nở tự nhiên không ai "ấp nở hộ" bằng máy nên không viết are hatched; sữa không tự tiệt trùng được.'
      }
    },
    {
      num: 6, id: 'g-sequencers', alias: 'grammar-sequencers', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'TỪ NỐI QUY TRÌNH BAND 6+', title: 'Bài 6. Từ nối quy trình Band 6+',
      sub: 'Gộp 2 bước rời rạc thành 1 câu phức mượt thay cho chuỗi Then... Then... Next...',
      step1: {
        headline: 'Viết 8 câu ngắn liên tiếp đều mở đầu bằng First, Then, Next, After that khiến cả CC lẫn GRA dừng ở Band 5.5.',
        points: [
          'Thay vì chấm câu liên tục sau mỗi bước, hãy móc bước trước làm điều kiện hoàn thành cho bước sau.',
          'Chỉ cần gài 2-3 câu gộp bước trong toàn bài Process là đủ mở khóa GRA Band 6.5.'
        ]
      },
      step2: {
        rows: [
          ['Khung 1 (Once)', 'Once + S + has/have been V3, S + is/are V3.', 'Nhấn mạnh xong bước 1 mới qua bước 2'],
          ['Khung 2 (after which)', 'S + is/are V3, after which + S + is/are V3.', 'Nối liền 2 bước trong cùng 1 câu'],
          ['Khung 3 (Before/After)', 'Before being V3, S + is/are V3.', 'Rút gọn gọn gàng khi cùng chủ ngữ']
        ],
        note: 'Sau giới từ Before / After mà vẫn là hành động bị động thì bắt buộc có "being + V3" (Before being packed).'
      },
      step3: {
        wrong: 'After washed, the beans are dried, after that they are roasted.',
        right: 'Once the beans have been washed, they are dried, after which they are roasted.',
        why: 'After that không phải đại từ quan hệ nên không nối trực tiếp sau dấu phẩy (gây lỗi câu dính Comma Splice); phải dùng ", after which".'
      },
      step4: {
        b50: 'First, the bricks are shaped in moulds. Then, they are heated in a kiln. Next, they are cooled.',
        b65: '**Once** the bricks **have been shaped** in moulds, they are heated in a high-temperature kiln, **after which** they are left to cool.',
        why: 'Ba câu đơn vụn được đan thành 1 câu phức 3 mệnh đề rõ trình tự trước sau.'
      },
      step5: {
        q: 'Vì sao không được viết: "The bottles are crushed, after that they are washed"?',
        opts: [
          'Vì after that quá ngắn không đủ từ.',
          'Vì hai mệnh đề độc lập không được nối bằng dấu phẩy + after that (phải dùng ", after which" hoặc chấm câu).',
          'Vì động từ crush không chia bị động được.'
        ],
        ans: 1, errCode: 'W-SB',
        okWhy: 'Chính xác: "which" mới đóng vai trò từ nối mệnh đề quan hệ sau dấu phẩy; "after that" đòi hỏi chấm câu trước nó.',
        errWhy: 'Nối 2 câu độc lập bằng dấu phẩy + trạng từ "after that" tạo ra lỗi Comma Splice rất nặng trong GRA.'
      }
    },
    {
      num: 7, id: 'g-future', alias: 'grammar-future-projections', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'NGÔN NGỮ DỰ BÁO', title: 'Bài 7. Ngôn ngữ dự báo tương lai',
      sub: 'Thay thế chữ will lặp nhàm bằng các cấu trúc dự báo học thuật.',
      step1: {
        headline: 'Con số năm 2040 trên biểu đồ chỉ là ước tính của chuyên gia chứ chưa chắc chắn 100%, nên lặp "will" 7 lần vừa nghèo từ vừa thiếu sắc thái dự báo.',
        points: [
          'Dùng bị động dự báo (is projected / expected / forecast to + V) thể hiện đúng bản chất "được dự tính sẽ".',
          'Sau to luôn là động từ nguyên mẫu (to reach, to decline), không bao giờ đi với V-ing.'
        ]
      },
      step2: {
        rows: [
          ['Cấu trúc 1', 'S + is/are projected to + V', 'Solar power is projected to reach 60%.'],
          ['Cấu trúc 2', 'S + is/are expected / forecast to + V', 'Coal demand is forecast to drop.'],
          ['Cấu trúc 3', 'Forecasts indicate that S + will + V', 'Đổi chủ ngữ sang Forecasts để đa dạng câu']
        ],
        note: 'Phân từ 2 chuẩn học thuật của forecast vẫn giữ nguyên là forecast (is forecast to).'
      },
      step3: {
        wrong: 'By 2040, electric buses are expected increasing to 70%, while diesel will drops.',
        right: 'By 2040, electric buses are expected to increase to 70%, while diesel will drop.',
        why: 'Expect đi với to + V nguyên mẫu chỉ hành động hướng tới tương lai. Và sau động từ khuyết thiếu will luôn là V nguyên mẫu không có -s.'
      },
      step4: {
        b50: 'In 2035, urban population will go up to 80% and rural population will go down.',
        b65: 'By 2035, the urban population **is projected to climb** to 80%, whereas rural figures **are forecast to decline**.',
        why: 'Vừa thay thế cặp will go up/down lặp lại, vừa nối 2 chiều đối lập bằng whereas.'
      },
      step5: {
        q: 'Câu dự báo năm 2045 nào chuẩn ngữ pháp Band 6.5?',
        opts: [
          'Wind energy is forecast reaching 45% by 2045.',
          'Wind energy is projected to account for 45% by 2045.',
          'Wind energy will accounts for 45% in 2045.'
        ],
        ans: 1, errCode: 'W-T',
        okWhy: 'Đúng chuẩn: is projected + to + V nguyên mẫu (account for).',
        errWhy: 'Sau is forecast / is projected phải là "to + V", và sau "will" không bao giờ chia thêm -s.'
      }
    },
    {
      num: 8, id: 'g3', alias: 'grammar-relative-clauses', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'MỆNH ĐỀ QUAN HỆ', title: 'Bài 8. Mệnh đề quan hệ & rút gọn',
      sub: 'Vũ khí nối câu tự nhiên nhất cho cả Writing Task 2 và Speaking.',
      step1: {
        headline: 'Mệnh đề quan hệ giúp đính thêm giải thích hoặc hệ quả ngay vào câu mà không phải ngắt thành 2 câu cụt.',
        points: [
          'Dấu phẩy + which (, which + V số ít) thay cho TOÀN BỘ sự việc phía trước -> cực lợi hại để nêu hệ quả ở cuối câu Body.',
          'Tuyệt đối không dùng "that" đứng sau dấu phẩy.'
        ]
      },
      step2: {
        rows: [
          ['Thay cả vế trước', '..., which + V(s/es) (luôn chia số ít!)', '..., which saves both time and money.'],
          ['Rút gọn chủ động', 'Bỏ who/which + đổi sang V-ing', 'policies targeting air pollution'],
          ['Rút gọn bị động', 'Bỏ which + be, giữ lại V3/ed', 'goods sold online are cheaper']
        ],
        note: 'Khi which thay cho cả một hành động/sự việc đứng trước, sự việc đó được tính là 1 điều -> động từ sau which luôn thêm -s.'
      },
      step3: {
        wrong: 'Remote work cuts daily commuting, that save workers hours every week.',
        right: 'Remote work cuts daily commuting, which saves workers hours every week.',
        why: 'Sau dấu phẩy bắt buộc dùng which (cấm that). Và cái việc "cắt giảm đi lại" là 1 sự việc nên động từ phải chia số ít là saves.'
      },
      step4: {
        b50: 'The government built a new metro line. This reduced traffic jams in the city.',
        b65: 'The government constructed a new metro line, **which significantly eased** urban traffic congestion.',
        why: 'Thay chữ ". This" rời rạc bằng ", which" giúp câu liền hơi và tăng điểm câu phức GRA.'
      },
      step5: {
        q: 'Chọn câu nối hệ quả đúng hoàn toàn:',
        opts: [
          'Factories dump waste into rivers, that pollutes drinking water.',
          'Factories dump waste into rivers, which pollute drinking water.',
          'Factories dump waste into rivers, which severely pollutes drinking water.'
        ],
        ans: 2, errCode: 'W-SV',
        okWhy: 'Đúng: dùng ", which" sau dấu phẩy và động từ "pollutes" chia số ít theo cả mệnh đề trước.',
        errWhy: 'Cấm dùng ", that" sau dấu phẩy; và khi which thay cho cả sự việc trước đó thì động từ không chia số nhiều (pollute).'
      }
    },
    {
      num: 9, id: 'g2', alias: 'grammar-concession', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'MỆNH ĐỀ NHƯỢNG BỘ', title: 'Bài 9. Nhượng bộ: Although / While / Despite',
      sub: 'Phá khóa trần GRA Band 4 bằng câu phức nhượng bộ không dính thừa chữ but.',
      step1: {
        headline: 'Bài viết toàn câu đơn hoặc nối bằng and/but/so dễ bị giữ trần GRA Band 4-5. Câu nhượng bộ mở khóa ngay câu phức ăn điểm.',
        points: [
          'Tiếng Việt nói "Mặc dù... nhưng...", còn tiếng Anh quy định 2 mệnh đề chỉ cần 1 bản lề duy nhất: đã có Although thì CẤM có but.',
          'Although / While đi với một câu hoàn chỉnh (S + V); còn Despite là giới từ nên chỉ đi với Cụm danh từ hoặc V-ing.'
        ]
      },
      step2: {
        rows: [
          ['Although + S + V, S + V', 'Although buses are cheap, many people drive.', 'Không bao giờ có but ở vế 2'],
          ['While / Whereas + S + V', 'While solar rose, coal declined sharply.', 'Đối lập 2 vế cực mượt'],
          ['Despite + Cụm danh từ', 'Despite low fares, buses remain unpopular.', 'Muốn giữ S+V: Despite the fact that...']
        ],
        note: 'Trước khi chấm hết câu có chữ Although, hãy quét mắt kiểm tra xem sau dấu phẩy có vô tình viết chữ but không.'
      },
      step3: {
        wrong: 'Although working from home is flexible, but it can feel isolating. Despite salaries are high, staff quit.',
        right: 'Although working from home is flexible, it can feel isolating. Despite high salaries, staff quit.',
        why: 'Hai từ nối Although và but tranh nhau cùng một chức năng trong 1 câu. Còn sau giới từ Despite không được đặt mệnh đề có động từ "are".'
      },
      step4: {
        b50: 'Online courses are convenient. However, they lack face-to-face interaction.',
        b65: '**While** online courses offer unmatched convenience, they often lack **face-to-face interaction**.',
        why: 'Gộp 2 câu đơn thành 1 câu phức cân đối, làm nổi bật tư duy phản biện hai chiều.'
      },
      step5: {
        q: 'Câu nào viết đúng quy tắc nhượng bộ học thuật?',
        opts: [
          'Despite electric cars are eco-friendly, they remain expensive.',
          'Although electric cars are eco-friendly, but they remain expensive.',
          'Despite their environmental benefits, electric cars remain expensive.'
        ],
        ans: 2, errCode: 'W-SB',
        okWhy: 'Chuẩn: sau Despite là cụm danh từ "their environmental benefits", không dư chữ but.',
        errWhy: 'Sau Despite không đi trực tiếp với S + are, và câu có Although thì tuyệt đối không đi kèm but.'
      }
    },
    {
      num: 10, id: 'g-hedging', alias: 'grammar-modal-hedging', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'NGÔN NGỮ HEDGING', title: 'Bài 10. Giảm nhẹ khẳng định (Hedging)',
      sub: 'Tránh nói vơ đũa cả nắm (everyone, always) khiến giám khảo bắt lỗi thiếu khách quan.',
      step1: {
        headline: 'Trong xã hội hiếm có điều gì đúng 100% với mọi người. Viết "Everyone hates...", "Smartphones ruin..." bị trừ TR vì khẳng định cực đoan.',
        points: [
          'Lùi một bước về mức "phần lớn / có xu hướng / có khả năng" giúp lập luận không thể bị bắt bẻ.',
          'Hedging đặc biệt quan trọng ở Writing Task 2 và Speaking Part 3 khi bàn về xu hướng xã hội.'
        ]
      },
      step2: {
        rows: [
          ['Tránh: everyone / all', 'Thay: many people / most urban residents', 'Thu hẹp đúng nhóm đối tượng'],
          ['Tránh: always / never', 'Thay: often / tend to + V / rarely', 'Diễn tả xu hướng phổ biến'],
          ['Tránh: will definitely ruin', 'Thay: may lead to / can weaken / is likely to', 'Mở đường cho tính khả thi']
        ],
        note: 'Cụm "tend to + V" (có xu hướng làm gì) là công cụ tự nhiên và dễ cài vào mọi câu hiện tại đơn nhất.'
      },
      step3: {
        wrong: 'All young people always waste money on luxury phones, which destroys their future.',
        right: 'Many young people tend to overspend on smartphones, which can strain their savings.',
        why: 'Chỉ cần 1 người trẻ biết tiết kiệm là câu "All... always" trở thành sai sự thật. Dùng Many + tend to + can giúp luận điểm đứng vững hoàn toàn.'
      },
      step4: {
        b50: 'Social media always destroys real friendships for everyone.',
        b65: 'Excessive **screen time** **tends to weaken** **face-to-face communication** among many teenagers.',
        why: 'Chỉ rõ điều kiện "Excessive" (quá mức) và giảm nhẹ bằng "tends to weaken" đúng chất bài luận Band 6.5+.'
      },
      step5: {
        q: 'Câu nào thể hiện tư duy học thuật chừng mực nhất cho Task 2?',
        opts: [
          'Fast food always causes obesity in every child.',
          'Frequent consumption of fast food can significantly increase the risk of childhood obesity.',
          'Nobody can stay healthy if they eat fast food.'
        ],
        ans: 1, errCode: 'W-HD',
        okWhy: 'Đúng: nêu rõ nguyên nhân "ăn thường xuyên" dẫn tới "tăng nguy cơ" (can increase the risk), rất chặt chẽ.',
        errWhy: 'Các từ tuyệt đối như always, every, nobody biến câu văn thành võ đoán cảm tính, mất điểm Task Response.'
      }
    },
    {
      num: 11, id: 'g5', alias: 'grammar-nominalization', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'DANH TỪ HÓA', title: 'Bài 11. Danh từ hóa (Nominalization)',
      sub: 'Gom mệnh đề dài dòng thành cụm danh từ cô đọng để thoát giọng văn nói.',
      step1: {
        headline: 'Văn nói dùng nhiều đại từ + động từ ("Because people buy cars..."). Văn viết học thuật gom hành động thành danh từ ("Rising car ownership...").',
        points: [
          'Khi biến hành động thành cụm danh từ đứng làm chủ ngữ, câu tự động gọn lại và mở chỗ cho các động từ học thuật mạnh như worsen, boost, ease.',
          'Chỉ cần điểm xuyết 2-3 cụm danh từ hóa mỗi bài 250 từ là đủ sang, đừng lạm dụng làm câu nặng nề.'
        ]
      },
      step2: {
        rows: [
          ['people rely heavily on cars', 'heavy reliance on private cars', 'Đi mượt với worsens congestion'],
          ['cities grow very fast', 'rapid urban growth / expansion', 'Gọn hơn hẳn Because cities grow...'],
          ['governments invest in buses', 'public investment in transit', 'Chủ ngữ cực chuẩn cho bài giải pháp']
        ],
        note: 'Công thức chuyển nhanh: Trạng từ (rapidly) -> Tính từ (rapid) + Động từ (grow) -> Danh từ (growth).'
      },
      step3: {
        wrong: 'Because people depend heavily on cars, so the air in cities becomes very polluted.',
        right: 'Heavy reliance on private vehicles contributes to severe urban air pollution.',
        why: 'Câu gốc vừa rườm rà văn nói vừa sai lỗi thừa "Because... so...". Gom thành cụm danh từ Heavy reliance giúp câu gọn và sắc hơn hẳn.'
      },
      step4: {
        b50: 'When companies invest money to train workers, workers work better.',
        b65: '**Corporate investment in staff training** consistently improves workplace **productivity**.',
        why: 'Biến cả mệnh đề dài "When companies invest..." thành cụm chủ ngữ 5 từ súc tích và tránh lặp chữ workers.'
      },
      step5: {
        q: 'Cách chuyển câu "Because coal consumption declined steadily..." sang cụm danh từ hóa chuẩn nhất là:',
        opts: [
          'The steady decline in coal consumption...',
          'The steadily decline of consume coal...',
          'Because the decline steady in coal...'
        ],
        ans: 0, errCode: 'W-WF',
        okWhy: 'Đúng: trước danh từ "decline" phải đổi trạng từ "steadily" thành tính từ "steady" + giới từ "in".',
        errWhy: 'Bổ nghĩa cho danh từ "decline" phải là tính từ "steady", không giữ nguyên trạng từ "steadily".'
      }
    },
    {
      num: 12, id: 'g-usedto', alias: 'grammar-used-to-would', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'USED TO & WOULD', title: 'Bài 12. Phân biệt used to / be used to / would',
      sub: 'Bộ ba ăn điểm trực tiếp cho Speaking Part 1, Part 2 và Listening bẫy giá cũ.',
      step1: {
        headline: 'Ba cấu trúc nhìn giống nhau nhưng khác hẳn về "thời điểm" (quá khứ đã tắt vs hiện tại đã quen) và "loại động từ" (trạng thái vs hành động).',
        points: [
          'used to + V: chuyện quá khứ NAY ĐÃ HẾT (dùng được cho cả hành động lẫn trạng thái như live, be, have, hate).',
          'be / get used to + V-ing: HIỆN TẠI đã quen với việc gì (chữ "to" ở đây là giới từ "với", nên sau giới từ phải là danh từ hoặc V-ing!).'
        ]
      },
      step2: {
        rows: [
          ['used to + V', 'Quá khứ nay đã đổi (cả trạng thái)', 'I used to live in Hue. / I used to hate coffee.'],
          ['would + V', 'CHỈ hành động lặp lại quá khứ', 'Every Sunday, my dad would take us swimming.'],
          ['be/get used to + V-ing', 'Quen với việc gì ở hiện tại', 'I am used to waking up at 6 a.m.']
        ],
        note: 'Cấm dùng would cho trạng thái tĩnh: không nói "I would live in Da Nang" hay "I would have long hair" -> bắt buộc dùng used to.'
      },
      step3: {
        wrong: 'I would have a shy personality as a child, and now I am used to speak in public.',
        right: 'I used to be quite shy as a child, whereas now I am used to speaking in public.',
        why: '"Tính nhút nhát" là trạng thái kéo dài chứ không phải hành động lặp đi lặp lại nên không dùng would. Còn sau am used to phải là V-ing (speaking).'
      },
      step4: {
        b50: 'In the past I hated coffee. Now I drink coffee every morning easily.',
        b65: 'I **used to** dislike coffee in university, but since starting work I **have got used to drinking** a strong cup every morning.',
        why: 'Kết hợp quá khứ (used to V) và hiện tại thích nghi (got used to V-ing) ăn điểm GRA cực tự nhiên.'
      },
      step5: {
        q: 'Câu nào dùng ĐÚNG bản chất ngữ pháp?',
        opts: [
          'After moving to Hanoi, I quickly got used to ride in heavy traffic.',
          'When I was ten, my family would own a small bookstore.',
          'I used to find waking up early exhausting, but now I am used to doing it.'
        ],
        ans: 2, errCode: 'S-G',
        okWhy: 'Chuẩn: quá khứ dùng used to + find (V), hiện tại đã quen dùng am used to + doing (V-ing).',
        errWhy: 'Own (sở hữu) là trạng thái nên cấm dùng would; và sau got used to bắt buộc chia V-ing (riding).'
      }
    },
    {
      num: 13, id: 'g-conditionals', alias: 'grammar-conditionals', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'CÂU ĐIỀU KIỆN 1 & 2', title: 'Bài 13. Câu điều kiện loại 1 & 2',
      sub: 'Chứng minh hiệu quả của Giải pháp Task 2 và trả lời giả định Speaking Part 3.',
      step1: {
        headline: 'Nêu giải pháp mà dừng cụt ngủn thì yếu thuyết phục. Gắn câu điều kiện giúp nối mượt "Nếu làm A -> sẽ tạo ra kết quả B".',
        points: [
          'Loại 1 (giải pháp thực tế làm được ngay): If + Hiện tại đơn, S + will / can / may + V.',
          'Loại 2 (giả định ngược hiện tại / lý tưởng): If + Quá khứ đơn (were/V2), S + would / could + V.'
        ]
      },
      step2: {
        rows: [
          ['Loại 1 (Có thật)', 'If + S + V(s/es), S + will/can + V', 'If cities expand bus lanes, traffic will ease.'],
          ['Loại 2 (Giả định)', 'If + S + V2/were, S + would/could + V', 'If transit were free, fewer people would drive.'],
          ['Unless (= If... not)', 'Unless + S + V(s/es), S + will + V', 'Unless action is taken, pollution will worsen.']
        ],
        note: 'Mệnh đề If đóng vai trò đặt mốc điều kiện nên KHÔNG đặt chữ will ngay bên trong vế If.'
      },
      step3: {
        wrong: 'If governments will tax sugary drinks, obesity rates would drop.',
        right: 'If governments tax sugary drinks, obesity rates will likely drop.',
        why: 'Câu trên bị lệch pha hai vế: vừa thừa chữ "will" trong mệnh đề If, vừa nhảy sang "would" (loại 2) ở vế kết quả.'
      },
      step4: {
        b50: 'Schools should teach money skills. Students will manage money better.',
        b65: '**If** secondary schools **integrate** financial literacy into the curriculum, graduates **will manage** personal budgets far more responsibly.',
        why: 'Khóa chặt mối liên hệ nhân quả giữa chính sách giáo dục và kết quả thực tế ở tương lai.'
      },
      step5: {
        q: 'Chọn câu điều kiện chuẩn ngữ pháp cho bài luận Giải pháp:',
        opts: [
          'If authorities will subsidise electric buses, air quality improves.',
          'If public transport were completely free, many commuters would leave their cars at home.',
          'If companies allow remote work, employees would saved commuting time.'
        ],
        ans: 1, errCode: 'W-T',
        okWhy: 'Đúng chuẩn giả định Loại 2: If + were đi đồng bộ với would + V nguyên mẫu (leave).',
        errWhy: 'Không dùng will trong vế If, và sau would phải là động từ nguyên mẫu (save), không dùng saved.'
      }
    },
    {
      num: 14, id: 'g-articles', alias: 'grammar-articles-plurals', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: 'MẠO TỪ & SỐ NHIỀU', title: 'Bài 14. Mạo từ (a/an/the) & Số ít / Số nhiều',
      sub: 'Chữa căn bệnh bỏ sót mạo từ và đuôi -s khiến mất điểm ở cả 4 kỹ năng.',
      step1: {
        headline: 'Tiếng Việt nói "Sinh viên cần máy tính" không cần mạo từ hay -s, nên người Việt bê nguyên sang "Student needs laptop" -> sai ngữ pháp mọi câu!',
        points: [
          'Danh từ đếm được số ít KHÔNG BAO GIỜ đứng trần một mình: hoặc phải có a/an/the/my, hoặc chuyển hẳn sang số nhiều (Students need laptops) khi nói chung.',
          'Danh từ không đếm được coi như một khối chất lỏng/khái niệm -> tuyệt đối không có a/an và không bao giờ thêm -s.'
        ]
      },
      step2: {
        rows: [
          ['Nói chung chung Task 2', 'Đổi sang số nhiều (không the)', 'Children learn fast from parents.'],
          ['Đã xác định / Duy nhất', 'Dùng the', 'the internet, the environment, the government'],
          ['CẤM thêm -s (Không đếm được)', 'information, advice, equipment, traffic, research, pollution, knowledge', 'Luôn đi với động từ số ít!']
        ],
        note: 'Trong Listening/Reading Gap Fill: thấy many, several, various trước chỗ trống -> kiểm tra đuôi -s ngay kẻo mất trắng điểm.'
      },
      step3: {
        wrong: 'Internet provides useful informations and advices for student.',
        right: 'The internet provides useful information and advice for students.',
        why: 'Internet là mạng toàn cầu duy nhất nên cần The. Information và advice không đếm được nên cấm thêm -s; còn student đếm được nói chung phải để số nhiều students.'
      },
      step4: {
        b50: 'Government should buy new equipments to reduce traffic in big city.',
        b65: '**Governments** should invest in modern **equipment** to ease **traffic congestion** in **major cities**.',
        why: 'Sửa trọn 3 lỗi mạo từ/số nhiều kinh điển trong cùng một câu ngắn.'
      },
      step5: {
        q: 'Câu nào KHÔNG mắc lỗi danh từ không đếm được hay danh từ đứng trần?',
        opts: [
          'Recent researches show that homework puts pressure on child.',
          'Recent research shows that excessive homework puts pressure on children.',
          'A recent research shows that homeworks put pressure on children.'
        ],
        ans: 1, errCode: 'W-AR',
        okWhy: 'Hoàn hảo: research và homework đều không đếm được (chia số ít shows, không -s, không a), còn children ở số nhiều.',
        errWhy: 'Research và homework là danh từ không đếm được nên tuyệt đối không thêm -s và không đứng sau mạo từ "A".'
      }
    },
    {
      num: 15, id: 'g-6lens', alias: 'vocab-6lens-paraphrase', skill: 'grammar', part: 'Trụ cột 0',
      shortTitle: '6 LĂNG KÍNH & PARAPHRASE', title: 'Bài 15. 6-Lens bật ý & 3 cách Paraphrase',
      sub: 'Quét 6 góc nhìn thực tế trong 30 giây để không bao giờ bí ý tưởng.',
      step1: {
        headline: 'Đầu trống rỗng khi đọc đề là do bạn nghĩ chung chung. Mọi vấn đề xã hội đều chạm vào túi tiền, sức khỏe, thời gian hoặc môi trường.',
        points: [
          '6 lăng kính bật ý nhanh: (1) Tiền bạc, (2) Sức khỏe, (3) Thời gian & Tiện lợi, (4) Kỹ năng, (5) Gắn kết xã hội, (6) Môi trường.',
          'Paraphrase an toàn là diễn đạt lại đúng ý bằng từ quen thuộc, tuyệt đối không ghép từ hiếm trong từ điển làm câu ngô nghê.'
        ]
      },
      step2: {
        rows: [
          ['Cách 1: Từ đồng nghĩa quen', 'reduce -> cut / ease; children -> youngsters; government -> authorities', 'Đúng sắc thái 100%'],
          ['Cách 2: Đổi loại từ', 'cities grow fast -> rapid urban growth', 'Vừa paraphrase vừa nâng GRA'],
          ['Cách 3: Đổi chủ động / bị động', 'The state should fund buses -> Public buses should be state-funded.', 'Đổi góc nhìn câu Mở bài']
        ],
        note: 'Học từ mới phải đi đủ 4 nấc: Nghĩa ngữ cảnh -> Cụm đi kèm -> Tự viết 1 câu -> Tự nói to 1 câu.'
      },
      step3: {
        wrong: 'Authorities ought to donate currency to construct highways (ghép từng chữ từ điển).',
        right: 'Public bus networks should be funded by local authorities to cut commuting time.',
        why: 'Donate là quyên góp từ thiện, currency là tiền tệ ngoại hối -> ghép vào ngân sách nhà nước nghe hoàn toàn sai ngữ cảnh tự nhiên.'
      },
      step4: {
        b50: 'Đề: Governments should spend more money on railways than roads. -> Mở bài chép lại y nguyên.',
        b65: 'It is often argued that **state funding** should prioritise **rail networks** over **road expansion**.',
        why: 'Kết hợp đổi chủ ngữ (state funding), từ đồng nghĩa sát nghĩa (rail networks) và danh từ hóa (road expansion).'
      },
      step5: {
        q: 'Đề hỏi về "Làm việc từ xa (Remote work)". Quét 6 lăng kính ra cặp ý nào sát thực tế nhất?',
        opts: [
          'Tiết kiệm thời gian/chi phí đi lại (Time & Money) nhưng giảm gắn kết đồng nghiệp (Relationships).',
          'Ảnh hưởng thám hiểm vũ trụ và khảo cổ học.',
          'Chép lại câu đề bài 3 lần bằng các từ C2 hiếm gặp.'
        ],
        ans: 0, errCode: 'W-TA',
        okWhy: 'Đúng: chạm thẳng vào 2 lăng kính sát sườn đời sống người đi làm, cực dễ viết ví dụ thuyết phục.',
        errWhy: 'Ý tưởng IELTS chỉ cần gần gũi, dễ giải thích nhân quả, không cần triết lý xa rời thực tế.'
      }
    },

    // ==================== TRỤ CỘT 1: WRITING ACADEMIC (BÀI 16 - 26) ====================
    {
      num: 16, id: 'w-line', alias: 'writing-t1-dynamic', skill: 'writing', part: 'Task 1',
      shortTitle: 'DYNAMIC CHARTS', title: 'Bài 16. Task 1: Dynamic Charts (Có thời gian)',
      sub: 'Biểu đồ từ 2 mốc năm trở lên: nắm bức tranh Overview và độ dốc chính xác.',
      step1: {
        headline: 'Giám khảo khóa TA ở Band 5 nếu bạn thiếu Overview hoặc kể lể từng năm rời rạc như đọc bảng chấm công.',
        points: [
          'Overview 2 câu bắt buộc (KHÔNG ghi số liệu): Câu 1 chỉ rõ đường nào tăng/giảm; Câu 2 chỉ ra đường thống trị hoặc sự đổi ngôi.',
          'Gom 2 Body thông minh theo xu hướng: Body 1 nhóm các đường tăng, Body 2 nhóm các đường giảm/đi ngang kèm so sánh chéo.'
        ]
      },
      step2: {
        svg: SVGS.slopes4,
        rows: [
          ['Tăng/Giảm vọt', 'rocketed / plummeted', 'Đã cực mạnh -> CẤM ghép thêm trạng từ!'],
          ['Độ dốc 4 cấp', 'sharply (gắt) > significantly (rõ) > steadily (đều) > slightly (nhẹ)', 'Ghép với rose / fell / climbed'],
          ['Đi ngang', 'remained stable / maintained a steady level', 'Phân biệt kỹ remain và maintain!']
        ],
        note: 'maintain nghĩa là duy trì cái gì đó -> bắt buộc có danh từ theo sau (maintained a steady level). Còn remain là giữ nguyên trạng thái -> đi thẳng với tính từ (remained steady).'
      },
      step3: {
        wrong: 'Coal usage plummeted slightly in 2015, while gas maintained constant at 20%.',
        right: 'Coal usage dropped slightly in 2015, while gas remained constant at 20% (hoặc maintained a constant share of 20%).',
        why: 'plummet đã mang nghĩa rơi thẳng đứng -> ghép thêm slightly (nhẹ) là tự mâu thuẫn, ghép sharply thì thừa nghĩa. Còn maintain là ngoại động từ nên không đứng trước tính từ constant.'
      },
      step4: {
        b50: 'In 2000, solar was 10%. In 2010, it was 30%. In 2020, it went up to 60% and was bigger than coal.',
        b65: 'Starting at just 10% in 2000, solar output **rose steadily** to 30% in 2010 before **climbing sharply** to 60% in 2020, **overtaking** coal as the primary source.',
        why: 'Nối 3 mốc năm thành 1 dòng chảy liên tục có tốc độ (steadily -> sharply) và điểm nhấn đổi ngôi (overtaking).'
      },
      step5: {
        q: 'Tỷ lệ xe điện tăng từ 20% lên 50%. Cách dùng giới từ to / by nào đúng bản chất số học?',
        opts: [
          'Electric car sales rose by 50% (tăng thêm 50%).',
          'Electric car sales rose to 50% (tăng chạm mốc 50%, tức tăng thêm 30 percentage points).',
          'Electric car sales rocketed sharply to 50%.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Chính xác: "rose to 50%" là lên tới đích 50%, còn khoảng chênh 50 - 20 = 30 là "by 30 percentage points".',
        errWhy: 'Nhầm "to" (đích đến) với "by" (khoảng tăng thêm) làm sai lệch hoàn toàn dữ liệu gốc trên biểu đồ.'
      }
    },
    {
      num: 17, id: 'w-static', alias: 'writing-t1-static', skill: 'writing', part: 'Task 1',
      shortTitle: 'STATIC CHARTS', title: 'Bài 17. Task 1: Static Charts (1 mốc thời gian)',
      sub: 'Bức ảnh chụp tĩnh tại 1 thời điểm: chỉ so sánh lớn nhỏ, cấm tuyệt đối từ tăng giảm.',
      step1: {
        headline: 'Chỉ có 1 năm duy nhất (VD: in 2022) thì không ai biết năm trước đó bao nhiêu -> viết "increased" hay "fell" là bịa dữ liệu!',
        points: [
          'Quét mắt từ cao xuống thấp: hạng mục nào chiếm miếng bánh lớn nhất, hạng mục nào bé nhất, chênh nhau gấp mấy lần.',
          'Chia 2 Body theo độ lớn: Body 1 nhóm 2 hạng mục chi phối cao nhất; Body 2 nhóm các mục nhỏ còn lại.'
        ]
      },
      step2: {
        rows: [
          ['Chiếm tỷ trọng', 'accounted for / made up / represented 38%', 'Xoay vòng thay cho chữ was'],
          ['So gấp bội / phân nửa', 'twice as high as B / half the figure for B', '40% so với 20% -> double / half'],
          ['Đối chiếu 2 nhóm', '38% in Country A, compared with 30% in B', 'Gọn, rõ, không bao giờ sai']
        ],
        note: 'Mọi từ mang hơi hướng chuyển động theo thời gian (rose, dropped, peaked, fluctuated, trend) đều bị CẤM trong bài Static.'
      },
      step3: {
        wrong: 'In 2022, housing spending increased to a peak of 40%, while leisure dropped to 10%.',
        right: 'In 2022, housing accounted for the largest share at 40%, four times the figure for leisure (10%).',
        why: 'Biểu đồ chỉ chụp đúng năm 2022 như một tấm ảnh tĩnh; không có năm 2021 để biết nó tăng lên hay giảm xuống.'
      },
      step4: {
        b50: 'Housing was 40%. Food was 30%. Transport was 20%. Leisure was 10%.',
        b65: 'Housing **stood out as** the largest expense at 40%, followed by food at 30%, whereas leisure **formed the smallest proportion** at just 10%, **half the figure** for transport (20%).',
        why: 'Mỗi con số đều được neo vào một phép so sánh (lớn nhất, kế tiếp, nhỏ nhất, bằng một nửa).'
      },
      step5: {
        q: 'Đề cho bảng chi tiêu của 4 quốc gia trong riêng năm 2020. Câu nào bị trừ điểm nặng nhất?',
        opts: [
          'Healthcare accounted for 26% in France, slightly higher than in Italy (22%).',
          'Overall, housing was the highest trend and fluctuated across the four countries in 2020.',
          'Food expenditure in Country A was twice as high as that in Country B.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Đúng: chữ "trend" và "fluctuated" chỉ sự lên xuống theo thời gian, dùng cho 4 nước trong cùng 1 năm là sai bản chất.',
        errWhy: 'Khác biệt giữa nước A và nước B trong cùng năm 2020 là sự chênh lệch (difference), không phải biến động thời gian (fluctuation/trend).'
      }
    },
    {
      num: 18, id: 'w-maps', alias: 'writing-t1-maps', skill: 'writing', part: 'Task 1',
      shortTitle: 'MAPS BẢN ĐỒ', title: 'Bài 18. Task 1: Maps (Biến đổi không gian)',
      sub: 'Chia đôi bản đồ theo la bàn để người đọc nhắm mắt vẫn hình dung đúng vị trí.',
      step1: {
        headline: 'Miêu tả nhảy cóc từ góc Bắc xuống góc Nam rồi lại quay vào giữa làm gãy mạch không gian -> tụt nặng điểm CC.',
        points: [
          'Cắt bản đồ làm 2 nửa rõ ràng trước khi viết: Body 1 quét sạch nửa Bắc (hoặc Tây), Body 2 quét nửa Nam (hoặc Đông).',
          'Overview nêu tính chất lột xác của cả khu (more commercialised / residential) và chỉ ra 1 thứ giữ nguyên làm mốc.'
        ]
      },
      step2: {
        svg: SVGS.mapsSplit,
        rows: [
          ['Bên trong ranh giới', 'in the north / in the northwest corner', 'Nằm gọn trong khu đất/thị trấn'],
          ['Tách rời bên ngoài', 'to the north of the river', 'Nằm bên kia sông, tách khỏi sông'],
          ['Sát cạnh / Đối diện', 'adjacent to / directly opposite', 'Định vị công trình mới cực rõ']
        ],
        note: 'Việt Nam nằm ở miền Bắc (in the north of Vietnam), nhưng Trung Quốc nằm ở phía Bắc Việt Nam (to the north of Vietnam).'
      },
      step3: {
        wrong: 'A hotel was built in the east of the river, and the park was remained unchanged.',
        right: 'A hotel was constructed to the east of the river, while the park remained unchanged.',
        why: 'Viết "in the east of the river" nghĩa là xây khách sạn... ngâm dưới lòng sông! Phải dùng "to the east of" vì khách sạn nằm trên bờ phía đông con sông.'
      },
      step4: {
        b50: 'In 2000 there was a farm in the north. In 2020 people removed it and put a mall and car park.',
        b65: 'In the northern section, the farmland shown in 2000 **was demolished to make way for** a large shopping mall and an **adjacent** car park.',
        why: 'Gộp 2 mốc năm vào 1 câu bị động duy nhất kèm từ định vị không gian sắc nét (northern section, adjacent).'
      },
      step5: {
        q: 'Bãi đỗ xe nằm sát bên ngoài bức tường phía tây của bệnh viện. Bạn viết thế nào?',
        opts: [
          'A car park was built in the west of the hospital.',
          'A car park was constructed immediately to the west of the hospital.',
          'A car park built on the west in the hospital.'
        ],
        ans: 1, errCode: 'W-WF',
        okWhy: 'Chuẩn: bãi xe nằm bên ngoài tòa nhà bệnh viện nên dùng "to the west of", kèm bị động "was constructed".',
        errWhy: '"in the west of the hospital" có nghĩa là bãi xe nằm lọt bên trong tòa nhà bệnh viện.'
      }
    },
    {
      num: 19, id: 'w-process', alias: 'writing-t1-process', skill: 'writing', part: 'Task 1',
      shortTitle: 'PROCESS QUY TRÌNH', title: 'Bài 19. Task 1: Process Diagrams (Quy trình)',
      sub: 'Không cần nghĩ ý tưởng: đi đủ từng mũi tên trên hình bằng bị động hiện tại đơn.',
      step1: {
        headline: 'Bỏ sót bước hoặc không nêu được quy trình gồm mấy giai đoạn, bắt đầu từ đâu kết thúc ở đâu ở Overview sẽ mất điểm TA.',
        points: [
          'Overview chuẩn luôn trả lời 3 ý: Quy trình tuyến tính (linear) hay khép kín (cyclical)? Gồm mấy bước chính? Đi từ nguyên liệu đầu nào tới thành phẩm cuối nào?',
          'Cắt đôi số bước trên sơ đồ: nửa đầu vào Body 1, nửa sau vào Body 2.'
        ]
      },
      step2: {
        svg: SVGS.processFlow,
        rows: [
          ['Overview khung chuẩn', 'Overall, this linear man-made process consists of X stages, beginning with... and ending with...', 'Áp dụng mọi sơ đồ sản xuất'],
          ['Nối bước giữa bài', 'Once + S + has been V3, ... / ..., after which + S + is V3', 'Tránh lặp Then... Next...'],
          ['Đổi dạng vật chất', 'is heated to form... / is ground into powder', 'Mô tả biến đổi nguyên liệu']
        ],
        note: 'Mọi chữ tiếng Anh in sẵn trên hình vẽ (kiln, mould, furnace, pellets) chính là từ vựng hợp pháp để bạn đưa vào câu bị động.'
      },
      step3: {
        wrong: 'Overall, the process makes plastic bottles. First workers sort bottles, then crush.',
        right: 'Overall, this seven-stage recycling process begins with collecting used bottles and ends with manufacturing new goods.',
        why: 'Overview câu sai quá cụt (chưa nói số bước, điểm đầu, điểm cuối), còn câu sau viết thiếu tân ngữ sau crush và dùng văn nói chủ động.'
      },
      step4: {
        b50: 'Next, a machine washes the crushed plastic. Then it heats the plastic into liquid. Then it makes pellets.',
        b65: '**Subsequently**, the crushed pieces **are thoroughly washed**, **after which** they **are heated** in a furnace to form liquid plastic and shaped into small pellets.',
        why: 'Đưa nguyên liệu (crushed pieces) làm chủ ngữ xuyên suốt giúp gộp 3 bước máy móc thành 1 câu mượt.'
      },
      step5: {
        q: 'Yếu tố nào KHÔNG NÊN xuất hiện trong bài viết Task 1 Process?',
        opts: [
          'Tổng số bước, điểm bắt đầu và điểm kết thúc trong đoạn Overview.',
          'Ý kiến bình luận cá nhân ở cuối bài (ví dụ: "In conclusion, recycling is very good for the Earth").',
          'Các cấu trúc bị động hiện tại đơn nối bằng Once và after which.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Đúng: Task 1 là báo cáo khách quan những gì có trên hình, tuyệt đối CẤM viết Kết bài nêu quan điểm cá nhân!',
        errWhy: 'Mọi bình luận chủ quan không có trên sơ đồ đều bị giám khảo trừ điểm Task Achievement.'
      }
    },
    {
      num: 20, id: 'w-mixed', alias: 'writing-t1-mixed', skill: 'writing', part: 'Task 1',
      shortTitle: 'MIXED CHARTS', title: 'Bài 20. Task 1: Mixed Charts (Biểu đồ kết hợp)',
      sub: 'Hai biểu đồ khác đơn vị: tách mỗi biểu đồ 1 Body, Overview nhắc đủ cả hai.',
      step1: {
        headline: 'Cạm bẫy Hard Cap lớn nhất của Mixed Charts là Overview chỉ mải nói biểu đồ 1 mà bỏ quên biểu đồ 2 -> khóa cứng TA Band 5.',
        points: [
          'Đừng cố gượng ép so sánh số % của biểu đồ tròn với số triệu đô của bảng số liệu vì chúng khác hẳn đơn vị đo.',
          'Chia cực nhàn: Body 1 viết trọn biểu đồ 1; Body 2 mở bằng "Turning to the table / pie chart," viết trọn biểu đồ 2.'
        ]
      },
      step2: {
        rows: [
          ['Intro (nối bằng while)', 'The line graph shows [hình 1], while the table gives data on [hình 2].', '1 câu gọn đủ 2 hình'],
          ['Overview (2 câu)', 'Câu 1 nêu ý chính hình 1. Meanwhile, câu 2 nêu đỉnh cao nhất hình 2.', 'Đảm bảo không bao giờ sót vế'],
          ['Body 1 & Body 2', 'Mỗi Body giải quyết gọn 1 hình theo đúng luật Dynamic hoặc Static', 'Rõ ràng, không rối đơn vị']
        ],
        note: 'Chỉ liên hệ 2 hình ở câu cuối nếu chúng thực sự ăn khớp trực tiếp (VD: khách tăng mạnh kéo doanh thu khách sạn đứng đầu).'
      },
      step3: {
        wrong: 'Overall, visitor numbers increased rapidly from 2010 to 2020. (Chấm hết Overview, quên nhắc bảng chi tiêu bên dưới!)',
        right: 'Overall, visitor numbers rose substantially over the decade. Meanwhile, accommodation accounted for the largest share of tourist spending in 2020.',
        why: 'Bỏ quên biểu đồ thứ 2 trong Overview bị tính là "incomplete overview", rơi thẳng vào mức trần Band 5 của tiêu chí TA.'
      },
      step4: {
        b50: 'The line graph shows visitors. The pie chart shows money. Visitors were 2 million and hotel was 50%.',
        b65: '**Turning to** the pie chart, **accommodation** absorbed half of all tourist **expenditure** (50%), **more than double** the share spent on food (22%).',
        why: 'Dùng cụm chuyển đoạn "Turning to..." tách bạch rõ sang biểu đồ 2 và áp dụng chuẩn so sánh tĩnh.'
      },
      step5: {
        q: 'Đề gồm 1 Line Graph (lượng rác nhựa 2000-2020) và 1 Pie Chart (các nguồn rác năm 2020). Bố cục nào chuẩn nhất?',
        opts: [
          'Trộn số tấn rác từng năm với số % nguồn rác vào chung từng câu ở cả 2 Body.',
          'Overview nêu đủ 2 ý chính của cả 2 hình; Body 1 tả xu hướng Line Graph (quá khứ); Body 2 so sánh tỷ trọng Pie Chart.',
          'Chỉ viết kỹ Line Graph vì nhiều số hơn, còn Pie Chart chép 1 câu cuối bài.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Rất sáng sủa: mỗi hình một đoạn riêng theo đúng bản chất dữ liệu, Overview bao quát trọn cả hai.',
        errWhy: 'Viết sơ sài 1 hình hoặc bỏ sót hình đó ở Overview sẽ bị khóa TA ở mức Band 5.'
      }
    },
    {
      num: 21, id: 'w-future', alias: 'writing-t1-future', skill: 'writing', part: 'Task 1',
      shortTitle: 'FUTURE CHARTS', title: 'Bài 21. Task 1: Future Charts (Có mốc dự báo)',
      sub: 'Cắt ranh giới tại năm hiện tại để tách rõ sự thật đã qua và dự báo tương lai.',
      step1: {
        headline: 'Biểu đồ chạy từ 2005 đến 2040 có một "vạch ranh giới ngầm" tại năm hiện tại. Dùng chung 1 thì cho cả bài là sai nặng GRA.',
        points: [
          'Cách chia Body sạch nhất: Body 1 mô tả chặng đã xảy ra (Quá khứ đơn); Body 2 chuyển sang chặng dự báo ("Looking ahead to 2040," + ngôn ngữ dự báo).',
          'Overview vẫn giữ nguyên tắc vàng: nêu xu hướng xuyên suốt từ đầu tới cuối kỳ dự báo mà không chép số lẻ.'
        ]
      },
      step2: {
        svg: SVGS.tenses3,
        rows: [
          ['Chặng đã qua (Body 1)', 'rose / declined / stood at', 'Sự thật lịch sử -> Quá khứ đơn'],
          ['Chuyển đoạn sang tương lai', 'Looking ahead to 2040, / Over the forecast period,', 'Báo hiệu rõ mốc chuyển thì'],
          ['Chặng dự báo (Body 2)', 'is projected / expected / forecast to + V', 'Xoay vòng, hạn chế lặp will']
        ],
        note: 'Nếu 1 đường đang giảm ở quá khứ nhưng được dự báo tăng ngược lại ở tương lai, nhớ nhấn mạnh bước ngoặt đó trong Overview!'
      },
      step3: {
        wrong: 'From 2010 to 2040, renewable energy increased from 15% to 65%.',
        right: 'Renewable energy rose from 15% in 2010 to 30% in 2020, and is projected to reach 65% by 2040.',
        why: 'Năm 2040 chưa tới nên viết "increased... to 65%" (đã tăng xong rồi) là sai thực tế thời gian.'
      },
      step4: {
        b50: 'In 2040, solar energy will be 65% and fossil fuels will fall to 15%.',
        b65: '**Looking ahead to 2040**, solar power **is projected to surge** to 65%, **conversely**, fossil fuel reliance **is forecast to shrink** to just 15%.',
        why: 'Cụm mở đoạn "Looking ahead to..." kết hợp 2 cấu trúc dự báo khác nhau giúp bài vượt hẳn ngưỡng Band 6.0.'
      },
      step5: {
        q: 'Đề biểu đồ 2010 - 2035 (viết ở thời điểm hiện tại). Câu nào sai thì?',
        opts: [
          'Between 2010 and 2020, rail passengers grew steadily to 4 million.',
          'By 2035, rail passenger numbers are expected to double to 8 million.',
          'In 2035, rail passenger numbers doubled to 8 million.'
        ],
        ans: 2, errCode: 'W-T',
        okWhy: 'Đúng: năm 2035 là tương lai nên chia quá khứ đơn "doubled" là lỗi sai thì trực tiếp.',
        errWhy: 'Mốc năm tương lai bắt buộc dùng cấu trúc dự báo (are expected to / will), không được chia quá khứ.'
      }
    },
    {
      num: 22, id: 'w-opinion', alias: 'writing-t2-opinion', skill: 'writing', part: 'Task 2',
      shortTitle: 'OPINION ESSAY', title: 'Bài 22. Task 2: Opinion (Agree or Disagree)',
      sub: 'Giữ vững 1 lập trường xuyên suốt và chứng minh sâu bằng chuỗi nhân quả P-E-E + Result.',
      step1: {
        headline: 'Đề hỏi "To what extent do you agree or disagree?" mà Mở bài bảo đồng ý, Kết bài lại đổi sang "tùy trường hợp" là tự sát điểm TR (Band 5).',
        points: [
          'Ở mức mục tiêu 6.0-6.5, chọn hẳn 1 phía (100% đồng ý hoặc 100% phản đối) giúp bài mạch lạc nhất: Body 1 là Lý do 1, Body 2 là Lý do 2 cùng bảo vệ phía đó.',
          'Mỗi Body chỉ đào sâu 1 ý lớn theo dây chuyền nhân quả: Luận điểm -> Vì sao thế -> Ví dụ thực tế -> Chốt hệ quả.'
        ]
      },
      step2: {
        svg: SVGS.peeChain,
        rows: [
          ['Intro (2 câu)', 'Paraphrase đề + I completely agree because [lý do 1] and [lý do 2].', 'Giám khảo biết ngay lập trường'],
          ['Body 1 & 2 (P-E-E-R)', 'Point -> Explain cơ chế -> Example thực tế -> Result (As a result,...)', 'Tránh liệt kê 3-4 ý vụn không giải thích'],
          ['Nối mạch thông minh', 'Dùng this policy / this shift thay vì nhét Firstly, Moreover mọi câu', 'Điểm CC nhảy từ 5.5 lên 6.5']
        ],
        note: 'Tuyệt đối không bịa số liệu thống kê giả kiểu "According to a Harvard study, 87.4% of people..." vì giám khảo biết ngay là bịa.'
      },
      step3: {
        wrong: 'I completely agree free buses are good. Body 1: Good for poor people. Body 2: However, free buses waste tax money and are crowded. Conclusion: Both sides are right.',
        right: 'I completely agree... Body 1: Eases financial burden on commuters. Body 2: Cuts traffic and emissions. Conclusion: Worthwhile investment for households and cities.',
        why: 'Bài sai bị "tiền hậu bất nhất": tuyên bố completely agree nhưng Body 2 và Kết bài lại tự đập lại chính mình -> mất điểm nhất quán lập trường.'
      },
      step4: {
        b50: 'Free buses save money for workers. Tickets are expensive. Workers can buy food. It is good.',
        b65: 'Free **public transit** brings clear financial relief to commuters. When daily fares are removed, **low-income workers** can redirect wages toward essentials like food, **making urban life fairer**.',
        why: 'Chuỗi nhân quả nối liền (bỏ vé -> dồn tiền mua nhu yếu phẩm -> đời sống công bằng hơn) thay vì 4 câu cụt.'
      },
      step5: {
        q: 'Vì sao không nên nhồi 4 lý do khác nhau vào cùng 1 đoạn Body 100 từ?',
        opts: [
          'Vì khi nhồi 4 ý vào 100 từ, mỗi ý chỉ có 1 câu khẳng định suông không kịp giải thích "tại sao" -> bị chấm underdeveloped ideas (TR Band 5).',
          'Vì giám khảo chỉ thích đọc đoạn văn có đúng 50 từ.',
          'Vì tiếng Anh cấm dùng dấu chấm câu quá 3 lần.'
        ],
        ans: 0, errCode: 'W-TA',
        okWhy: 'Chuẩn bản chất: IELTS chấm độ sâu lập luận (giải thích cơ chế + ví dụ), không chấm số lượng gạch đầu dòng.',
        errWhy: 'Liệt kê nhiều ý mà không giải thích nhân quả bị xếp vào lỗi ý chưa phát triển (underdeveloped).'
      }
    },
    {
      num: 23, id: 'w-discuss', alias: 'writing-t2-discussion', skill: 'writing', part: 'Task 2',
      shortTitle: 'DISCUSSION ESSAY', title: 'Bài 23. Task 2: Discuss Both Views & Opinion',
      sub: 'Bàn công bằng cả 2 góc nhìn xã hội rồi chốt rõ bạn đứng về bên nào.',
      step1: {
        headline: 'Đề có 2 lệnh rõ ràng: (1) Discuss both views VÀ (2) give your own opinion. Thiếu 1 trong 2 lệnh -> khóa cứng TR Band 5.',
        points: [
          'Luôn xếp phía bạn KHÔNG chọn vào Body 1 (viết khách quan: vì sao nhóm người kia nghĩ vậy), và đặt phía bạn ỦNG HỘ vào Body 2 để chốt thuyết phục hơn.',
          'Ở Body 1 phải dùng chủ ngữ khách quan ("Proponents of X argue that..."), đừng viết như chính ý bạn rồi sang Body 2 lại nói ngược lại!'
        ]
      },
      step2: {
        rows: [
          ['Intro', 'While some argue [View A], I agree with those who believe [View B].', 'Nêu đủ 2 vế + chốt ý mình ngay'],
          ['Body 1 (Phía kia)', 'On the one hand, supporters of [A] point out that...', 'Giải thích hợp lý, không dìm hàng thô'],
          ['Body 2 (Phía bạn)', 'On the other hand, I firmly believe [B] is wiser because...', 'Phân tích sâu P-E-E + Result']
        ],
        note: 'Đặt phía mình ủng hộ ở Body 2 giúp mạch bài nối thẳng xuống Conclusion cực kỳ tự nhiên, không bị gãy giọng.'
      },
      step3: {
        wrong: 'On the one hand, university is great. On the other hand, vocational jobs are great too. In conclusion, it depends on each person.',
        right: 'While university degrees suit academic careers, I personally believe vocational training is a more practical choice for many school leavers due to faster employment.',
        why: 'Trả lời "it depends" chung chung mà không nghiêng về hướng nào hoặc không đặt tiêu chí rõ ràng dễ bị chấm là "unclear position" (không rõ quan điểm cá nhân).'
      },
      step4: {
        b50: 'Some people think working early is good to get money. I think university is better for big jobs.',
        b65: '**While** entering the workforce early provides immediate income, **I align with those who argue that** **higher education** unlocks stronger long-term **career prospects**.',
        why: 'Mở bài chỉ 1 câu phức đã thâu tóm đủ cả 2 luồng quan điểm lẫn lập trường cá nhân sắc nét.'
      },
      step5: {
        q: 'Khi viết Body 1 (quan điểm phía bạn KHÔNG đồng tình), cách mở câu nào giúp không bị mâu thuẫn với ý kiến của bạn ở Body 2?',
        opts: [
          'I strongly believe that View A is 100% true...',
          'On the one hand, there are understandable reasons why some people advocate View A...',
          'View A is completely stupid and nobody thinks so...'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Đúng: bạn đóng vai người phân tích khách quan lý do của nhóm ủng hộ A, giữ nguyên lập trường riêng của bạn cho Body 2.',
        errWhy: 'Dùng "I strongly believe A" ở Body 1 rồi sang Body 2 lại "I believe B" là tự mâu thuẫn; còn chê bai cực đoan thì không được tính là "discuss".'
      }
    },
    {
      num: 24, id: 'w-outweigh', alias: 'writing-t2-outweigh', skill: 'writing', part: 'Task 2',
      shortTitle: 'OUTWEIGH ESSAY', title: 'Bài 24. Task 2: Advantages Outweigh Disadvantages',
      sub: 'Chứng minh bên thắng "nặng ký hơn" bằng độ sâu lập luận, không viết 50-50 hòa nhau.',
      step1: {
        headline: 'Outweigh nghĩa là đặt lên bàn cân xem bên nào NẶNG HƠN. Nếu viết 1 lợi ích 100 từ và 1 tác hại 100 từ ngang nhau, bạn chưa chứng minh được chữ "outweigh"!',
        points: [
          'Mất cân bằng có chủ đích: Body 1 nhượng bộ mặt yếu hơn (~80 từ, 1 ý kèm từ làm mềm Admittedly); Body 2 dồn sức cho mặt thắng thế (~115 từ, sâu và rõ hơn).',
          'Chú ý đề dùng số nhiều ("advantages / disadvantages"): an toàn nhất là nêu ít nhất 2 lợi ích (hoặc 2 mặt) để không bị bắt lỗi chỉ nêu 1 cái.'
        ]
      },
      step2: {
        svg: SVGS.outweighBars,
        rows: [
          ['Intro', 'Although [chủ đề] has minor drawbacks, its benefits far outweigh them.', 'Trả lời thẳng bên nào thắng'],
          ['Body 1 (Bên nhẹ)', 'Admittedly, one notable concern is that... (dùng may / slightly)', 'Thừa nhận nhưng giữ ở mức vừa'],
          ['Body 2 (Bên nặng)', 'Nevertheless, these issues are outweighed by... Firstly,... Moreover,...', 'Đè bẹp mặt yếu ở Body 1']
        ],
        note: 'Câu đầu Body 2 dùng cụm "However, this drawback is pale in comparison with..." hoặc "...is far outweighed by..." để bắc cầu trực tiếp sang bên thắng.'
      },
      step3: {
        wrong: 'Remote work has advantages and disadvantages. Body 1 lists pros. Body 2 lists cons. Conclusion: It has both good and bad sides.',
        right: 'Although remote work can slow team communication, I believe its advantages substantially outweigh this issue by saving commuting hours and cutting living costs.',
        why: 'Bài sai biến đề Outweigh thành bài liệt kê ưu/nhược điểm trung lập, bỏ quên hoàn toàn câu hỏi "bên nào nặng hơn?" -> khóa TR Band 5.'
      },
      step4: {
        b50: 'Working at home is lonely. However, it saves time on the road and gives flexibility.',
        b65: '**Admittedly**, remote work may cause mild isolation; **nevertheless**, this concern **is far outweighed by** the elimination of daily **commuting time** and healthier **work-life balance**.',
        why: 'Đặt hai vế lên cùng một bàn cân bằng cặp Admittedly... nevertheless... is far outweighed by.'
      },
      step5: {
        q: 'Nếu bạn chọn "Lợi ích vượt trội tác hại (Advantages outweigh disadvantages)", bố cục nào hợp logic nhất?',
        opts: [
          'Chỉ viết toàn lợi ích ở cả 2 Body, không thèm nhắc tới bất kỳ tác hại nào.',
          'Body 1 thừa nhận gọn tác hại (Admittedly...), sau đó Body 2 phân tích sâu các lợi ích lớn hơn để chứng minh sự áp đảo.',
          'Body 1 khen hết lời, Body 2 chê thảm hại rồi kết luận hòa nhau.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Chuẩn: muốn chứng minh A nặng hơn B thì trên bàn cân phải có mặt cả B (nhẹ) rồi A (nặng hơn) mới thuyết phục.',
        errWhy: 'Bỏ hẳn không nhắc mặt kia hoặc kết luận hòa 50-50 đều làm mất điểm trả lời trọng tâm câu hỏi Outweigh.'
      }
    },
    {
      num: 25, id: 'w-probsol', alias: 'writing-t2-problem-solution', skill: 'writing', part: 'Task 2',
      shortTitle: 'PROBLEM & SOLUTION', title: 'Bài 25. Task 2: Cause / Problem & Solution',
      sub: 'Khớp 1-1 từng nguyên nhân với đúng giải pháp bằng khung Ai làm -> Làm gì -> Kết quả.',
      step1: {
        headline: 'Viết giải pháp kiểu khẩu hiệu "Government should take action" hay "People should raise awareness" bị chấm điểm thấp vì sáo rỗng, không có cơ chế.',
        points: [
          'Nguyên tắc bắt bệnh bốc thuốc 1-1: Body 1 nêu Vấn đề A & B thì Body 2 phải đưa Giải pháp chữa đúng A & B (đừng bệnh đằng Đông thuốc đằng Tây!).',
          'Mỗi giải pháp phải chỉ rõ 3 mảnh: Chủ thể (Ai làm?) -> Hành động cụ thể (Làm bằng cách nào?) -> Tác động (Giải quyết được gì?).'
        ]
      },
      step2: {
        rows: [
          ['Đọc kỹ từ hỏi đề', 'Causes (nguyên nhân vì sao xảy ra) KHÁC Problems (hệ lụy gây ra)', 'Đừng trả lời nhầm Causes sang Effects!'],
          ['Body 1 (2 nguyên nhân)', 'The primary cause is... Another contributing factor is...', 'Giải thích rõ cơ chế dẫn tới vấn đề'],
          ['Body 2 (2 giải pháp 1-1)', '[Actor] should [Action], which would [Expected Result].', 'Cụ thể, thực tế, đo được kết quả']
        ],
        note: 'Thay câu rỗng "raise awareness" bằng hành động thật: "launch school campaigns educating children about sugar intake".'
      },
      step3: {
        wrong: 'Body 1: Traffic jams happen because buses are slow. Body 2: Therefore, people should protect forests and recycle plastic.',
        right: 'Body 1: Congestion stems from slow bus services. Body 2: City councils ought to invest in dedicated bus lanes so commuters switch from private cars.',
        why: 'Ở câu sai, giải pháp trồng rừng/tái chế nhựa chẳng liên quan gì tới nguyên nhân xe buýt chậm ở Body 1 -> đứt gãy hoàn toàn mạch lập luận.'
      },
      step4: {
        b50: 'Many city people do not exercise. The government should do something to help them.',
        b65: '**Local authorities** *(Ai)* should **build free outdoor gyms and safe cycling paths** *(Làm gì)*, **which would encourage** busy residents to exercise daily *(Kết quả)*.',
        why: 'Biến khẩu hiệu mơ hồ "do something" thành hành động chính sách cụ thể có kết quả rõ ràng.'
      },
      step5: {
        q: 'Đề hỏi: "What are the CAUSES of youth unemployment, and what SOLUTIONS can you suggest?" Body 1 bạn phải viết gì?',
        opts: [
          'Kể lể thất nghiệp làm giới trẻ buồn chán và tăng tội phạm (đây là hậu quả/problems, không phải causes!).',
          'Phân tích 2 nguyên nhân gốc rễ khiến người trẻ thất nghiệp (ví dụ: thiếu kỹ năng thực hành và tự động hóa).',
          'Nêu luôn 4 giải pháp ở cả Body 1 lẫn Body 2.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Đúng: đề hỏi Causes (nguyên nhân sinh ra thất nghiệp) thì Body 1 phải mổ xẻ lý do tại sao họ thất nghiệp.',
        errWhy: 'Nhầm Causes (nguyên nhân) thành Problems/Effects (hậu quả) là lỗi lạc đề cực phổ biến làm khóa TR Band 5.'
      }
    },
    {
      num: 26, id: 'w-twopart', alias: 'writing-t2-two-part', skill: 'writing', part: 'Task 2',
      shortTitle: 'TWO-PART QUESTION', title: 'Bài 26. Task 2: Two-Part / Direct Question',
      sub: 'Hai câu hỏi độc lập trong cùng 1 đề: chia đều mỗi Body trả lời trọn 1 câu.',
      step1: {
        headline: 'Đề có 2 dấu chấm hỏi riêng biệt. Viết dồn 160 từ cho câu 1 rồi chỉ viết qua loa 35 từ cho câu 2 sẽ bị khóa TR Band 5 vì trả lời lệch vế.',
        points: [
          'Intro chỉ cần 2 câu: Câu 1 paraphrase bối cảnh đề; Câu 2 trả lời tóm tắt cho CẢ câu hỏi 1 lẫn câu hỏi 2.',
          'Body 1 (~100 từ) trả lời sâu câu hỏi 1; Body 2 (~100 từ) trả lời sâu câu hỏi 2. Cân đối như hai nửa chiếc cân.'
        ]
      },
      step2: {
        rows: [
          ['Intro', 'Paraphrase hiện tượng + This trend stems from [trả lời câu 1], and I view it as a [positive/negative] shift [trả lời câu 2].', 'Bao trọn 2 dấu hỏi ngay từ đầu'],
          ['Body 1 (~100 từ)', 'Trả lời Câu hỏi 1 (thường hỏi Why / What factors)', '1-2 lý do giải thích đủ P-E-E'],
          ['Body 2 (~100 từ)', 'Trả lời Câu hỏi 2 (thường hỏi Positive/Negative hoặc How)', 'Chốt rõ thái độ + ví dụ thực tế']
        ],
        note: 'Trước khi sang Conclusion, đếm nhanh số dòng Body 1 và Body 2: hai đoạn xấp xỉ nhau là an toàn tuyệt đối.'
      },
      step3: {
        wrong: 'Đề: Why do people shop online? Is it positive or negative? -> Viết cả 2 Body giải thích lý do mua online, quên không đánh giá tích cực hay tiêu cực.',
        right: 'Body 1 phân tích 2 lý do mua hàng online (tiện lợi & dễ so giá). Body 2 đánh giá đây là xu hướng tích cực nhờ tiết kiệm thời gian cho người đi làm.',
        why: 'Bỏ quên câu hỏi thứ hai khiến bài chỉ hoàn thành 50% nhiệm vụ đề giao -> theo Band Descriptors tự động khóa trần TR Band 5.'
      },
      step4: {
        b50: 'People live alone for many reasons. Also, living alone can be good or bad.',
        b65: 'More adults are choosing solo living due to **financial independence** and career mobility, and I consider this a **largely positive development** that fosters personal autonomy.',
        why: 'Trả lời trực diện cả "vì sao" lẫn "tích cực hay tiêu cực" ngay câu Thesis mà không vòng vo né tránh.'
      },
      step5: {
        q: 'Cách chia bố cục nào an toàn nhất cho đề 2 câu hỏi trực tiếp?',
        opts: [
          'Trộn câu trả lời của cả 2 câu hỏi lẫn lộn trong mọi đoạn văn.',
          'Intro tóm tắt cả 2 câu trả lời; Body 1 giải quyết trọn Câu hỏi 1 (~100 từ); Body 2 giải quyết trọn Câu hỏi 2 (~100 từ).',
          'Trả lời Câu hỏi 1 ở Thân bài, còn Câu hỏi 2 để dành tới câu cuối Kết bài mới nhắc 1 dòng.'
        ],
        ans: 1, errCode: 'W-TA',
        okWhy: 'Chuẩn: tách riêng mỗi câu hỏi 1 Body giúp giám khảo chấm đủ độ sâu cho từng vế dễ dàng nhất.',
        errWhy: 'Để câu hỏi thứ 2 tới Kết bài mới trả lời 1 dòng bị tính là chưa phát triển ý cho vế thứ hai (TR Band 5).'
      }
    },

    // ==================== TRỤ CỘT 2: READING ACADEMIC (BÀI 27 - 34) ====================
    {
      num: 27, id: 'r-gapfill', alias: 'reading-p1-gap-fill', skill: 'reading', part: 'Passage 1',
      shortTitle: 'GAP FILL COMPLETION', title: 'Bài 27. Reading: Note / Summary Completion',
      sub: 'Mỏ điểm dễ ăn nhất Reading: đoán loại từ trước, bê nguyên chữ gốc trong bài vào.',
      step1: {
        headline: '90% câu điền từ đi theo đúng thứ tự bài đọc. Mất điểm ở dạng này chủ yếu do vượt quá số từ quy định hoặc tự ý biến đổi từ gốc.',
        points: [
          'Luôn khoanh giới hạn từ đầu tiên: ONE WORD ONLY nghĩa là viết 2 chữ (kể cả thêm mạo từ "a/the") lập tức bị máy chấm 0 điểm.',
          'Nhìn từ đứng sát trước/sau chỗ trống để khóa loại từ (cần danh từ số ít, số nhiều hay động từ?) trước khi đưa mắt lên bài đọc.'
        ]
      },
      step2: {
        rows: [
          ['Sau a / an / each', 'Danh từ đếm được SỐ ÍT', 'an effective [method]'],
          ['Sau many / several / various', 'Danh từ đếm được SỐ NHIỀU (-s)', 'various [species / methods]'],
          ['Sau very little / much', 'Danh từ KHÔNG đếm được', 'minimal upkeep = very little [upkeep]']
        ],
        note: 'Khi tìm thấy từ khớp nghĩa trong bài đọc, hãy CHÉP NGUYÊN VĂN chính tả từ đó xuống, không tự chế đổi dạng từ.'
      },
      step3: {
        wrong: 'Đề (ONE WORD ONLY): Solar panels need very little ______. Bài đọc: "...require minimal upkeep". Điền: "minimal upkeep" hoặc "upkeeps".',
        right: 'Điền đúng 1 từ nguyên bản trong bài: upkeep',
        why: 'Chữ "minimal" trong bài đã được đề paraphrase thành "very little" rồi; viết lặp "minimal upkeep" vừa thừa nghĩa vừa vượt giới hạn 1 từ.'
      },
      step4: {
        b50: 'Đọc mò từ đầu bài tới cuối bài để tìm đúng chữ "need very little" (không bao giờ thấy!).',
        b65: 'Bắt cặp đổi từ: **need** = **require**, **very little** = **minimal** -> từ đứng ngay sau minimal là **upkeep** chính là đáp án.',
        why: 'IELTS Reading luôn đổi động từ/tính từ xung quanh chỗ trống bằng từ đồng nghĩa (paraphrase), chỉ giữ nguyên từ đáp án.'
      },
      step5: {
        q: 'Đề ghi "ONE WORD AND/OR A NUMBER". Câu hỏi: " Pandas are on ______ from China." Bài đọc: "Giant pandas are on loan from China." Bạn điền gì?',
        opts: [
          'on loan',
          'loan',
          'loans'
        ],
        ans: 1, errCode: 'R-V',
        okWhy: 'Chính xác: trước chỗ trống đề đã in sẵn chữ "on", nên chỉ điền đúng chữ "loan" để ghép thành "on loan".',
        errWhy: 'Điền "on loan" làm câu thành "are on on loan" (sai ngữ pháp lặp từ); tự thêm -s thành "loans" làm sai từ gốc trong bài.'
      }
    },
    {
      num: 28, id: 'r-shortans', alias: 'reading-p1-short-answer', skill: 'reading', part: 'Passage 1',
      shortTitle: 'SHORT ANSWER', title: 'Bài 28. Reading: Short Answer Questions',
      sub: 'Đi xuôi 100% theo bài đọc: cắt sạch mạo từ/giới từ thừa để vừa khít giới hạn từ.',
      step1: {
        headline: 'Học sinh tìm đúng câu chứa đáp án trong bài nhưng vẫn 0 điểm vì chép cả cụm dài dính giới từ "in the..." vượt quá 2 từ.',
        points: [
          'Gạch chân từ để hỏi để khóa mục tiêu quét: When (tìm mốc thời gian), Who (người/tổ chức), Where (địa điểm), How many (con số).',
          'Từ ghép có gạch nối ở giữa như "long-term" hay "part-time" được IELTS quy ước tính là 1 TỪ.'
        ]
      },
      step2: {
        rows: [
          ['When did...?', 'Quét tìm năm, thập kỷ, thế kỷ', 'Bài: "in the late 1990s" -> Ghi: late 1990s'],
          ['Which group / Who...?', 'Quét danh từ chỉ người/nhóm', 'Bài: "by local fishermen" -> Ghi: local fishermen'],
          ['What substance...?', 'Quét danh từ vật chất/hóa chất', 'Cắt bỏ the / a nếu chạm trần số từ']
        ],
        note: 'Luôn đếm lại số chữ sau khi viết: nếu giới hạn TWO WORDS mà bạn viết "in the 1990s" (3 chữ) là mất điểm oan!'
      },
      step3: {
        wrong: 'Giới hạn: NO MORE THAN TWO WORDS. Hỏi: When did the project begin? Bài: "in the late 1990s". Điền: in the 1990s.',
        right: 'Điền gọn đúng trọng tâm: late 1990s (2 đơn vị, giữ trọn nghĩa "cuối thập niên 90").',
        why: 'Trả lời câu hỏi ngắn không cần viết thành cụm giới từ đầy đủ; nhét "in the" làm lố giới hạn từ và mất luôn chữ quan trọng "late".'
      },
      step4: {
        b50: 'Đọc từng câu dịch nghĩa cả đoạn văn để trả lời 1 câu hỏi "How much...".',
        b65: 'Thấy "How much" + tên riêng -> quét mắt tìm ký hiệu tiền tệ / phần trăm quanh tên riêng -> kiểm tra paraphrase động từ rồi trích đúng con số.',
        why: 'Định vị bằng tên riêng và con số giúp giải quyết mỗi câu Short Answer chỉ trong 40 giây.'
      },
      step5: {
        q: 'Giới hạn: NO MORE THAN TWO WORDS. Bài đọc: "The bridge was damaged by a severe winter storm." Hỏi: "What damaged the bridge?" Đáp án nào tối ưu nhất?',
        opts: [
          'by a storm (3 từ)',
          'winter storm (2 từ)',
          'a severe winter storm (4 từ)'
        ],
        ans: 1, errCode: 'DQ',
        okWhy: 'Đúng: cắt bỏ giới từ/mạo từ thừa, giữ được danh từ chính kèm tính từ phân loại trong đúng 2 từ.',
        errWhy: 'Vượt quá giới hạn TWO WORDS (3 hoặc 4 từ) bị máy chấm gạch sai tự động 100%.'
      }
    },
    {
      num: 29, id: 'r-tfng', alias: 'reading-p1-tfng', skill: 'reading', part: 'Passage 1',
      shortTitle: 'TRUE / FALSE / NOT GIVEN', title: 'Bài 29. Reading: True / False / Not Given (Sự thật)',
      sub: 'Phân biệt rạch ròi "trái ngược trực tiếp" (FALSE) và "không đủ dữ kiện" (NOT GIVEN).',
      step1: {
        headline: 'Bạn nhầm FALSE với NOT GIVEN vì dùng kiến thức ngoài đời tự suy diễn thay vì chỉ nhìn vào câu bằng chứng trên giấy.',
        points: [
          'Test lật ngược 3 giây: Giả sử bài đọc đúng 100%, câu hỏi có BẮT BUỘC phải sai không? Nếu bắt buộc sai (mâu thuẫn trực tiếp) -> FALSE. Nếu "có thể đúng cũng có thể sai, bài chưa nhắc tới khía cạnh đó" -> NOT GIVEN.',
          'Soi ngay các từ giới hạn mức độ (all, only, always, completely): bài nói "most" (đa số) mà câu hỏi đổi thành "all" (tất cả) -> chắc chắn FALSE!'
        ]
      },
      step2: {
        svg: SVGS.tfngLogic,
        rows: [
          ['all / every <-> some / most', 'Mâu thuẫn tập hợp -> FALSE', 'Không phải 100% đều như vậy'],
          ['only / sole <-> one of several', 'Mâu thuẫn duy nhất vs một phần -> FALSE', 'Cực hay gặp ở Passage 1 & 2'],
          ['Thêm phép so sánh ngoài bài', 'Bài nói "tươi hơn", đề hỏi "ngọt hơn" -> NOT GIVEN', 'Tuyệt đối cấm đoán mò!']
        ],
        note: 'TFNG đi theo đúng thứ tự bài đọc: nếu đã tìm thấy câu 1 ở đoạn A và câu 3 ở đoạn C, thì câu 2 chắc chắn nằm kẹp ở đoạn B!'
      },
      step3: {
        wrong: 'Bài: "Electric buses offset costs in most cities, and they run smoothly." Câu hỏi: "Electric buses are quieter than diesel buses." Chọn TRUE vì ngoài đời xe điện êm hơn.',
        right: 'Chọn NOT GIVEN (vì bài chỉ nói "run smoothly" - chạy êm mượt, hoàn toàn không so sánh độ ồn với xe dầu diesel).',
        why: 'Mọi kiến thức thực tế bạn biết ngoài phòng thi đều vô giá trị nếu trên trang giấy không có chữ nào nhắc tới tiếng ồn (noise/quiet) và xe diesel.'
      },
      step4: {
        b50: 'Thấy câu hỏi có từ "electric buses" và "five years" giống hệt trong bài đọc -> khoanh vội TRUE.',
        b65: 'Khoanh tròn chữ giới hạn **All cities** trong câu hỏi -> đối chiếu với **most cities** trong bài đọc -> mâu thuẫn phạm vi nên chốt **FALSE**.',
        why: 'Trùng từ khóa danh từ chỉ giúp định vị chỗ đọc; đúng hay sai nằm ở động từ và từ chỉ mức độ (all/most/only).'
      },
      step5: {
        q: 'Bài đọc: "Vertical farms currently grow fast-growing herbs rather than staple grains like wheat." Câu hỏi: "All staple crops like wheat are now profitably grown in vertical farms." Chọn gì?',
        opts: [
          'TRUE',
          'FALSE',
          'NOT GIVEN'
        ],
        ans: 1, errCode: 'R-R',
        okWhy: 'Chính xác: cụm "rather than staple grains like wheat" bác bỏ trực tiếp việc trồng lúa mì đại trà -> FALSE.',
        errWhy: 'Bài đã nêu rõ "rather than wheat" (chứ không phải lúa mì), tức có bằng chứng phủ định trực tiếp chứ không phải thiếu thông tin.'
      }
    },
    {
      num: 30, id: 'r-ynng', alias: 'reading-p2-ynng', skill: 'reading', part: 'Passage 2',
      shortTitle: 'YES / NO / NOT GIVEN', title: 'Bài 30. Reading: Yes / No / Not Given (Quan điểm)',
      sub: 'Tách bạch thái độ của TÁC GIẢ bài viết với lời trích dẫn của người khác.',
      step1: {
        headline: 'YNNG hỏi "quan điểm của người viết bài (the writer)". Bẫy hiểm nhất là trích lời một tiến sĩ nói A, rồi tác giả lật lại bác bỏ ngay sau đó!',
        points: [
          'Luôn đọc hết câu sau chữ "yet / however / but": các động từ như overlooks (bỏ sót), fails to consider, is questionable chính là tiếng nói thật của tác giả.',
          'Kiểm tra kỹ tờ đề: đề hỏi YES/NO mà quen tay ghi TRUE/FALSE vào phiếu là mất điểm oan câu đó.'
        ]
      },
      step2: {
        rows: [
          ['Tác giả đồng tình', 'rightly points out / compelling evidence', 'Tác giả đứng cùng phe -> YES'],
          ['Tác giả phản bác ngầm', 'claims..., yet this overlooks / fails to account for...', 'Tác giả bác bỏ lời trích dẫn -> NO'],
          ['Chỉ trích dẫn trung lập', 'Dr. Lee suggests A, while Dr. Kim argues B (không bình luận)', 'Hỏi ý tác giả nghiêng bên nào -> NOT GIVEN']
        ],
        note: 'Động từ thái độ (overlooks, exaggerates, convincingly demonstrates) mới là chìa khóa chốt đáp án YNNG.'
      },
      step3: {
        wrong: 'Bài: "Critics claim AI will replace teachers, yet this overlooks the emotional care children need." Đề: "The writer believes AI will replace teachers." Chọn YES vì thấy câu đầu có chữ replace teachers.',
        right: 'Chọn NO (chữ "yet this overlooks..." cho thấy tác giả phản bác lại nhận định của giới phê bình).',
        why: 'Vế đầu là ý của "Critics", không phải ý của "The writer". Tác giả dùng "this overlooks" để chỉ ra nhận định đó thiếu sót.'
      },
      step4: {
        b50: 'Đọc nửa câu đầu thấy trùng ý là dừng lại chọn đáp án ngay.',
        b65: 'Đọc trọn qua bản lề đảo chiều **yet / however** để xác định xem **tác giả** đang khen (`valid`) hay đang chê (`flawed / overlooks`) ý kiến đó.',
        why: '90% bẫy YNNG ở Passage 2-3 nằm ở nửa sau của câu phức nhượng bộ.'
      },
      step5: {
        q: 'Bài đọc: "Some investors argue indoor farming will feed the whole planet; however, such optimism ignores its massive electricity cost." Đề: "The writer shares investors\' confidence that indoor farming can feed the world." Chọn gì?',
        opts: [
          'YES',
          'NO',
          'NOT GIVEN'
        ],
        ans: 1, errCode: 'R-R',
        okWhy: 'Đúng: cụm "however, such optimism ignores..." khẳng định tác giả KHÔNG đồng tình với sự lạc quan của nhà đầu tư -> NO.',
        errWhy: 'Tác giả đã trực tiếp bác bỏ sự tự tin đó bằng cụm "ignores its massive electricity cost", nên là NO chứ không phải YES hay NOT GIVEN.'
      }
    },
    {
      num: 31, id: 'r-headings', alias: 'reading-p2-headings', skill: 'reading', part: 'Passage 2',
      shortTitle: 'MATCHING HEADINGS', title: 'Bài 31. Reading: Matching Headings (Tiêu đề đoạn)',
      sub: 'Tìm mục đích bao trùm cả đoạn (Whole Aim), không sập bẫy từ lặp ở câu ví dụ phụ.',
      step1: {
        headline: 'Người ra đề luôn lấy 1 chi tiết ví dụ nhỏ ở giữa đoạn để chế thành 1 Heading giả có từ khóa giống hệt -> ai dò từ trùng là sập bẫy 100%.',
        points: [
          'Đánh dấu nhanh M/E/Ex/C: đọc kỹ 2 câu đầu + quét chữ đảo chiều (However/Yet ở giữa) + câu chốt cuối. Bỏ lướt qua câu có "For example / For instance" (Ex).',
          'Tự tóm ý chính đoạn văn bằng 4-5 chữ tiếng Việt trong đầu TRƯỚC KHI nhìn xuống danh sách tiêu đề La Mã (i, ii, iii...).'
        ]
      },
      step2: {
        rows: [
          ['Câu 1-2 không có đảo chiều', 'Thường là câu chủ đề (Main idea - M)', 'Kiểm tra câu cuối xem có mở rộng thêm không'],
          ['Câu 2-3 có However / Yet / But', 'Ý chính thật sự nằm NGAY SAU chữ However!', 'Câu 1 chỉ là nền dẫn chuyện cũ'],
          ['Câu có For example / such as', 'Chỉ là ví dụ minh họa (Ex)', 'Loại ngay mọi Heading chỉ nhắc tên ví dụ này!']
        ],
        note: 'Làm Matching Headings cuối cùng trong Passage (hoặc làm đoạn ngắn nhất trước) sẽ nhanh gấp đôi vì bạn đã quen nội dung bài.'
      },
      step3: {
        wrong: 'Đoạn văn bàn về nguyên nhân đô thị hóa ở châu Á, giữa đoạn có 1 câu: "For instance, Tokyo\'s subway carries millions daily." Chọn ngay Heading: "The efficiency of Tokyo\'s subway".',
        right: 'Loại Heading tàu điện Tokyo (vì chỉ là ví dụ phụ Ex); chọn Heading bao quát cả đoạn: "Drivers of rapid Asian urbanisation".',
        why: 'Tàu điện Tokyo chỉ xuất hiện ở 1 câu làm minh chứng nhỏ; nó không thể làm tiêu đề đại diện cho cả đoạn văn 8 câu.'
      },
      step4: {
        b50: 'Đọc danh sách 9 Headings trước rồi hoa mắt đi dò từng chữ lặp lại trong từng đoạn.',
        b65: 'Đọc câu mở + câu sau **However** + câu kết của Đoạn B -> tự chốt "chi phí cản trở xe điện" -> chiếu xuống bảng chọn đúng **Financial barriers to adoption**.',
        why: 'Tự tóm ý trước giúp não bạn làm chủ, không bị 3-4 tiêu đề nhiễu kéo lệch hướng.'
      },
      step5: {
        q: 'Câu 1 đoạn C viết: "For decades, historians believed ancient maps were purely decorative." Câu 2 viết: "However, recent X-ray scans reveal they were accurate navigation tools." Ý chính đoạn C nằm ở đâu?',
        opts: [
          'Bản đồ cổ chỉ dùng để trang trí cho đẹp.',
          'Phát hiện mới sau chữ However: bản đồ cổ thực chất là công cụ định vị chính xác.',
          'Cách chế tạo máy chụp tia X hiện đại.'
        ],
        ans: 1, errCode: 'R-L',
        okWhy: 'Chuẩn: câu 1 chỉ nêu quan niệm cũ làm bàn đạp, chữ "However" ở câu 2 mới lật ra thông điệp chính của cả đoạn.',
        errWhy: 'Khi đoạn văn mở đầu bằng quan niệm cũ rồi lật bằng "However", chọn ý câu 1 là sập bẫy nền dẫn nhập.'
      }
    },
    {
      num: 32, id: 'r-features', alias: 'reading-p2-features', skill: 'reading', part: 'Passage 2',
      shortTitle: 'MATCHING FEATURES', title: 'Bài 32. Reading: Matching Features (Nối tên riêng)',
      sub: 'Câu hỏi KHÔNG theo thứ tự: khoanh tròn mọi tên riêng một lượt rồi mới đối chiếu.',
      step1: {
        headline: 'Dạng nối phát biểu với tên nhà khoa học (A. Dr Smith, B. Prof Jones...) bị xáo trộn thứ tự. Đi tìm từng câu hỏi 1 sẽ khiến bạn đọc đi đọc lại bài 5 lần!',
        points: [
          'Chiến thuật quét 1 lượt: cầm bút quét dọc cả bài đọc, khoanh tròn TẤT CẢ những chỗ xuất hiện tên A, B, C, D trước tiên.',
          'Xử lý tên nào chỉ xuất hiện đúng 1 lần trước (dễ chốt nhất), sau đó mới đọc các tên xuất hiện ở 2-3 đoạn.'
        ]
      },
      step2: {
        rows: [
          ['Bước 1: Khoanh mốc cố định', 'Quét tên người / năm / quốc gia viết hoa', 'Mất đúng 45 giây cho cả bài'],
          ['Bước 2: Đọc quanh tên + đại từ', 'Đọc câu có tên đó + câu kế tiếp có He / She / This researcher', 'Ý chính hay nằm ở câu đại từ kế sau!'],
          ['Bước 3: Chú ý dòng NB', 'NB: You may use any letter more than once', '95% sẽ có 1 tên được chọn 2 lần']
        ],
        note: 'Đừng chỉ nhìn câu có in tên Dr. Smith; câu ngay sau nó bắt đầu bằng "He insists that..." mới thường là câu chứa đáp án.'
      },
      step3: {
        wrong: 'Đọc câu hỏi số 1 -> dò từ đoạn A tới đoạn G. Xong đọc câu hỏi số 2 -> lại dò từ đoạn A tới đoạn G lần nữa (hết sạch giờ!).',
        right: 'Khoanh hết vị trí của 4 nhà khoa học A, B, C, D trên bài đọc. Đọc phát biểu của ông A rồi nhìn lướt 5 câu hỏi xem khớp câu nào thì điền luôn.',
        why: 'Đi từ "Tên riêng trong bài -> danh sách câu hỏi" giúp bạn chỉ phải đọc lời của mỗi chuyên gia đúng 1 lần duy nhất.'
      },
      step4: {
        b50: 'Thấy tên Prof. Clark nằm gần chữ "climate" là nối đại với câu hỏi có chữ "climate".',
        b65: 'Đọc kỹ động từ thái độ của Prof. Clark (**questions the reliability of** early data) -> khớp với câu hỏi **expressed doubts about** initial findings.',
        why: 'Hai nhà khoa học cùng bàn về "climate", khác nhau hoàn toàn ở chỗ người A ủng hộ còn người B nghi ngờ (doubts).'
      },
      step5: {
        q: 'Tại sao phải đọc thêm 1-2 câu ngay sau câu xuất hiện tên riêng của nhà nghiên cứu?',
        opts: [
          'Vì câu sau thường dùng đại từ "He / She / They" để nêu tiếp kết luận thật sự của chính nhà nghiên cứu đó.',
          'Vì quy định phòng thi bắt buộc gạch chân cả đoạn.',
          'Để đếm tổng số từ của đoạn văn.'
        ],
        ans: 0, errCode: 'R-G',
        okWhy: 'Đúng: người ra đề rất hay đặt tên ở câu giới thiệu, rồi dùng "She argues that..." ở câu kế tiếp để gài đáp án.',
        errWhy: 'Bỏ qua câu chứa đại từ quy chiếu (He/She) ngay phía sau sẽ làm bạn lỡ mất phát biểu quan trọng nhất của nhân vật đó.'
      }
    },
    {
      num: 33, id: 'r-endings', alias: 'reading-p3-endings', skill: 'reading', part: 'Passage 3',
      shortTitle: 'SENTENCE ENDINGS', title: 'Bài 33. Reading: Matching Sentence Endings',
      sub: 'Lọc ngữ pháp trước để gạch bỏ một nửa đuôi câu sai, rồi kiểm tra chiều nhân quả.',
      step1: {
        headline: 'Tin vui: nửa đầu câu hỏi (1, 2, 3...) luôn đi THEO ĐÚNG THỨ TỰ bài đọc. Bẫy nằm ở danh sách đuôi câu (A-G) dài hơn số câu hỏi và rất dễ đảo ngược nhân quả.',
        points: [
          'Lọc ngữ pháp 5 giây: nửa đầu kết thúc bằng giới từ "by / of" thì đuôi phải là Noun/V-ing; kết thúc bằng "to" (chỉ mục đích) thì đuôi phải là V nguyên mẫu.',
          'Định vị câu gốc trong bài đọc theo nửa đầu, hiểu rõ ý rồi mới xuống chọn đuôi khớp cả ngữ pháp lẫn chiều nguyên nhân -> kết quả.'
        ]
      },
      step2: {
        rows: [
          ['Lọc 1: Khớp khung ngữ pháp', '...resulted in + [Noun/V-ing] / ...aimed to + [V]', 'Loại nhanh các đuôi lệch cấu trúc'],
          ['Lọc 2: Chiều nhân quả', 'A dẫn tới B KHÁC HẲN A bị gây ra bởi B', 'Soi kỹ led to vs stemmed from'],
          ['Lọc 3: Không ghép theo cảm tính', 'Nhiều đuôi ghép vào nghe rất xuôi tai ngoài đời nhưng trái bài đọc', 'Luôn đối chiếu câu bằng chứng gốc']
        ],
        note: 'Đừng bao giờ ghép nửa đầu với nửa đuôi trước khi tìm thấy đoạn văn gốc trong bài, vì các đuôi nhiễu được viết rất hợp logic đời thường.'
      },
      step3: {
        wrong: 'Bài: "Lack of sleep impairs memory retention." Nửa đầu: "Poor memory retention..." -> Chọn đuôi "...causes severe sleep deprivation" (Đảo ngược nhân quả!).',
        right: 'Nửa đầu: "Poor memory retention..." -> Chọn đuôi "...often results from insufficient sleep."',
        why: 'Bài gốc nói "thiếu ngủ gây giảm trí nhớ" (Thiếu ngủ -> Giảm nhớ). Đuôi sai lật ngược thành "Giảm nhớ gây thiếu ngủ".'
      },
      step4: {
        b50: 'Ngồi thử ghép từng câu 1 với cả 7 đuôi A, B, C, D, E, F, G xem câu nào đọc lên nghe hay thì chọn.',
        b65: 'Định vị từ khóa nửa đầu câu 1 ở đoạn B -> đọc câu bằng chứng -> gạch loại các đuôi ngược chiều nhân quả -> chốt đuôi paraphrase chuẩn nhất.',
        why: 'Bám vào bài đọc giúp miễn nhiễm hoàn toàn với các đuôi nhiễu "nghe hợp lý ngoài đời".'
      },
      step5: {
        q: 'Bài đọc: "Higher carbon taxes pushed manufacturers to adopt cleaner machinery." Nửa đầu: "Introducing higher carbon taxes..." khớp với đuôi nào?',
        opts: [
          '...was the result of cleaner factory machinery.',
          '...encouraged factories to switch to less polluting equipment.',
          '...prevented manufacturers from buying new equipment.'
        ],
        ans: 1, errCode: 'R-G',
        okWhy: 'Đúng cả chiều nhân quả lẫn paraphrase: pushed = encouraged, adopt cleaner machinery = switch to less polluting equipment.',
        errWhy: 'Đáp án A đảo ngược kết quả thành nguyên nhân ("was the result of"); đáp án C ngược hẳn nghĩa ("prevented").'
      }
    },
    {
      num: 34, id: 'r-mcq', alias: 'reading-p3-mcq', skill: 'reading', part: 'Passage 3',
      shortTitle: 'READING MCQ 4 BẪY', title: 'Bài 34. Reading: Multiple Choice & Loại 3 bẫy nhiễu',
      sub: 'Che 4 lựa chọn A-D lại để đọc câu bằng chứng trước, sau đó gạch loại 3 bẫy kinh điển.',
      step1: {
        headline: 'Ở Passage 3, cả 4 đáp án A, B, C, D đều nhặt các từ có xuất hiện trong đoạn văn. Đọc A-D trước khi đọc bài sẽ làm não bạn bị nhiễu loạn.',
        points: [
          'Bước 1: Chỉ đọc câu hỏi gốc (che A-D), tìm đúng 2-3 câu bằng chứng trong bài và tự hiểu ý chính.',
          'Bước 2: Mở A-D ra, chủ động tìm điểm SAI để gạch bỏ 3 câu nhiễu thay vì tìm câu có nhiều từ trùng nhất.'
        ]
      },
      step2: {
        rows: [
          ['Bẫy 1: Trộn từ (Word salad)', 'Lấy đúng từ vựng trong bài nhưng ghép sai chủ ngữ hoặc sai mục đích', 'Nguy hiểm nhất với người Band 5.0!'],
          ['Bẫy 2: Cực đoan hóa', 'Nhét thêm the only reason, completely, always, impossible', 'Bài gốc chỉ nói one factor / often'],
          ['Bẫy 3: Đúng 1 nửa / Ngoài bài', 'Nửa đầu câu đúng nhưng nửa sau suy diễn không có trong văn bản', 'Sai 1 chữ cuối cũng phải gạch bỏ!']
        ],
        note: 'Đáp án đúng ở Passage 3 gần như KHÔNG BAO GIỜ chép lại y nguyên từ khóa của bài đọc mà luôn đổi sang cụm paraphrase.'
      },
      step3: {
        wrong: 'Bài: " cost was one barrier, alongside strict safety laws." Chọn A: "High cost was the sole obstacle preventing expansion" (vì thấy chữ cost và barrier!).',
        right: 'Loại A vì chữ "the sole obstacle" (rào cản duy nhất) trái với "one barrier, alongside...". Chọn đáp án diễn đạt "a combination of financial and legal hurdles".',
        why: 'Chỉ một chữ nhỏ "sole" (duy nhất) đã biến một chi tiết có thật trong bài thành câu khẳng định sai.'
      },
      step4: {
        b50: 'Đọc A, B, C, D thấy câu C có 3 từ giống y hệt trong đoạn văn -> khoanh C.',
        b65: 'Gạch C vì ghép sai quan hệ nhân quả (Word salad); gạch A vì có chữ **never** cực đoan; chốt B vì paraphrase chuẩn ý câu bằng chứng.',
        why: 'Phương pháp loại trừ điểm sai giúp bạn chắc chắn 100% ngay cả ở các câu học thuật trừu tượng nhất.'
      },
      step5: {
        q: 'Bài đọc: "While early steam engines were inefficient, they laid the foundation for modern rail transport." Đáp án MCQ nào đúng?',
        opts: [
          'Early steam engines were highly efficient from the very beginning.',
          'Despite initial limitations, early steam engines paved the way for contemporary railways.',
          'Modern rail transport completely stopped using ideas from early engines.'
        ],
        ans: 1, errCode: 'R-V',
        okWhy: 'Chuẩn paraphrase toàn diện: inefficient = initial limitations; laid the foundation for = paved the way for.',
        errWhy: 'Câu A và C đều nói ngược trực tiếp với thông tin trong câu gốc.'
      }
    },

    // ==================== TRỤ CỘT 3: LISTENING (BÀI 35 - 38) ====================
    {
      num: 35, id: 'l-form', alias: 'listening-p1-distractor', skill: 'listening', part: 'Part 1',
      shortTitle: 'PART 1 BẪY TỰ SỬA', title: 'Bài 35. Listening Part 1: Điền biểu mẫu & Bẫy tự sửa',
      sub: 'Đừng vội mừng khi nghe thấy con số đầu tiên: đáp án thật thường nằm sau chữ "sorry / actually".',
      step1: {
        headline: 'Part 1 là mỏ điểm phải lấy 8-10/10 câu. Người ra đề luôn cho nhân vật nói nhầm ngày/giá tiền trước rồi mới tự sửa lại để bẫy người ghi vội.',
        points: [
          'Nghe thấy số/ngày đầu tiên cứ ghi nháp nhẹ, nhưng tai phải căng thêm 3 giây chờ các từ bẻ lái: "Oh wait / Sorry, I mean / Actually / instead".',
          'Quy tắc sinh tồn cả bài nghe: Miss -> Move on -> Reconnect (Lỡ 1 câu là bỏ qua ngay lập tức để đón từ khóa câu sau, tiếc 5 giây là mất dây chuyền 3 câu!).'
        ]
      },
      step2: {
        rows: [
          ['Bẫy tự sửa trực tiếp', 'Oh sorry, not Tuesday, make that Thursday instead.', 'Xóa Tuesday -> chốt Thursday'],
          ['Bẫy giá cũ vs giá mới', 'It used to be £35, but this term it is £28.', 'Đọc kỹ đề hỏi giá hiện tại hay cũ'],
          ['Bẫy âm số -teen vs -ty', '15 (fif-TEEN nhấn âm 2) vs 50 (FIF-ty nhấn âm 1)', 'Và đừng viết lặp ký hiệu £, % đã in sẵn!']
        ],
        note: 'Khi đánh vần tên riêng / mã bưu điện: chú ý cặp chữ dễ lộn A - E - I, G - J, và "double L" (LL).'
      },
      step3: {
        wrong: 'Đề in sẵn: "Fee: £ ______". Audio: "The fee is £45... oh, that is for non-members; for students it is £30." Điền: £45 (chốt sớm) hoặc £30 (lặp ký hiệu £).',
        right: 'Điền đúng con số: 30 (hoặc thirty).',
        why: '£45 là bẫy sai đối tượng (non-members). Và trên đề đã in sẵn dấu £ trước chỗ trống, viết thêm £30 nữa sẽ thành "£ £30" gây lỗi định dạng.'
      },
      step4: {
        b50: 'Nghe thấy chữ "Wednesday" là cắm cúi nắn nót viết thật đẹp, không nghe câu đính chính ngay phía sau.',
        b65: 'Ghi nhanh "Wed", tai vẫn bám theo chữ **actually, Wednesday is fully booked, so Thursday** -> gạch Wed viết **Thursday**.',
        why: 'Giữ tai mở thêm 1 nhịp câu sau đáp án đầu tiên giúp bạn thoát 90% bẫy Part 1.'
      },
      step5: {
        q: 'Audio: "We planned the tour for 14 July, though due to rain we pushed it back to 16 July." Đề hỏi: "Final date of the tour: ______". Điền gì?',
        opts: [
          '14 July',
          '16 July',
          '14 or 16 July'
        ],
        ans: 1, errCode: 'AT',
        okWhy: 'Đúng: 14 July chỉ là kế hoạch cũ ("planned"), cụm "pushed it back to 16 July" chốt ngày diễn ra cuối cùng.',
        errWhy: '14 July là bẫy kế hoạch ban đầu đã bị hủy do mưa (distractor).'
      }
    },
    {
      num: 36, id: 'l-maps', alias: 'listening-p2-maps', skill: 'listening', part: 'Part 2',
      shortTitle: 'PART 2 MAPS ĐỊNH VỊ', title: 'Bài 36. Listening Part 2: Bản đồ & Sơ đồ mặt bằng',
      sub: 'Đặt đầu bút lên điểm xuất phát và trượt bút theo lời hướng dẫn, không nhìn bằng mắt không.',
      step1: {
        headline: 'Nhìn bản đồ bằng mắt không rất dễ mất phương hướng khi băng nói "rẽ trái rồi nhìn sang đối diện". Đầu bút chì chính là định vị GPS của bạn.',
        points: [
          '30 giây trước khi nghe: (1) Khoanh đậm điểm "You are here / Entrance", (2) Nhìn la bàn N/S/E/W, (3) Đọc tên các mốc có sẵn (pond, bridge, reception).',
          'Mỗi câu hỏi mới thường quay trở lại điểm xuất phát hoặc nối tiếp từ mốc vừa nhắc -> nghe kỹ cụm "From the entrance..." để đặt lại đầu bút.'
        ]
      },
      step2: {
        rows: [
          ['just past X vs just before X', 'Vừa đi QUA KHỎI X  ><  Ngay TRƯỚC KHI tới X', 'Bẫy vị trí sát nhau hay sai nhất!'],
          ['directly opposite / facing X', 'Đối diện thẳng bên kia đường / lối đi so với X', 'Nhìn băng qua con đường'],
          ['on the far side of X', 'Ở phía bờ bên kia (xa điểm đứng hơn) của hồ/sân X', 'Đi vòng qua hết X mới tới']
        ],
        note: 'at the T-junction (ngã ba chữ T), at the crossroads (ngã tư), bend in the road (khúc cua cong).'
      },
      step3: {
        wrong: 'Audio: "Walk past the wooden bridge, and the cafe is on your immediate right." Chọn ô nằm ngay trước chân cầu.',
        right: 'Trượt đầu bút đi vượt qua khỏi cây cầu gỗ (past the bridge), rồi nhìn ngay sang bên tay phải của hướng đang bước đi.',
        why: 'Chữ "past" nghĩa là phải đi qua khỏi mốc đó rồi; còn trước khi tới cầu người nói sẽ dùng "just before you reach the bridge".'
      },
      step4: {
        b50: 'Đợi nghe tên chữ cái A, B, C, D trong băng (băng KHÔNG BAO GIỜ đọc chữ A, B, C cho bạn!).',
        b65: 'Biến trước vị trí từng chữ cái thành từ khóa trong đầu (ví dụ: B = **opposite reception**, D = **northwest corner near trees**) trong 30 giây chuẩn bị.',
        why: 'Băng chỉ mô tả vị trí không gian chứ không đọc nhãn chữ cái; chuẩn bị trước vị trí giúp chốt đáp án trong 1 giây.'
      },
      step5: {
        q: 'Audio: "From the main gate, go straight ahead to the duck pond. The picnic area is on the far side of the pond, adjacent to the forest." Vị trí đúng là:',
        opts: [
          'Ngay sát cổng chính trước khi tới hồ vịt.',
          'Ở bờ bên kia của hồ vịt (phía xa cổng chính) và nằm sát cạnh khu rừng.',
          'Nằm chính giữa lòng hồ vịt.'
        ],
        ans: 1, errCode: 'AT',
        okWhy: 'Chuẩn: "on the far side of the pond" là bờ phía xa so với cổng đi tới, cộng thêm mốc khóa "adjacent to the forest".',
        errWhy: 'Bờ gần cổng là "near side / just before"; "far side" bắt buộc phải băng qua phía bên kia hồ.'
      }
    },
    {
      num: 37, id: 'l-part3', alias: 'listening-p3-partly-agree', skill: 'listening', part: 'Part 3',
      shortTitle: 'PART 3 THẢO LUẬN', title: 'Bài 37. Listening Part 3: Thảo luận & Đồng ý một phần',
      sub: 'Cả 3 lựa chọn A, B, C đều sẽ được đọc lên: chỉ chọn phương án được CẢ HAI chốt đồng thuận.',
      step1: {
        headline: 'Ở Part 3, hai sinh viên luôn bàn qua bàn lại: người A gợi ý phương án 1, người B khen nhẹ rồi chê ("That is true, but..."), cuối cùng mới chốt phương án 2.',
        points: [
          'Đừng bao giờ khoanh đáp án chỉ vì nghe thấy từ khóa của nó vang lên đầu tiên!',
          'Tai bạn ở Part 3 không phải đi bắt danh từ, mà là đi bắt TÍN HIỆU THÁI ĐỘ (đồng ý thật sự hay đồng ý giả để bác bỏ).'
        ]
      },
      step2: {
        rows: [
          ['Bẫy đồng ý giả (GẠCH BỎ!)', 'That is true, but... / I see your point, though... / Ideally yes, except...', 'Khen lịch sự rồi bác bỏ -> lấy ý SAU but!'],
          ['Tự đổi ý (CHỐT MỚI!)', 'On second thoughts,... / Come to think of it, you are right.', 'Bỏ ý cũ, chốt phương án mới'],
          ['Đồng thuận thật (ĐÁP ÁN!)', 'Fair enough / Spot on / Let us go with that / Definitely.', 'Cả 2 cùng gật đầu -> khoanh ngay']
        ],
        note: 'Với bài Matching hỏi "Hai bạn quyết định làm gì cho từng mục", luôn chờ câu chốt của người thứ hai (Fair point / Let us do that).'
      },
      step3: {
        wrong: 'Liam: "Let us cover five countries." Maya: "That sounds impressive, though ten minutes is too short, so two cities in depth is clearer." Liam: "Fair point." Chọn: Five countries.',
        right: 'Chọn: Compare two cities in depth (phương án xuất hiện sau chữ "though" và được Liam xác nhận bằng "Fair point").',
        why: '"Five countries" chỉ là đề xuất mở màn của Liam; chữ "though" của Maya đã bác bỏ nó vì thiếu thời gian thuyết trình.'
      },
      step4: {
        b50: 'Đọc cả 3 câu đáp án A, B, C dài ngoằng không kịp trước khi băng chạy.',
        b65: 'Trong 30s chuẩn bị, chỉ gạch chân **điểm khác biệt cốt lõi** giữa A, B, C (VD: A = **quá đắt**, B = **thiếu thời gian**, C = **cỡ mẫu nhỏ**).',
        why: 'Rút gọn mỗi lựa chọn dài thành 2-3 chữ mấu chốt giúp mắt không bị lóa khi vừa đọc vừa nghe.'
      },
      step5: {
        q: 'Mark: "Online surveys are fast." Lisa: "Yes, but response rates are tiny. Interviews give richer data." Mark: "I am with you on that." Họ chốt phương án nào?',
        opts: [
          'Dùng khảo sát trực tuyến (Online surveys) vì nhanh.',
          'Dùng phỏng vấn trực tiếp (Interviews).',
          'Hủy bỏ cả hai phương án.'
        ],
        ans: 1, errCode: 'AT',
        okWhy: 'Đúng: "Yes, but..." loại bỏ online surveys; "I am with you on that" xác nhận đồng thuận hoàn toàn với Interviews.',
        errWhy: '"Yes, but..." là tín hiệu lịch sự bác bỏ phương án đứng trước nó trong hội thoại học thuật tiếng Anh.'
      }
    },
    {
      num: 38, id: 'l-lecture', alias: 'listening-p4-signposting', skill: 'listening', part: 'Part 4',
      shortTitle: 'PART 4 BÀI GIẢNG', title: 'Bài 38. Listening Part 4: Bài giảng liền 10 câu',
      sub: 'Bám từ nối chuyển mục (Signposting) để không lạc đường và kiểm tra đuôi -s cuối bài.',
      step1: {
        headline: 'Part 4 chạy một mạch 10 câu không nghỉ giữa chừng. Bí quyết không bị lạc là bám vào các "biển báo chuyển đoạn" trong giọng giảng viên và tiêu đề in đậm trên tờ đề.',
        points: [
          'Giảng viên luôn nhấn giọng và ngừng 1 nhịp ở các từ chuyển mục ("Turning now to...", "Moving on to challenges...") khớp đúng với các dòng tiêu đề in đậm trên giấy!',
          '2 phút cuối giờ là vàng ròng: kiểm tra ngữ pháp trước chỗ trống xem danh từ có thiếu đuôi -s số nhiều hay sai chính tả không.'
        ]
      },
      step2: {
        rows: [
          ['Báo chuyển sang mục mới', 'Turning now to... / Moving on to... / Another key aspect is...', 'Nhảy mắt xuống tiêu đề in đậm kế tiếp!'],
          ['Báo sắp nhả từ cần điền', 'such as... / for instance... / led to... / known as...', 'Đáp án nằm ngay sau các cụm này'],
          ['Bẫy phủ định nhẹ', 'Noise was expected to be an issue, yet it proved minor; the real barrier was wind.', 'Loại noise, lấy wind!']
        ],
        note: 'Trước chỗ trống không có mạo từ a/an mà là danh từ đếm được (VD: absorb carbon ______) -> 90% phải có đuôi -s (emissions)!'
      },
      step3: {
        wrong: 'Đề: "Trees absorb carbon ______." Nghe băng đọc nhanh lướt âm cuối, điền: "emission" (quên -s) hoặc sai chính tả "enviroment".',
        right: 'Điền đúng số nhiều và chính tả: emissions (và nhớ chữ n trong environment, chữ m đôi trong accommodation).',
        why: 'Emission là danh từ đếm được; đứng sau absorb không có mạo từ "a/an" thì về mặt ngữ pháp bắt buộc phải ở dạng số nhiều emissions.'
      },
      step4: {
        b50: 'Ngồi dò từng chữ một, lỡ mất câu 34 là hoảng loạn tìm mãi câu 34 trong khi băng đã đọc tới câu 37.',
        b65: 'Mắt luôn giữ **2 câu cùng lúc** (câu đang nghe + từ khóa câu kế tiếp); vừa nghe thấy từ khóa tiêu đề câu 35 là bỏ ngay 34 để ăn trọn 35-40.',
        why: 'Kỹ thuật nhìn kẹp 2 câu (two-question tracking) đảm bảo bạn không bao giờ bị mất dây chuyền cả đoạn bài giảng.'
      },
      step5: {
        q: 'Đề Part 4 (ONE WORD ONLY): "The ancient city collapsed due to severe ______." Audio: "While invasions weakened border towns, the collapse itself resulted from prolonged drought." Điền gì?',
        opts: [
          'invasions',
          'drought',
          'prolonged drought'
        ],
        ans: 1, errCode: 'WF',
        okWhy: 'Chính xác: "resulted from" = "due to", "prolonged" = "severe", và giới hạn 1 từ nên chỉ chép đúng danh từ gốc "drought".',
        errWhy: 'Invasions chỉ làm yếu thị trấn biên giới (bẫy vế nhượng bộ While); còn "prolonged drought" bị lố giới hạn ONE WORD ONLY.'
      }
    },

    // ==================== TRỤ CỘT 4: SPEAKING & PHÁT ÂM (BÀI 39 - 42) ====================
    {
      num: 39, id: 's-part1', alias: 'speaking-p1-then-now', skill: 'speaking', part: 'Part 1',
      shortTitle: 'PART 1 THEN - NOW', title: 'Bài 39. Speaking Part 1: Khung Then -> Change -> Now',
      sub: 'Trả lời gọn 3 câu tự nhiên, tự động ăn điểm đa dạng thì mà không giống đọc văn mẫu.',
      step1: {
        headline: 'Trả lời Part 1 cụt 1 câu ("Yes, I like coffee") thì không có đất chấm điểm; nhưng nói lan man 1 phút lại bị giám khảo cắt lời. Đẹp nhất là 3 câu (~20 giây).',
        points: [
          'Khung Then -> Change -> Now cực lợi hại cho câu hỏi thói quen/sở thích: (1) Hồi trước thế nào -> (2) Bước ngoặt thay đổi -> (3) Giờ ra sao. Tự nhiên xài đủ cả Quá khứ, Hiện tại hoàn thành lẫn Hiện tại!',
          'Gặp câu hỏi lạ hoắc ("Do you like looking at the sky?"): dùng câu đệm thật lòng 2 giây ("Honestly, I rarely notice it on busy workdays,...") thay vì đơ người ậm ừ.'
        ]
      },
      step2: {
        rows: [
          ['1. Then (Quá khứ)', 'Actually, I used to [V] when I was younger...', 'Ăn ngay cấu trúc used to + V'],
          ['2. Change (Bước ngoặt)', 'However, since I started working full-time,...', 'Ăn điểm mệnh đề thời gian + thì'],
          ['3. Now (Hiện tại)', 'These days, I tend to / I am used to [V-ing]...', 'Chốt gọn gàng, tự nhiên']
        ],
        note: 'Giám khảo rất dị ứng giọng đọc thuộc lòng đều đều; hãy nói như đang trò chuyện cà phê với đồng nghiệp nước ngoài.'
      },
      step3: {
        wrong: 'Q: Do you read books? -> "Yes, I like reading books very much. Books give me many knowledges and informations."',
        right: 'Definitely. I used to read thick novels in college, though since starting work I mostly listen to audiobooks on my commute to save time.',
        why: 'Câu sai vừa lặp chữ books máy móc, vừa dính 2 lỗi chí mạng thêm -s vào danh từ không đếm được (knowledges, informations).'
      },
      step4: {
        b50: 'Yes, I drink coffee every morning because it helps me stay awake at work.',
        b65: 'Definitely. I actually **used to** find coffee too bitter, **but since** starting my office job, I **have got used to** having an iced coffee every morning to stay **focused**.',
        why: 'Chỉ 2 câu ngắn đã phô diễn mượt mà used to, since + V-ing và have got used to.'
      },
      step5: {
        q: 'Giám khảo hỏi bất ngờ: "Do you like robots?" Phản xạ nào ghi điểm Fluency tự nhiên nhất?',
        opts: [
          'Im lặng nhìn trần nhà "Uhm... uh... robot... uh..." suốt 8 giây để nghĩ từ học thuật C2.',
          'Dùng câu mua thời gian tự nhiên: "I haven\'t really thought about robots much, to be honest, though a robot vacuum at home is pretty handy because it saves cleaning time."',
          'Đọc thuộc lòng một đoạn văn mẫu Task 2 về trí tuệ nhân tạo cướp việc làm toàn cầu.'
        ],
        ans: 1, errCode: 'S-F',
        okWhy: 'Đúng chuẩn giao tiếp thật: câu đệm tự nhiên giữ mạch nói không bị ngắt quãng (Fluency) và kéo về ví dụ đời thường rất dễ nói.',
        errWhy: 'Đứng hình im lặng làm tụt mạnh Fluency, còn bê văn viết vĩ mô vào câu hỏi cá nhân Part 1 bị chấm là thiếu tự nhiên.'
      }
    },
    {
      num: 40, id: 's-part2', alias: 'speaking-p2-narrative', skill: 'speaking', part: 'Part 2',
      shortTitle: 'PART 2 KỂ CHUYỆN 2 PHÚT', title: 'Bài 40. Speaking Part 2: 4 Chặng kể chuyện (Narrative Arc)',
      sub: 'Biến mọi thẻ đề thành một câu chuyện 4 chặng để nói trọn 2 phút không bị hụt hơi.',
      step1: {
        headline: 'Học sinh bị hết sạch ý ở giây thứ 45 vì trả lời từng gạch đầu dòng trên Cue Card như điền phiếu điều tra ("Who: my friend. Where: Hanoi. Why: nice.").',
        points: [
          'Các gạch đầu dòng trên thẻ chỉ là gợi ý hỗ trợ, KHÔNG bắt buộc trả lời theo thứ tự cứng nhắc. Hãy kể thành 1 câu chuyện có Mở - Bối cảnh - Khoảnh khắc đáng nhớ - Cảm nhận.',
          'Trong 60 giây nháp: TUYỆT ĐỐI chỉ viết từ khóa (2-3 chữ mỗi chặng), viết nguyên câu dài sẽ khiến bạn cắm mặt đọc giấy rồi đứng hình khi hết chữ!'
        ]
      },
      step2: {
        svg: SVGS.narrativeArc,
        rows: [
          ['1. Setting (20s) + 2. Build-up (35s)', 'Giới thiệu cái gì/ở đâu -> Lúc đó bạn đang bận/căng thẳng thế nào mà tìm ra nó?', 'Tạo đà tự nhiên rất dễ nói'],
          ['3. Climax / Khoảnh khắc (40s)', 'Phóng to 1 cảnh cụ thể: nhìn thấy gì, âm thanh gì, cảm giác đổi khác ra sao?', 'Show, Don\'t Tell (tả cảnh thay vì liệt kê tính từ)'],
          ['4. Reflection (25s)', 'Looking back,... / Even now, whenever..., I still...', 'Hạ cánh êm ái khi giám khảo giơ tay dừng']
        ],
        note: 'Một câu chuyện "đang áp lực công việc -> tình cờ ghé một công viên/quán nhỏ yên tĩnh -> học/gặp được người truyền cảm hứng" có thể biến hóa cân được 6-7 đề Cue Card khác nhau!'
      },
      step3: {
        wrong: 'Trong 1 phút chuẩn bị ngồi cắm cúi viết trọn 2 câu mở bài thật hoa mỹ; vào nói đọc hết 2 câu đó ở giây thứ 15 xong... nhìn tờ giấy trắng đơ luôn!',
        right: 'Chia giấy nháp làm 4 góc ghi nhanh 10 từ khóa: riverside park | tight deadlines, drained | breeze, quiet benches, clear head | weekly recharge.',
        why: 'Não nói nhanh gấp 4 lần tay viết; 10 từ khóa neo ở 4 góc giúp bạn luôn biết chặng tiếp theo mình sẽ rẽ đi đâu suốt đủ 120 giây.'
      },
      step4: {
        b50: 'My grandfather is kind, patient, smart, hardworking and helpful. I love him very much.',
        b65: 'Instead of scolding me when I failed my exam, he quietly **brewed a pot of tea**, sat beside me, and shared how he **overcame** his own early setbacks, **which instantly lifted** my spirits.',
        why: 'Kể 1 hành động nhỏ (pha ấm trà, ngồi kể chuyện vượt khó) làm người nghe thấy rõ sự tử tế hơn hẳn 5 tính từ liệt kê suông.'
      },
      step5: {
        q: 'Đang nói Part 2 tự nhiên bạn quên khuấy từ tiếng Anh chỉ "ấm đun nước siêu tốc (kettle)". Bạn xử lý sao để không tụt điểm?',
        opts: [
          'Dừng hẳn lại tự trách "Oh sorry I forgot the word..." rồi ngồi nhớ bằng được chữ kettle.',
          'Dùng paraphrase mô tả công dụng lướt qua luôn: "...the electric pot we use to boil water every morning..." và kể tiếp mạch chuyện.',
          'Chêm luôn tiếng Việt vào giữa câu.'
        ],
        ans: 1, errCode: 'S-V',
        okWhy: 'Đỉnh cao thực chiến: Band Descriptors khen ngợi khả năng "paraphrase successfully" khi thiếu từ mà vẫn giữ nhịp trôi chảy!',
        errWhy: 'Khựng lại vì quên 1 danh từ nhỏ làm gãy cả Fluency lẫn sự tự tin, trong khi giám khảo rất cộng điểm cho kỹ năng giải thích vòng.'
      }
    },
    {
      num: 41, id: 's-part3', alias: 'speaking-p3-are', skill: 'speaking', part: 'Part 3',
      shortTitle: 'PART 3 KHUNG A-R-E', title: 'Bài 41. Speaking Part 3: Thảo luận xã hội theo A-R-E',
      sub: 'Nâng góc nhìn từ chuyện cá nhân ("tôi/anh tôi") lên tầm xu hướng xã hội ("người đi làm/đô thị").',
      step1: {
        headline: 'Bẫy kẹt Band 5.5 ở Part 3 là giám khảo hỏi xu hướng xã hội ("Why do people shop online?") mà bạn lại kể chuyện cá nhân ("Because my sister likes Shopee").',
        points: [
          'Luôn mở rộng chủ ngữ ra nhóm xã hội: busy office workers, young families, urban residents, local authorities.',
          'Đi đúng 3 nhịp A-R-E (30-45 giây): Answer (nhận định kèm hedging) -> Reason (giải thích nhân quả bằng 6-lens) -> Example (ví dụ một nhóm người điển hình).'
        ]
      },
      step2: {
        rows: [
          ['A - Answer (Khái quát)', 'Generally speaking, I tend to think that...', 'Trả lời thẳng + hedging chừng mực'],
          ['R - Reason (Cơ chế 6-lens)', 'The main driver is convenience / living costs, since...', 'Móc vào Tiền, Thời gian, Sức khỏe'],
          ['E - Example (Nhóm xã hội)', 'For instance, many commuters in major cities now...', 'Thực tế gần gũi nhưng ở tầm xã hội']
        ],
        note: 'Nếu đề hỏi Giải pháp ở Part 3 ("What can governments do?"), ghép công thức: Chính sách -> Bằng cách nào -> Tác động dự kiến (would help...).'
      },
      step3: {
        wrong: 'Q: Why are cities getting more crowded? -> "Because my cousin moved to Ho Chi Minh City last month to find a job in a bank."',
        right: 'Generally speaking, rapid urbanisation is driven by better job prospects. Major cities concentrate higher-paying industries, drawing young graduates from rural provinces.',
        why: 'Chuyện một người anh họ chỉ là trường hợp cá biệt; Part 3 kiểm tra khả năng khái quát hóa nguyên nhân chung của xã hội.'
      },
      step4: {
        b50: 'People buy things online because it is fast and cheap for everyone.',
        b65: '**Generally speaking**, online retail dominates **largely due to** time savings. **Busy professionals** no longer need to battle traffic after work, as they can compare prices and order essentials within minutes.',
        why: 'Đủ 3 nhịp A-R-E mạch lạc, chủ ngữ xã hội (Busy professionals) và từ nối nguyên nhân tự nhiên (largely due to).'
      },
      step5: {
        q: 'Giám khảo hỏi Part 3: "How has family life changed compared with 30 years ago?" Cách triển khai nào ăn điểm GRA & TR cao nhất?',
        opts: [
          'So sánh đối chiếu 2 thời kỳ: "Compared with three decades ago when extended families lived together, dual-income couples today tend to live in smaller nuclear households..."',
          'Chỉ kể hôm qua gia đình bạn ăn tối món gì.',
          'Trả lời đúng 1 câu: "Yes, family life has changed a lot."'
        ],
        ans: 0, errCode: 'S-G',
        okWhy: 'Chuẩn: câu hỏi so sánh thời gian (How has X changed?) được giải quyết bằng cấu trúc đối chiếu Quá khứ vs Hiện tại ở tầm xã hội.',
        errWhy: 'Trả lời cụt 1 câu hoặc kể chuyện riêng tư làm mất cơ hội thể hiện tư duy phân tích ở Part 3.'
      }
    },
    {
      num: 42, id: 's-pronun', alias: 'speaking-pronunciation', skill: 'speaking', part: 'Part 1',
      shortTitle: 'PHÁT ÂM CỐT LÕI', title: 'Bài 42. Speaking: 3 Lỗi phát âm kéo tụt điểm người Việt',
      sub: 'Không cần giả giọng Anh-Mỹ: chỉ cần rõ âm cuối, đúng trọng âm và ngắt cụm tự nhiên.',
      step1: {
        headline: 'Giám khảo KHÔNG chấm xem giọng bạn giống người London hay New York không; họ chấm "intelligibility" (nghe có hiểu ngay không tốn sức đoán không).',
        points: [
          'Tiếng Việt là ngôn ngữ đơn âm không bật phụ âm cuối, nên người Việt hay nuốt sạch /s/, /z/, /t/, /d/, /k/ làm "worked" nghe thành "work" (giám khảo tưởng bạn chia sai thì quá khứ!).',
          'Đọc đều ngang từng chữ như robot làm mất trọng âm từ và mất nhịp cụm ý (chunking).'
        ]
      },
      step2: {
        rows: [
          ['1. Âm cuối (-s / -ed / -t / -k)', 'price vs prize, worked, benefits, environment', 'Vừa rõ nghĩa từ vừa chứng minh chia đúng ngữ pháp!'],
          ['2. Trọng âm từ (Word stress)', 'deVELop, enVIRonment, eCONomy, comMUnity', 'Nhấn sai âm tiết làm người bản xứ không nhận ra từ'],
          ['3. Ngắt cụm ý (Chunking)', 'I think that / public transport / is vital / for big cities.', 'Nghỉ lấy hơi sau từng cụm nghĩa, không đọc rời từng chữ']
        ],
        note: 'Lưu ý: Phát âm bắt buộc phải kiểm tra bằng tai qua file ghi âm thật của chính bạn, không thể chấm phát âm qua dòng chữ viết!'
      },
      step3: {
        wrong: 'Đọc nhanh liến thoắng cho ra vẻ trôi chảy nhưng nuốt sạch âm cuối -s/-ed và đọc ngang phè không nhấn từ chính.',
        right: 'Nói tốc độ vừa phải (khoảng 120-145 từ/phút), bật nhẹ âm cuối ở danh từ số nhiều/động từ quá khứ và hạ giọng dứt khoát ở cuối câu.',
        why: 'Nói quá nhanh khi lưỡi chưa kiểm soát được âm cuối chỉ làm các từ dính bệt vào nhau, kéo điểm Pronunciation rớt xuống Band 5.'
      },
      step4: {
        b50: 'Đọc rời từng chữ: "In - my - o - pi - nion - go - vern - ment - should - build - park."',
        b65: 'Ngắt theo cụm nghĩa có nhấn nhá: "**From my perspective**, / **local authorities** / should invest more in **green spaces**."',
        why: 'Gom từ thành từng cụm nghĩa (chunks) và nhấn vào từ mang nội dung chính giúp câu nói có giai điệu tự nhiên ngay lập tức.'
      },
      step5: {
        q: 'Khi tự nghe lại đoạn ghi âm 1 phút của mình ở nhà, bạn nên ưu tiên sửa lỗi nào TRƯỚC TIÊN để lên điểm nhanh nhất?',
        opts: [
          'Cố tập uốn lưỡi giả giọng quý tộc Anh cổ.',
          'Sửa các chỗ nuốt âm cuối (-s/-ed) làm sai thì/số nhiều, từ bị nhấn sai trọng âm gây khó hiểu và chỗ đứng hình quá 3 giây.',
          'Học thuộc lòng cách phát âm 50 từ chuyên ngành y khoa hiếm gặp.'
        ],
        ans: 1, errCode: 'S-P1',
        okWhy: 'Chính xác: sửa âm cuối và trọng âm các từ phổ biến tháo gỡ ngay rào cản nghe hiểu, kéo cả Pronunciation lẫn GRA đi lên!',
        errWhy: 'Accent vùng miền không ảnh hưởng điểm IELTS; sự rõ ràng (clarity), trọng âm và nhịp ngắt cụm mới là tiêu chí chấm thật.'
      }
    }
  ];

  // Vocabulary Bank: 8 Core Topics & 7 Communicative Functions (Interactive)
  const VOCAB_BANK_8 = [
    {
      id: 'vb-edu', topic: '1. Education (Giáo dục)',
      items: [
        { en: 'academic pressure', vi: 'áp lực học tập, thi cử', note: 'ease / cope with academic pressure' },
        { en: 'practical skills', vi: 'kỹ năng thực hành thực tế', note: 'equip students with practical skills' },
        { en: 'tuition fees', vi: 'học phí', note: 'pay / waive tuition fees (không nói tuition money)' },
        { en: 'higher education', vi: 'giáo dục bậc đại học', note: 'pursue higher education' },
        { en: 'drop out of school', vi: 'bỏ học giữa chừng', note: 'low-income students may drop out of school' }
      ]
    },
    {
      id: 'vb-work', topic: '2. Work & Careers (Công việc)',
      items: [
        { en: 'work-life balance', vi: 'cân bằng công việc và cuộc sống', note: 'maintain a healthy work-life balance' },
        { en: 'job satisfaction', vi: 'sự hài lòng trong công việc', note: 'boost employee job satisfaction' },
        { en: 'career prospects', vi: 'triển vọng nghề nghiệp lâu dài', note: 'unlock better career prospects' },
        { en: 'tight deadlines', vi: 'hạn chót công việc gấp gáp', note: 'work under tight deadlines' },
        { en: 'remote work', vi: 'làm việc từ xa', note: 'shift toward flexible remote work' }
      ]
    },
    {
      id: 'vb-tech', topic: '3. Technology (Công nghệ)',
      items: [
        { en: 'digital literacy', vi: 'kỹ năng sử dụng công nghệ số', note: 'improve digital literacy among seniors' },
        { en: 'screen time', vi: 'thời gian nhìn màn hình', note: 'excessive screen time harms sleep' },
        { en: 'face-to-face communication', vi: 'giao tiếp gặp mặt trực tiếp', note: 'weaken face-to-face communication' },
        { en: 'data privacy', vi: 'quyền riêng tư dữ liệu cá nhân', note: 'pose a threat to data privacy' },
        { en: 'automation', vi: 'tự động hóa bằng máy móc/AI', note: 'workplace automation replaces manual tasks' }
      ]
    },
    {
      id: 'vb-env', topic: '4. Environment (Môi trường)',
      items: [
        { en: 'carbon emissions', vi: 'lượng khí thải carbon', note: 'cut / curb harmful carbon emissions' },
        { en: 'single-use plastic', vi: 'nhựa dùng một lần', note: 'impose a tax on single-use plastic' },
        { en: 'renewable energy', vi: 'năng lượng tái tạo (gió, mặt trời)', note: 'transition to renewable energy' },
        { en: 'traffic congestion', vi: 'ùn tắc giao thông', note: 'ease peak-hour traffic congestion' },
        { en: 'green spaces', vi: 'không gian cây xanh đô thị', note: 'expand public green spaces' }
      ]
    },
    {
      id: 'vb-health', topic: '5. Health & Lifestyle (Sức khỏe)',
      items: [
        { en: 'sedentary lifestyle', vi: 'lối sống ít vận động, ngồi nhiều', note: 'lead an increasingly sedentary lifestyle' },
        { en: 'balanced diet', vi: 'chế độ ăn uống cân bằng dinh dưỡng', note: 'maintain a balanced diet' },
        { en: 'mental well-being', vi: 'sức khỏe tinh thần', note: 'chronic stress harms mental well-being' },
        { en: 'sleep deprivation', vi: 'tình trạng thiếu ngủ kéo dài', note: 'suffer from sleep deprivation' },
        { en: 'preventive care', vi: 'y tế dự phòng (phòng bệnh hơn chữa)', note: 'invest in preventive healthcare' }
      ]
    },
    {
      id: 'vb-soc', topic: '6. Society & Community (Xã hội)',
      items: [
        { en: 'income gap', vi: 'khoảng cách thu nhập giàu nghèo', note: 'narrow the widening income gap' },
        { en: 'social cohesion', vi: 'sự gắn kết cộng đồng', note: 'strengthen local social cohesion' },
        { en: 'vulnerable groups', vi: 'các nhóm yếu thế trong xã hội', note: 'protect vulnerable groups' },
        { en: 'ageing population', vi: 'dân số già hóa', note: 'support a rapidly ageing population' },
        { en: 'equal opportunity', vi: 'cơ hội bình đẳng', note: 'ensure equal opportunity in education' }
      ]
    },
    {
      id: 'vb-city', topic: '7. Cities & Transport (Đô thị)',
      items: [
        { en: 'affordable housing', vi: 'nhà ở vừa túi tiền người lao động', note: 'shortage of affordable housing' },
        { en: 'public transit', vi: 'giao thông công cộng (xe buýt, tàu điện)', note: 'subsidise reliable public transit' },
        { en: 'commuting time', vi: 'thời gian đi làm hàng ngày', note: 'cut daily commuting time' },
        { en: 'cost of living', vi: 'chi phí sinh hoạt đắt đỏ', note: 'cope with the rising cost of living' },
        { en: 'urban sprawl', vi: 'đô thị lan rộng tự phát', note: 'uncontrolled urban sprawl' }
      ]
    },
    {
      id: 'vb-media', topic: '8. Culture & Media (Văn hóa & Truyền thông)',
      items: [
        { en: 'cultural heritage', vi: 'di sản văn hóa truyền thống', note: 'preserve local cultural heritage' },
        { en: 'consumer habits', vi: 'thói quen tiêu dùng mua sắm', note: 'advertising shapes consumer habits' },
        { en: 'reliable source', vi: 'nguồn thông tin đáng tin cậy', note: 'verify news from a reliable source' },
        { en: 'recreational facilities', vi: 'khu vui chơi, thể thao công cộng', note: 'upgrade local recreational facilities' },
        { en: 'leisure time', vi: 'thời gian rảnh rỗi nghỉ ngơi', note: 'spend quality leisure time with family' }
      ]
    }
  ];

  const FUNCTION_PHRASES_7 = [
    { group: '1. Nêu quan điểm', phrases: ['I firmly believe that...', 'I tend to think that...', 'From my perspective,...'] },
    { group: '2. So sánh & Đối lập', phrases: ['compared with', 'whereas', 'by contrast', 'while it is true that...'] },
    { group: '3. Nguyên nhân & Hệ quả', phrases: ['stems from', 'leads to', 'results in', 'consequently'] },
    { group: '4. Đưa ví dụ thực tế', phrases: ['for instance,', 'a clear example is...', 'especially among...'] },
    { group: '5. Nhượng bộ mặt yếu', phrases: ['Admittedly,', 'Despite this drawback,', 'Although... has merits,'] },
    { group: '6. Đưa giải pháp cụ thể', phrases: ['ought to invest in', 'impose stricter rules on', 'subsidise', 'encourage residents to'] },
    { group: '7. Giảm nhẹ & Dự báo', phrases: ['is likely to', 'tends to', 'may gradually', 'is projected to'] }
  ];

  const byId = {};
  const byNum = {};
  DECKS.forEach((d) => {
    byId[d.id] = d;
    byId[d.alias] = d;
    byNum[d.num] = d;
  });

  return {
    DECKS,
    SVGS,
    VOCAB_BANK_8,
    FUNCTION_PHRASES_7,
    byId,
    byNum
  };
})();
