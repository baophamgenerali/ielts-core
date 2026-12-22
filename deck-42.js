/* ==========================================================================
   IELTS CORE: 42-Module Micro-Learning 5-Step Deck (TESOL & Cognitive Load)
   Authored with english-pedagogy-authoring skill:
   - Backward Design (1 lesson = 1 concrete outcome, Step 5 aligned to Steps 1-4)
   - Concrete-to-Abstract (real English example right in Step 1)
   - Worked-Example Bridging (2 explicit upgrade techniques in Step 4)
   - Low Affective Filter (calm adult coaching voice, zero answer leakage)
   ========================================================================== */

window.IELTS_DECK_42 = (function () {
  'use strict';

  const SVGS = {
  "tenses3": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ chọn thì theo mốc thời gian\">\n      <line x1=\"16\" y1=\"47\" x2=\"324\" y2=\"47\" stroke=\"#CBD5E1\" stroke-width=\"2\"/>\n      <rect x=\"12\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"61\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">ĐÃ QUA (2000–20)</text>\n      <text x=\"61\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\">Quá khứ đơn</text>\n      <text x=\"61\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">rose / fell</text>\n      <rect x=\"121\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">MỞ BÀI / KHÔNG NĂM</text>\n      <text x=\"170\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\">Hiện tại đơn</text>\n      <text x=\"170\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">shows / stands at</text>\n      <rect x=\"230\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"279\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">TƯƠNG LAI (2035)</text>\n      <text x=\"279\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\">Cấu trúc dự báo</text>\n      <text x=\"279\" y=\"70\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">is projected to</text>\n    </svg>",
  "slopes4": "<svg viewBox=\"0 0 340 112\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Minh họa 4 kiểu chuyển động của đường số liệu\">\n      <line x1=\"16\" y1=\"92\" x2=\"324\" y2=\"92\" stroke=\"#E2E8F0\" stroke-width=\"1.5\"/>\n      <path d=\"M24 88 L50 20\" stroke=\"#C83E37\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"50\" cy=\"20\" r=\"3.5\" fill=\"#C83E37\"/>\n      <text x=\"44\" y=\"13\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">rocketed</text>\n      <path d=\"M100 88 L142 36\" stroke=\"#1E3A5F\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"142\" cy=\"36\" r=\"3.5\" fill=\"#1E3A5F\"/>\n      <text x=\"128\" y=\"28\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">rose sharply</text>\n      <path d=\"M180 86 L200 74 L220 62 L240 50\" stroke=\"#1E3A5F\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 3\"/>\n      <circle cx=\"240\" cy=\"50\" r=\"3.5\" fill=\"#1E3A5F\"/>\n      <text x=\"212\" y=\"42\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">rose steadily</text>\n      <path d=\"M266 74 L322 72\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"322\" cy=\"72\" r=\"3.5\" fill=\"#64748B\"/>\n      <text x=\"294\" y=\"64\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\" font-weight=\"700\">remained steady</text>\n      <text x=\"44\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Tăng đột ngột</text>\n      <text x=\"128\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Mức độ mạnh</text>\n      <text x=\"212\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Nhịp đều đặn</text>\n      <text x=\"294\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Ổn định</text>\n    </svg>",
  "mapsSplit": "<svg viewBox=\"0 0 340 106\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ phân biệt in the north và to the east of\">\n      <rect x=\"14\" y=\"12\" width=\"198\" height=\"82\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <line x1=\"14\" y1=\"53\" x2=\"212\" y2=\"53\" stroke=\"#C83E37\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n      <text x=\"113\" y=\"31\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NỬA BẮC: in the north of</text>\n      <text x=\"113\" y=\"45\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Nằm bên trong ranh giới khu vực</text>\n      <text x=\"113\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NỬA NAM: in the south of</text>\n      <text x=\"113\" y=\"86\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Mô tả gọn từng nửa theo thứ tự</text>\n      <rect x=\"226\" y=\"24\" width=\"100\" height=\"58\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"276\" y=\"48\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">to the east of</text>\n      <text x=\"276\" y=\"64\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Tách rời bên ngoài</text>\n    </svg>",
  "processFlow": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ ghép bước quy trình bằng Once và after which\">\n      <rect x=\"10\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"58\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">1. Sơ chế</text>\n      <text x=\"58\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">are sorted</text>\n      <path d=\"M108 45 L120 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"122\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"40\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">Once + has been V3</text>\n      <text x=\"170\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">after which + is V3</text>\n      <path d=\"M220 45 L232 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"234\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"282\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">2. Thành phẩm</text>\n      <text x=\"282\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">is packaged</text>\n    </svg>",
  "peeChain": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn mắt xích triển khai đoạn thân bài P-E-E + Result\">\n      <rect x=\"8\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"45\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">1. Point</text>\n      <text x=\"45\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Luận điểm</text>\n      <rect x=\"92\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"129\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">2. Explain</text>\n      <text x=\"129\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Giải thích</text>\n      <rect x=\"176\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"213\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">3. Example</text>\n      <text x=\"213\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Ví dụ gần</text>\n      <rect x=\"260\" y=\"16\" width=\"72\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"296\" y=\"38\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">4. Result</text>\n      <text x=\"296\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Hệ quả</text>\n    </svg>",
  "outweighBars": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Tỷ lệ độ sâu giữa Thân bài 1 và Thân bài 2 dạng Outweigh\">\n      <rect x=\"14\" y=\"14\" width=\"136\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"22\" y=\"30\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">Thân bài 1: Mặt yếu (~80 từ)</text>\n      <text x=\"160\" y=\"30\" fill=\"#64748B\" font-size=\"10\">Admittedly, 1 hạn chế</text>\n      <rect x=\"14\" y=\"48\" width=\"218\" height=\"26\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.8\"/>\n      <text x=\"22\" y=\"65\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">Thân bài 2: Mặt mạnh (~115 từ)</text>\n      <text x=\"240\" y=\"65\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">Áp đảo rõ</text>\n    </svg>",
  "tfngLogic": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"So sánh TRUE, FALSE và NOT GIVEN\">\n      <rect x=\"10\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"60\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">TRUE / YES</text>\n      <text x=\"60\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Khớp ý qua cách</text>\n      <text x=\"60\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">diễn đạt tương đương</text>\n      <rect x=\"120\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">FALSE / NO</text>\n      <text x=\"170\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Có dẫn chứng</text>\n      <text x=\"170\" y=\"66\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">ngược trực tiếp</text>\n      <rect x=\"230\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"280\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NOT GIVEN</text>\n      <text x=\"280\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Bài không đủ dữ kiện</text>\n      <text x=\"280\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">để bác hay nhận</text>\n    </svg>",
  "narrativeArc": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn chặng kể chuyện Speaking Part 2\">\n      <path d=\"M24 70 C80 68, 130 52, 196 22 C236 22, 274 48, 316 58\" stroke=\"#C83E37\" stroke-width=\"2.5\" fill=\"none\"/>\n      <circle cx=\"28\" cy=\"70\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"42\" y=\"86\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">1. Bối cảnh (20s)</text>\n      <circle cx=\"112\" cy=\"54\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"120\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">2. Diễn biến (35s)</text>\n      <circle cx=\"196\" cy=\"22\" r=\"4.5\" fill=\"#C83E37\"/>\n      <text x=\"196\" y=\"13\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">3. Cao trào (40s)</text>\n      <circle cx=\"312\" cy=\"57\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"286\" y=\"78\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">4. Cảm nhận (25s)</text>\n    </svg>"
};

  const DECKS = [
  {
    "num": 1,
    "id": "g-tenses",
    "alias": "grammar-chart-tenses",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "THÌ TRONG TASK 1",
    "title": "Bài 1. Chọn đúng thì trong biểu đồ Task 1",
    "sub": "Chọn đúng thì cho mở bài, số liệu quá khứ và mốc tương lai.",
    "step1": {
      "headline": "Để vượt Band 6.0 phần GRA (độ chính xác ngữ pháp), bạn cần chọn thì khớp đúng mốc thời gian của biểu đồ thay vì dùng lẫn lộn.",
      "example": "The chart illustrates energy use from 2000 to 2035. In 2010, coal fell to 30%, and solar is projected to reach 50% by 2035.",
      "points": [
        "Câu mở bài luôn dùng Hiện tại đơn (illustrates, compares) vì biểu đồ đang hiển thị ngay trước mắt người đọc.",
        "Số liệu của năm đã khép lại dùng Quá khứ đơn, còn năm chưa diễn ra dùng cấu trúc dự báo."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ chọn thì theo mốc thời gian\">\n      <line x1=\"16\" y1=\"47\" x2=\"324\" y2=\"47\" stroke=\"#CBD5E1\" stroke-width=\"2\"/>\n      <rect x=\"12\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"61\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">ĐÃ QUA (2000–20)</text>\n      <text x=\"61\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\">Quá khứ đơn</text>\n      <text x=\"61\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">rose / fell</text>\n      <rect x=\"121\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">MỞ BÀI / KHÔNG NĂM</text>\n      <text x=\"170\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\">Hiện tại đơn</text>\n      <text x=\"170\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">shows / stands at</text>\n      <rect x=\"230\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"279\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">TƯƠNG LAI (2035)</text>\n      <text x=\"279\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\">Cấu trúc dự báo</text>\n      <text x=\"279\" y=\"70\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">is projected to</text>\n    </svg>",
      "rows": [
        [
          "Mở bài / Không năm",
          "Hiện tại đơn",
          "The table compares household spending in five cities."
        ],
        [
          "Năm đã qua (2000–2020)",
          "Quá khứ đơn",
          "Car sales rose steadily and overtook train travel in 2015."
        ],
        [
          "Năm tương lai (2035)",
          "is projected / expected to",
          "Solar output is projected to reach 50% by 2035."
        ]
      ],
      "note": "Hai động từ rise và fall diễn tả sự tự thay đổi của số liệu, nên luôn chia ở dạng chủ động (rose, fell) chứ không thêm was hay were phía trước."
    },
    "step3": {
      "wrong": "The graph showed power use in three cities. In 2012, coal sales were fell sharply.",
      "right": "The graph shows power use in three cities. In 2012, coal sales fell sharply.",
      "why": "Câu mở bài cần thì hiện tại đơn (shows). Ở vế sau, động từ fall không dùng dạng bị động nên bỏ trợ động từ were."
    },
    "step4": {
      "b50": "The chart showed solar power from 2005 to 2035. In 2010 it goes up, and in 2035 it will reach 50%.",
      "b65": "The chart **illustrates** solar output from 2005 to 2035. It **climbed** in 2010 and **is projected to reach** 50% by 2035.",
      "why": "Hai kỹ thuật đã dùng: đổi showed thành illustrates ở mở bài, đồng thời chuyển will reach sang cấu trúc dự báo khách quan is projected to reach."
    },
    "step5": {
      "q": "Biểu đồ ghi giai đoạn 2005–2035. Câu nào chia thì chính xác cho cả mở bài lẫn số liệu tương lai?",
      "opts": [
        "The chart showed electricity use from 2005 to 2035, and wind power rose to 40% in 2035.",
        "The chart illustrates electricity use from 2005 to 2035, and wind power is projected to reach 40% by 2035.",
        "The chart illustrates electricity use from 2005 to 2035, and wind power was increased to 40% in 2035."
      ],
      "ans": 1,
      "errCode": "W-T",
      "okWhy": "Chính xác: mở bài dùng hiện tại đơn illustrates và năm 2035 dùng mẫu dự báo is projected to reach.",
      "errWhy": "Cần dùng hiện tại đơn cho câu mở bài, tránh dùng bị động với increase/rise và dùng cấu trúc dự báo cho mốc năm tương lai."
    }
  },
  {
    "num": 2,
    "id": "g4",
    "alias": "grammar-comparison",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "SO SÁNH SỐ LIỆU",
    "title": "Bài 2. Cấu trúc so sánh số liệu cân xứng",
    "sub": "Gộp hai con số vào một câu so sánh chuẩn logic tiếng Anh.",
    "step1": {
      "headline": "Đề Task 1 luôn yêu cầu so sánh các đối tượng. Nếu chỉ kể từng con số rời rạc, điểm TA (hoàn thành yêu cầu đề) thường dừng ở Band 5.",
      "example": "The spending of Country A was twice as high as that of Country B, at 40% compared with 20%.",
      "points": [
        "Luôn đặt ít nhất hai số liệu cạnh nhau trong cùng một câu bằng mối quan hệ hơn kém, gấp bội hoặc trái chiều.",
        "Khi so sánh, hai vế phải cùng loại: so tỷ lệ với tỷ lệ bằng đại từ thay thế that of (số ít) hoặc those of (số nhiều)."
      ]
    },
    "step2": {
      "rows": [
        [
          "So sánh gấp bội",
          "twice / three times as high as",
          "Rent in Tokyo was twice as high as that in Osaka."
        ],
        [
          "Đối chiếu nhanh",
          "at X, compared with Y for B",
          "Online sales stood at 45%, compared with 55% for stores."
        ],
        [
          "Hai chiều trái ngược",
          "While / Whereas + vế 1, vế 2",
          "Whereas bus usage rose, train ridership declined."
        ]
      ],
      "note": "Dùng that of thay cho danh từ số ít đứng trước (như the rate) và those of thay cho danh từ số nhiều (như the figures) để tránh lặp từ và sai đối tượng."
    },
    "step3": {
      "wrong": "The unemployment rate of young workers was higher than older workers.",
      "right": "The unemployment rate of young workers was higher than that of older workers.",
      "why": "Câu sai vô tình đem tỷ lệ thất nghiệp đi so trực tiếp với nhóm người lao động lớn tuổi. Thêm that of giúp hai vế cùng so tỷ lệ với nhau."
    },
    "step4": {
      "b50": "Online shopping was 45%. Store shopping was 55%. Bus travel went up. Train travel went down.",
      "b65": "Online shopping **accounted for** 45% of purchases, **compared with** 55% for physical stores, **whereas** bus travel rose as train use declined.",
      "why": "Hai kỹ thuật đã dùng: gộp hai câu số liệu bằng compared with và nối hai xu hướng trái chiều bằng liên từ whereas."
    },
    "step5": {
      "q": "Câu nào so sánh hai đối tượng đúng ngữ pháp và cân xứng về nghĩa?",
      "opts": [
        "The average salary in Germany was higher than that in Spain.",
        "The average salary in Germany was more double than Spain.",
        "The average salary in Germany was higher than Spain."
      ],
      "ans": 0,
      "errCode": "W-CC",
      "okWhy": "Chính xác: cụm that in Spain đại diện cho mức lương trung bình tại Tây Ban Nha, giúp hai vế so sánh cùng loại.",
      "errWhy": "Tiếng Anh không dùng more double than, và thiếu that in sẽ làm câu so sánh mức lương với cả một quốc gia."
    }
  },
  {
    "num": 3,
    "id": "g-superlatives",
    "alias": "grammar-superlatives",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "SO SÁNH NHẤT & TỶ TRỌNG",
    "title": "Bài 3. So sánh nhất và từ vựng tỷ trọng",
    "sub": "Chỉ ra nhóm cao nhất, thấp nhất mà không lặp từ percentage.",
    "step1": {
      "headline": "Đoạn tổng quan và đầu thân bài cần nêu rõ hạng mục dẫn đầu và thấp nhất. Xoay vòng từ vựng tỷ trọng giúp điểm LR (vốn từ) tự nhiên hơn.",
      "example": "Housing accounted for the largest share of household budgets, whereas leisure made up the smallest proportion.",
      "points": [
        "Vì đối tượng dẫn đầu hoặc thấp nhất là duy nhất trong biểu đồ, bạn luôn cần mạo từ the trước dạng so sánh nhất (the highest, the least).",
        "Thay đổi linh hoạt giữa bốn danh từ tỷ trọng quen thuộc: proportion, share, figure và rate."
      ]
    },
    "step2": {
      "rows": [
        [
          "Dẫn đầu / Cao nhất",
          "the largest share / the highest rate",
          "Food represented the largest share of spending, at 38%."
        ],
        [
          "Thấp nhất",
          "the smallest proportion / the lowest figure",
          "Books had the lowest figure across all age groups."
        ],
        [
          "Động từ chiếm tỷ trọng",
          "account for / make up / represent",
          "Transport made up nearly a quarter of total costs."
        ]
      ],
      "note": "Ba động từ account for, make up và represent đều mang nghĩa chiếm bao nhiêu phần trăm, nên dùng trực tiếp với con số mà không cần thêm bị động."
    },
    "step3": {
      "wrong": "Education was accounted for highest percentage of the budget, at 40%.",
      "right": "Education accounted for the highest proportion of the budget, at 40%.",
      "why": "Account for là cụm động từ chủ động nên bỏ trợ động từ was, đồng thời thêm mạo từ the trước so sánh nhất highest."
    },
    "step4": {
      "b50": "Food had the biggest percentage of spending at 35%. Clothes had the smallest percentage at 8%.",
      "b65": "Food **accounted for the largest share** of spending at 35%, while clothing **represented the smallest proportion** at just 8%.",
      "why": "Hai kỹ thuật đã dùng: thay had the biggest percentage bằng accounted for the largest share và nối hai cực trị bằng while."
    },
    "step5": {
      "q": "Chọn câu mô tả đúng hạng mục chiếm tỷ lệ thấp nhất trong biểu đồ tròn:",
      "opts": [
        "Transport was made up the lowest share of expenses, at 7%.",
        "Transport accounted for lowest figure of expenses, at 7%.",
        "Transport accounted for the smallest proportion of expenses, at 7%."
      ],
      "ans": 2,
      "errCode": "W-AR",
      "okWhy": "Chính xác: dùng động từ chủ động accounted for kèm đầy đủ mạo từ the trước so sánh nhất smallest.",
      "errWhy": "Cần giữ động từ account for hoặc make up ở dạng chủ động và luôn đặt mạo từ the trước tính từ so sánh nhất."
    }
  },
  {
    "num": 4,
    "id": "g1",
    "alias": "grammar-passive-maps",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "BỊ ĐỘNG TRONG MAPS",
    "title": "Bài 4. Câu bị động cho biểu đồ Bản đồ",
    "sub": "Phân biệt công trình bị xây phá với các từ luôn chia chủ động.",
    "step1": {
      "headline": "Trong bài Bản đồ (Maps), nhà cửa và đường sá do con người xây dựng hoặc phá bỏ, nên đa số động từ biến đổi phải chia ở dạng bị động.",
      "example": "Between 2000 and 2020, the old factory was demolished and replaced by a public park, while the main road remained unchanged.",
      "points": [
        "Công trình chịu tác động dùng cấu trúc bị động: was/were + phân từ hai (was demolished, were converted into).",
        "Hai động từ remain (giữ nguyên) và disappear (biến mất) tự diễn tả trạng thái nên luôn chia ở dạng chủ động."
      ]
    },
    "step2": {
      "rows": [
        [
          "Bị phá / Bị thay thế",
          "was demolished / was replaced by",
          "The warehouse was replaced by a supermarket."
        ],
        [
          "Chuyển đổi mục đích",
          "was converted into / was turned into",
          "The farm was converted into a residential area."
        ],
        [
          "Giữ nguyên / Biến mất",
          "remained unchanged / disappeared",
          "The river remained unchanged over the 20-year period."
        ]
      ],
      "note": "Với bản đồ so sánh quá khứ với hiện tại (như 2000 đến Now), bạn dùng Hiện tại hoàn thành bị động (has been built) cho thay đổi còn lưu lại đến nay."
    },
    "step3": {
      "wrong": "The southern forest was disappeared, and the central library was remained in its original place.",
      "right": "The southern forest disappeared, and the central library remained in its original place.",
      "why": "Disappear và remain mô tả trạng thái tự nhiên của công trình chứ không có tác nhân thực hiện, vì vậy không thêm was ở phía trước."
    },
    "step4": {
      "b50": "People knocked down the old shops in 2010. They built a car park there. The school did not change.",
      "b65": "In 2010, the old shops **were demolished** to make way for a car park, while the school **remained unchanged**.",
      "why": "Hai kỹ thuật đã dùng: đổi chủ ngữ chung chung people sang bị động were demolished và gom câu thứ hai bằng cụm mục đích to make way for."
    },
    "step5": {
      "q": "Câu nào chia đúng dạng chủ động và bị động cho bản đồ giai đoạn 2000–2020?",
      "opts": [
        "The eastern farmland was converted into apartments, while the lake remained untouched.",
        "The eastern farmland converted into apartments, while the lake was remained untouched.",
        "The eastern farmland was disappeared, while the lake was stayed untouched."
      ],
      "ans": 0,
      "errCode": "W-T",
      "okWhy": "Chính xác: vùng đất bị chuyển đổi dùng bị động was converted into, còn hồ nước giữ nguyên dùng chủ động remained.",
      "errWhy": "Đất đai cần chia bị động (was converted), trong khi remain và disappear luôn chia ở dạng chủ động."
    }
  },
  {
    "num": 5,
    "id": "g-passive-proc",
    "alias": "grammar-passive-present",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "BỊ ĐỘNG QUY TRÌNH",
    "title": "Bài 5. Phân biệt quy trình nhân tạo và tự nhiên",
    "sub": "Biết khi nào chia bị động sản xuất và khi nào chia chủ động tự nhiên.",
    "step1": {
      "headline": "Quy trình diễn ra lặp đi lặp lại theo quy luật nên luôn dùng Hiện tại đơn. Điểm quyết định độ chính xác là phân biệt ai thực hiện hành động.",
      "example": "In recycling, glass bottles are sorted by colour, whereas in nature, adult salmon swim upstream to lay eggs.",
      "points": [
        "Quy trình sản xuất (tái chế, làm gạch, pha trà): vật liệu chịu tác động từ máy móc hoặc công nhân nên dùng Hiện tại đơn bị động (is/are + V3).",
        "Vòng đời tự nhiên (cá hồi, ếch, chu trình nước): sinh vật hoặc nước tự vận động nên dùng Hiện tại đơn chủ động (grows, evaporates)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Sản xuất nhân tạo",
          "is / are + V3 (phân từ hai)",
          "The clay is shaped into bricks and baked in a kiln."
        ],
        [
          "Sinh học / Tự nhiên",
          "V / V-s / V-es (chủ động)",
          "Rainwater evaporates from the ocean and forms clouds."
        ],
        [
          "Chủ ngữ không đếm được",
          "Luôn đi với is (số ít)",
          "The liquid mixture is heated before it is cooled."
        ]
      ],
      "note": "Trước khi viết mỗi câu quy trình, hãy tự hỏi vật thể này tự làm hay bị máy móc tác động để chọn đúng chủ động hay bị động."
    },
    "step3": {
      "wrong": "After the leaves are picked, the tea leaves is dried and then water is evaporated into the air.",
      "right": "After the leaves are picked, they are dried, and the moisture evaporates into the air.",
      "why": "Leaves là danh từ số nhiều nên phải đi với are, còn hiện tượng bốc hơi (evaporates) tự diễn ra nên chia chủ động."
    },
    "step4": {
      "b50": "Workers wash the beans. Then machines roast the beans. Next, the beans are ground into powder.",
      "b65": "After **being washed** and **roasted**, the coffee beans **are ground** into a fine powder.",
      "why": "Hai kỹ thuật đã dùng: bỏ chủ ngữ workers/machines không cần thiết để chuyển sang bị động và gộp hai bước đầu bằng After being + V3."
    },
    "step5": {
      "q": "Cặp câu nào chia đúng dạng động từ cho một bước sản xuất và một bước trong vòng đời tự nhiên?",
      "opts": [
        "Milk is pasteurised in a factory. Young salmon are grown in rivers.",
        "Milk pasteurises in a factory. Young salmon grow in rivers.",
        "Milk is pasteurised in a factory. Young salmon grow in rivers."
      ],
      "ans": 2,
      "errCode": "W-T",
      "okWhy": "Chính xác: sữa được tiệt trùng bằng máy nên dùng bị động is pasteurised, còn cá hồi tự lớn nên dùng chủ động grow.",
      "errWhy": "Sữa không tự tiệt trùng (cần bị động is pasteurised), còn cá hồi tự phát triển theo tự nhiên (dùng chủ động grow)."
    }
  },
  {
    "num": 6,
    "id": "g-sequencers",
    "alias": "grammar-sequencers",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "NỐI BƯỚC QUY TRÌNH",
    "title": "Bài 6. Ghép hai bước liên tiếp bằng Once và after which",
    "sub": "Thoát kiểu kể rời rạc First, Then, Next để câu liền mạch hơn.",
    "step1": {
      "headline": "Nếu 8 câu liên tiếp đều mở đầu bằng First, Then, Next, điểm CC (mạch lạc) và GRA (độ đa dạng câu) sẽ khó vượt Band 6.0.",
      "example": "Once the bottles have been washed, they are crushed into small pieces, after which the glass is melted.",
      "points": [
        "Cấu trúc Once + S + has/have been V3 nhấn mạnh bước trước đã hoàn tất xong rồi bước sau mới bắt đầu.",
        "Cụm dấu phẩy + after which nối thẳng hai bước thành một câu ghép gọn gàng mà không mắc lỗi nối phẩy sai ngữ pháp."
      ]
    },
    "step2": {
      "rows": [
        [
          "Xong bước 1 mới qua bước 2",
          "Once + S + has/have been V3, S + is/are V3",
          "Once the clay has been dug up, it is filtered."
        ],
        [
          "Nối đuôi liền mạch",
          "Mệnh đề 1, after which + mệnh đề 2",
          "The bricks are heated, after which they are cooled."
        ],
        [
          "Nối trước bước kế tiếp",
          "before + being V3",
          "The fruit is peeled before being sliced."
        ]
      ],
      "note": "After which có đại từ quan hệ which đóng vai trò cầu nối ngữ pháp sau dấu phẩy, còn after that chỉ là cụm trạng từ nên phải đặt sau dấu chấm câu."
    },
    "step3": {
      "wrong": "The plastic bottles are sorted by hand, after that they are compressed into blocks.",
      "right": "The plastic bottles are sorted by hand, after which they are compressed into blocks.",
      "why": "Không được nối hai câu hoàn chỉnh chỉ bằng dấu phẩy và after that. Hãy đổi thành after which hoặc tách câu bằng dấu chấm."
    },
    "step4": {
      "b50": "First, the cocoa beans are dried. Then, they are roasted. Next, they are crushed to remove shells.",
      "b65": "**Once** the cocoa beans **have been dried**, they are roasted, **after which** the outer shells are removed.",
      "why": "Hai kỹ thuật đã dùng: gộp hai câu đầu bằng Once + have been V3 và nối câu thứ ba bằng cụm dấu phẩy + after which."
    },
    "step5": {
      "q": "Vì sao câu \"The bottles are crushed, after that they are melted.\" chưa đúng ngữ pháp chuẩn?",
      "opts": [
        "Vì sau dấu phẩy không được nối hai mệnh đề độc lập bằng after that; cần đổi sang after which hoặc đặt dấu chấm.",
        "Vì động từ crush và melt không được chia ở hiện tại đơn bị động.",
        "Vì after that chỉ được đặt ở đầu đoạn văn mở bài."
      ],
      "ans": 0,
      "errCode": "W-SB",
      "okWhy": "Chính xác: đổi thành after which hoặc tách hai câu bằng dấu chấm sẽ xử lý dứt điểm lỗi nối câu bằng dấu phẩy.",
      "errWhy": "Lỗi ở đây nằm ở cách nối hai mệnh đề hoàn chỉnh sau dấu phẩy bằng cụm trạng từ after that."
    }
  },
  {
    "num": 7,
    "id": "g-future",
    "alias": "grammar-future-projections",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "DỰ BÁO TƯƠNG LAI",
    "title": "Bài 7. Viết số liệu dự báo khách quan",
    "sub": "Dùng cấu trúc dự báo học thuật thay cho will lặp lại.",
    "step1": {
      "headline": "Con số năm 2040 trên biểu đồ chỉ là ước tính của chuyên gia chứ chưa chắc chắn xảy ra, nên dùng văn phong dự báo khách quan sẽ tự nhiên hơn will.",
      "example": "Electric car ownership is expected to double by 2040, while petrol sales are forecast to decline gradually.",
      "points": [
        "Xoay vòng bốn động từ dự báo ở dạng bị động: is projected to, is expected to, is predicted to và is forecast to.",
        "Chú ý chia động từ to be theo chủ ngữ số ít hay số nhiều, và giữ nguyên mẫu động từ theo sau chữ to."
      ]
    },
    "step2": {
      "rows": [
        [
          "Mẫu bị động chuẩn",
          "S + is/are projected to + V nguyên mẫu",
          "Urban populations are projected to grow by 15%."
        ],
        [
          "Mẫu chủ ngữ giả",
          "It is estimated that + S + will + V",
          "It is estimated that solar use will reach 45%."
        ],
        [
          "Ghi chú chia động từ",
          "forecast giữ nguyên ở phân từ hai",
          "Demand is forecast to fall sharply after 2030."
        ]
      ],
      "note": "Cấu trúc It is expected that mở ra một mệnh đề hoàn chỉnh (có chủ ngữ và động từ will), còn S + is expected to đi trực tiếp với động từ nguyên mẫu."
    },
    "step3": {
      "wrong": "By 2040, renewable energy is projected reaching 60%, and oil demand will predicted to drop.",
      "right": "By 2040, renewable energy is projected to reach 60%, and oil demand is predicted to drop.",
      "why": "Sau is projected phải dùng to + V nguyên mẫu (to reach), và cấu trúc bị động dự báo dùng trợ động từ is chứ không dùng will đứng trước predicted."
    },
    "step4": {
      "b50": "In 2040, city population will increase to 70%. Rural population will decrease to 30%.",
      "b65": "By 2040, the urban population **is forecast to climb** to 70%, whereas the rural share **is expected to fall** to 30%.",
      "why": "Hai kỹ thuật đã dùng: thay will lặp lại bằng cặp is forecast to / is expected to và đổi in 2040 thành by 2040 để nhấn mốc hoàn tất."
    },
    "step5": {
      "q": "Câu dự báo nào cho năm 2045 đúng cấu trúc ngữ pháp học thuật?",
      "opts": [
        "Solar power will expected to overtake coal by 2045.",
        "Solar power is predicted overtaking coal by 2045.",
        "Solar power is projected to overtake coal by 2045."
      ],
      "ans": 2,
      "errCode": "W-T",
      "okWhy": "Chính xác: chủ ngữ số ít đi với is projected to và động từ nguyên mẫu overtake.",
      "errWhy": "Cấu trúc dự báo chuẩn là S + is/are + projected/expected/predicted + to + V nguyên mẫu."
    }
  },
  {
    "num": 8,
    "id": "g3",
    "alias": "grammar-relative-clauses",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "MỆNH ĐỀ QUAN HỆ",
    "title": "Bài 8. Mở rộng câu bằng mệnh đề quan hệ",
    "sub": "Nối thêm giải thích hoặc hệ quả ngay trong câu mà không sai dấu phẩy.",
    "step1": {
      "headline": "Mệnh đề quan hệ giúp bạn bổ sung giải thích hoặc hệ quả ngay sau ý chính, tạo câu phức tự nhiên cho cả Writing và Speaking.",
      "example": "Many commuters drive alone, which leads to severe congestion during peak hours.",
      "points": [
        "Khi đã đặt dấu phẩy để bổ sung thông tin phụ, bạn luôn dùng which (cho vật/cả vế câu) hoặc who (cho người), không dùng that.",
        "Khi cụm dấu phẩy + which thay thế cho toàn bộ sự việc ở vế trước, động từ phía sau luôn chia số ít (leads, causes, creates)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Nối hệ quả cả câu",
          "Vế chính, which + V số ít",
          "Tuition fees rose sharply, which discourages low-income students."
        ],
        [
          "Giải thích cho người",
          "danh từ chỉ người + who + V",
          "Workers who commute long distances often report higher stress."
        ],
        [
          "Nói về địa điểm",
          "địa điểm + where + S + V",
          "Cities where public transit is reliable tend to have cleaner air."
        ]
      ],
      "note": "Hãy kiểm tra nhanh: sau where luôn phải có đầy đủ chủ ngữ và động từ (where people live), còn nếu thiếu chủ ngữ thì dùng which."
    },
    "step3": {
      "wrong": "Public transport is often delayed, that make commuters prefer private cars.",
      "right": "Public transport is often delayed, which makes commuters prefer private cars.",
      "why": "Sau dấu phẩy phải dùng which thay cho that, và vì which đại diện cho cả tình trạng chậm trễ ở vế trước nên động từ make cần chia số ít makes."
    },
    "step4": {
      "b50": "People sit at desks for eight hours a day. This causes back pain and low energy.",
      "b65": "Many office workers sit at desks for eight hours a day, **which often leads to** back pain and fatigue.",
      "why": "Hai kỹ thuật đã dùng: gộp hai câu rời bằng cụm dấu phẩy + which leads to và thay cụm lặp this causes thành mệnh đề hệ quả liền mạch."
    },
    "step5": {
      "q": "Chọn câu nối hệ quả đúng hoàn toàn về đại từ quan hệ và cách chia động từ:",
      "opts": [
        "Housing prices have risen rapidly, that force young families to rent longer.",
        "Housing prices have risen rapidly, which forces young families to rent longer.",
        "Housing prices have risen rapidly, which force young families to rent longer."
      ],
      "ans": 1,
      "errCode": "W-SV",
      "okWhy": "Chính xác: sau dấu phẩy dùng which, và vì which thay cho cả hiện tượng giá nhà tăng nên động từ chia số ít forces.",
      "errWhy": "Không dùng that sau dấu phẩy, và khi which chỉ cả mệnh đề trước thì động từ phía sau chia ở ngôi thứ ba số ít."
    }
  },
  {
    "num": 9,
    "id": "g2",
    "alias": "grammar-concession",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "NHƯỢNG BỘ ALTHOUGH & DESPITE",
    "title": "Bài 9. Viết câu nhượng bộ không thừa chữ but",
    "sub": "Dùng đúng cấu trúc sau Although và Despite để nối hai vế đối lập.",
    "step1": {
      "headline": "Câu nhượng bộ giúp bạn thừa nhận một hạn chế nhỏ trước khi bảo vệ quan điểm chính, tạo chiều sâu lập luận cho bài luận Band 6.5+.",
      "example": "Although remote work saves commuting time, it can weaken teamwork among new staff.",
      "points": [
        "Although và While mở đầu một mệnh đề đầy đủ (có chủ ngữ và động từ), và chỉ cần dấu phẩy ở giữa chứ không thêm but.",
        "Despite và In spite of là giới từ nên chỉ đi với cụm danh từ hoặc V-ing; nếu muốn viết cả mệnh đề thì thêm the fact that."
      ]
    },
    "step2": {
      "rows": [
        [
          "Mệnh đề đầy đủ",
          "Although / While + S + V, S + V",
          "Although online courses are affordable, they require discipline."
        ],
        [
          "Cụm danh từ / V-ing",
          "Despite + cụm danh từ / V-ing, S + V",
          "Despite the high initial cost, solar panels save money long term."
        ],
        [
          "Mở rộng sau Despite",
          "Despite the fact that + S + V, S + V",
          "Despite the fact that cars are convenient, they pollute cities."
        ]
      ],
      "note": "Thói quen dịch từng chữ tiếng Việt \"Mặc dù... nhưng...\" dễ làm ta viết thừa chữ but ở vế sau. Trong tiếng Anh, một cặp đối lập chỉ cần một từ nối."
    },
    "step3": {
      "wrong": "Although public buses are cheap, but many residents still drive. Despite it rains heavily, cyclists commute daily.",
      "right": "Although public buses are cheap, many residents still drive. Despite heavy rain, cyclists commute daily.",
      "why": "Bỏ chữ but sau Although để tránh thừa từ nối, đồng thời rút mệnh đề it rains heavily thành cụm danh từ heavy rain sau giới từ Despite."
    },
    "step4": {
      "b50": "Electric cars are expensive at first. However, they cost less to run over five years.",
      "b65": "**Despite their high upfront cost**, electric vehicles **remain more economical** to run over five years.",
      "why": "Hai kỹ thuật đã dùng: nén câu đầu thành cụm danh từ đứng sau Despite và gộp hai câu đơn thành một câu phức cân đối."
    },
    "step5": {
      "q": "Câu nào áp dụng đúng quy tắc nhượng bộ giữa hai vế đối lập?",
      "opts": [
        "Despite the city built new metro lines, traffic remains heavy.",
        "Although the city built new metro lines, but traffic remains heavy.",
        "Despite the expansion of metro lines, traffic remains heavy."
      ],
      "ans": 2,
      "errCode": "W-SB",
      "okWhy": "Chính xác: sau giới từ Despite là cụm danh từ the expansion of metro lines, không thừa chữ but.",
      "errWhy": "Although không đi kèm but ở vế sau, còn sau Despite phải là cụm danh từ hoặc V-ing chứ không đặt trực tiếp mệnh đề có động từ chia thì."
    }
  },
  {
    "num": 10,
    "id": "g-hedging",
    "alias": "grammar-modal-hedging",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "GIẢM NHẸ HEDGING",
    "title": "Bài 10. Lập luận khách quan bằng ngôn ngữ giảm nhẹ",
    "sub": "Thay từ khẳng định tuyệt đối bằng diễn đạt học thuật chừng mực.",
    "step1": {
      "headline": "Trong các vấn đề xã hội, hiếm có điều gì đúng với 100% mọi người. Giảm độ khẳng định vừa phải giúp bài viết nghe thuyết phục và chín chắn hơn.",
      "example": "Excessive screen time tends to disrupt sleep patterns among teenagers, which may lower their daytime focus.",
      "points": [
        "Hạn chế các từ vơ đũa như always, never, everyone hoặc proves 100% vì rất dễ bị phản bác bằng một ngoại lệ nhỏ.",
        "Dùng động từ tình thái (may, might, can) và các cụm tần suất chừng mực (tend to, is likely to, many people)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Thay thế chủ ngữ",
          "everyone / all people: many residents / a large number of",
          "Many urban residents prefer flexible hours."
        ],
        [
          "Thay thế tần suất",
          "always / never: often / tend to / rarely",
          "Long commutes tend to reduce family time."
        ],
        [
          "Thay thế kết quả",
          "will definitely: is likely to / may contribute to",
          "Higher fuel taxes may encourage transit use."
        ]
      ],
      "note": "Ngôn ngữ giảm nhẹ không làm lập luận yếu đi; ngược lại, nó cho thấy bạn hiểu vấn đề xã hội có nhiều sắc thái."
    },
    "step3": {
      "wrong": "Social media always destroys real friendships and makes every teenager depressed.",
      "right": "Excessive use of social media can weaken face-to-face friendships and may contribute to anxiety among some teenagers.",
      "why": "Câu gốc khẳng định cực đoan với always và every teenager. Thay bằng can, may contribute to và some teenagers giúp lập luận chặt chẽ hơn."
    },
    "step4": {
      "b50": "Working from home always makes people lazy and ruins company culture.",
      "b65": "Full-time remote work **can sometimes reduce** team cohesion and **is likely to weaken** informal mentoring for junior staff.",
      "why": "Hai kỹ thuật đã dùng: thay always bằng can sometimes và chuyển khẳng định tuyệt đối ruins thành dự đoán có chừng mực is likely to weaken."
    },
    "step5": {
      "q": "Câu nào thể hiện giọng văn học thuật khách quan, tránh khái quát hóa quá mức cho Writing Task 2?",
      "opts": [
        "Online learning tends to benefit self-motivated students, though it may challenge younger learners.",
        "Online learning is always better than classrooms and solves every education problem.",
        "Nobody can learn effectively online because all students lose focus immediately."
      ],
      "ans": 0,
      "errCode": "W-HD",
      "okWhy": "Chính xác: dùng tends to và may để đưa ra nhận định khách quan, có giới hạn đối tượng rõ ràng.",
      "errWhy": "Các từ tuyệt đối như always, every, nobody và all khiến lập luận dễ bị bắt bẻ trong văn phong học thuật."
    }
  },
  {
    "num": 11,
    "id": "g5",
    "alias": "grammar-nominalization",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "DANH TỪ HÓA Ý TƯỞNG",
    "title": "Bài 11. Danh từ hóa để câu văn gọn và học thuật hơn",
    "sub": "Biến mệnh đề dài dòng thành cụm danh từ súc tích cho Writing.",
    "step1": {
      "headline": "Văn nói thường lặp nhiều đại từ và động từ ngắn (because people buy more cars). Chuyển hành động sang cụm danh từ giúp câu viết súc tích hơn.",
      "example": "The rapid expansion of private car ownership has placed heavy pressure on city roads.",
      "points": [
        "Đổi cặp động từ + trạng từ (grow rapidly, decline steadily) thành cặp tính từ + danh từ (rapid growth, a steady decline).",
        "Rút gọn mệnh đề nguyên nhân dài dòng sau because bằng cụm danh từ đứng sau due to hoặc because of."
      ]
    },
    "step2": {
      "rows": [
        [
          "Động từ + Trạng từ",
          "Tính từ + Danh từ",
          "prices rose sharply: a sharp rise in prices"
        ],
        [
          "Mệnh đề nguyên nhân",
          "Due to + Cụm danh từ",
          "Because cities grew fast: Due to rapid urban growth"
        ],
        [
          "V-ing làm chủ ngữ",
          "Động từ chia số ít",
          "Investing in public rail cuts daily commute times."
        ]
      ],
      "note": "Chỉ cần danh từ hóa 1 đến 2 cụm then chốt trong mỗi đoạn văn là đủ nâng tầm học thuật mà câu vẫn dễ đọc, tự nhiên."
    },
    "step3": {
      "wrong": "Because of people use too many private cars, air quality becomes very bad.",
      "right": "Due to the widespread use of private cars, urban air quality has deteriorated.",
      "why": "Sau because of và due to chỉ dùng cụm danh từ, không đặt trực tiếp cả mệnh đề có chủ ngữ people và động từ chia thì use."
    },
    "step4": {
      "b50": "Because cities grow very fast, people cannot find cheap houses to live in.",
      "b65": "**Due to rapid urban growth**, many families struggle to find **affordable housing**.",
      "why": "Hai kỹ thuật đã dùng: đổi mệnh đề Because cities grow very fast thành cụm danh từ Due to rapid urban growth và gọn hóa cheap houses thành affordable housing."
    },
    "step5": {
      "q": "Cách chuyển câu \"Because coal consumption fell steadily, emissions dropped.\" sang cụm danh từ nào là chính xác?",
      "opts": [
        "Due to coal consumption fell steadily, emissions dropped.",
        "Due to a steady fall in coal consumption, emissions dropped.",
        "Because of a steadily fall in coal consumption, emissions dropped."
      ],
      "ans": 1,
      "errCode": "W-WF",
      "okWhy": "Chính xác: dùng giới từ Due to kết hợp tính từ steady đứng trước danh từ fall.",
      "errWhy": "Sau Due to cần một cụm danh từ, và đứng trước danh từ fall phải là tính từ steady chứ không dùng trạng từ steadily."
    }
  },
  {
    "num": 12,
    "id": "g-usedto",
    "alias": "grammar-used-to-would",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "USED TO & BE USED TO",
    "title": "Bài 12. Phân biệt used to, be used to và would",
    "sub": "Kể thói quen quá khứ và hiện tại trong Speaking Part 1 mà không nhầm dạng.",
    "step1": {
      "headline": "Ba cấu trúc used to, be used to và would nhìn gần giống nhau nhưng khác hẳn về thời điểm và động từ đi sau, rất hay xuất hiện trong Speaking Part 1.",
      "example": "I used to live in a quiet town, so it took me a while to get used to commuting in heavy traffic.",
      "points": [
        "used to + V nguyên mẫu: thói quen hoặc trạng thái từng có trong quá khứ nhưng nay đã chấm dứt.",
        "be / get used to + V-ing / danh từ: đã quen hoặc đang tập quen với một việc ở hiện tại (chữ to ở đây là giới từ)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Quá khứ đã chấm dứt",
          "used to + V nguyên mẫu",
          "I used to play football every weekend at university."
        ],
        [
          "Đã quen ở hiện tại",
          "be / get used to + V-ing",
          "Now I am used to working under tight deadlines."
        ],
        [
          "Hành động lặp quá khứ",
          "would + V (chỉ hành động)",
          "Every summer, my family would visit our grandparents."
        ]
      ],
      "note": "Would chỉ kể hành động lặp lại trong quá khứ (would visit, would walk), không dùng cho trạng thái tĩnh như live, own hay like (những từ này phải dùng used to)."
    },
    "step3": {
      "wrong": "I would live near the beach when I was a child, and now I am used to wake up early.",
      "right": "I used to live near the beach when I was a child, and now I am used to waking up early.",
      "why": "Live là động từ chỉ trạng thái nên phải dùng used to thay cho would; còn sau am used to cần động từ thêm đuôi -ing (waking)."
    },
    "step4": {
      "b50": "Before I stayed up late every night. Now I wake up at 6 a.m. and I feel normal with it.",
      "b65": "I **used to stay up** quite late, but now I **am used to waking up** at 6 a.m. for work.",
      "why": "Hai kỹ thuật đã dùng: tách rõ thói quen cũ bằng used to + V và cảm giác đã quen ở hiện tại bằng am used to + V-ing."
    },
    "step5": {
      "q": "Câu trả lời Speaking Part 1 nào dùng đúng cấu trúc và dạng động từ?",
      "opts": [
        "I am used to drive through busy streets every morning.",
        "When I was ten, I would own a small bicycle.",
        "I used to dislike coffee, but now I am used to drinking a cup every morning."
      ],
      "ans": 2,
      "errCode": "S-G",
      "okWhy": "Chính xác: dùng used to với trạng thái dislike trong quá khứ và am used to + V-ing cho thói quen đã quen ở hiện tại.",
      "errWhy": "Sau am used to phải là V-ing (driving), và động từ trạng thái own không dùng với would."
    }
  },
  {
    "num": 13,
    "id": "g-conditionals",
    "alias": "grammar-conditionals",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "CÂU ĐIỀU KIỆN",
    "title": "Bài 13. Mở rộng giải pháp bằng câu điều kiện loại 1 và 2",
    "sub": "Nối giải pháp với kết quả cụ thể để lập luận Task 2 và Speaking Part 3 sắc nét hơn.",
    "step1": {
      "headline": "Nếu nêu giải pháp rồi dừng lại ngay, đoạn văn sẽ thiếu chiều sâu. Gắn thêm vế kết quả bằng câu điều kiện giúp bạn chứng minh giải pháp thực sự có ích.",
      "example": "If local councils subsidise electric buses, more commuters will switch away from private cars.",
      "points": [
        "Câu điều kiện loại 1 (If + Hiện tại đơn, S + will/may + V): dùng cho giải pháp thực tế, có khả năng áp dụng cao.",
        "Câu điều kiện loại 2 (If + Quá khứ đơn, S + would/could + V): dùng cho tình huống giả định ở hiện tại để so sánh hoặc lập luận."
      ]
    },
    "step2": {
      "rows": [
        [
          "Loại 1: Giải pháp thực tế",
          "If + V hiện tại, S + will / may + V",
          "If schools teach budgeting, young adults will manage debt better."
        ],
        [
          "Loại 2: Giả định hiện tại",
          "If + V quá khứ, S + would / could + V",
          "If cities banned cars downtown, air quality would improve."
        ],
        [
          "Giả định phủ định",
          "Without + cụm danh từ, S + would + V",
          "Without strict fines, factories would continue polluting rivers."
        ]
      ],
      "note": "Trong vế điều kiện bắt đầu bằng If, bạn không đặt chữ will hay would ngay sau chủ ngữ; hai trợ động từ này nằm ở vế kết quả."
    },
    "step3": {
      "wrong": "If the government will invest in rail networks, traffic congestion would drop quickly.",
      "right": "If the government invests in rail networks, traffic congestion will drop quickly.",
      "why": "Vế If không dùng will (chia hiện tại đơn invests), đồng thời hai vế cần thống nhất cùng loại 1 (invests đi với will) hoặc cùng loại 2 (invested đi với would)."
    },
    "step4": {
      "b50": "Companies should offer flexible hours. This helps parents spend more time with children.",
      "b65": "**If** employers **offered** flexible working hours, working parents **would be able to** balance childcare more easily.",
      "why": "Hai kỹ thuật đã dùng: chuyển hai câu đơn rời thành câu điều kiện loại 2 đồng bộ thì (offered đi với would) để thể hiện kết quả giả định thuyết phục."
    },
    "step5": {
      "q": "Chọn câu điều kiện viết đúng thì giữa hai vế cho đoạn Giải pháp Task 2:",
      "opts": [
        "If cities will build more bike lanes, people would cycle more.",
        "If cities build more bike lanes, more residents will cycle to work.",
        "If cities built more bike lanes, more residents will cycle to work."
      ],
      "ans": 1,
      "errCode": "W-T",
      "okWhy": "Chính xác: vế If chia hiện tại đơn (build) khớp hoàn toàn với vế kết quả loại 1 (will cycle).",
      "errWhy": "Không dùng will trong mệnh đề If, và không trộn lẫn quá khứ đơn (built) với will ở vế kết quả."
    }
  },
  {
    "num": 14,
    "id": "g-articles",
    "alias": "grammar-articles-plurals",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "MẠO TỪ & SỐ NHIỀU",
    "title": "Bài 14. Tránh lỗi danh từ đứng trần và danh từ không đếm được",
    "sub": "Xử lý hai lỗi ngữ pháp phổ biến nhất khi dịch từ tiếng Việt sang tiếng Anh.",
    "step1": {
      "headline": "Tiếng Việt không cần mạo từ hay đuôi số nhiều, nhưng tiếng Anh yêu cầu danh từ đếm được số ít luôn có từ hạn định đứng trước.",
      "example": "Recent research shows that excessive homework places unnecessary pressure on students.",
      "points": [
        "Khi nói chung về một nhóm người hoặc vật đếm được, cách an toàn nhất là chuyển sang số nhiều (students, cities) và không dùng the.",
        "Nhóm danh từ không đếm được quen thuộc (information, advice, equipment, research, traffic) không thêm -s và không dùng với a/an."
      ]
    },
    "step2": {
      "rows": [
        [
          "Nói chung (đếm được)",
          "Dùng số nhiều, bỏ the",
          "Teachers play a vital role in guiding children."
        ],
        [
          "Đối tượng duy nhất / xác định",
          "Dùng mạo từ the",
          "the internet, the environment, the government"
        ],
        [
          "Nhóm không đếm được",
          "Không a/an, không -s, chia động từ số ít",
          "This equipment requires regular maintenance."
        ]
      ],
      "note": "Trong bài điền từ Listening và Reading, khi thấy many, several hoặc various trước chỗ trống, hãy kiểm tra xem danh từ cần điền đã có đuôi -s chưa."
    },
    "step3": {
      "wrong": "Internet gives helpful informations and advices for student in big city.",
      "right": "The internet provides helpful information and advice for students in major cities.",
      "why": "Internet cần mạo từ the; information và advice không đếm được nên bỏ -s; còn student và city đếm được khi nói chung cần chuyển sang số nhiều."
    },
    "step4": {
      "b50": "Government should buy new equipments to reduce traffic jam in big city.",
      "b65": "**Governments** should invest in modern **equipment** to ease **traffic congestion** in **major cities**.",
      "why": "Hai kỹ thuật đã dùng: chuyển danh từ đếm được sang số nhiều (Governments, major cities) và bỏ đuôi -s thừa ở danh từ không đếm được equipment."
    },
    "step5": {
      "q": "Câu nào không mắc lỗi mạo từ hay danh từ không đếm được?",
      "opts": [
        "Recent researches show that homework puts pressure on child.",
        "A recent research shows that homeworks put pressure on children.",
        "Recent research shows that excessive homework puts pressure on children."
      ],
      "ans": 2,
      "errCode": "W-AR",
      "okWhy": "Chính xác: research và homework là danh từ không đếm được (không thêm a và không có -s, chia động từ số ít shows), còn children ở dạng số nhiều.",
      "errWhy": "Research và homework không đếm được nên không đi sau a và không thêm đuôi -s; danh từ đếm được child không đứng trần số ít."
    }
  },
  {
    "num": 15,
    "id": "g-6lens",
    "alias": "vocab-6lens-paraphrase",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "6 LĂNG KÍNH & PARAPHRASE",
    "title": "Bài 15. Bật ý bằng 6 lăng kính và 3 cách Paraphrase an toàn",
    "sub": "Tìm nhanh hai luận điểm thực tế và diễn đạt lại đề không bị gượng.",
    "step1": {
      "headline": "Bí ý tưởng thường xảy ra khi bạn nghĩ quá trừu tượng. Mọi chủ đề xã hội trong IELTS đều chạm vào những khía cạnh đời sống rất cụ thể.",
      "example": "Prompt: Governments should fund railways over roads. Paraphrase: State funding should prioritise rail networks rather than road expansion.",
      "points": [
        "Quét nhanh 6 lăng kính thực tế: Tiền bạc, Sức khỏe, Thời gian, Kỹ năng, Xã hội và Môi trường để chọn 2 ý dễ giải thích nhất.",
        "Paraphrase tự nhiên bằng cách đổi loại từ hoặc đổi câu chủ động sang bị động, thay vì thay từng chữ bằng từ hiếm trong từ điển."
      ]
    },
    "step2": {
      "rows": [
        [
          "1. Từ đồng nghĩa quen",
          "reduce: cut / ease; children: youngsters",
          "Giữ đúng sắc thái ngữ cảnh tự nhiên."
        ],
        [
          "2. Đổi loại từ",
          "cities grow fast: rapid urban growth",
          "Vừa đổi cách diễn đạt vừa nâng ngữ pháp."
        ],
        [
          "3. Đổi chủ động / bị động",
          "States fund buses: Public buses are state-funded",
          "Giúp câu mở bài linh hoạt mà không sai nghĩa."
        ]
      ],
      "note": "Chỉ thay từ đồng nghĩa khi bạn chắc chắn từ đó đi cùng ngữ cảnh thật; ghép từng chữ dịch sát nghĩa từ tiếng Việt rất dễ tạo cụm từ lạ tai."
    },
    "step3": {
      "wrong": "Authorities should donate currency to construct public pathways instead of highways.",
      "right": "Local authorities should allocate funding to expand public rail networks rather than highways.",
      "why": "Donate là quyên góp từ thiện còn currency là tiền tệ ngoại hối, nên không hợp ngữ cảnh ngân sách nhà nước. Cụm tự nhiên là allocate funding."
    },
    "step4": {
      "b50": "Some people think working from home is good because people save money and time.",
      "b65": "Many argue that **remote work** brings clear **financial and time-saving benefits**, especially by cutting daily commutes.",
      "why": "Hai kỹ thuật đã dùng: đổi mệnh đề working from home thành danh từ remote work và chuyển save money and time thành cụm tính từ financial and time-saving benefits."
    },
    "step5": {
      "q": "Cách diễn đạt lại câu \"Companies should reduce plastic packaging.\" nào vừa sát nghĩa vừa tự nhiên nhất?",
      "opts": [
        "Businesses ought to cut down on plastic packaging.",
        "Corporations should donate fewer plastic containers.",
        "Firms must shrink synthetic wrapping currency."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: businesses và cut down on giữ trọn ý gốc với sắc thái tự nhiên trong tiếng Anh.",
      "errWhy": "Thay từ rời rạc bằng các từ lệch ngữ cảnh như donate hay currency sẽ làm sai lệch hoàn toàn ý nghĩa câu đề."
    }
  },
  {
    "num": 16,
    "id": "w-line",
    "alias": "writing-t1-dynamic",
    "skill": "writing",
    "part": "Task 1",
    "shortTitle": "DYNAMIC CHARTS",
    "title": "Bài 16. Task 1: Dynamic Charts (Có thời gian)",
    "sub": "Viết Overview không số liệu, chọn đúng trạng từ thay đổi và giới từ to / by.",
    "step1": {
      "headline": "Để vượt Band 6.0 phần TA (hoàn thành yêu cầu đề), bài biểu đồ theo thời gian cần một đoạn Overview nêu bức tranh chung và so sánh chéo thay vì liệt kê từng năm.",
      "example": "Overall, solar output climbed steadily over the period and overtook coal as the leading source by 2020.",
      "points": [
        "Đoạn Overview gồm 2 câu không chèn số liệu chi tiết: câu đầu nêu xu hướng chung (tăng hay giảm), câu sau nêu đối tượng dẫn đầu hoặc điểm đổi ngôi.",
        "Hai đoạn thân bài nên gom nhóm theo xu hướng (nhóm tăng chung một đoạn, nhóm giảm hoặc đi ngang chung một đoạn) để dễ so sánh."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 112\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Minh họa 4 kiểu chuyển động của đường số liệu\">\n      <line x1=\"16\" y1=\"92\" x2=\"324\" y2=\"92\" stroke=\"#E2E8F0\" stroke-width=\"1.5\"/>\n      <path d=\"M24 88 L50 20\" stroke=\"#C83E37\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"50\" cy=\"20\" r=\"3.5\" fill=\"#C83E37\"/>\n      <text x=\"44\" y=\"13\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">rocketed</text>\n      <path d=\"M100 88 L142 36\" stroke=\"#1E3A5F\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"142\" cy=\"36\" r=\"3.5\" fill=\"#1E3A5F\"/>\n      <text x=\"128\" y=\"28\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">rose sharply</text>\n      <path d=\"M180 86 L200 74 L220 62 L240 50\" stroke=\"#1E3A5F\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 3\"/>\n      <circle cx=\"240\" cy=\"50\" r=\"3.5\" fill=\"#1E3A5F\"/>\n      <text x=\"212\" y=\"42\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">rose steadily</text>\n      <path d=\"M266 74 L322 72\" stroke=\"#64748B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"322\" cy=\"72\" r=\"3.5\" fill=\"#64748B\"/>\n      <text x=\"294\" y=\"64\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10.5\" font-weight=\"700\">remained steady</text>\n      <text x=\"44\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Tăng đột ngột</text>\n      <text x=\"128\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Mức độ mạnh</text>\n      <text x=\"212\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Nhịp đều đặn</text>\n      <text x=\"294\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Ổn định</text>\n    </svg>",
      "rows": [
        [
          "Mức độ thay đổi",
          "sharply (mạnh), significantly (đáng kể), slightly (nhẹ)",
          "Rose sharply; dropped slightly. Rocketed và plummeted đã mang nghĩa tăng giảm đột ngột nên không cần thêm trạng từ."
        ],
        [
          "Nhịp độ theo thời gian",
          "steadily (đều đặn), gradually (từ từ)",
          "Khác trục với độ dốc: steadily chỉ tốc độ ổn định qua từng giai đoạn."
        ],
        [
          "Giới từ con số (to / by)",
          "rose to 50% (chạm mốc 50%) · rose by 30 percentage points (tăng thêm 30 điểm %)",
          "Từ 20% lên 50%: chạm mốc 50% (to 50%), chênh lệch thực tế là 30 điểm phần trăm."
        ]
      ],
      "note": "Tách rõ ba trục: mức độ mạnh nhẹ (sharply, slightly), nhịp độ đều hay từ từ (steadily, gradually) và giới từ mốc so với khoảng chênh lệch (to so với by)."
    },
    "step3": {
      "wrong": "Coal usage plummeted slightly in 2015, while gas maintained steady at 20%.",
      "right": "Coal usage dropped slightly in 2015, while gas remained steady at 20% (hoặc maintained a steady level of 20%).",
      "why": "Plummet đã mang nghĩa giảm sâu đột ngột nên ghép với slightly sẽ tự mâu thuẫn. Còn sau maintain cần một danh từ (a steady level), trong khi remain đi thẳng với tính từ steady."
    },
    "step4": {
      "b50": "In 2000, solar was 10%. In 2010, it was 30%. In 2020, it went up to 60% and was bigger than coal.",
      "b65": "Solar output **rose steadily from 10% in 2000 to 30% in 2010**, **before climbing sharply to 60% in 2020** and overtaking coal.",
      "why": "Hai kỹ thuật đã dùng: gộp hai mốc năm đầu bằng mẫu from A to B và nối giai đoạn sau bằng cụm before + V-ing để tránh liệt kê ba câu rời rạc."
    },
    "step5": {
      "q": "Thị phần xe điện tăng từ mức 20% năm 2015 lên mức 50% năm 2025. Câu nào dùng đúng giới từ và đơn vị?",
      "opts": [
        "Electric car share rose by 50% between 2015 and 2025.",
        "Electric car share rose to 50%, an increase of 30 percentage points.",
        "Electric car share plummeted slightly to 50% in 2025."
      ],
      "ans": 1,
      "errCode": "W-TA",
      "okWhy": "Chính xác: chạm mốc cuối dùng to 50%, và khoảng tăng từ 20% lên 50% là 30 điểm phần trăm (30 percentage points).",
      "errWhy": "Chữ by đi với mức chênh lệch chứ không đi với mốc cuối 50%, và plummet mang nghĩa giảm sâu nên không dùng cho xu hướng tăng."
    }
  },
  {
    "num": 17,
    "id": "w-static",
    "alias": "writing-t1-static",
    "skill": "writing",
    "part": "Task 1",
    "shortTitle": "STATIC CHARTS",
    "title": "Bài 17. Task 1: Static Charts (Một mốc thời gian)",
    "sub": "Dùng ngôn ngữ so sánh và phân hạng khi biểu đồ không có trục thời gian.",
    "step1": {
      "headline": "Khi biểu đồ chỉ chụp dữ liệu trong một năm duy nhất (hoặc không có năm), bạn không có cơ sở để nói số liệu tăng hay giảm mà cần tập trung so sánh thứ hạng.",
      "example": "In 2022, housing was by far the largest expense in Japan, at 35%, compared with just 12% for entertainment.",
      "points": [
        "Thay toàn bộ động từ xu hướng (increase, drop, climb) bằng ngôn ngữ so sánh hơn, so sánh nhất và tỷ lệ gấp bội.",
        "Gom hai đoạn thân bài theo nhóm hạng mục cao nhất (đoạn 1) và nhóm trung bình, thấp nhất (đoạn 2) để người đọc dễ theo dõi."
      ]
    },
    "step2": {
      "rows": [
        [
          "So sánh tỷ lệ",
          "twice / three times as much as · nearly double",
          "Country A spent nearly twice as much on health as Country B."
        ],
        [
          "Nêu tỷ trọng",
          "accounted for · made up · stood at",
          "Food accounted for 28% of spending in Italy."
        ],
        [
          "Phân hạng rõ ràng",
          "ranked first · followed by · the lowest share",
          "Rent ranked first at 40%, followed by transport at 22%."
        ]
      ],
      "note": "Trước khi đặt bút viết Task 1, hãy nhìn trục ngang hoặc tiêu đề xem có bao nhiêu mốc năm: một năm duy nhất dùng mẫu so sánh tĩnh, từ hai năm trở lên mới dùng động từ xu hướng."
    },
    "step3": {
      "wrong": "In 2020, spending on food increased to 32%, while spending on books dropped to 6%.",
      "right": "In 2020, spending on food stood at 32%, which was more than five times higher than the figure for books, at 6%.",
      "why": "Biểu đồ chỉ có duy nhất năm 2020 nên không hề có số liệu năm trước để biết tăng hay giảm. Dùng stood at và so sánh gấp 5 lần phản ánh đúng bản chất dữ liệu."
    },
    "step4": {
      "b50": "In 2022, Country A spent 40% on food and 10% on leisure. Country B spent 20% on food.",
      "b65": "In 2022, food **accounted for 40%** of spending in Country A, **twice the figure** for Country B, whereas leisure **made up only 10%**.",
      "why": "Hai kỹ thuật đã dùng: đổi cấu trúc lặp spent X% bằng accounted for và chèn cụm đồng vị twice the figure để so sánh ngay trong cùng một câu."
    },
    "step5": {
      "q": "Đề cho bảng chi tiêu của 4 quốc gia trong riêng năm 2021. Câu nào phù hợp với dạng biểu đồ tĩnh này?",
      "opts": [
        "France spent the highest proportion on healthcare, at 26%, followed closely by Germany at 24%.",
        "France experienced a sharp rise in healthcare spending to 26% in 2021.",
        "Healthcare spending in Italy fell dramatically to 14% in 2021."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: dùng cấu trúc so sánh nhất và thứ hạng followed closely by mà không tự suy diễn xu hướng tăng giảm.",
      "errWhy": "Khi biểu đồ chỉ có một mốc năm 2021, các cụm như sharp rise hay fell dramatically là thiếu cơ sở dữ liệu."
    }
  },
  {
    "num": 18,
    "id": "w-maps",
    "alias": "writing-t1-maps",
    "skill": "writing",
    "part": "Task 1",
    "shortTitle": "MAPS BẢN ĐỒ",
    "title": "Bài 18. Task 1: Maps (Chia không gian và giới từ phương hướng)",
    "sub": "Quét bản đồ theo trục Bắc Nam và phân biệt chính xác in với to.",
    "step1": {
      "headline": "Để người đọc hình dung rõ bản đồ mà không cần nhìn lại hình, bạn cần chia không gian theo hai nửa gọn gàng và đặt đúng giới từ vị trí.",
      "example": "Overall, the town became far more modernised, with farmland in the north replaced by housing and new roads.",
      "points": [
        "Overview nêu sự biến đổi tổng thể của khu vực (đô thị hóa hơn, thêm tiện ích du lịch hay mở rộng giao thông) trước khi đi vào chi tiết.",
        "Chia hai thân bài theo ranh giới tự nhiên (như phía bắc con sông và phía nam con sông) thay vì nhảy cóc qua lại giữa các góc."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 106\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ phân biệt in the north và to the east of\">\n      <rect x=\"14\" y=\"12\" width=\"198\" height=\"82\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <line x1=\"14\" y1=\"53\" x2=\"212\" y2=\"53\" stroke=\"#C83E37\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n      <text x=\"113\" y=\"31\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NỬA BẮC: in the north of</text>\n      <text x=\"113\" y=\"45\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Nằm bên trong ranh giới khu vực</text>\n      <text x=\"113\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NỬA NAM: in the south of</text>\n      <text x=\"113\" y=\"86\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Mô tả gọn từng nửa theo thứ tự</text>\n      <rect x=\"226\" y=\"24\" width=\"100\" height=\"58\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"276\" y=\"48\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">to the east of</text>\n      <text x=\"276\" y=\"64\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Tách rời bên ngoài</text>\n    </svg>",
      "rows": [
        [
          "Nằm bên trong ranh giới",
          "in the north / south-west of + khu vực",
          "A new sports centre was built in the north of the town."
        ],
        [
          "Nằm tách rời bên ngoài",
          "to the east / west of + công trình",
          "A car park was constructed immediately to the west of the hospital."
        ],
        [
          "Các vị trí mốc khác",
          "opposite · adjacent to · along the river",
          "Shops were added along the main road opposite the station."
        ]
      ],
      "note": "Nhớ nhanh bằng hình ảnh: in giống như nằm trong lòng một chiếc hộp (trong ranh giới thị trấn), còn to giống như đứng bên ngoài nhìn sang bên cạnh một tòa nhà."
    },
    "step3": {
      "wrong": "The library was expanded in the east of the school, and the old park on the south was demolished.",
      "right": "The library was expanded to the east of the school, and the old park in the south of the town was demolished.",
      "why": "Thư viện nằm bên ngoài tòa nhà trường học nên dùng to the east of; còn công viên nằm bên trong khu phía nam thị trấn nên dùng in the south of."
    },
    "step4": {
      "b50": "In 2000 there were trees in the north. In 2020 they cut the trees and built a hotel next to the road.",
      "b65": "In the northern half of the island, the original woodland **was cleared** to make way for a hotel **located adjacent to** the coastal road.",
      "why": "Hai kỹ thuật đã dùng: định vị vùng ngay đầu câu (In the northern half) và đổi câu chủ động they cut thành bị động was cleared kèm cụm vị trí located adjacent to."
    },
    "step5": {
      "q": "Một bãi đỗ xe mới được xây nằm sát bên ngoài phía tây của bệnh viện. Câu nào diễn đạt đúng vị trí?",
      "opts": [
        "A car park was built in the west of the hospital.",
        "A car park was constructed immediately to the west of the hospital.",
        "A car park was located on the inside west of the hospital."
      ],
      "ans": 1,
      "errCode": "W-WF",
      "okWhy": "Chính xác: bãi đỗ xe nằm tách rời bên ngoài bệnh viện nên dùng to the west of.",
      "errWhy": "Cụm in the west of the hospital mang nghĩa bãi đỗ xe nằm lọt bên trong tòa nhà bệnh viện."
    }
  },
  {
    "num": 19,
    "id": "w-process",
    "alias": "writing-t1-process",
    "skill": "writing",
    "part": "Task 1",
    "shortTitle": "PROCESS QUY TRÌNH",
    "title": "Bài 19. Task 1: Process (Tóm tắt quy trình không bỏ sót bước)",
    "sub": "Đếm số giai đoạn, nêu điểm đầu cuối và ghép các bước liền mạch.",
    "step1": {
      "headline": "Với dạng Quy trình (Process), giám khảo kiểm tra xem bạn có bao quát đầy đủ mọi bước theo đúng thứ tự và nêu được điểm đầu, điểm cuối hay không.",
      "example": "Overall, the linear process comprises seven stages, beginning with collecting used glass bottles and ending with distributing new ones.",
      "points": [
        "Overview luôn trả lời 3 ý ngắn: quy trình thẳng hay khép kín, gồm bao nhiêu giai đoạn, bắt đầu từ nguyên liệu nào và kết thúc ở sản phẩm nào.",
        "Chia hai thân bài tại điểm chuyển pha tự nhiên (ví dụ: đoạn 1 sơ chế nguyên liệu thô, đoạn 2 xử lý nhiệt và đóng gói thành phẩm)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ ghép bước quy trình bằng Once và after which\">\n      <rect x=\"10\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"58\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">1. Sơ chế</text>\n      <text x=\"58\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">are sorted</text>\n      <path d=\"M108 45 L120 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"122\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"40\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">Once + has been V3</text>\n      <text x=\"170\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">after which + is V3</text>\n      <path d=\"M220 45 L232 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"234\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"282\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">2. Thành phẩm</text>\n      <text x=\"282\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">is packaged</text>\n    </svg>",
      "rows": [
        [
          "Mở đầu quy trình",
          "The process begins when + S + is/are V3",
          "The process begins when raw clay is dug from the ground."
        ],
        [
          "Ghép bước giữa",
          "Once + S + has/have been V3, ... · after which ...",
          "Once the bricks have been shaped, they are dried in an oven."
        ],
        [
          "Khép lại giai đoạn cuối",
          "Finally, the finished product is packaged and delivered",
          "Finally, the packaged tea is transported to retail stores."
        ]
      ],
      "note": "Chỉ mô tả đúng những gì hình vẽ cung cấp; tránh tự thêm cảm nhận cá nhân như quy trình này rất tốn kém hay rất tốt cho môi trường."
    },
    "step3": {
      "wrong": "In conclusion, recycling plastic is a wonderful process that everyone should support to save our planet.",
      "right": "Overall, the cycle consists of six main stages, starting with household collection and ending with new bottles reaching supermarkets.",
      "why": "Task 1 chỉ yêu cầu báo cáo khách quan những gì thấy trên sơ đồ, không viết đoạn kết bài mang ý kiến cá nhân như Task 2."
    },
    "step4": {
      "b50": "First, workers sort the bottles. Then machines wash them. Then machines crush them into small pieces.",
      "b65": "At the initial stage, collected bottles **are sorted by colour** and **thoroughly washed**, **before being crushed** into small fragments.",
      "why": "Hai kỹ thuật đã dùng: đổi từ ngữ mở đầu lặp First/Then sang cụm At the initial stage và nối hai bước liên tiếp bằng before being + V3."
    },
    "step5": {
      "q": "Nội dung nào phù hợp nhất để đưa vào đoạn Overview của bài Task 1 Process?",
      "opts": [
        "Lời khuyên mọi người nên tái chế nhiều hơn để bảo vệ thiên nhiên.",
        "Chi tiết nhiệt độ cụ thể của từng lò nung ở bước 4 và bước 5.",
        "Tổng số giai đoạn, tính chất tuyến tính hay khép kín, điểm bắt đầu và điểm kết thúc."
      ],
      "ans": 2,
      "errCode": "W-TA",
      "okWhy": "Chính xác: đoạn Overview cần tóm gọn khung tổng thể gồm số bước, loại quy trình và hai đầu vào ra.",
      "errWhy": "Overview không đưa ý kiến cá nhân và không đi vào thông số tiểu tiết của từng bước riêng lẻ."
    }
  },
  {
    "num": 20,
    "id": "w-mixed",
    "alias": "writing-t1-mixed",
    "skill": "writing",
    "part": "Task 1",
    "shortTitle": "MIXED CHARTS",
    "title": "Bài 20. Task 1: Mixed Charts (Hai biểu đồ kết hợp)",
    "sub": "Bao quát cả hai biểu đồ trong Overview và tách hai thân bài rạch ròi.",
    "step1": {
      "headline": "Điểm quan trọng nhất khi gặp hai biểu đồ cùng lúc là Overview phải nhắc tới đặc điểm nổi bật của cả hai hình, không bỏ quên hình nào.",
      "example": "Overall, total water use rose steadily over the decade, while agriculture remained the largest consuming sector by a wide margin.",
      "points": [
        "Trong Overview, dành một vế cho xu hướng chính của biểu đồ 1 và một vế cho hạng mục nổi bật của biểu đồ 2, nối bằng while hoặc whereas.",
        "Cách bố cục dễ viết và mạch lạc nhất: Thân bài 1 mô tả trọn vẹn biểu đồ 1, Thân bài 2 mô tả biểu đồ 2 kèm một câu liên hệ nếu có."
      ]
    },
    "step2": {
      "rows": [
        [
          "Mở bài gộp hai hình",
          "The line graph illustrates X, while the pie chart shows Y.",
          "Dùng một câu phức duy nhất để giới thiệu đủ cả hai biểu đồ."
        ],
        [
          "Overview cân đối",
          "Overall, [ý chính hình 1], whereas [ý chính hình 2].",
          "Đảm bảo cả hai hình đều hiện diện ở đoạn tổng quan."
        ],
        [
          "Chuyển sang hình 2",
          "Turning to the pie chart, ... / Regarding the table, ...",
          "Tạo tín hiệu rõ ràng giúp người đọc chuyển mắt sang hình thứ hai."
        ]
      ],
      "note": "Chú ý kiểm tra lại đơn vị và thì riêng của từng biểu đồ: hình 1 có thể là đường theo nhiều năm (quá khứ đơn), trong khi hình 2 là bảng không năm (hiện tại đơn)."
    },
    "step3": {
      "wrong": "Overall, plastic waste increased sharply from 2000 to 2020. (Bỏ quên hoàn toàn biểu đồ tròn đi kèm).",
      "right": "Overall, plastic waste increased sharply from 2000 to 2020, while landfilling remained the primary disposal method.",
      "why": "Nếu Overview chỉ đề cập biểu đồ đường mà bỏ sót biểu đồ tròn, bài viết chưa hoàn thành đầy đủ yêu cầu tóm tắt toàn bộ dữ liệu."
    },
    "step4": {
      "b50": "The first chart shows tourist numbers. The second table shows money spent. Tourists went up a lot.",
      "b65": "The bar chart **depicts** annual tourist arrivals, **while** the table **compares** average spending per visitor. Overall, visitor numbers **climbed markedly**, whereas accommodation **took the largest share** of expenses.",
      "why": "Hai kỹ thuật đã dùng: gộp hai câu mở bài thành một câu với while và đặt đủ hai ý chính của cả hai biểu đồ trong cùng một câu Overview."
    },
    "step5": {
      "q": "Đề gồm một biểu đồ đường (lượng điện tiêu thụ 2000–2020) và một biểu đồ tròn (cơ cấu nguồn điện năm 2020). Đoạn Overview nào đầy đủ nhất?",
      "opts": [
        "Overall, electricity demand grew steadily over the 20-year period, while coal remained the dominant power source in 2020.",
        "Overall, electricity demand reached 450 units in 2010 and 620 units in 2020.",
        "Overall, both charts illustrate energy trends in an industrial economy."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: tóm lược được cả xu hướng tăng của biểu đồ đường lẫn nguồn điện dẫn đầu của biểu đồ tròn mà không liệt kê số chi tiết.",
      "errWhy": "Overview cần nêu rõ xu hướng/đặc điểm nổi bật của cả hai hình và không chèn số liệu chi tiết hay câu chung chung."
    }
  },
  {
    "num": 21,
    "id": "w-future",
    "alias": "writing-t1-future",
    "skill": "writing",
    "part": "Task 1",
    "shortTitle": "FUTURE PROJECTIONS",
    "title": "Bài 21. Task 1: Biểu đồ kết hợp Quá khứ và Tương lai",
    "sub": "Phân chia rõ ranh giới thời gian giữa dữ liệu thực tế và số liệu dự báo.",
    "step1": {
      "headline": "Biểu đồ trải từ năm 2005 đến 2040 có một ranh giới thời gian ở giữa: phần đã xảy ra dùng Quá khứ đơn, còn phần tương lai chuyển sang ngôn ngữ dự báo.",
      "example": "Rail patronage rose from 20% in 2005 to 32% in 2020, and this figure is projected to reach 45% by 2040.",
      "points": [
        "Trước khi viết, đánh dấu rõ mốc năm hiện tại để không chia nhầm quá khứ sang phần dự báo hoặc ngược lại.",
        "Chia thân bài gọn gàng: đoạn 1 mô tả giai đoạn đã qua, đoạn 2 tập trung vào các thay đổi dự kiến trong tương lai."
      ]
    },
    "step2": {
      "rows": [
        [
          "Giai đoạn quá khứ",
          "rose / declined / stood at",
          "Between 2005 and 2020, car ownership grew steadily."
        ],
        [
          "Chuyển sang tương lai",
          "Looking ahead to 2040, S + is projected to + V",
          "Looking ahead to 2040, rail use is expected to overtake cars."
        ],
        [
          "Cụm mốc hoàn tất",
          "by 2040 (tính đến năm 2040)",
          "Solar share is forecast to reach 55% by 2040."
        ]
      ],
      "note": "Sử dụng by + năm tương lai (by 2040) giúp nhấn mạnh mức điểm đến mà đường số liệu được dự đoán sẽ chạm tới."
    },
    "step3": {
      "wrong": "From 2025 to 2040, renewable energy increased rapidly and reached 65% in 2040.",
      "right": "From 2025 to 2040, renewable energy is projected to climb rapidly, reaching 65% by the end of the period.",
      "why": "Mốc năm 2040 chưa diễn ra trong thực tế nên dùng quá khứ đơn (increased, reached) làm sai lệch bản chất dữ liệu dự báo."
    },
    "step4": {
      "b50": "In 2010 bus use was 25%. In 2035 bus use will go up to 45% and car use will go down.",
      "b65": "Bus ridership **stood at** 25% in 2010 and **is forecast to climb** to 45% by 2035, **whereas** private car use **is expected to decline**.",
      "why": "Hai kỹ thuật đã dùng: tách mạch thì rõ ràng giữa 2010 (stood at) và 2035 (is forecast to climb), đồng thời đối chiếu thêm xu hướng xe hơi bằng whereas."
    },
    "step5": {
      "q": "Trong biểu đồ giai đoạn 2010–2040, câu nào xử lý đúng ranh giới giữa quá khứ và dự báo tương lai?",
      "opts": [
        "Gas usage was expected to fall in 2015, and it dropped to 15% in 2040.",
        "Gas usage stood at 38% in 2010 and is predicted to fall to 18% by 2040.",
        "Gas usage stands at 38% in 2010 and fell to 18% by 2040."
      ],
      "ans": 1,
      "errCode": "W-T",
      "okWhy": "Chính xác: năm 2010 dùng quá khứ đơn stood at, còn mốc 2040 dùng cấu trúc dự báo is predicted to fall.",
      "errWhy": "Năm 2010 đã qua cần chia quá khứ đơn, còn năm 2040 chưa xảy ra cần dùng mẫu dự báo chứ không chia quá khứ đơn."
    }
  },
  {
    "num": 22,
    "id": "w-opinion",
    "alias": "writing-t2-opinion",
    "skill": "writing",
    "part": "Task 2",
    "shortTitle": "OPINION ESSAY",
    "title": "Bài 22. Task 2: Opinion (Giữ lập trường nhất quán)",
    "sub": "Nêu rõ quan điểm từ mở bài và phát triển mỗi thân bài theo chuỗi P-E-E.",
    "step1": {
      "headline": "Với đề \"To what extent do you agree or disagree?\", điểm TR (trả lời đúng trọng tâm đề) phụ thuộc lớn vào việc bạn giữ nguyên một lập trường rõ ràng từ đầu đến cuối.",
      "example": "I largely agree with this view because public transit lowers commuting costs and eases urban air pollution.",
      "points": [
        "Mở bài 2 câu gọn: câu 1 diễn đạt lại đề bài, câu 2 nêu thẳng lập trường kèm hai lý do chính cho hai đoạn thân bài.",
        "Mỗi đoạn thân bài chỉ đào sâu 1 luận điểm duy nhất theo 4 mắt xích: Luận điểm (Point), Giải thích (Explain), Ví dụ (Example) và Hệ quả (Result)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn mắt xích triển khai đoạn thân bài P-E-E + Result\">\n      <rect x=\"8\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"45\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">1. Point</text>\n      <text x=\"45\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Luận điểm</text>\n      <rect x=\"92\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"129\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">2. Explain</text>\n      <text x=\"129\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Giải thích</text>\n      <rect x=\"176\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"213\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">3. Example</text>\n      <text x=\"213\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Ví dụ gần</text>\n      <rect x=\"260\" y=\"16\" width=\"72\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"296\" y=\"38\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">4. Result</text>\n      <text x=\"296\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Hệ quả</text>\n    </svg>",
      "rows": [
        [
          "1. Point (Câu chủ đề)",
          "Firstly, investing in buses lowers daily costs for commuters.",
          "Nêu thẳng 1 ý chính của đoạn."
        ],
        [
          "2. Explain (Giải thích)",
          "This is because monthly passes cost far less than fuel and parking.",
          "Làm rõ cơ chế vì sao ý đó đúng."
        ],
        [
          "3. Example + Result",
          "For instance, office workers in metro cities save hours each week. As a result, family budgets become less strained.",
          "Chứng minh bằng ví dụ gần gũi rồi chốt hệ quả."
        ]
      ],
      "note": "Thà giải thích sâu và thuyết phục cho một lý do trong 100 từ còn hơn liệt kê ba bốn lý do ngắn cụt lủn mà không có ví dụ."
    },
    "step3": {
      "wrong": "Mở bài: \"I completely agree that exams should be banned.\" Kết bài: \"In conclusion, exams have both good and bad sides, so I partly agree.\"",
      "right": "Mở bài: \"I firmly agree that continuous assessment is fairer than final exams.\" Kết bài: \"In conclusion, I strongly believe ongoing coursework evaluates students more accurately.\"",
      "why": "Đổi lập trường từ đồng ý hoàn toàn ở mở bài sang đồng ý một phần ở kết bài làm người đọc không biết quan điểm thật của bạn là gì."
    },
    "step4": {
      "b50": "Public transport is good because it is cheap and helps the environment and reduces traffic.",
      "b65": "Expanding public transit **alleviates financial pressure** on workers. **This is because** a monthly rail pass costs far less than fuel and parking, **allowing** households to save more for essentials.",
      "why": "Hai kỹ thuật đã dùng: tách riêng một luận điểm về tài chính thay vì gom ba ý vào một câu, rồi nối giải thích bằng This is because và mệnh đề kết quả allowing."
    },
    "step5": {
      "q": "Vì sao mỗi đoạn thân bài Task 2 nên tập trung đào sâu một luận điểm chính thay vì liệt kê bốn lý do khác nhau?",
      "opts": [
        "Vì liệt kê nhiều ý không đủ chỗ để giải thích cơ chế và đưa ví dụ, khiến lập luận bị nông.",
        "Vì bài thi IELTS chỉ cho phép viết tối đa hai câu cho mỗi đoạn thân bài.",
        "Vì đưa nhiều ý sẽ làm số từ vượt quá giới hạn tối đa của bài luận."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: đào sâu một ý theo chuỗi P-E-E + Result giúp lập luận chặt chẽ và thuyết phục hơn hẳn kiểu liệt kê.",
      "errWhy": "Task 2 không có giới hạn số từ tối đa; điều giám khảo đánh giá cao là mức độ phát triển sâu sắc của từng luận điểm."
    }
  },
  {
    "num": 23,
    "id": "w-discuss",
    "alias": "writing-t2-discussion",
    "skill": "writing",
    "part": "Task 2",
    "shortTitle": "DISCUSSION ESSAY",
    "title": "Bài 23. Task 2: Discuss Both Views & Give Your Opinion",
    "sub": "Tách bạch giọng người khác với quan điểm của chính bạn trong hai thân bài.",
    "step1": {
      "headline": "Đề bài có hai yêu cầu song song: phân tích công bằng cả hai luồng ý kiến và nêu rõ lập trường cá nhân của bạn ở Mở bài, Thân bài 2 và Kết bài.",
      "example": "While some believe university should focus strictly on career skills, I believe a broader education prepares graduates better for long-term change.",
      "points": [
        "Thân bài 1 phân tích khách quan phía bạn không nghiêng về, dùng câu mở mang giọng trung lập như On the one hand, proponents argue that...",
        "Thân bài 2 phân tích phía bạn ủng hộ kèm tín hiệu lập trường rõ ràng (On the other hand, I believe that...) để người đọc thấy bạn nghiêng về bên nào."
      ]
    },
    "step2": {
      "rows": [
        [
          "Mở bài Discussion",
          "While some argue that [A], I firmly believe that [B].",
          "Giới thiệu cả hai phía và lộ rõ phía bạn chọn ngay từ đầu."
        ],
        [
          "Thân bài 1 (Phía A)",
          "On the one hand, supporters of [A] point out that...",
          "Dùng giọng trung lập (they argue, from their view), không dùng I think."
        ],
        [
          "Thân bài 2 (Phía B của bạn)",
          "On the other hand, I am convinced that [B] is more effective because...",
          "Đặt phía bạn ủng hộ ở đoạn 2 để nối mượt sang Kết bài."
        ]
      ],
      "note": "Tách rõ đại từ nhân xưng: dùng proponents / some people cho phía không ủng hộ ở Thân bài 1 và dành chữ I cho quan điểm của chính bạn ở Thân bài 2."
    },
    "step3": {
      "wrong": "Thân bài 1 (phía bạn không đồng ý): \"Firstly, I think working alone is great because it saves time.\"",
      "right": "Thân bài 1 (phía bạn không đồng ý): \"On the one hand, those who prefer working alone argue that it minimises distractions.\"",
      "why": "Nếu dùng I think ở Thân bài 1 rồi lại dùng I agree với phía ngược lại ở Thân bài 2, bài viết sẽ tự mâu thuẫn về quan điểm."
    },
    "step4": {
      "b50": "Some people like living in cities. Other people like living in the countryside. I will discuss both.",
      "b65": "While **some residents favour** rural areas for their tranquillity, **I believe** urban living offers stronger career and healthcare opportunities.",
      "why": "Hai kỹ thuật đã dùng: thay câu sáo rỗng I will discuss both bằng câu luận điểm nêu thẳng lập trường (I believe) và dùng cặp từ đối chiếu tranquillity với career opportunities."
    },
    "step5": {
      "q": "Khi mở đầu Thân bài 1 (nói về quan điểm bạn không đồng tình trong bài Discussion), cách viết nào hợp lý nhất?",
      "opts": [
        "I completely agree that this first group has a strong point because...",
        "On the one hand, proponents of this view argue that...",
        "In my opinion, this idea is completely wrong and makes no sense."
      ],
      "ans": 1,
      "errCode": "W-TA",
      "okWhy": "Chính xác: dùng proponents argue that giữ được giọng phân tích khách quan mà không làm lẫn với quan điểm cá nhân của bạn.",
      "errWhy": "Dùng I agree sẽ mâu thuẫn với Thân bài 2, còn bác bỏ gay gắt ngay câu đầu khiến phần phân tích phía A thiếu khách quan."
    }
  },
  {
    "num": 24,
    "id": "w-outweigh",
    "alias": "writing-t2-outweigh",
    "skill": "writing",
    "part": "Task 2",
    "shortTitle": "OUTWEIGH ESSAY",
    "title": "Bài 24. Task 2: Do the Advantages Outweigh the Disadvantages?",
    "sub": "Phân bổ độ sâu bất đối xứng để chứng minh bên nào nặng ký hơn.",
    "step1": {
      "headline": "Từ \"outweigh\" có nghĩa là đặt hai mặt lên bàn cân xem bên nào lớn hơn. Do đó, bài viết cần phân tích cả mặt lợi lẫn mặt hại nhưng làm rõ một bên áp đảo hơn.",
      "example": "Although remote work can cause mild isolation, its gains in time and cost savings clearly outweigh this drawback.",
      "points": [
        "Tránh viết hai đoạn thân bài dài và mạnh ngang nhau rồi đột ngột kết luận một bên lớn hơn, vì lập luận sẽ thiếu sức thuyết phục.",
        "Đặt mặt yếu hơn ở Thân bài 1 (1 ý ngắn gọn kèm giọng nhượng bộ Admittedly) và dành Thân bài 2 dài, sâu hơn cho mặt bạn chọn là lớn hơn."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Tỷ lệ độ sâu giữa Thân bài 1 và Thân bài 2 dạng Outweigh\">\n      <rect x=\"14\" y=\"14\" width=\"136\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"22\" y=\"30\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">Thân bài 1: Mặt yếu (~80 từ)</text>\n      <text x=\"160\" y=\"30\" fill=\"#64748B\" font-size=\"10\">Admittedly, 1 hạn chế</text>\n      <rect x=\"14\" y=\"48\" width=\"218\" height=\"26\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.8\"/>\n      <text x=\"22\" y=\"65\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">Thân bài 2: Mặt mạnh (~115 từ)</text>\n      <text x=\"240\" y=\"65\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">Áp đảo rõ</text>\n    </svg>",
      "rows": [
        [
          "Mở bài chọn cán cân",
          "Although [mặt yếu] exists, I believe [mặt mạnh] clearly outweighs it.",
          "Trả lời trực tiếp câu hỏi so sánh ngay câu thứ hai."
        ],
        [
          "Thân bài 1 (Mặt nhẹ hơn)",
          "Admittedly, one notable drawback is that...",
          "Nêu 1 hạn chế thực tế rồi thu hẹp phạm vi bằng câu giảm nhẹ."
        ],
        [
          "Thân bài 2 (Mặt nặng hơn)",
          "Nevertheless, these concerns are outweighed by two major benefits.",
          "Dành hai luận điểm chắc chắn để nghiêng hẳn cán cân."
        ]
      ],
      "note": "Sử dụng tín hiệu nhượng bộ ở đầu Thân bài 1 (Admittedly) và tín hiệu chuyển trọng tâm ở đầu Thân bài 2 (Nevertheless, these drawbacks are outweighed by...) giúp mạch cân bằng rõ ràng."
    },
    "step3": {
      "wrong": "Thân bài 1 viết 3 tác hại cực nặng trong 140 từ. Thân bài 2 viết 1 lợi ích ngắn trong 70 từ. Kết bài: \"Advantages outweigh disadvantages.\"",
      "right": "Thân bài 1 thừa nhận 1 hạn chế ngắn gọn (~80 từ). Thân bài 2 phân tích sâu 2 lợi ích dài hạn (~115 từ) rồi chốt lại lợi ích vượt trội hơn.",
      "why": "Sức nặng nội dung của hai đoạn thân bài phải khớp với câu trả lời ở mở bài và kết bài; nếu phần tác hại viết dài gấp đôi lợi ích thì kết luận sẽ thiếu thuyết phục."
    },
    "step4": {
      "b50": "Online shopping has some bad points like delivery wait. It also has good points like cheap prices.",
      "b65": "**Admittedly**, online shopping involves waiting for delivery; **nevertheless**, this minor inconvenience is **outweighed by** lower prices and wider product choice.",
      "why": "Hai kỹ thuật đã dùng: gắn từ nhượng bộ Admittedly cho mặt yếu và dùng động từ is outweighed by để chốt thẳng cán cân so sánh."
    },
    "step5": {
      "q": "Nếu bạn chọn quan điểm \"Lợi ích vượt trội hơn tác hại\", bố cục thân bài nào thuyết phục nhất?",
      "opts": [
        "Chỉ viết hai đoạn nói về lợi ích và bỏ qua hoàn toàn phần tác hại.",
        "Viết Thân bài 1 phân tích kỹ ba tác hại lớn, còn Thân bài 2 nêu ngắn một lợi ích.",
        "Viết Thân bài 1 thừa nhận ngắn gọn một hạn chế, rồi dùng Thân bài 2 phân tích sâu hai lợi ích vượt trội."
      ],
      "ans": 2,
      "errCode": "W-TA",
      "okWhy": "Chính xác: vừa đề cập đủ hai mặt theo yêu cầu đề, vừa thể hiện rõ sức nặng nghiêng về phía lợi ích.",
      "errWhy": "Bỏ qua hẳn một mặt sẽ thiếu vế câu hỏi, còn viết phần tác hại dài hơn lợi ích lại đi ngược với kết luận của chính bạn."
    }
  },
  {
    "num": 25,
    "id": "w-probsol",
    "alias": "writing-t2-problem-solution",
    "skill": "writing",
    "part": "Task 2",
    "shortTitle": "PROBLEM & SOLUTION",
    "title": "Bài 25. Task 2: Causes / Problems & Solutions (Khớp 1–1)",
    "sub": "Ghép mỗi nguyên nhân với một giải pháp cụ thể có chủ thể thực hiện.",
    "step1": {
      "headline": "Những câu giải pháp chung chung như \"governments should take action\" rất khó tạo ấn tượng. Giải pháp thuyết phục cần khớp trực tiếp với nguyên nhân đã nêu.",
      "example": "To tackle skill mismatches, universities should co-design practical internships with local employers.",
      "points": [
        "Áp dụng quy tắc khớp 1–1: Thân bài 1 nêu nguyên nhân A và B, thì Thân bài 2 đưa ra giải pháp A’ và B’ xử lý trực tiếp hai nguyên nhân đó.",
        "Mỗi giải pháp cần đủ ba mảnh ghép: Ai làm (chính quyền, trường học hay doanh nghiệp), làm cụ thể việc gì và kết quả mong đợi là gì."
      ]
    },
    "step2": {
      "rows": [
        [
          "Nêu nguyên nhân gốc",
          "A primary driver of X is that...",
          "A key cause of traffic jams is unreliable bus schedules."
        ],
        [
          "Nêu giải pháp khớp 1–1",
          "To address this issue, [ai] should [làm gì].",
          "To address this, city councils should invest in dedicated bus lanes."
        ],
        [
          "Gắn kết quả giải pháp",
          "This measure would enable / encourage...",
          "This would cut journey times and encourage drivers to switch."
        ]
      ],
      "note": "Đọc kỹ từ khóa đề bài để không lệch hướng: nếu đề hỏi Causes (nguyên nhân) và Solutions (giải pháp), Thân bài 1 tập trung vào nguyên nhân chứ không kể lại hậu quả."
    },
    "step3": {
      "wrong": "Thân bài 1: Thanh niên thất nghiệp vì trường đại học dạy quá nhiều lý thuyết. Thân bài 2: Chính phủ nên xây thêm công viên cho giới trẻ thư giãn.",
      "right": "Thân bài 1: Thiếu kỹ năng thực hành từ đại học. Thân bài 2: Nhà trường phối hợp doanh nghiệp đưa kỳ thực tập có lương vào năm cuối.",
      "why": "Giải pháp xây công viên không giải quyết được nguyên nhân thiếu kỹ năng nghề nghiệp. Khớp trực tiếp 1–1 giúp bài viết chặt chẽ về mạch ý."
    },
    "step4": {
      "b50": "Traffic is bad because buses are slow. The government should do something to fix buses.",
      "b65": "A major cause of congestion is slow public transit. **To tackle this**, municipal authorities **should introduce dedicated bus lanes**, **which would make** daily commutes faster and more predictable.",
      "why": "Hai kỹ thuật đã dùng: thay do something bằng chủ thể và hành động cụ thể (municipal authorities + dedicated bus lanes), rồi gắn kết quả bằng mệnh đề which would make."
    },
    "step5": {
      "q": "Đề hỏi: \"What are the causes of youth unemployment, and what solutions can be suggested?\" Cách triển khai nào đi đúng trọng tâm nhất?",
      "opts": [
        "Thân bài 1 nêu hai nguyên nhân chính về kỹ năng và thực tập; Thân bài 2 đề xuất hai giải pháp tương ứng từ trường học và doanh nghiệp.",
        "Thân bài 1 kể hai hậu quả của thất nghiệp đối với gia đình; Thân bài 2 kêu gọi chính phủ sớm có biện pháp.",
        "Cả hai đoạn thân bài tập trung liệt kê các ngành nghề phổ biến hiện nay."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: trả lời đúng chữ Causes ở đoạn 1 và đưa giải pháp cụ thể khớp 1–1 ở đoạn 2.",
      "errWhy": "Cần bám đúng câu hỏi về nguyên nhân (Causes) và tránh những giải pháp chung chung không nêu rõ ai làm gì."
    }
  },
  {
    "num": 26,
    "id": "w-twopart",
    "alias": "writing-t2-two-part",
    "skill": "writing",
    "part": "Task 2",
    "shortTitle": "TWO-PART QUESTIONS",
    "title": "Bài 26. Task 2: Hai câu hỏi trực tiếp (Two-Part)",
    "sub": "Phân bổ cân đối một đoạn thân bài cho từng dấu chấm hỏi.",
    "step1": {
      "headline": "Đề Two-Part đặt ra hai câu hỏi riêng biệt (ví dụ: Vì sao xu hướng này xảy ra? Đây là tích cực hay tiêu cực?). Bạn cần trả lời đầy đủ cả hai vế ngay từ mở bài.",
      "example": "This shift is driven mainly by rising living costs, and I consider it a largely positive development for personal finance.",
      "points": [
        "Tách rạch ròi: Thân bài 1 trả lời trọn vẹn câu hỏi thứ nhất, Thân bài 2 trả lời trọn vẹn câu hỏi thứ hai.",
        "Kiểm tra độ dài cân đối giữa hai đoạn (khoảng 95–110 từ mỗi đoạn) để tránh viết lan man vế đầu rồi trả lời qua loa vế sau."
      ]
    },
    "step2": {
      "rows": [
        [
          "Mở bài trả lời 2 vế",
          "This trend stems from [vế 1], and I view it as [vế 2].",
          "Nêu rõ câu trả lời tóm tắt cho cả hai dấu chấm hỏi."
        ],
        [
          "Câu chủ đề Thân bài 1",
          "Several factors explain why [hiện tượng xảy ra].",
          "Khóa phạm vi đoạn 1 vào đúng câu hỏi 1."
        ],
        [
          "Câu chủ đề Thân bài 2",
          "In my view, this trend brings mostly positive outcomes.",
          "Chuyển dứt khoát sang câu hỏi 2 với tín hiệu quan điểm rõ."
        ]
      ],
      "note": "Với câu hỏi vế 2 dạng \"Is this a positive or negative development?\", hãy chọn rõ một hướng (tích cực, tiêu cực hoặc chủ yếu tích cực) và giữ nguyên tới hết kết bài."
    },
    "step3": {
      "wrong": "Viết 170 từ giải thích lý do mọi người thích làm việc tự do, rồi chỉ thêm 2 câu ngắn ở cuối nói \"I think it is good.\"",
      "right": "Dành ~100 từ ở Thân bài 1 giải thích hai lý do chọn làm tự do, và ~105 từ ở Thân bài 2 chứng minh vì sao xu hướng này phần lớn tích cực.",
      "why": "Trả lời sơ sài một trong hai câu hỏi khiến bài viết mất cân đối và ảnh hưởng trực tiếp tới điểm hoàn thành nhiệm vụ (TR)."
    },
    "step4": {
      "b50": "Many people shop online now. This essay will look at why they do this and whether it is good.",
      "b65": "The surge in online retail **stems primarily from** time constraints among workers, and **I regard this shift as largely beneficial** for household convenience.",
      "why": "Hai kỹ thuật đã dùng: bỏ câu hứa hẹn sáo rỗng This essay will look at để trả lời thẳng cả hai vế câu hỏi ngay trong câu luận điểm mở bài."
    },
    "step5": {
      "q": "Với đề có hai câu hỏi riêng biệt, cách bố cục nào giúp đảm bảo trả lời cân đối và đầy đủ cả hai vế?",
      "opts": [
        "Gộp cả hai câu hỏi vào chung Thân bài 1 để Thân bài 2 bàn thêm chủ đề mở rộng.",
        "Trả lời tóm tắt cả hai câu hỏi ở Mở bài, sau đó dành Thân bài 1 cho câu hỏi 1 và Thân bài 2 cho câu hỏi 2.",
        "Dành hai đoạn thân bài cho câu hỏi 1 và để dành câu hỏi 2 trả lời trong một câu Kết bài."
      ],
      "ans": 1,
      "errCode": "W-TA",
      "okWhy": "Chính xác: chia 1 đoạn cho mỗi câu hỏi và nêu sẵn hướng trả lời từ Mở bài giúp bài viết rõ cấu trúc và cân đối độ sâu.",
      "errWhy": "Nếu dồn câu hỏi 2 xuống một câu kết bài hoặc gộp chung lộn xộn, một trong hai yêu cầu đề sẽ bị trả lời quá nông."
    }
  },
  {
    "num": 27,
    "id": "r-gapfill",
    "alias": "reading-p1-gap-fill",
    "skill": "reading",
    "part": "Passage 1",
    "shortTitle": "GAP FILL ĐIỀN TỪ",
    "title": "Bài 27. Reading: Điền từ (Note / Table / Summary)",
    "sub": "Đoán loại từ trước khi đọc và giữ nguyên dạng từ khớp giới hạn chữ.",
    "step1": {
      "headline": "Đa số câu điền từ trong Passage 1 đi theo đúng thứ tự bài đọc. Bước quyết định tốc độ và độ chính xác là đoán loại từ cần điền trước khi tìm trong văn bản.",
      "example": "Question: \"Pandas rely on a ________ diet.\" (Cần tính từ đứng trước danh từ diet: tìm từ tương ứng như \"bamboo-based\" hoặc \"vegetarian\").",
      "points": [
        "Kiểm tra kỹ giới hạn từ in hoa ở đầu đề (như ONE WORD ONLY hoặc NO MORE THAN TWO WORDS) trước khi chép đáp án.",
        "Nhìn hai chữ ngay trước và sau chỗ trống để đoán loại từ (danh từ số ít hay số nhiều, tính từ hay động từ) và chép nguyên dạng từ bài đọc."
      ]
    },
    "step2": {
      "rows": [
        [
          "Trước chỗ trống là a / an",
          "Cần danh từ đếm được số ít",
          "\"a sudden ________\" đòi hỏi danh từ không có đuôi -s."
        ],
        [
          "Trước chỗ trống là many / several",
          "Cần danh từ số nhiều (-s / -es)",
          "\"several local ________\" nhắc bạn kiểm tra đuôi số nhiều."
        ],
        [
          "Có chữ and / or ngay cạnh",
          "Song song cùng loại từ",
          "\"cheap and ________\" gợi ý chỗ trống là một tính từ."
        ]
      ],
      "note": "Không tự ý đổi loại từ trong bài đọc (như đổi động từ sang danh từ); hãy tìm chính xác từ đã khớp sẵn ngữ pháp với câu hỏi."
    },
    "step3": {
      "wrong": "Đề giới hạn ONE WORD ONLY. Bài đọc ghi \"a severe drought\". Thí sinh chép \"severe drought\" hoặc đổi thành \"droughts\".",
      "right": "Chép duy nhất từ \"drought\" để vừa khớp giới hạn một từ vừa khớp mạo từ \"a\" có sẵn trong câu hỏi.",
      "why": "Viết thừa một từ vượt giới hạn hoặc tự thêm đuôi số nhiều làm lệch ngữ pháp câu hỏi sẽ không được tính điểm."
    },
    "step4": {
      "b50": "Đọc câu hỏi rồi quét từng chữ giống hệt trong bài đọc, dễ bỏ lỡ câu chứa đáp án khi từ khóa đã được đổi cách diễn đạt.",
      "b65": "Question: \"Early ships **lacked accurate** ________.\" Passage: \"Seventeenth-century vessels **had no reliable** **navigation tools**.\"",
      "why": "Hai kỹ thuật đã dùng: đoán trước cần cụm danh từ sau accurate, sau đó bắt cặp đồng nghĩa (lacked accurate tương ứng had no reliable) để khoanh thẳng đáp án."
    },
    "step5": {
      "q": "Giới hạn đề bài là ONE WORD ONLY. Câu hỏi: \"The desert birds depend on ________ to survive winter.\" Bài đọc: \"These birds rely heavily on stored seeds during cold months.\" Bạn điền từ nào?",
      "opts": [
        "stored seeds",
        "seeds",
        "seed"
      ],
      "ans": 1,
      "errCode": "R-V",
      "okWhy": "Chính xác: \"seeds\" giữ nguyên dạng từ bài đọc, khớp ngữ pháp sau depend on và đúng giới hạn một từ.",
      "errWhy": "Stored seeds có hai từ nên vượt giới hạn ONE WORD ONLY, còn tự cắt đuôi -s thành seed sẽ không đúng nguyên dạng trong văn bản."
    }
  },
  {
    "num": 28,
    "id": "r-shortans",
    "alias": "reading-p1-short-answer",
    "skill": "reading",
    "part": "Passage 1",
    "shortTitle": "SHORT ANSWER",
    "title": "Bài 28. Reading: Trả lời ngắn đúng trọng tâm từ để hỏi",
    "sub": "Gạch chân từ để hỏi (What, Who, How many) và bỏ sạch từ thừa.",
    "step1": {
      "headline": "Ở dạng trả lời ngắn, lỗi đáng tiếc nhất là tìm đúng câu chứa thông tin nhưng chép thừa giới từ hoặc trả lời lệch loại thông tin từ để hỏi yêu cầu.",
      "example": "Question: \"What caused the bridge to collapse?\" Passage: \"Heavy flooding weakened the pillars.\": Đáp án gọn: \"heavy flooding\".",
      "points": [
        "Khoanh tròn từ để hỏi đầu câu (Who cần người, Where cần nơi chốn, When cần thời gian, How many cần con số) trước khi dò bài.",
        "Lược bỏ mạo từ hoặc giới từ thừa (như by, in, of) để giữ đúng giới hạn NO MORE THAN TWO/THREE WORDS."
      ]
    },
    "step2": {
      "rows": [
        [
          "Who / Which group",
          "Chép tên người hoặc nhóm đối tượng",
          "local farmers / Roman engineers"
        ],
        [
          "What + danh từ",
          "Chép đúng vật, nguyên nhân hoặc công cụ",
          "volcanic ash / wooden frames"
        ],
        [
          "Where / When",
          "Bỏ giới từ in / on nếu đề chỉ hỏi tên nơi hoặc năm",
          "northern Spain / 1894"
        ]
      ],
      "note": "Từ nối bằng dấu gạch ngang (như low-cost hoặc long-term) được tính là một từ duy nhất trong bài thi IELTS Reading."
    },
    "step3": {
      "wrong": "Giới hạn: NO MORE THAN TWO WORDS. Câu hỏi: \"What damaged the wooden bridge?\" Thí sinh chép: \"by winter storms\".",
      "right": "Chép gọn: \"winter storms\".",
      "why": "Câu hỏi đã hỏi trực tiếp tác nhân (What), nên thêm giới từ by vừa thừa nghĩa vừa làm đáp án lên 3 từ, vượt giới hạn cho phép."
    },
    "step4": {
      "b50": "Đọc câu dài trong bài rồi chép cả cụm bốn năm chữ cho chắc chắn, dẫn tới vượt giới hạn từ.",
      "b65": "Passage: \"The library was eventually **funded by** a group of **retired merchants**.\" Question: \"Who financed the library?\": **retired merchants**.",
      "why": "Hai kỹ thuật đã dùng: nối từ đồng nghĩa financed với funded by để định vị nhanh, rồi chỉ giữ cụm danh từ chỉ người (retired merchants) khớp chữ Who."
    },
    "step5": {
      "q": "Giới hạn: NO MORE THAN TWO WORDS. Câu hỏi: \"Where were the ancient coins first discovered?\" Bài đọc: \"The silver coins were initially uncovered inside an abandoned cave.\" Đáp án nào hợp lệ nhất?",
      "opts": [
        "inside an abandoned cave",
        "abandoned cave",
        "silver coins"
      ],
      "ans": 1,
      "errCode": "DQ",
      "okWhy": "Chính xác: \"abandoned cave\" trả lời đúng từ để hỏi Where và nằm gọn trong giới hạn hai từ.",
      "errWhy": "Inside an abandoned cave có 4 từ nên vượt giới hạn, còn silver coins trả lời cho What chứ không phải Where."
    }
  },
  {
    "num": 29,
    "id": "r-tfng",
    "alias": "reading-p1-tfng",
    "skill": "reading",
    "part": "Passage 1",
    "shortTitle": "TRUE / FALSE / NG",
    "title": "Bài 29. Reading: Phân biệt rõ FALSE với NOT GIVEN",
    "sub": "Kiểm chứng bằng chứng trực tiếp trong văn bản thay vì suy diễn ngoài đời.",
    "step1": {
      "headline": "Sự nhầm lẫn giữa FALSE và NOT GIVEN thường đến từ việc dùng kiến thức ngoài đời để tự đoán thêm. Mọi phán đoán đều chỉ dựa vào đúng câu dẫn chứng trong bài.",
      "example": "Passage: \"Vertical farms mainly grow leafy greens.\" Statement: \"Vertical farms produce staple grains like wheat.\": NOT GIVEN (bài chỉ nói chủ yếu trồng rau, không phủ định hay khẳng định việc trồng lúa mì).",
      "points": [
        "TRUE: bài đọc chứa ý trùng khớp với câu hỏi, thường được diễn đạt lại bằng từ đồng nghĩa.",
        "FALSE: bài đọc đưa ra thông tin trái ngược trực tiếp (lệch con số, ngược chiều so sánh, hoặc phủ định rõ ràng)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"So sánh TRUE, FALSE và NOT GIVEN\">\n      <rect x=\"10\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"60\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">TRUE / YES</text>\n      <text x=\"60\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Khớp ý qua cách</text>\n      <text x=\"60\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">diễn đạt tương đương</text>\n      <rect x=\"120\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">FALSE / NO</text>\n      <text x=\"170\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Có dẫn chứng</text>\n      <text x=\"170\" y=\"66\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">ngược trực tiếp</text>\n      <rect x=\"230\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"280\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NOT GIVEN</text>\n      <text x=\"280\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Bài không đủ dữ kiện</text>\n      <text x=\"280\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">để bác hay nhận</text>\n    </svg>",
      "rows": [
        [
          "TRUE",
          "Khớp toàn bộ các vế của câu hỏi",
          "Bài: \"sales rose sharply\" | Câu hỏi: \"revenue increased rapidly\"."
        ],
        [
          "FALSE",
          "Mâu thuẫn trực tiếp (có thể chỉ ra câu bác bỏ)",
          "Bài: \"only adults joined\" | Câu hỏi: \"both children and adults participated\"."
        ],
        [
          "NOT GIVEN",
          "Thiếu dữ kiện so sánh hoặc không đề cập",
          "Bài: \"the museum opened in 1995\" | Câu hỏi: \"it was the oldest museum in the city\"."
        ]
      ],
      "note": "Mẹo kiểm tra nhanh: hãy thử đổi câu hỏi sang câu phủ định; nếu bài đọc chứng minh được câu phủ định đó là đúng thì chọn FALSE, còn không chứng minh được cả hai chiều thì chọn NOT GIVEN."
    },
    "step3": {
      "wrong": "Bài đọc nói: \"Electric ferries are quieter than diesel boats.\" Câu hỏi: \"Electric ferries are cheaper to build than diesel boats.\" Thí sinh chọn FALSE vì nghĩ tàu điện đắt hơn.",
      "right": "Chọn NOT GIVEN vì bài đọc chỉ so sánh độ ồn (quieter), hoàn toàn không nhắc tới chi phí đóng tàu (cheaper to build).",
      "why": "Ngay cả khi ngoài thực tế tàu điện có thể đắt hơn, bạn vẫn chỉ chấm dựa trên những gì xuất hiện trong bài đọc."
    },
    "step4": {
      "b50": "Thấy câu hỏi có các chữ \"vertical farms\" và \"herbs\" giống bài đọc nên chọn ngay TRUE mà bỏ qua chữ \"only\".",
      "b65": "Passage: \"Vertical farms **currently grow** herbs **rather than** wheat.\" Statement: \"Vertical farms are **unable to** grow wheat in the future.\": **NOT GIVEN**.",
      "why": "Hai kỹ thuật đã dùng: tách riêng hai vế thông tin (hiện tại đang trồng gì so với khả năng tương lai) và kiểm tra xem bài có bác bỏ khả năng tương lai hay không."
    },
    "step5": {
      "q": "Bài đọc: \"The new clinic stays open until 8 p.m. on weekdays, whereas older clinics close at 5 p.m.\" Câu hỏi: \"The new clinic treats more patients each day than older clinics.\" Đáp án nào đúng?",
      "opts": [
        "TRUE",
        "FALSE",
        "NOT GIVEN"
      ],
      "ans": 2,
      "errCode": "R-R",
      "okWhy": "Chính xác: bài đọc chỉ so sánh giờ đóng cửa, hoàn toàn không nêu số lượng bệnh nhân điều trị mỗi ngày.",
      "errWhy": "Mở cửa muộn hơn không đồng nghĩa với việc bài đọc khẳng định hay phủ định số bệnh nhân đông hơn."
    }
  },
  {
    "num": 30,
    "id": "r-ynng",
    "alias": "reading-p2-ynng",
    "skill": "reading",
    "part": "Passage 2",
    "shortTitle": "YES / NO / NG",
    "title": "Bài 30. Reading: Đọc đúng quan điểm tác giả (YES / NO / NG)",
    "sub": "Tách biệt ý kiến của tác giả bài viết với lời trích dẫn của người khác.",
    "step1": {
      "headline": "Dạng YES / NO / NOT GIVEN kiểm tra xem câu hỏi có khớp với quan điểm của chính tác giả bài viết hay không, chứ không chỉ kiểm tra sự kiện thuần túy.",
      "example": "Passage: \"Some economists claim taxes harm growth, yet evidence suggests this fear is overstated.\" (Quan điểm tác giả nằm ở vế sau chữ yet).",
      "points": [
        "Khi bài đọc mở đầu bằng \"Some critics argue...\" hoặc \"Many investors believe...\", đó là ý kiến người khác được tác giả dẫn lại.",
        "Quan điểm thật của tác giả thường lộ diện qua các từ chuyển ý (however, yet, in reality) và tính từ đánh giá (flawed, promising, overstated)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Trích dẫn người khác",
          "Some experts claim / Critics suggest that...",
          "Chưa phải kết luận của tác giả; cần đọc tiếp câu sau."
        ],
        [
          "Tín hiệu tác giả bác bỏ",
          "However, this view overlooks / is flawed",
          "Dấu hiệu tác giả đứng ở phía ngược lại (NO nếu câu hỏi theo phía trích dẫn)."
        ],
        [
          "Tín hiệu tác giả đồng tình",
          "Compelling evidence confirms / Fortunately...",
          "Thể hiện rõ thái độ ủng hộ của người viết (YES)."
        ]
      ],
      "note": "Cẩn thận khi ghi đáp án vào phiếu: đề hỏi YES / NO / NOT GIVEN thì ghi đúng YES hoặc NO, tránh viết nhầm thành TRUE hoặc FALSE."
    },
    "step3": {
      "wrong": "Bài đọc: \"Supporters claim four-day weeks always raise output, although few long-term trials confirm this.\" Câu hỏi: \"The writer agrees that four-day weeks consistently boost output.\" Thí sinh chọn YES.",
      "right": "Chọn NO vì tác giả dùng mệnh đề nhượng bộ although few long-term trials confirm this để bày tỏ sự hoài nghi với lời khẳng định trên.",
      "why": "Câu hỏi hỏi thái độ của người viết (the writer), không hỏi những người ủng hộ (supporters) nghĩ gì."
    },
    "step4": {
      "b50": "Đọc thấy nửa đầu câu có cụm \"will solve food shortages\" trùng câu hỏi nên chọn ngay YES.",
      "b65": "Passage: \"Tech firms promise AI will replace teachers, **a prediction that ignores** the emotional support children need.\": Quan điểm tác giả: **NO**.",
      "why": "Hai kỹ thuật đã dùng: tách chủ thể Tech firms khỏi tác giả và bám vào cụm đánh giá a prediction that ignores để nhận ra tác giả phản đối dự đoán đó."
    },
    "step5": {
      "q": "Bài đọc: \"Some city planners argue wider highways ease jams, yet decades of traffic data show that extra lanes merely attract more cars.\" Câu hỏi: \"The writer believes widening highways is an effective way to reduce congestion.\" Đáp án nào đúng?",
      "opts": [
        "YES",
        "NO",
        "NOT GIVEN"
      ],
      "ans": 1,
      "errCode": "R-R",
      "okWhy": "Chính xác: vế sau chữ yet cho thấy tác giả bác bỏ hiệu quả của việc mở rộng cao tốc.",
      "errWhy": "Vế đầu là quan điểm của some city planners; thái độ thực của tác giả nằm sau chữ yet (merely attract more cars)."
    }
  },
  {
    "num": 31,
    "id": "r-headings",
    "alias": "reading-p2-headings",
    "skill": "reading",
    "part": "Passage 2",
    "shortTitle": "MATCHING HEADINGS",
    "title": "Bài 31. Reading: Matching Headings theo trục ý toàn đoạn",
    "sub": "Tóm ý chính cả đoạn trước khi đối chiếu danh sách tiêu đề để né bẫy tiểu tiết.",
    "step1": {
      "headline": "Tiêu đề đúng (Heading) phải bao trùm mục đích chính của cả đoạn văn, không chỉ nhắc lại một ví dụ nhỏ nằm ở giữa đoạn.",
      "example": "Đoạn C mở bằng quan điểm cũ của giới sử học, rồi dùng \"However, new scans revealed...\" để dẫn ra phát hiện mới: Tiêu đề phải nói về sự thay đổi nhận thức.",
      "points": [
        "Nên đọc đoạn văn và tự tóm tắt mục đích đoạn trong 5–7 từ tiếng Việt trước, sau đó mới nhìn danh sách tiêu đề để tránh bị dẫn dụ bởi từ trùng lặp.",
        "Đọc kỹ câu đầu, câu cuối và đặc biệt chú ý các từ bẻ lái ở giữa đoạn như However, Yet hoặc In contrast vì ý chính thường nằm ngay phía sau."
      ]
    },
    "step2": {
      "rows": [
        [
          "1. Đọc trục đoạn",
          "Câu mở đoạn + từ chuyển ý (However / Yet) + câu chốt",
          "Xác định đoạn đang nêu nguyên nhân, giải pháp hay sự đối lập."
        ],
        [
          "2. Bỏ qua ví dụ nhỏ",
          "For example / Such as / In 1984...",
          "Chi tiết ví dụ chỉ để minh họa, hiếm khi là tiêu đề cả đoạn."
        ],
        [
          "3. Khớp bằng ý lớn",
          "Đối chiếu bản tóm tắt của bạn với danh sách tiêu đề",
          "Chọn tiêu đề bao quát toàn đoạn thay vì chỉ khớp 1–2 từ khóa giống nhau."
        ]
      ],
      "note": "Làm dạng Matching Headings sau cùng hoặc làm riêng từng đoạn ngắn trước sẽ giúp bạn quen nội dung toàn bài và loại trừ các tiêu đề đã dùng nhanh hơn."
    },
    "step3": {
      "wrong": "Đoạn văn dành 5 câu giải thích lý do tàu ngầm hiện đại khó sửa chữa, và nhắc thoáng qua tên nước Nhật trong 1 ví dụ. Thí sinh chọn tiêu đề \"Shipbuilding history in Japan\".",
      "right": "Chọn tiêu đề bao quát toàn đoạn như \"Technical obstacles in maintaining modern submarines\".",
      "why": "Nước Nhật chỉ là một ví dụ phụ trong một câu; chọn tiêu đề theo chi tiết lẻ là bẫy phổ biến nhất ở dạng bài này."
    },
    "step4": {
      "b50": "Đọc câu đầu đoạn thấy nói về \"ancient maps\" nên chọn ngay tiêu đề \"Why ancient maps were accurate\".",
      "b65": "Đoạn C: \"For decades, scholars praised ancient maps. **However, satellite imaging recently exposed** major coastal errors...\": Ý chính: **Evidence challenging earlier beliefs about ancient maps**.",
      "why": "Hai kỹ thuật đã dùng: không dừng lại ở câu mở bài khi thấy chữ However ở câu 2, và tóm gọn chức năng cả đoạn thành việc bác bỏ nhận định cũ."
    },
    "step5": {
      "q": "Đoạn B bắt đầu bằng: \"Early batteries were widely seen as too bulky for aircraft.\" Câu 2 viết: \"Yet recent breakthroughs in solid-state cells have halved battery weight, enabling short test flights.\" Tiêu đề nào khớp mục đích chính của đoạn B?",
      "opts": [
        "A technological advance overcoming an earlier limitation",
        "Why aviation companies abandoned electric planes permanently",
        "The history of heavy metals in early factories"
      ],
      "ans": 0,
      "errCode": "R-L",
      "okWhy": "Chính xác: tiêu đề bao trùm cả điểm xuất phát (giới hạn cũ) lẫn bước ngoặt chính sau chữ Yet (đột phá công nghệ mới).",
      "errWhy": "Câu 1 chỉ là bối cảnh dẫn nhập; trọng tâm cả đoạn nằm ở bước tiến công nghệ sau chữ Yet."
    }
  },
  {
    "num": 32,
    "id": "r-features",
    "alias": "reading-p2-features",
    "skill": "reading",
    "part": "Passage 2",
    "shortTitle": "MATCHING FEATURES",
    "title": "Bài 32. Reading: Nối đặc điểm với tên riêng nhanh bằng kỹ thuật quét",
    "sub": "Khoanh toàn bộ tên riêng trước rồi đọc nối tiếp 1–2 câu xung quanh mỗi lần xuất hiện.",
    "step1": {
      "headline": "Câu hỏi Matching Features không đi theo thứ tự bài đọc, nhưng lại có ưu điểm rất lớn: tên riêng, năm tháng hoặc quốc gia cực kỳ dễ quét mắt.",
      "example": "Đề cho danh sách 4 nhà khoa học (A–D). Quét và gạch chân toàn bộ vị trí xuất hiện của cả 4 tên trước giúp bạn đọc khu trú từng đoạn thay vì lật đi lật lại.",
      "points": [
        "Tên một nhà nghiên cứu có thể xuất hiện ở 2–3 đoạn khác nhau trong bài; cần kiểm tra đủ tất cả các vị trí của tên đó.",
        "Luôn đọc thêm 1–2 câu ngay sau câu có tên riêng, vì bài đọc thường dùng đại từ (She adds, They warn) để nêu kết luận chính của họ."
      ]
    },
    "step2": {
      "rows": [
        [
          "Bước 1: Quét tên riêng",
          "Khoanh tròn mọi vị trí tên A, B, C, D trong bài",
          "Chỉ mất khoảng 30 giây vì chữ viết hoa rất nổi bật."
        ],
        [
          "Bước 2: Bắt đầu từ tên ít chỗ nhất",
          "Đọc cụm câu quanh tên chỉ xuất hiện 1 lần",
          "Giải quyết nhanh các câu dễ trước để thu hẹp danh sách câu hỏi."
        ],
        [
          "Bước 3: So khớp ý diễn đạt lại",
          "Đối chiếu kết luận của chuyên gia với câu hỏi",
          "Chú ý động từ thái độ (doubted, proposed, predicted)."
        ]
      ],
      "note": "Nếu đề ghi chú \"You may use any letter more than once\", điều đó báo hiệu chắc chắn có ít nhất một cái tên sẽ là đáp án cho từ hai câu hỏi trở lên."
    },
    "step3": {
      "wrong": "Thấy tên \"Dr Lin\" ở câu 1 chỉ giới thiệu chức danh, thí sinh bỏ qua luôn câu 2 bắt đầu bằng \"She argues that...\" nên không tìm thấy đáp án.",
      "right": "Đọc nối liền cả câu có tên \"Dr Lin\" lẫn 1–2 câu tiếp theo có đại từ \"She\" hoặc cụm \"Her team\".",
      "why": "Trong văn bản học thuật, câu đầu thường giới thiệu tên và cơ quan, còn phát hiện hoặc quan điểm cốt lõi lại nằm ở câu kế tiếp."
    },
    "step4": {
      "b50": "Đọc từng câu hỏi một rồi quay lại dò từ đầu bài đến cuối bài 6 lần liên tiếp, tốn nhiều thời gian.",
      "b65": "Passage: \"**Dr Patel** heads the coastal survey. **He warns that** rising salinity could cut rice yields by 20%.\": Khớp nhanh câu hỏi: \"a prediction about **reduced crop output**\".",
      "why": "Hai kỹ thuật đã dùng: đọc nối câu chứa đại từ He warns that sau tên Dr Patel và nối từ đồng nghĩa rice yields với crop output."
    },
    "step5": {
      "q": "Khi tìm thấy tên một nhà nghiên cứu trong bài đọc Matching Features, vì sao bạn nên đọc tiếp 1–2 câu ngay phía sau?",
      "opts": [
        "Vì câu chứa tên thường chỉ giới thiệu bối cảnh, còn lập luận hoặc kết luận chính hay nằm ở câu tiếp theo qua đại từ thay thế.",
        "Vì đáp án đúng của dạng bài này luôn nằm ở đoạn kết bài.",
        "Vì tên riêng trong câu đầu tiên luôn là thông tin gây nhiễu."
      ],
      "ans": 0,
      "errCode": "R-G",
      "okWhy": "Chính xác: đọc trọn cụm câu có đại từ thay thế (he, she, they, the researcher) giúp bạn không bỏ lỡ ý chính của chuyên gia đó.",
      "errWhy": "Câu chứa tên riêng là mốc định vị quan trọng, nhưng ý kiến của họ thường trải dài sang 1–2 câu liền kề phía sau."
    }
  },
  {
    "num": 33,
    "id": "r-endings",
    "alias": "reading-p3-endings",
    "skill": "reading",
    "part": "Passage 3",
    "shortTitle": "SENTENCE ENDINGS",
    "title": "Bài 33. Reading: Nối vế câu bằng lọc ngữ pháp và nghĩa",
    "sub": "Loại nhanh vế đuôi sai ngữ pháp trước khi kiểm chứng ý trong bài đọc.",
    "step1": {
      "headline": "Ở dạng Matching Sentence Endings, nửa đầu câu hỏi luôn đi theo đúng thứ tự bài đọc. Bạn có thể loại bỏ hơn nửa phương án sai chỉ bằng kiểm tra ngữ pháp nối câu.",
      "example": "Nửa đầu: \"Higher fuel taxes encouraged factories...\" (Động từ encourage cần to + V: loại ngay các đuôi bắt đầu bằng danh từ hoặc -ing).",
      "points": [
        "Đọc nửa đầu câu hỏi, khoanh tên riêng hoặc từ khóa rồi xác định đúng vị trí câu trong bài đọc trước.",
        "Dùng bộ lọc kép: vế đuôi đúng phải vừa nối mượt về mặt ngữ pháp (chia số ít/nhiều, giới từ, to V) vừa khớp chính xác ý bài đọc."
      ]
    },
    "step2": {
      "rows": [
        [
          "Lọc cấu trúc động từ",
          "encourage + O + to V · prevent + O + from V-ing",
          "Loại ngay các vế đuôi không khớp cấu trúc động từ ở nửa đầu."
        ],
        [
          "Lọc hòa hợp chủ vị",
          "Chủ ngữ số ít đi với động từ có -s",
          "Loại nhanh các đuôi chia sai ngôi với chủ ngữ nửa đầu."
        ],
        [
          "Chốt bằng bài đọc",
          "Kiểm tra vế đuôi còn lại với câu dẫn chứng",
          "Đảm bảo đúng quan hệ nhân quả chứ không chỉ khớp mặt chữ."
        ]
      ],
      "note": "Một số vế đuôi trong danh sách A–G hoàn toàn đúng ngữ pháp khi ghép vào nhưng lại sai nghĩa so với bài đọc, nên bước đối chiếu văn bản là không thể bỏ qua."
    },
    "step3": {
      "wrong": "Thấy đuôi D ghép vào nửa đầu nghe rất thuận tai và đúng ngữ pháp nên chọn ngay mà không kiểm tra lại bài đọc.",
      "right": "Dùng ngữ pháp để thu hẹp từ 7 phương án xuống còn 2 phương án khả dĩ, rồi quay lại bài đọc chốt đúng 1 phương án khớp nghĩa.",
      "why": "Người ra đề thường tạo sẵn 2 đến 3 vế đuôi đều đúng ngữ pháp để kiểm tra xem bạn có thật sự đọc hiểu văn bản hay không."
    },
    "step4": {
      "b50": "Thử ghép lần lượt cả 7 đuôi A–G vào từng câu hỏi rồi đọc đi đọc lại cả đoạn văn, dễ rối mắt.",
      "b65": "Passage: \"Stricter **carbon levies** prompted carmakers **to invest in battery plants**.\" Stem: \"New emissions fees pushed manufacturers...\": Đuôi khớp cả ngữ pháp lẫn nghĩa: \"**to expand electric battery production**\".",
      "why": "Hai kỹ thuật đã dùng: lọc nhanh động từ pushed + O + to V để chọn nhóm đuôi bắt đầu bằng to, sau đó khớp nghĩa invest in battery plants với expand production."
    },
    "step5": {
      "q": "Bài đọc: \"Rising energy bills led small bakeries to adopt solar ovens.\" Nửa đầu câu hỏi: \"Higher electricity costs prompted small bakeries...\". Vế đuôi nào đúng cả ngữ pháp lẫn ý bài đọc?",
      "opts": [
        "switched to gas stoves immediately.",
        "to start using solar-powered ovens.",
        "for raising the price of bread by half."
      ],
      "ans": 1,
      "errCode": "R-G",
      "okWhy": "Chính xác: động từ prompt đi với to + V (to start using) và ý nghĩa khớp hoàn toàn với adopt solar ovens trong bài.",
      "errWhy": "Cấu trúc prompt + đối tượng cần theo sau bằng to + V nguyên mẫu, đồng thời nội dung phải khớp việc chuyển sang lò năng lượng mặt trời."
    }
  },
  {
    "num": 34,
    "id": "r-mcq",
    "alias": "reading-p3-mcq",
    "skill": "reading",
    "part": "Passage 3",
    "shortTitle": "MULTIPLE CHOICE",
    "title": "Bài 34. Reading: Trắc nghiệm Passage 3 và cách loại phương án nhiễu",
    "sub": "Đọc hiểu đoạn dẫn chứng trước, rồi loại trừ 3 bẫy nhiễu phổ biến.",
    "step1": {
      "headline": "Ở trắc nghiệm Passage 3, cả bốn lựa chọn A, B, C, D thường đều chứa vài từ có mặt trong bài đọc. Cách an toàn nhất là tự trả lời bằng ý của bạn trước khi nhìn đáp án.",
      "example": "Passage: \"Although early turbines were noisy, they proved wind could power remote islands.\" (Ý chính: khẳng định tính khả thi bất chấp hạn chế ban đầu).",
      "points": [
        "Câu hỏi trắc nghiệm đi theo thứ tự bài đọc. Hãy định vị đúng đoạn chứa ý câu hỏi và nắm ý chính trước khi soi 4 phương án.",
        "Nhận diện 3 dạng phương án nhiễu hay gặp: phóng đại bằng từ cực đoan (only, all, completely), ghép sai hai vế có thật, hoặc chỉ đúng một nửa."
      ]
    },
    "step2": {
      "rows": [
        [
          "Nhiễu cực đoan",
          "only, always, completely, entirely",
          "Bài nói \"some\" hoặc \"partially\" nhưng đáp án nhiễu đổi thành \"all\"."
        ],
        [
          "Nhiễu nửa đúng nửa sai",
          "Vế đầu khớp bài, vế sau bịa thêm",
          "Cần đọc hết đến dấu chấm của từng phương án trước khi chọn."
        ],
        [
          "Đáp án đúng chuẩn",
          "Diễn đạt lại trọn ý bằng từ đồng nghĩa",
          "Thường ít dùng lại nguyên xi từ khóa bắt mắt của bài đọc."
        ]
      ],
      "note": "Phương án nào nhặt y nguyên 3–4 từ khóa đặc biệt trong bài đọc lại thường là mồi nhử; hãy ưu tiên kiểm tra phương án diễn đạt lại bằng ngôn ngữ khác."
    },
    "step3": {
      "wrong": "Bài đọc: \"Early steam engines were inefficient, yet they laid the groundwork for modern rail.\" Thí sinh thấy chữ \"inefficient\" ở câu A \"completely failed to influence transport\" nên chọn A.",
      "right": "Chọn phương án diễn đạt lại trọn ý: \"despite early flaws, they helped shape later transport systems\".",
      "why": "Câu A chỉ bám vào nửa đầu (inefficient) rồi bẻ cong vế sau bằng từ cực đoan completely failed, ngược hẳn với vế sau chữ yet."
    },
    "step4": {
      "b50": "Đọc câu hỏi rồi quét ngay 4 đáp án A, B, C, D xem đáp án nào có nhiều từ trùng bài đọc nhất để chọn.",
      "b65": "Passage: \"The policy **reduced peak traffic**, **though** bus delays **persisted**.\": Loại phương án \"solved all transit problems\", chọn \"**achieved partial improvements in city travel**\".",
      "why": "Hai kỹ thuật đã dùng: chú ý từ chuyển ý though cho thấy kết quả chỉ đạt một phần, từ đó loại đáp án cực đoan all và chọn bản tóm lược partial improvements."
    },
    "step5": {
      "q": "Bài đọc: \"While the first tidal dams were costly to maintain, they demonstrated that ocean currents could generate reliable electricity.\" Phương án nào phản ánh chính xác nhất ý tác giả?",
      "opts": [
        "Early tidal dams completely eliminated the need for other power plants.",
        "Early tidal dams failed to produce steady electricity because of maintenance costs.",
        "Despite high upkeep expenses, early tidal dams showed ocean energy was dependable."
      ],
      "ans": 2,
      "errCode": "R-V",
      "okWhy": "Chính xác: diễn đạt lại trọn vẹn cả hai vế nhượng bộ (costly to maintain tương ứng high upkeep expenses; reliable tương ứng dependable).",
      "errWhy": "Phương án đầu phóng đại bằng từ cực đoan completely, còn phương án hai đảo ngược hoàn toàn kết quả của vế chính."
    }
  },
  {
    "num": 35,
    "id": "l-form",
    "alias": "listening-p1-distractor",
    "skill": "listening",
    "part": "Part 1",
    "shortTitle": "PART 1 BẪY TỰ SỬA",
    "title": "Bài 35. Listening Part 1: Bắt thông tin cuối sau bẫy tự sửa",
    "sub": "Nghe trọn vẹn câu chốt và chú ý tín hiệu đính chính của người nói.",
    "step1": {
      "headline": "Listening Part 1 là phần dễ ghi điểm ổn định nhất, nhưng người nói thường cố tình đưa ra một con số hay ngày giờ ban đầu rồi lập tức tự sửa lại.",
      "example": "Audio: \"Let us book for 14 July. Oh, sorry, my flight lands late that evening, so make it 16 July instead.\": Đáp án: 16 July.",
      "points": [
        "Khi vừa nghe thấy con số hoặc tên đầu tiên, ghi nháp nhẹ và tiếp tục nghe hết câu đề phòng người nói đổi ý.",
        "Cảnh giác ngay khi tai nghe thấy các tín hiệu bẻ lái quen thuộc: oh sorry, actually, wait a second, though, instead."
      ]
    },
    "step2": {
      "rows": [
        [
          "Tín hiệu tự sửa",
          "Oh sorry / Actually / Wait / Instead",
          "Thông tin đúng nằm ngay phía sau các từ đính chính này."
        ],
        [
          "Cặp số dễ nghe nhầm",
          "13 vs 30 · 14 vs 40 · 15 vs 50",
          "Số -teen nhấn âm cuối kéo dài; số -ty nhấn mạnh âm đầu."
        ],
        [
          "Đánh vần tên & mã",
          "double L · capital B · oh (số 0)",
          "Luôn kiểm tra kỹ chữ cái dễ lẫn như A/E/I và G/J."
        ]
      ],
      "note": "Trong 30 giây đọc trước đề Part 1, hãy ghi nhanh bên cạnh mỗi chỗ trống xem bạn sắp nghe số điện thoại, ngày tháng, giá tiền hay tên riêng."
    },
    "step3": {
      "wrong": "Audio: \"The membership fee used to be £45, though from this month it has gone up to £52.\" Thí sinh viết vội £45 rồi chuyển mắt sang câu sau.",
      "right": "Ghi £52 vì cụm used to be chỉ mức giá cũ, còn từ though dẫn vào mức phí hiện hành.",
      "why": "Bỏ dở vế sau câu thoại khiến bạn ghi đúng con số cũ đã hết hiệu lực."
    },
    "step4": {
      "b50": "Nghe thấy số đầu tiên là chốt đáp án ngay và ngừng tập trung vào phần còn lại của lượt thoại.",
      "b65": "Audio: \"We first reserved **Room 14**, **actually** the projector there is broken, so we **moved to Room 40**.\": Bắt tín hiệu **actually** để chốt **Room 40**.",
      "why": "Hai kỹ thuật đã dùng: chờ qua từ khóa đính chính actually và nghe rõ trọng âm đầu của forty để không nhầm với fourteen."
    },
    "step5": {
      "q": "Audio: \"Our workshop was originally set for Tuesday the 12th, but the hall is being painted, so we have shifted it to Thursday the 14th.\" Bạn điền ngày nào cho buổi hội thảo?",
      "opts": [
        "14th",
        "12th",
        "Tuesday"
      ],
      "ans": 0,
      "errCode": "AT",
      "okWhy": "Chính xác: cụm originally set chỉ lịch cũ, còn phần sau chữ so chốt lịch chính thức là ngày 14.",
      "errWhy": "Ngày 12 và thứ Ba là lịch ban đầu đã bị dời vì phòng đang sơn sửa."
    }
  },
  {
    "num": 36,
    "id": "l-maps",
    "alias": "listening-p2-maps",
    "skill": "listening",
    "part": "Part 2",
    "shortTitle": "PART 2 MAPS",
    "title": "Bài 36. Listening Part 2: Định hướng bản đồ không lạc vị trí",
    "sub": "Bám chặt điểm xuất phát và di chuyển ngón tay theo hướng đi của người nói.",
    "step1": {
      "headline": "Trong Listening Part 2 dạng Bản đồ, chỉ cần lơ đãng một khúc rẽ là bạn dễ lạc mất 2–3 câu liền kề. Chìa khóa là giữ vững điểm xuất phát và hướng mặt nhìn.",
      "example": "Audio: \"From the main gate, walk straight past the pond; the café is on your left, directly opposite the fountain.\"",
      "points": [
        "Trước khi băng chạy, tìm ngay mũi tên \"You are here\" hoặc cổng chính (Main Entrance) và xem sẵn vị trí các điểm mốc đã có tên.",
        "Nắm chắc các cụm vị trí cốt lõi hay xuất hiện: opposite (đối diện bên kia đường), adjacent to (nằm sát cạnh), bend/corner (khúc cua)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Đi thẳng & Rẽ",
          "go straight ahead · take the first turning on the left",
          "Dùng đầu bút hoặc ngón tay di chuyển theo đúng lộ trình."
        ],
        [
          "Đối diện & Sát cạnh",
          "directly opposite · right next to / adjacent to",
          "Opposite luôn có con đường hoặc khoảng sân ngăn ở giữa."
        ],
        [
          "Vị trí góc & cuối đường",
          "in the far corner · just before the bridge",
          "Nghe kỹ chữ before hay after để không dừng nhầm phía cầu."
        ]
      ],
      "note": "Mỗi câu hỏi mới trên bản đồ thường bắt đầu lại từ cổng chính hoặc từ điểm mốc lớn vừa nhắc tới, nên nếu lỡ một câu hãy lập tức bám theo mốc lớn tiếp theo."
    },
    "step3": {
      "wrong": "Audio: \"Walk past the ticket desk, and the gift shop is on the far side of the hall, opposite the exits.\" Thí sinh chọn ô ngay cạnh quầy vé.",
      "right": "Đi qua khỏi quầy vé sang phía bên kia sảnh, chọn ô nằm đối diện cửa ra.",
      "why": "Cụm walk past nghĩa là đi ngang qua chứ không dừng lại ngay sát bên cạnh."
    },
    "step4": {
      "b50": "Nghe thấy tên một điểm mốc quen như \"library\" là khoanh ngay ô gần nhất mà không nghe tiếp cụm \"on the opposite side\".",
      "b65": "Audio: \"Head north **past the library** and **turn right at the junction**; the art studio is **the second building on your left**.\"",
      "why": "Hai kỹ thuật đã dùng: tách câu chỉ đường thành từng chặng nhỏ (đi qua thư viện, rẽ phải ở ngã ba) rồi mới đếm đúng tòa nhà thứ hai bên trái."
    },
    "step5": {
      "q": "Audio: \"Standing at the main gate, go straight ahead past the rose garden and turn left at the fountain. The greenhouse is immediately on your right.\" Nhà kính nằm ở vị trí nào?",
      "opts": [
        "Ngay cạnh cổng chính trước khi tới vườn hồng.",
        "Rẽ trái ở đài phun nước rồi nằm ngay phía bên phải.",
        "Rẽ phải ở đài phun nước rồi đi tiếp qua vườn hồng."
      ],
      "ans": 1,
      "errCode": "AT",
      "okWhy": "Chính xác: đi thẳng qua vườn hồng, rẽ trái tại đài phun nước và lấy ô nằm ngay bên phải lối đi đó.",
      "errWhy": "Cần bám đúng chuỗi hành động theo thứ tự thời gian: qua vườn hồng, rẽ trái ở đài phun nước, rồi mới nhìn sang bên phải."
    }
  },
  {
    "num": 37,
    "id": "l-part3",
    "alias": "listening-p3-partly-agree",
    "skill": "listening",
    "part": "Part 3",
    "shortTitle": "PART 3 THẢO LUẬN",
    "title": "Bài 37. Listening Part 3: Nhận diện bẫy đồng ý một phần",
    "sub": "Chờ đến câu chốt cuối cùng của cả hai sinh viên trước khi chọn đáp án.",
    "step1": {
      "headline": "Ở Listening Part 3, hai sinh viên luôn trao đổi qua lại. Khi một người nói \"Yes, that is true, but...\", ý họ thật sự muốn chốt nằm ở vế sau chữ but.",
      "example": "Tom: \"Online surveys are quick.\" Anna: \"True, they save time, but the replies are often too brief. Let us run short interviews instead.\"",
      "points": [
        "Cẩn thận với kiểu đồng ý lịch sự mở đầu (\"I see what you mean, though...\", \"Fair point, however...\") vì người nói sắp đưa ra phương án khác.",
        "Luôn phân biệt rõ đề đang hỏi ý kiến chung của cả hai (What do BOTH agree on?) hay chỉ hỏi riêng một người (What does Anna suggest?)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Đồng ý một phần (chưa chốt)",
          "That is true, but... · Fair point, though...",
          "Người nói sắp nêu lý do phản đối hoặc đề xuất hướng khác."
        ],
        [
          "Chốt đồng thuận thật",
          "Good point, let us do that · I could not agree more",
          "Đây mới là quyết định cuối cùng cả hai cùng đồng ý."
        ],
        [
          "Thay đổi ý kiến giữa chừng",
          "Actually, you have convinced me · Maybe we should drop X",
          "Theo dõi xem người đề xuất ban đầu có đổi ý theo người kia không."
        ]
      ],
      "note": "Trong Part 3, đáp án đúng thường là cách diễn đạt lại ngắn gọn kết luận chung chứ ít khi lặp lại nguyên câu thoại của một người."
    },
    "step3": {
      "wrong": "Mark đề xuất in thêm biểu đồ màu. Lisa đáp: \"Colour charts look nice, yet printing costs too much for our budget.\" Thí sinh nghe thấy \"look nice\" nên chọn phương án dùng biểu đồ màu.",
      "right": "Loại phương án biểu đồ màu vì vế sau chữ yet nêu lý do vượt ngân sách.",
      "why": "Câu khen ngắn ở đầu lượt thoại chỉ là phép lịch sự trước khi bác bỏ đề xuất đó."
    },
    "step4": {
      "b50": "Nghe một bạn sinh viên đề xuất phương án A là khoanh ngay A, bỏ lỡ lượt phản hồi của bạn còn lại.",
      "b65": "Leo: \"We could include five case studies.\" Mia: \"**That might be too long**, what if we focus on **two detailed ones**?\" Leo: \"**Right, two is much more manageable.**\"",
      "why": "Hai kỹ thuật đã dùng: chờ đủ lượt đáp lại thứ hai của Leo (Right, two is much more manageable) để xác nhận điểm đồng thuận cuối cùng."
    },
    "step5": {
      "q": "Đoạn thoại: Ben nói: \"Adding background music will make our presentation lively.\" Sara đáp: \"I see your point, though it might distract the examiner. Clear slides would help more.\" Ben nói: \"Fair enough, let us skip the music.\" Hai sinh viên thống nhất làm gì?",
      "opts": [
        "Thêm nhạc nền nhẹ suốt bài thuyết trình.",
        "Chỉ mở nhạc nền ở phần giới thiệu mở đầu.",
        "Bỏ nhạc nền và tập trung làm slide rõ ràng hơn."
      ],
      "ans": 2,
      "errCode": "AT",
      "okWhy": "Chính xác: Ben chấp nhận lý do của Sara và chốt bằng câu let us skip the music.",
      "errWhy": "I see your point là câu đồng ý lịch sự mở đầu, không phải quyết định cuối cùng của hai bạn."
    }
  },
  {
    "num": 38,
    "id": "l-lecture",
    "alias": "listening-p4-signposting",
    "skill": "listening",
    "part": "Part 4",
    "shortTitle": "PART 4 BÀI GIẢNG",
    "title": "Bài 38. Listening Part 4: Bắt biển báo chuyển mục và âm cuối",
    "sub": "Dùng từ dẫn mạch bài giảng để theo kịp 10 câu liên tiếp và kiểm tra đuôi -s/-ed.",
    "step1": {
      "headline": "Part 4 là bài giảng học thuật chạy liền 10 câu không nghỉ giữa chừng. Bạn giữ nhịp tốt nhất bằng cách bám vào tiêu đề phụ trong tờ đề và các cụm từ chuyển mục.",
      "example": "Lecturer: \"Turning now to economic impacts, local fisheries suffered severe losses due to warmer waters.\" (Cụm Turning now to báo hiệu chuyển thẳng sang mục tiếp theo).",
      "points": [
        "Trong thời gian đọc đề, gạch chân các tiêu đề phụ (Background, Challenges, Solutions) và đoán loại từ cho từng chỗ trống.",
        "Sau khi nghe xong, dành 15 giây kiểm tra chính tả và đặc biệt là đuôi số nhiều -s hoặc đuôi quá khứ -ed cho khớp ngữ pháp câu ghi chú."
      ]
    },
    "step2": {
      "rows": [
        [
          "Biển báo chuyển mục",
          "Moving on to... · Turning now to... · Another key factor is...",
          "Báo hiệu mắt bạn cần dịch ngay xuống đầu mục tiếp theo."
        ],
        [
          "Biển báo ví dụ / giải thích",
          "A clear instance of this is... · In other words...",
          "Đáp án điền từ thường xuất hiện ngay sát phía sau."
        ],
        [
          "Kiểm tra hình thái từ",
          "many / severe / various + danh từ số nhiều",
          "Nghe rõ âm gió /s/ hoặc dựa vào ngữ pháp câu để không sót -s."
        ]
      ],
      "note": "Trong bài giảng, diễn giả luôn diễn đạt lại các từ quanh chỗ trống (ví dụ đề ghi \"collapsed due to\" thì băng có thể nói \"declined as a result of\"), nên hãy lắng nghe ý chung thay vì chờ từng từ giống hệt."
    },
    "step3": {
      "wrong": "Đề ghi: \"Farmers faced regular ________ during dry seasons.\" Băng đọc nhanh \"regular shortages\", thí sinh chỉ viết \"shortage\".",
      "right": "Viết đầy đủ dạng số nhiều \"shortages\".",
      "why": "Trước chỗ trống không có mạo từ a/an mà shortage là danh từ đếm được, nên dạng số nhiều shortages mới đúng cả âm nghe lẫn ngữ pháp."
    },
    "step4": {
      "b50": "Nghe từng chữ rời rạc nên khi bị lỡ câu 34 thì hoảng và bỏ lỡ luôn các câu 35, 36.",
      "b65": "Audio: \"**Moving on to conservation measures**, rangers installed **solar fences** to protect **endangered turtles**.\": Nghe biển báo **Moving on to** để khóa đúng mục **Conservation**.",
      "why": "Hai kỹ thuật đã dùng: bám vào tín hiệu chuyển mục Moving on to để định vị lại ngay lập tức và dự đoán cụm danh từ sau động từ installed."
    },
    "step5": {
      "q": "Đề Part 4 (ONE WORD ONLY): \"The coastal town suffered repeated ________ after the dam was built.\" Băng nói: \"Following the dam construction, the town experienced several floods.\" Đáp án nào đúng chính tả và ngữ pháp?",
      "opts": [
        "floods",
        "flood",
        "several floods"
      ],
      "ans": 0,
      "errCode": "WF",
      "okWhy": "Chính xác: \"floods\" giữ đúng dạng số nhiều khớp ngữ pháp (không có mạo từ a) và đúng giới hạn một từ.",
      "errWhy": "Several floods vượt giới hạn ONE WORD ONLY, còn bỏ đuôi -s thành flood sẽ sai ngữ pháp sau tính từ repeated."
    }
  },
  {
    "num": 39,
    "id": "s-part1",
    "alias": "speaking-p1-then-now",
    "skill": "speaking",
    "part": "Part 1",
    "shortTitle": "SPEAKING PART 1",
    "title": "Bài 39. Speaking Part 1: Mở rộng câu 2–3 ý bằng khung Thời gian",
    "sub": "Trả lời tự nhiên trong 15–20 giây bằng cách nối hiện tại với quá khứ hoặc lý do.",
    "step1": {
      "headline": "Câu trả lời Part 1 chỉ vỏn vẹn một câu ngắn (\"Yes, I like coffee\") chưa cho giám khảo đủ dữ liệu ngôn ngữ. Bạn chỉ cần thêm 1–2 câu mở rộng thật tự nhiên.",
      "example": "Yes, I am quite into coffee now. I used to avoid it at university, but since starting office work, a morning cup really helps me stay sharp.",
      "points": [
        "Khung dễ áp dụng nhất cho người đi làm là so sánh Trước kia và Hiện tại (used to + V cho quá khứ, chuyển sang hiện tại bằng but nowadays...).",
        "Với câu hỏi lạ mà bạn không hứng thú, hãy trả lời thẳng thắn rồi đưa lý do ngắn gọn thay vì cố bịa câu chuyện phức tạp."
      ]
    },
    "step2": {
      "rows": [
        [
          "1. Trả lời thẳng",
          "Yes, quite a lot / Not really, to be honest.",
          "Đi thẳng vào câu hỏi trong 3 giây đầu."
        ],
        [
          "2. So sánh quá khứ",
          "I used to..., though back then...",
          "Tự động đưa thêm thì quá khứ và cấu trúc used to."
        ],
        [
          "3. Chốt hiện tại / lý do",
          "Nowadays, I tend to... because...",
          "Giữ độ dài vừa vặn 2–3 câu, khoảng 15–20 giây."
        ]
      ],
      "note": "Part 1 là cuộc trò chuyện khởi động tự nhiên; tránh học thuộc đoạn mở đầu quá trang trọng hay kể lan man dài tới một phút."
    },
    "step3": {
      "wrong": "Giám khảo: \"Do you enjoy cooking?\" Thí sinh đáp cụt: \"Yes, I like cooking because it is good.\" rồi im lặng.",
      "right": "Đáp 3 câu gọn: \"Yes, I really enjoy it these days. I used to order takeout almost every night, but cooking simple meals now saves money and helps me unwind after work.\"",
      "why": "Mở rộng thêm quá khứ và lợi ích thực tế giúp câu trả lời tự nhiên, đủ độ dài và thể hiện được đa dạng thì động từ."
    },
    "step4": {
      "b50": "Do you like reading? Yes, I like reading books. I read every week. Books are interesting.",
      "b65": "Actually, I have become much more into reading lately. I **used to** spend my evenings scrolling on my phone, **whereas now** I read for twenty minutes before bed to unwind.",
      "why": "Hai kỹ thuật đã dùng: đổi cấu trúc lặp I like sang have become into và mở rộng câu bằng cặp đối chiếu thời gian used to với whereas now."
    },
    "step5": {
      "q": "Giám khảo hỏi Part 1 về chủ đề bạn ít quan tâm: \"Do you like watching space documentaries?\" Phản xạ nào tự nhiên và hiệu quả nhất?",
      "opts": [
        "Im lặng vài giây rồi nói ngắn gọn: \"No, I do not like space.\"",
        "Trả lời thẳng: \"Not really, to be honest. I used to read about planets as a kid, but nowadays I prefer practical shows about travel or food.\"",
        "Học thuộc một đoạn diễn văn dài hai phút về lịch sử ngành vũ trụ."
      ],
      "ans": 1,
      "errCode": "S-F",
      "okWhy": "Chính xác: trả lời trung thực, nối mượt quá khứ với sở thích hiện tại trong đúng 2–3 câu gọn gàng.",
      "errWhy": "Trả lời cụt 1 câu thiếu dữ liệu chấm điểm, còn đọc thuộc đoạn văn dài sẽ thiếu tự nhiên và sai nhịp Part 1."
    }
  },
  {
    "num": 40,
    "id": "s-part2",
    "alias": "speaking-p2-narrative",
    "skill": "speaking",
    "part": "Part 2",
    "shortTitle": "SPEAKING PART 2",
    "title": "Bài 40. Speaking Part 2: Kể chuyện liền mạch 2 phút theo 4 chặng",
    "sub": "Dùng 60 giây ghi từ khóa cho 4 chặng câu chuyện để nói trôi chảy không bí ý.",
    "step1": {
      "headline": "Nhiều người bị hết ý ở giây thứ 45 vì trả lời từng gạch đầu dòng trên thẻ đề như bản khai lý lịch. Chuyển sang kể một câu chuyện 4 chặng giúp bạn nói trọn 2 phút dễ dàng.",
      "example": "Chặng 1 (Bối cảnh): \"This happened two years ago during a busy quarter at work...\": Chặng 2 (Diễn biến): Chặng 3 (Cao trào): Chặng 4 (Cảm nhận).",
      "points": [
        "Trong 1 phút chuẩn bị, chỉ viết 8–10 từ khóa ngắn cho 4 chặng thay vì cố viết câu hoàn chỉnh.",
        "Nếu chợt quên một từ tiếng Anh giữa chừng, dùng ngay cách giải thích vòng (paraphrasing) thay vì đứng im cố lục trí nhớ."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn chặng kể chuyện Speaking Part 2\">\n      <path d=\"M24 70 C80 68, 130 52, 196 22 C236 22, 274 48, 316 58\" stroke=\"#C83E37\" stroke-width=\"2.5\" fill=\"none\"/>\n      <circle cx=\"28\" cy=\"70\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"42\" y=\"86\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">1. Bối cảnh (20s)</text>\n      <circle cx=\"112\" cy=\"54\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"120\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">2. Diễn biến (35s)</text>\n      <circle cx=\"196\" cy=\"22\" r=\"4.5\" fill=\"#C83E37\"/>\n      <text x=\"196\" y=\"13\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">3. Cao trào (40s)</text>\n      <circle cx=\"312\" cy=\"57\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"286\" y=\"78\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">4. Cảm nhận (25s)</text>\n    </svg>",
      "rows": [
        [
          "1. Bối cảnh (20 giây)",
          "Khi nào, ở đâu, với ai",
          "Đặt câu mở đầu bằng quá khứ đơn rõ ràng."
        ],
        [
          "2. Diễn biến (35 giây)",
          "Chuyện gì dẫn tới sự việc chính",
          "Kể 2 chi tiết nhỏ bằng quá khứ tiếp diễn (was working, were preparing)."
        ],
        [
          "3. Cao trào & 4. Bài học (65 giây)",
          "Khoảnh khắc đáng nhớ và cảm nhận hiện tại",
          "Nêu cảm xúc cụ thể và bài học bạn rút ra đến bây giờ."
        ]
      ],
      "note": "Ba gạch đầu dòng trên thẻ đề chỉ là gợi ý hỗ trợ chứ không bắt buộc phải trả lời theo đúng thứ tự; chỉ cần bạn bám đúng chủ đề chính của thẻ."
    },
    "step3": {
      "wrong": "Quên từ \"electric kettle\" (ấm đun siêu tốc) giữa bài nói nên dừng hẳn 6 giây để cố nhớ từ chính xác.",
      "right": "Diễn đạt vòng tự nhiên ngay lập tức: \"a small kitchen device that boils water in a couple of minutes\" rồi nói tiếp mạch chuyện.",
      "why": "Khả năng diễn đạt vòng khi quên từ giúp giữ độ trôi chảy (Fluency) ổn định, tốt hơn nhiều so với việc đứng hình im lặng."
    },
    "step4": {
      "b50": "I want to talk about a trip to Da Lat. I went with my friends. It was cold. We ate hotpot. I felt happy.",
      "b65": "I would like to describe a weekend trip to Da Lat that I took two years ago. **While we were hiking** up a misty hill, it suddenly poured, **which turned out to be** the most memorable part of the trip.",
      "why": "Hai kỹ thuật đã dùng: nối bối cảnh bằng quá khứ tiếp diễn (While we were hiking) và tạo điểm nhấn câu chuyện bằng mệnh đề quan hệ which turned out to be."
    },
    "step5": {
      "q": "Khi đang nói Part 2 ở phút thứ nhất, bạn bất ngờ quên từ tiếng Anh của một đồ vật quen thuộc. Cách xử lý nào giữ điểm trôi chảy tốt nhất?",
      "opts": [
        "Dừng nói khoảng 5 giây để cố nhớ ra bằng được từ chính xác.",
        "Mô tả nhanh công dụng của đồ vật đó bằng từ đơn giản rồi tiếp tục kể câu chuyện.",
        "Xin lỗi giám khảo và xin đổi sang chủ đề thẻ khác."
      ],
      "ans": 1,
      "errCode": "S-V",
      "okWhy": "Chính xác: dùng từ đơn giản mô tả công dụng (paraphrasing) là kỹ năng giao tiếp thực tế được đánh giá cao.",
      "errWhy": "Im lặng kéo dài làm ngắt mạch trôi chảy, còn trong phòng thi Part 2 không được đổi thẻ chủ đề."
    }
  },
  {
    "num": 41,
    "id": "s-part3",
    "alias": "speaking-p3-are",
    "skill": "speaking",
    "part": "Part 3",
    "shortTitle": "SPEAKING PART 3",
    "title": "Bài 41. Speaking Part 3: Mở rộng ý xã hội theo khung A–R–E",
    "sub": "Chuyển góc nhìn từ cá nhân sang xã hội và dùng câu đệm tự nhiên khi cần nghĩ.",
    "step1": {
      "headline": "Khác với Part 1 hỏi về bản thân, Part 3 hỏi về xu hướng chung của xã hội. Bạn cần mở rộng chủ ngữ sang people, families, companies và triển khai theo khung 3 bước A–R–E.",
      "example": "Answer: \"I think remote work is becoming more common.\" Reason: \"Mainly because it cuts commuting stress.\" Example: \"For instance, many tech firms now let staff work from home twice a week.\"",
      "points": [
        "A – R – E: Answer (trả lời thẳng câu hỏi), Reason (nêu lý do vì sao), Example (đưa một ví dụ thực tế của xã hội hoặc nhóm người).",
        "Khi gặp câu hỏi trừu tượng cần thêm 2–3 giây suy nghĩ, dùng một câu đệm tự nhiên (\"That is an interesting question; I would say...\") thay vì ậm ừ kéo dài."
      ]
    },
    "step2": {
      "rows": [
        [
          "A: Trả lời thẳng",
          "I would say that... / Generally speaking,...",
          "Dùng chủ ngữ rộng như young workers, urban families."
        ],
        [
          "R: Giải thích lý do",
          "This is mainly because... / A key factor is...",
          "Mượn 1 trong 6 lăng kính (tiền bạc, thời gian, sức khỏe...)."
        ],
        [
          "E: Ví dụ xã hội",
          "For instance, in many cities today...",
          "Đưa ví dụ tổng quát, tránh chỉ kể chuyện riêng cá nhân."
        ]
      ],
      "note": "Chỉ dùng câu đệm 1–2 lần cho những câu thật sự khó để giữ nhịp nói tự nhiên; lặp lại một câu đệm ở mọi câu hỏi sẽ gây cảm giác máy móc."
    },
    "step3": {
      "wrong": "Giám khảo: \"How have family meals changed in your country?\" Thí sinh chỉ kể chuyện riêng: \"In my house, my mom cooks soup at 7 p.m. and I eat with my sister.\"",
      "right": "Mở rộng sang góc nhìn xã hội: \"Compared with the past, many urban families eat together less often because parents work longer hours; for instance, young professionals often rely on delivery apps on weekdays.\"",
      "why": "Part 3 đánh giá khả năng bàn luận khái quát về xã hội, nên cần chuyển từ chủ ngữ I / my family sang many urban families hoặc young professionals."
    },
    "step4": {
      "b50": "Yes, technology changes education a lot because students use laptops and the internet to study.",
      "b65": "I would say technology has reshaped learning quite noticeably, **mainly because** students can access lessons anytime. **For instance**, working adults now complete evening courses online without commuting to campus.",
      "why": "Hai kỹ thuật đã dùng: tách rõ vế giải thích bằng mainly because và gắn ví dụ thực tế về nhóm người đi làm sau cụm For instance."
    },
    "step5": {
      "q": "Giám khảo hỏi Part 3: \"How has shopping behaviour changed compared with twenty years ago?\" Câu trả lời nào đi đúng bản chất Part 3?",
      "opts": [
        "Compared with twenty years ago, consumers rely far more on online platforms, mainly because they can compare prices quickly; for instance, many busy families now order groceries on their phones.",
        "Last Sunday I bought a pair of blue running shoes at a mall near my apartment.",
        "Yes, shopping has changed very much in the last twenty years."
      ],
      "ans": 0,
      "errCode": "S-G",
      "okWhy": "Chính xác: dùng góc nhìn xã hội (consumers, busy families) và triển khai đủ 3 bước Trả lời, Lý do và Ví dụ.",
      "errWhy": "Câu kể chuyện đi mua giày cuối tuần mang tính cá nhân (giống Part 1), còn câu cuối quá ngắn chưa có giải thích hay ví dụ."
    }
  },
  {
    "num": 42,
    "id": "s-pronun",
    "alias": "speaking-pronunciation",
    "skill": "speaking",
    "part": "Phát âm",
    "shortTitle": "3 LỖI PHÁT ÂM CỐT LÕI",
    "title": "Bài 42. Phát âm: 3 điểm cần chỉnh để người nghe hiểu rõ ngay",
    "sub": "Sửa âm cuối -s/-ed, đặt đúng trọng âm từ và ngắt nhịp theo cụm nghĩa.",
    "step1": {
      "headline": "Giám khảo IELTS không chấm xem giọng bạn giống Anh hay Mỹ. Điều quyết định điểm Pronunciation là độ rõ ràng (intelligibility) để người nghe hiểu ngay không phải đoán.",
      "example": "Ngắt theo cụm nghĩa có trọng âm: \"From my perspective, / local authorities / should invest more / in public parks.\"",
      "points": [
        "Bật nhẹ và đủ âm cuối (-s, -ed, -t, -k) vì nuốt âm cuối làm người nghe nhầm thì quá khứ với hiện tại hoặc nhầm số ít với số nhiều.",
        "Đặt đúng trọng âm của các từ 2–3 âm tiết quen thuộc và ngắt hơi theo từng cụm ý (chunking) thay vì đọc đều đều từng chữ rời rạc."
      ]
    },
    "step2": {
      "rows": [
        [
          "1. Âm cuối (-s / -ed)",
          "worked (/t/), lived (/d/), needed (/id/)",
          "Bật rõ âm cuối giúp bảo toàn cả điểm phát âm lẫn điểm ngữ pháp."
        ],
        [
          "2. Trọng âm dễ nhầm",
          "de-VEL-op · e-CON-o-my · im-POR-tant",
          "Nhấn sai trọng âm làm người bản xứ khó nhận ra từ quen thuộc."
        ],
        [
          "3. Ngắt cụm nhịp",
          "On the one hand, / remote work / saves hours of commuting.",
          "Nghỉ nhẹ ở ranh giới cụm ý giúp câu nói có giai điệu tự nhiên."
        ]
      ],
      "note": "Cách tự luyện hiệu quả sau mỗi buổi học: ghi âm lại một câu trả lời 45 giây của chính bạn, nghe lại và đánh dấu 2 từ hay bị nuốt âm cuối để đọc lại 3 lần."
    },
    "step3": {
      "wrong": "Đọc đều đều từng từ không có nhịp nghỉ và nuốt âm cuối: \"Last year I work in a big company with five colleague.\"",
      "right": "Bật rõ âm cuối và ngắt theo cụm: \"Last year, / I worked / in a large company / with five colleagues.\"",
      "why": "Nuốt âm /t/ ở worked và /z/ ở colleagues khiến người nghe tưởng bạn chia sai thì quá khứ và thiếu số nhiều."
    },
    "step4": {
      "b50": "Đọc ngang giọng từng chữ rời rạc: \"In - my - view - go - vern - ment - should - build - park.\"",
      "b65": "Ngắt cụm và nhấn từ mang nghĩa chính: \"**From my perspective**, / **local authorities** / should invest more in **green spaces**.\"",
      "why": "Hai kỹ thuật đã dùng: gom các từ đi chung thành cụm ngắn (chunking) và đặt độ nhấn vào danh từ, động từ chính thay vì đọc mạnh từng từ nối."
    },
    "step5": {
      "q": "Khi nghe lại đoạn ghi âm 1 phút của chính mình để cải thiện điểm phát âm nhanh nhất, bạn nên ưu tiên sửa nhóm lỗi nào trước?",
      "opts": [
        "Tập bắt chước ngữ điệu vùng miền thật giống phim cổ trang Anh.",
        "Học phát âm các từ chuyên ngành y khoa hiếm gặp.",
        "Chỉnh các từ bị nuốt âm cuối (-s/-ed), sửa trọng âm sai ở từ phổ biến và tập ngắt nghỉ theo cụm nghĩa."
      ],
      "ans": 2,
      "errCode": "S-P1",
      "okWhy": "Chính xác: độ rõ âm cuối, đúng trọng âm và ngắt cụm tự nhiên tác động trực tiếp đến mức độ nghe hiểu và thang chấm Pronunciation.",
      "errWhy": "Giọng vùng miền không quyết định band điểm IELTS; ưu tiên hàng đầu luôn là sự rõ ràng và nhịp điệu tự nhiên."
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
