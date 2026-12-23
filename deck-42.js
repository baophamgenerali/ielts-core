/* ==========================================================================
   IELTS CORE: 42-Module 6-Step Deck (Ví dụ trước Quy tắc sau + Luyện 3 Tầng)
   Zero specialist abbreviations, calm adult coaching voice, original chart SVGs.
   ========================================================================== */

window.IELTS_DECK_42 = (function () {
  'use strict';

  const SVGS = {
  "tenses3": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ chọn thì theo mốc thời gian\">\n      <line x1=\"16\" y1=\"47\" x2=\"324\" y2=\"47\" stroke=\"#CBD5E1\" stroke-width=\"2\"/>\n      <rect x=\"12\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"61\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">ĐÃ QUA (1981–07)</text>\n      <text x=\"61\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Quá khứ đơn / Hoàn thành</text>\n      <text x=\"61\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">fell / had fallen</text>\n      <rect x=\"121\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">MỞ BÀI / TRẠNG THÁI</text>\n      <text x=\"170\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Hiện tại đơn</text>\n      <text x=\"170\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">illustrates / know</text>\n      <rect x=\"230\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"279\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">TƯƠNG LAI (2035)</text>\n      <text x=\"279\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Cấu trúc dự báo</text>\n      <text x=\"279\" y=\"70\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">is projected to</text>\n    </svg>",
  "spreadsChart": "<svg viewBox=\"0 0 340 112\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ Cambridge 9 Test 1 Tiêu thụ 3 loại bơ 1981 đến 2007\">\n      <line x1=\"34\" y1=\"14\" x2=\"34\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <line x1=\"34\" y1=\"90\" x2=\"322\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <text x=\"28\" y=\"20\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">160g</text>\n      <text x=\"28\" y=\"54\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">80g</text>\n      <text x=\"28\" y=\"90\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">0g</text>\n      <text x=\"42\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1981</text>\n      <text x=\"104\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1986</text>\n      <text x=\"196\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1996</text>\n      <text x=\"252\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2001</text>\n      <text x=\"308\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2007</text>\n      <path d=\"M42 26 L104 16 L196 46 L252 58 L308 66\" stroke=\"#1E3A5F\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <circle cx=\"104\" cy=\"16\" r=\"3\" fill=\"#1E3A5F\"/>\n      <circle cx=\"308\" cy=\"66\" r=\"3\" fill=\"#1E3A5F\"/>\n      <text x=\"116\" y=\"16\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">Butter 140→160→50g</text>\n      <path d=\"M42 48 L104 46 L196 50 L252 56 L308 72\" stroke=\"#64748B\" stroke-width=\"2\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/>\n      <circle cx=\"308\" cy=\"72\" r=\"2.8\" fill=\"#64748B\"/>\n      <text x=\"50\" y=\"43\" fill=\"#64748B\" font-size=\"9.5\">Margarine 90→40g</text>\n      <path d=\"M196 84 L252 56 L308 46\" stroke=\"#C83E37\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"196\" cy=\"84\" r=\"3\" fill=\"#C83E37\"/>\n      <circle cx=\"308\" cy=\"46\" r=\"3.5\" fill=\"#C83E37\"/>\n      <text x=\"234\" y=\"38\" fill=\"#C83E37\" font-size=\"9.5\" font-weight=\"700\">Low-fat 10→85g</text>\n    </svg>",
  "fastFoodChart": "<svg viewBox=\"0 0 340 116\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ Thức ăn nhanh của thanh thiếu niên Úc 1975 đến 2000\">\n      <line x1=\"34\" y1=\"14\" x2=\"34\" y2=\"92\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <line x1=\"34\" y1=\"92\" x2=\"322\" y2=\"92\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <text x=\"28\" y=\"20\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">100</text>\n      <text x=\"28\" y=\"56\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">50</text>\n      <text x=\"28\" y=\"92\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">0</text>\n      <text x=\"46\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1975</text>\n      <text x=\"112\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1980</text>\n      <text x=\"178\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1985</text>\n      <text x=\"244\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1995</text>\n      <text x=\"308\" y=\"106\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2000</text>\n      <path d=\"M46 20 L112 31 L178 24 L244 54 L308 64\" stroke=\"#64748B\" stroke-width=\"2\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/>\n      <text x=\"52\" y=\"15\" fill=\"#64748B\" font-size=\"9.5\" font-weight=\"700\">Fish &amp; Chips 100→38</text>\n      <path d=\"M46 88 L112 72 L178 44 L244 26 L308 26\" stroke=\"#1E3A5F\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <text x=\"216\" y=\"42\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">Pizza 5→85 (đi ngang)</text>\n      <path d=\"M46 84 L112 64 L178 26 L244 21 L308 18\" stroke=\"#C83E37\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"308\" cy=\"18\" r=\"3.5\" fill=\"#C83E37\"/>\n      <text x=\"184\" y=\"14\" fill=\"#C83E37\" font-size=\"9.5\" font-weight=\"700\">Hamburgers 10→102</text>\n    </svg>",
  "energyExportsChart": "<svg viewBox=\"0 0 340 112\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ Xuất khẩu năng lượng theo năm Cambridge 14 Test 2\">\n      <line x1=\"34\" y1=\"14\" x2=\"34\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <line x1=\"34\" y1=\"90\" x2=\"322\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <text x=\"28\" y=\"22\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">80</text>\n      <text x=\"28\" y=\"56\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">40</text>\n      <text x=\"28\" y=\"90\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">0</text>\n      <text x=\"54\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2005</text>\n      <text x=\"140\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2010</text>\n      <text x=\"226\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2015</text>\n      <text x=\"306\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2020</text>\n      <path d=\"M54 58 L140 44 L226 30 L306 20\" stroke=\"#C83E37\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <text x=\"192\" y=\"22\" fill=\"#C83E37\" font-size=\"9.5\" font-weight=\"700\">Khí tự nhiên 35→74</text>\n      <path d=\"M54 34 L140 38 L226 48 L306 58\" stroke=\"#1E3A5F\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <text x=\"58\" y=\"28\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">Dầu mỏ 62→36</text>\n      <path d=\"M54 78 L140 74 L226 68 L306 52\" stroke=\"#64748B\" stroke-width=\"2\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/>\n      <text x=\"170\" y=\"82\" fill=\"#64748B\" font-size=\"9.5\">Năng lượng sạch 14→42</text>\n    </svg>",
  "staticLand": "<svg viewBox=\"0 0 340 100\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ tĩnh Thoái hóa đất nông nghiệp Cambridge 8\">\n      <text x=\"12\" y=\"14\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">NGUYÊN NHÂN THOÁI HÓA ĐẤT (1 MỐC · SO SÁNH THỨ HẠNG)</text>\n      <text x=\"12\" y=\"34\" fill=\"#0F172A\" font-size=\"10\" font-weight=\"700\">Over-grazing</text>\n      <rect x=\"116\" y=\"23\" width=\"175\" height=\"14\" rx=\"3\" fill=\"#C83E37\"/>\n      <text x=\"298\" y=\"34\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">35%</text>\n      <text x=\"12\" y=\"54\" fill=\"#0F172A\" font-size=\"10\">Tree clearance</text>\n      <rect x=\"116\" y=\"43\" width=\"150\" height=\"14\" rx=\"3\" fill=\"#1E3A5F\"/>\n      <text x=\"273\" y=\"54\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">30%</text>\n      <text x=\"12\" y=\"74\" fill=\"#0F172A\" font-size=\"10\">Over-cultivation</text>\n      <rect x=\"116\" y=\"63\" width=\"140\" height=\"14\" rx=\"3\" fill=\"#1E3A5F\" opacity=\"0.72\"/>\n      <text x=\"263\" y=\"74\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">28%</text>\n      <text x=\"12\" y=\"94\" fill=\"#64748B\" font-size=\"10\">Other reasons</text>\n      <rect x=\"116\" y=\"83\" width=\"35\" height=\"14\" rx=\"3\" fill=\"#94A3B8\"/>\n      <text x=\"158\" y=\"94\" fill=\"#64748B\" font-size=\"10\" font-weight=\"700\">7%</text>\n    </svg>",
  "spending1968_2018": "<svg viewBox=\"0 0 340 114\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ Chi tiêu hộ gia đình năm 1968 và năm 2018\">\n      <text x=\"12\" y=\"14\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">CHI TIÊU HỘ GIA ĐÌNH: 1968 (Xanh) vs 2018 (Đỏ)</text>\n      <text x=\"12\" y=\"35\" fill=\"#0F172A\" font-size=\"10\" font-weight=\"700\">Thực phẩm</text>\n      <rect x=\"92\" y=\"24\" width=\"165\" height=\"8\" rx=\"2\" fill=\"#1E3A5F\"/><text x=\"262\" y=\"32\" fill=\"#1E3A5F\" font-size=\"9\">33%</text>\n      <rect x=\"92\" y=\"34\" width=\"90\" height=\"8\" rx=\"2\" fill=\"#C83E37\"/><text x=\"187\" y=\"42\" fill=\"#C83E37\" font-size=\"9\" font-weight=\"700\">18%</text>\n      <text x=\"12\" y=\"61\" fill=\"#0F172A\" font-size=\"10\" font-weight=\"700\">Giải trí</text>\n      <rect x=\"92\" y=\"50\" width=\"40\" height=\"8\" rx=\"2\" fill=\"#1E3A5F\"/><text x=\"137\" y=\"58\" fill=\"#1E3A5F\" font-size=\"9\">8%</text>\n      <rect x=\"92\" y=\"60\" width=\"125\" height=\"8\" rx=\"2\" fill=\"#C83E37\"/><text x=\"222\" y=\"68\" fill=\"#C83E37\" font-size=\"9\" font-weight=\"700\">25%</text>\n      <text x=\"12\" y=\"87\" fill=\"#0F172A\" font-size=\"10\" font-weight=\"700\">Nhà ở</text>\n      <rect x=\"92\" y=\"76\" width=\"50\" height=\"8\" rx=\"2\" fill=\"#1E3A5F\"/><text x=\"147\" y=\"84\" fill=\"#1E3A5F\" font-size=\"9\">10%</text>\n      <rect x=\"92\" y=\"86\" width=\"100\" height=\"8\" rx=\"2\" fill=\"#C83E37\"/><text x=\"197\" y=\"94\" fill=\"#C83E37\" font-size=\"9\" font-weight=\"700\">20%</text>\n      <text x=\"12\" y=\"109\" fill=\"#64748B\" font-size=\"9.5\">Đồ gia dụng: giữ nguyên 7% ở cả hai năm</text>\n    </svg>",
  "mapsSplit": "<svg viewBox=\"0 0 340 106\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ phân biệt in the north và to the east of\">\n      <rect x=\"14\" y=\"12\" width=\"198\" height=\"82\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <line x1=\"14\" y1=\"53\" x2=\"212\" y2=\"53\" stroke=\"#C83E37\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n      <text x=\"113\" y=\"31\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NỬA BẮC: in the north of</text>\n      <text x=\"113\" y=\"45\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Nằm bên trong ranh giới khu vực</text>\n      <text x=\"113\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">NỬA NAM: in the south of</text>\n      <text x=\"113\" y=\"86\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Mô tả gọn từng nửa theo thứ tự</text>\n      <rect x=\"226\" y=\"24\" width=\"100\" height=\"58\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"276\" y=\"48\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">to the east of</text>\n      <text x=\"276\" y=\"64\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Tách rời bên ngoài</text>\n    </svg>",
  "processFlow": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ ghép bước quy trình bằng Once và after which\">\n      <rect x=\"10\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"58\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">1. Sơ chế</text>\n      <text x=\"58\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">are sorted</text>\n      <path d=\"M108 45 L120 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"122\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"40\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">Once + hoàn tất</text>\n      <text x=\"170\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">after which + bước sau</text>\n      <path d=\"M220 45 L232 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"234\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"282\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">2. Thành phẩm</text>\n      <text x=\"282\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">is packaged</text>\n    </svg>",
  "peeChain": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn mắt xích triển khai đoạn thân bài Luận điểm, Giải thích, Ví dụ và Hệ quả\">\n      <rect x=\"8\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"45\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">1. Luận điểm</text>\n      <text x=\"45\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Ý chính đoạn</text>\n      <rect x=\"92\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"129\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">2. Giải thích</text>\n      <text x=\"129\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Vì sao đúng</text>\n      <rect x=\"176\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"213\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">3. Ví dụ</text>\n      <text x=\"213\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Minh họa thật</text>\n      <rect x=\"260\" y=\"16\" width=\"72\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"296\" y=\"38\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">4. Hệ quả</text>\n      <text x=\"296\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Kết quả cuối</text>\n    </svg>",
  "outweighBars": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Tỷ lệ độ sâu giữa Thân bài 1 và Thân bài 2 dạng So sánh lợi hại\">\n      <rect x=\"14\" y=\"14\" width=\"136\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"22\" y=\"30\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">Thân bài 1: Mặt yếu (~80 từ)</text>\n      <text x=\"160\" y=\"30\" fill=\"#64748B\" font-size=\"10\">Thừa nhận 1 hạn chế</text>\n      <rect x=\"14\" y=\"48\" width=\"218\" height=\"26\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.8\"/>\n      <text x=\"22\" y=\"65\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">Thân bài 2: Mặt mạnh (~115 từ)</text>\n      <text x=\"240\" y=\"65\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">Áp đảo rõ</text>\n    </svg>",
  "tfngLogic": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"So sánh Đúng, Sai và Không có thông tin\">\n      <rect x=\"10\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"60\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">ĐÚNG (TRUE)</text>\n      <text x=\"60\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Khớp ý qua cách</text>\n      <text x=\"60\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">diễn đạt tương đương</text>\n      <rect x=\"120\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">SAI (FALSE)</text>\n      <text x=\"170\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Có dẫn chứng</text>\n      <text x=\"170\" y=\"66\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">ngược trực tiếp</text>\n      <rect x=\"230\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"280\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">KHÔNG ĐỀ CẬP</text>\n      <text x=\"280\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Bài không đủ dữ kiện</text>\n      <text x=\"280\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">để bác hay nhận</text>\n    </svg>",
  "narrativeArc": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn chặng kể chuyện Nói Phần 2 trên lớp\">\n      <path d=\"M24 70 C80 68, 130 52, 196 22 C236 22, 274 48, 316 58\" stroke=\"#C83E37\" stroke-width=\"2.5\" fill=\"none\"/>\n      <circle cx=\"28\" cy=\"70\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"48\" y=\"86\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">1. Bối cảnh</text>\n      <circle cx=\"116\" cy=\"54\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"122\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">2. Câu chuyện</text>\n      <circle cx=\"196\" cy=\"22\" r=\"4.5\" fill=\"#C83E37\"/>\n      <text x=\"196\" y=\"13\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">3. Cảm xúc</text>\n      <circle cx=\"312\" cy=\"57\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"286\" y=\"78\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">4. Ý nghĩa</text>\n    </svg>"
};

  const DECKS = [
  {
    "num": 1,
    "id": "g-tenses",
    "alias": "grammar-chart-tenses",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Chọn thì & Động từ trạng thái",
    "title": "Bài 1. Chọn đúng thì và động từ trạng thái",
    "sub": "Chọn đúng thì cho biểu đồ quá khứ, tương lai và tránh thêm -ing vào động từ trạng thái.",
    "step1": {
      "headline": "Quy luật rút ra: bạn cần chia thì khớp đúng mốc thời gian biểu đồ và tách biệt động từ hành động với động từ trạng thái .",
      "example": "The chart **illustrates** coffee sales from 2000 to 2020. Sales **fell** in 2010, yet many adults still **prefer** fresh coffee today.",
      "points": [
        "Mở bài Task 1 luôn dùng Hiện tại đơn (illustrates, compares); mốc đã khép lại dùng Quá khứ đơn (hoặc Quá khứ hoàn thành với By + năm).",
        "Động từ chỉ cảm xúc, suy nghĩ, sở hữu (know, believe, belong, prefer) mô tả trạng thái nên không chia tiếp diễn (-ing)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ chọn thì theo mốc thời gian\">\n      <line x1=\"16\" y1=\"47\" x2=\"324\" y2=\"47\" stroke=\"#CBD5E1\" stroke-width=\"2\"/>\n      <rect x=\"12\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"61\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">ĐÃ QUA (1981–07)</text>\n      <text x=\"61\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Quá khứ đơn / Hoàn thành</text>\n      <text x=\"61\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">fell / had fallen</text>\n      <rect x=\"121\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">MỞ BÀI / TRẠNG THÁI</text>\n      <text x=\"170\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Hiện tại đơn</text>\n      <text x=\"170\" y=\"70\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">illustrates / know</text>\n      <rect x=\"230\" y=\"14\" width=\"98\" height=\"66\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"279\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">TƯƠNG LAI (2035)</text>\n      <text x=\"279\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Cấu trúc dự báo</text>\n      <text x=\"279\" y=\"70\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">is projected to</text>\n    </svg>",
      "rows": [
        [
          "Quá khứ & By + năm",
          "Quá khứ đơn / had + phân từ hai",
          "In 1981 butter stood at 140g; by 2007 it had fallen to 50g."
        ],
        [
          "Động từ trạng thái",
          "like, know, believe, belong, own",
          "Online platforms belong to global firms (không viết are belonging)."
        ],
        [
          "Trường hợp đặc biệt: think",
          "think = quan điểm (đơn) · thinking = đang suy nghĩ",
          "I think online study is flexible. / I am thinking about taking a course."
        ]
      ],
      "note": "Hai động từ rise và fall diễn tả sự tự thay đổi của số liệu nên luôn chia chủ động (rose, fell), không thêm was hay were phía trước."
    },
    "step3": {
      "wrong": "Currently, online learners are knowing this benefit, and in 1986 butter sales were fell sharply.",
      "right": "Currently, online learners know this benefit, and after 1986 butter sales fell sharply.",
      "why": "Know là động từ trạng thái nên chia hiện tại đơn dù có chữ currently; còn fall luôn chia chủ động (fell)."
    },
    "step4": {
      "b50": "The chart showed spreads from 1981 to 2007. In 2007 butter goes down to 50g. Many students are preferring online study now.",
      "b65": "The chart **illustrates** spread consumption from 1981 to 2007. By 2007, butter **had fallen** to 50g. Meanwhile, many learners **prefer** online courses today.",
      "why": "Hai kỹ thuật đã dùng: chia illustrates ở hiện tại đơn kèm had fallen sau mốc By 2007, đồng thời đổi động từ trạng thái are preferring về prefer."
    },
    "step5": {
      "q": "Câu nào chia đúng cả thì theo mốc thời gian lẫn động từ trạng thái?",
      "opts": [
        "The graph showed spread sales from 1981 to 2007, and currently many families are preferring low-fat spreads.",
        "The graph illustrates spread sales from 1981 to 2007, and by 2007 butter had fallen to roughly 50 grams.",
        "The graph illustrates spread sales from 1981 to 2007, and in 2007 butter was fell to roughly 50 grams."
      ],
      "ans": 1,
      "errCode": "W-T",
      "okWhy": "Chính xác: mở bài dùng hiện tại đơn illustrates và mốc hoàn tất By 2007 dùng quá khứ hoàn thành had fallen.",
      "errWhy": "Prefer là động từ trạng thái không chia tiếp diễn, mở bài cần hiện tại đơn và động từ fall không dùng bị động.",
      "errLabel": "Lỗi chọn thì động từ"
    },
    "step6": {
      "prompt": "Điền dạng động từ đúng cho mốc hoàn tất năm 2007 trong biểu đồ Tiêu thụ bơ:",
      "template": "By 2007, butter consumption ______ significantly to approximately 50 grams per week.",
      "choices": [
        "had fallen",
        "was fallen",
        "is falling"
      ],
      "ans": 0,
      "okWhy": "Mốc By + năm trong quá khứ (By 2007) đi với quá khứ hoàn thành chủ động had fallen.",
      "errWhy": "Động từ fall không chia bị động và mốc năm 2007 đã khép lại nên dùng quá khứ hoàn thành had fallen.",
      "practice": {
        "tab": "writing",
        "id": "wt1-dynamic",
        "label": "Tầng 3: Viết đề Tiêu thụ bơ 1981–2007"
      }
    }
  },
  {
    "num": 2,
    "id": "g4",
    "alias": "grammar-comparison",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "So sánh số liệu & Tỷ lệ",
    "title": "Bài 2. So sánh số liệu cân xứng và phân số",
    "sub": "Gộp hai số liệu bằng tỷ lệ gấp bội, phân số và đại từ thay thế that of.",
    "step1": {
      "headline": "Đề Viết Phần 1 luôn yêu cầu so sánh đối tượng. Dùng phân số và tỷ lệ gấp bội như trong bài mẫu Spreads và Chi tiêu 1968–2018 giúp số liệu có sức nặng hơn.",
      "example": "In 1981, margarine stood at 90 grams, **roughly two-thirds of** the amount of butter, while leisure in 2018 was **over three times** its 1968 figure.",
      "points": [
        "Đặt hai số liệu cạnh nhau bằng tỷ lệ quen thuộc: roughly two-thirds (khoảng hai phần ba), almost twice (gần gấp đôi), more than three times.",
        "Hai vế so sánh phải cùng loại: dùng that of (số ít) hoặc those of (số nhiều) để thay thế danh từ đã nêu trước."
      ]
    },
    "step2": {
      "rows": [
        [
          "Phân số & Gấp bội",
          "two-thirds of · twice / three times as high as",
          "Housing in 2018 (20%) was twice as high as that in 1968 (10%)."
        ],
        [
          "Đối chiếu nhanh",
          "at X, compared with Y for B",
          "Food stood at 33% in 1968, compared with just 18% in 2018."
        ],
        [
          "Giữ nguyên mức",
          "remained unchanged at X in both years",
          "Household goods remained unchanged at 7% in both years."
        ]
      ],
      "note": "Dùng that of thay cho danh từ số ít (the figure, the rate) và those of thay cho danh từ số nhiều (the figures) để câu so sánh cân xứng."
    },
    "step3": {
      "wrong": "The spending on leisure in 2018 was more triple than 1968, and food was higher than clothing.",
      "right": "The proportion spent on leisure in 2018 was over three times higher than that in 1968, whereas food stood at 18%.",
      "why": "Tiếng Anh không dùng more triple than; hãy dùng three times higher than kèm đại từ that thay cho the proportion."
    },
    "step4": {
      "b50": "In 1981 butter was 140g and margarine was 90g. In 2018 housing was 20% and in 1968 it was 10%.",
      "b65": "In 1981, margarine stood at 90g, **roughly two-thirds of the figure** for butter, **whereas** housing in 2018 **was twice as high as that** in 1968.",
      "why": "Hai kỹ thuật đã dùng: quy đổi 90g so với 140g thành phân số roughly two-thirds và nối tỷ lệ gấp đôi bằng cấu trúc twice as high as that."
    },
    "step5": {
      "q": "Năm 1968 chi cho nhà ở là 10%, năm 2018 là 20%. Câu nào so sánh đúng ngữ pháp và cân xứng về nghĩa?",
      "opts": [
        "The share of income spent on housing in 2018 was twice as high as that in 1968.",
        "The share of income spent on housing in 2018 was more double than 1968.",
        "The share of income spent on housing in 2018 was higher than 1968."
      ],
      "ans": 0,
      "errCode": "W-CC",
      "okWhy": "Chính xác: dùng mẫu gấp đôi chuẩn twice as high as và đại từ that để so tỷ lệ với tỷ lệ.",
      "errWhy": "Không dùng more double than, và nếu thiếu that in thì câu đang so tỷ lệ chi tiêu với cả năm 1968.",
      "errLabel": "Lỗi mạch lạc và liên kết câu"
    },
    "step6": {
      "prompt": "Điền cụm thay thế cân xứng để so sánh chi tiêu nhà ở năm 2018 với năm 1968:",
      "template": "The share of income spent on housing in 2018 was twice as high as ______ in 1968.",
      "choices": [
        "that",
        "those",
        "it"
      ],
      "ans": 0,
      "okWhy": "The share là danh từ số ít nên dùng đại từ that để hai vế cùng so tỷ lệ với nhau.",
      "errWhy": "The share là số ít nên không dùng those, và tiếng Anh dùng that trước cụm giới từ in 1968.",
      "practice": {
        "tab": "writing",
        "id": "wt1-static",
        "label": "Tầng 3: Viết đề Chi tiêu 1968 và 2018"
      }
    }
  },
  {
    "num": 3,
    "id": "g-superlatives",
    "alias": "grammar-superlatives",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "So sánh nhất & Tỷ trọng",
    "title": "Bài 3. So sánh nhất và từ vựng tỷ trọng biểu đồ tròn",
    "sub": "Chỉ ra nguyên nhân dẫn đầu và nhóm nhỏ nhất mà không lặp từ percentage.",
    "step1": {
      "headline": "Trong biểu đồ tròn như bài Thoái hóa đất nông nghiệp (Cam 8), bạn cần chỉ ngay hạng mục lớn nhất và nhỏ nhất với bộ từ tỷ trọng tự nhiên.",
      "example": "Over-grazing **accounted for the largest share** of land degradation at 35%, whereas other reasons **made up the smallest proportion** at 7%.",
      "points": [
        "Hạng mục cao nhất hoặc thấp nhất là duy nhất trong biểu đồ nên luôn có mạo từ the trước so sánh nhất (the largest, the lowest).",
        "Xoay vòng bốn danh từ tỷ trọng chuẩn: share, proportion, figure và percentage đi kèm động từ chủ động account for, make up, represent."
      ]
    },
    "step2": {
      "rows": [
        [
          "Dẫn đầu tuyệt đối",
          "by far the largest share / the primary cause",
          "Over-grazing was the primary cause of degraded land, at 35%."
        ],
        [
          "Nhóm theo sát",
          "followed closely by / the second largest",
          "Tree clearance ranked second at 30%, followed closely by over-cultivation at 28%."
        ],
        [
          "Nhóm nhỏ nhất",
          "the smallest proportion / the lowest figure",
          "Other factors represented the smallest proportion, at only 7%."
        ]
      ],
      "note": "Account for, make up và represent mang nghĩa chiếm bao nhiêu phần trăm nên luôn chia chủ động, không thêm was hay is phía trước."
    },
    "step3": {
      "wrong": "Over-grazing was accounted for highest percentage of land loss, at 35%.",
      "right": "Over-grazing accounted for the highest proportion of land loss, at 35%.",
      "why": "Bỏ was trước accounted for để giữ dạng chủ động, đồng thời thêm mạo từ the trước so sánh nhất highest."
    },
    "step4": {
      "b50": "Over-grazing had the biggest percentage at 35%. Other reasons had the smallest percentage at 7%.",
      "b65": "Over-grazing **accounted for the largest share** at 35%, while other causes **represented the smallest proportion** at just 7%.",
      "why": "Hai kỹ thuật đã dùng: thay had the biggest percentage bằng accounted for the largest share và nối hai cực trị trong một câu bằng while."
    },
    "step5": {
      "q": "Chọn câu mô tả chính xác hạng mục nhỏ nhất (7%) trong biểu đồ tròn Thoái hóa đất:",
      "opts": [
        "Other reasons was made up the lowest share of land loss, at 7%.",
        "Other reasons accounted for lowest proportion of land loss, at 7%.",
        "Other reasons accounted for the smallest proportion of land loss, at 7%."
      ],
      "ans": 2,
      "errCode": "W-AR",
      "okWhy": "Chính xác: dùng động từ chủ động accounted for cùng đầy đủ mạo từ the trước so sánh nhất smallest.",
      "errWhy": "Cần giữ account for hoặc make up ở dạng chủ động và luôn đặt mạo từ the trước so sánh nhất.",
      "errLabel": "Lỗi mạo từ và số nhiều"
    },
    "step6": {
      "prompt": "Điền cụm động từ chủ động đúng để nêu tỷ trọng dẫn đầu trong biểu đồ Thoái hóa đất:",
      "template": "Over-grazing ______ the largest share of degraded agricultural land, at 35%.",
      "choices": [
        "was accounted for",
        "accounted",
        "accounted for"
      ],
      "ans": 2,
      "okWhy": "Account for mang nghĩa chiếm bao nhiêu phần trăm nên chia chủ động accounted for và luôn giữ giới từ for.",
      "errWhy": "Cần giữ động từ chủ động và đầy đủ giới từ for (accounted for).",
      "practice": {
        "tab": "writing",
        "id": "wt1-static",
        "label": "Tầng 3: Viết đề Thoái hóa đất nông nghiệp"
      }
    }
  },
  {
    "num": 4,
    "id": "g1",
    "alias": "grammar-passive-maps",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Câu bị động trong Bản đồ",
    "title": "Bài 4. Câu bị động cho biểu đồ Bản đồ",
    "sub": "Phân biệt công trình bị xây phá với các động từ luôn chia chủ động.",
    "step1": {
      "headline": "Trong bài Bản đồ (Maps), nhà cửa và đường sá do con người xây dựng hoặc phá bỏ, nên đa số động từ biến đổi phải chia ở dạng bị động.",
      "example": "Between 2000 and 2020, the old factory **was demolished** and replaced by a park, while the main road **remained unchanged**.",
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
      "errWhy": "Đất đai cần chia bị động (was converted), trong khi remain và disappear luôn chia ở dạng chủ động.",
      "errLabel": "Lỗi chọn thì động từ"
    },
    "step6": {
      "prompt": "Điền dạng động từ đúng cho hai công trình trong bài mô tả Bản đồ quá khứ:",
      "template": "The old warehouse was demolished, whereas the central park ______ unchanged.",
      "choices": [
        "was remained",
        "remained",
        "is remained"
      ],
      "ans": 1,
      "okWhy": "Động từ remain tự diễn tả trạng thái giữ nguyên nên luôn chia ở dạng chủ động remained.",
      "errWhy": "Không thêm was hoặc is trước remain vì đây là động từ chỉ trạng thái.",
      "practice": {
        "tab": "writing",
        "id": "wt1-maps",
        "label": "Tầng 3: Viết đề Bản đồ thay đổi"
      }
    }
  },
  {
    "num": 5,
    "id": "g-passive-proc",
    "alias": "grammar-passive-present",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Bị động & Chủ động Quy trình",
    "title": "Bài 5. Phân biệt quy trình nhân tạo và tự nhiên",
    "sub": "Biết khi nào chia bị động sản xuất và khi nào chia chủ động tự nhiên.",
    "step1": {
      "headline": "Quy trình diễn ra lặp đi lặp lại theo quy luật nên luôn dùng Hiện tại đơn. Điểm quyết định độ chính xác là phân biệt ai thực hiện hành động.",
      "example": "In recycling, glass bottles **are sorted** by colour, whereas in nature, adult salmon **swim** upstream to lay eggs.",
      "points": [
        "Quy trình sản xuất (tái chế, làm gạch, pha trà): vật liệu chịu tác động từ máy móc hoặc công nhân nên dùng Hiện tại đơn bị động (is/are + động từ phân từ hai).",
        "Vòng đời tự nhiên (cá hồi, ếch, chu trình nước): sinh vật hoặc nước tự vận động nên dùng Hiện tại đơn chủ động (grows, evaporates)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Sản xuất nhân tạo",
          "is / are + động từ phân từ hai (phân từ hai)",
          "The clay is shaped into bricks and baked in a kiln."
        ],
        [
          "Sinh học / Tự nhiên",
          "động từ nguyên mẫu hoặc thêm -s/-es (chủ động)",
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
      "why": "Hai kỹ thuật đã dùng: bỏ chủ ngữ workers/machines không cần thiết để chuyển sang bị động và gộp hai bước đầu bằng After being + phân từ hai."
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
      "errWhy": "Sữa không tự tiệt trùng (cần bị động is pasteurised), còn cá hồi tự phát triển theo tự nhiên (dùng chủ động grow).",
      "errLabel": "Lỗi chọn thì động từ"
    },
    "step6": {
      "prompt": "Điền dạng động từ đúng cho một bước sản xuất công nghiệp (chịu tác động máy móc):",
      "template": "Once collected from homes, the glass bottles ______ by colour in a recycling plant.",
      "choices": [
        "sort",
        "are sorted",
        "is sorted"
      ],
      "ans": 1,
      "okWhy": "Chai thủy tinh (số nhiều) chịu tác động từ công nhân và máy móc nên chia bị động số nhiều are sorted.",
      "errWhy": "Bottles là số nhiều và không tự phân loại nên phải chia hiện tại đơn bị động are sorted.",
      "practice": {
        "tab": "writing",
        "id": "wt1-process",
        "label": "Tầng 3: Viết đề Quy trình sản xuất"
      }
    }
  },
  {
    "num": 6,
    "id": "g-sequencers",
    "alias": "grammar-sequencers",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Từ nối các bước Quy trình",
    "title": "Bài 6. Ghép hai bước liên tiếp bằng Once và after which",
    "sub": "Thoát kiểu kể rời rạc First, Then, Next để câu liền mạch hơn.",
    "step1": {
      "headline": "Nếu 8 câu liên tiếp đều mở đầu bằng First, Then, Next, mức độ mạch lạc và liên kết câu và độ đa dạng ngữ pháp sẽ khó vượt mức mục tiêu.",
      "example": "**Once the bottles have been washed**, they are crushed into small pieces, **after which** the glass is melted.",
      "points": [
        "Cấu trúc Once + chủ ngữ + has/have been + phân từ hai nhấn mạnh bước trước đã hoàn tất xong rồi bước sau mới bắt đầu.",
        "Cụm dấu phẩy + after which nối thẳng hai bước thành một câu ghép gọn gàng mà không mắc lỗi nối phẩy sai ngữ pháp."
      ]
    },
    "step2": {
      "rows": [
        [
          "Xong bước 1 mới qua bước 2",
          "Once + chủ ngữ + has/have been + phân từ hai, Chủ ngữ + is/are + phân từ hai",
          "Once the clay has been dug up, it is filtered."
        ],
        [
          "Nối đuôi liền mạch",
          "Mệnh đề 1, after which + mệnh đề 2",
          "The bricks are heated, after which they are cooled."
        ],
        [
          "Nối trước bước kế tiếp",
          "before + being + phân từ hai",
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
      "why": "Hai kỹ thuật đã dùng: gộp hai câu đầu bằng Once + have been + phân từ hai và nối câu thứ ba bằng cụm dấu phẩy + after which."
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
      "errWhy": "Lỗi ở đây nằm ở cách nối hai mệnh đề hoàn chỉnh sau dấu phẩy bằng cụm trạng từ after that.",
      "errLabel": "Lỗi nối câu và dấu câu"
    },
    "step6": {
      "prompt": "Điền từ nối đúng để ghép hai bước quy trình sau dấu phẩy mà không sai ngữ pháp:",
      "template": "The clay bricks are baked in a kiln, ______ they are left to cool for two days.",
      "choices": [
        "after that",
        "then",
        "after which"
      ],
      "ans": 2,
      "okWhy": "Cụm dấu phẩy kết hợp after which đóng vai trò cầu nối ngữ pháp liền mạch giữa hai mệnh đề.",
      "errWhy": "After that và then không được nối trực tiếp hai câu hoàn chỉnh chỉ bằng một dấu phẩy.",
      "practice": {
        "tab": "writing",
        "id": "wt1-process",
        "label": "Tầng 3: Viết đề Quy trình sản xuất"
      }
    }
  },
  {
    "num": 7,
    "id": "g-future",
    "alias": "grammar-future-projections",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Cấu trúc Dự báo tương lai",
    "title": "Bài 7. Viết số liệu dự báo khách quan",
    "sub": "Dùng cấu trúc dự báo học thuật thay cho will lặp lại.",
    "step1": {
      "headline": "Con số năm 2040 trên biểu đồ chỉ là ước tính của chuyên gia chứ chưa chắc chắn xảy ra, nên dùng văn phong dự báo khách quan sẽ tự nhiên hơn will.",
      "example": "Electric car ownership **is expected to double** by 2040, while petrol sales **are forecast to decline** gradually.",
      "points": [
        "Xoay vòng bốn động từ dự báo ở dạng bị động: is projected to, is expected to, is predicted to và is forecast to.",
        "Chú ý chia động từ to be theo chủ ngữ số ít hay số nhiều, và giữ nguyên mẫu động từ theo sau chữ to."
      ]
    },
    "step2": {
      "rows": [
        [
          "Mẫu bị động chuẩn",
          "Chủ ngữ + is/are projected to + động từ nguyên mẫu nguyên mẫu",
          "Urban populations are projected to grow by 15%."
        ],
        [
          "Mẫu chủ ngữ giả",
          "It is estimated that + chủ ngữ + will + động từ nguyên mẫu",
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
      "why": "Sau is projected phải dùng to + động từ nguyên mẫu nguyên mẫu (to reach), và cấu trúc bị động dự báo dùng trợ động từ is chứ không dùng will đứng trước predicted."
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
      "errWhy": "Cấu trúc dự báo chuẩn là Chủ ngữ + is/are + projected/expected/predicted + to + động từ nguyên mẫu nguyên mẫu.",
      "errLabel": "Lỗi chọn thì động từ"
    },
    "step6": {
      "prompt": "Điền cấu trúc dự báo khách quan cho số liệu năm 2040:",
      "template": "By 2040, renewable energy ______ to supply more than half of the country’s power.",
      "choices": [
        "is projected",
        "will projected",
        "projects"
      ],
      "ans": 0,
      "okWhy": "Mẫu dự báo khách quan cho chủ ngữ số ít là is projected đi cùng to và động từ nguyên mẫu.",
      "errWhy": "Cấu trúc bị động dự báo dùng động từ to be (is projected to), không ghép will đứng trước projected.",
      "practice": {
        "tab": "writing",
        "id": "wt1-future",
        "label": "Tầng 3: Viết đề Dự báo tương lai"
      }
    }
  },
  {
    "num": 8,
    "id": "g3",
    "alias": "grammar-relative-clauses",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Mệnh đề quan hệ nối câu",
    "title": "Bài 8. Mệnh đề quan hệ xác định và không xác định",
    "sub": "Phân biệt Defining vs Non-defining, dùng đúng whose và where theo ví dụ Online Education.",
    "step1": {
      "headline": "Theo bài học trên lớp, mệnh đề quan hệ giúp bạn nối thông tin nền và hệ quả ngay trong câu mà không bị tách vụn thành nhiều câu ngắn.",
      "example": "Online courses, **which are often cheaper** than traditional programs, help students **eliminate commuting costs**.",
      "points": [
        "Mệnh đề xác định (không dấu phẩy) làm rõ đối tượng nào và có thể dùng who, which hoặc that (Students who study consistently improve faster).",
        "Mệnh đề bổ sung thông tin phụ (có hai dấu phẩy) chỉ dùng who hoặc which, không thay bằng that; nếu nối hệ quả cả câu thì động từ sau which chia số ít."
      ]
    },
    "step2": {
      "rows": [
        [
          "Xác định (không phẩy)",
          "who / which / that",
          "Students who study consistently tend to improve faster."
        ],
        [
          "Bổ sung (có 2 dấu phẩy)",
          "which / who (không dùng that)",
          "Online courses, which are globally accessible, offer a flexible learning schedule."
        ],
        [
          "Sở hữu & Địa điểm",
          "whose + danh từ · where + chủ ngữ và động từ",
          "A learner whose motivation is high succeeds. / Universities where students access global resources."
        ]
      ],
      "note": "Kiểm tra nhanh chữ where: phía sau phải có đủ chủ ngữ và động từ (where students access...), còn nếu thiếu chủ ngữ thì dùng which."
    },
    "step3": {
      "wrong": "Online courses, that are very cost-effective, saves commuting costs for working adults.",
      "right": "Online courses, which are very cost-effective, save commuting costs for working adults.",
      "why": "Sau dấu phẩy của mệnh đề không xác định phải dùng which thay cho that, và chủ ngữ chính online courses số nhiều nên động từ chia save."
    },
    "step4": {
      "b50": "Online courses are often cheaper than traditional schools. They help students save travel money.",
      "b65": "Online courses, **which are a cost-effective alternative** to conventional schooling, help learners **eliminate commuting costs**.",
      "why": "Hai kỹ thuật đã dùng: gộp hai câu bằng mệnh đề bổ sung nằm giữa hai dấu phẩy (which are...) và nâng cụm từ vựng sang cost-effective alternative."
    },
    "step5": {
      "q": "Chọn câu viết đúng cả quy tắc dấu phẩy, đại từ quan hệ và hòa hợp chủ vị:",
      "opts": [
        "Online courses, that offer flexible schedules, appeals to busy workers.",
        "Online courses, which offer flexible schedules, appeal to busy workers.",
        "Online courses, which offer flexible schedules, appeals to busy workers."
      ],
      "ans": 1,
      "errCode": "W-SV",
      "okWhy": "Chính xác: dùng which trong cặp dấu phẩy và chia động từ appeal khớp với chủ ngữ số nhiều Online courses.",
      "errWhy": "Không dùng that sau dấu phẩy, và khi chủ ngữ chính là Online courses (số nhiều) thì động từ chính phải là appeal.",
      "errLabel": "Lỗi hòa hợp chủ ngữ và động từ"
    },
    "step6": {
      "prompt": "Điền đại từ quan hệ đúng sau dấu phẩy cho câu về Học trực tuyến:",
      "template": "Online courses, ______ are often more affordable than traditional classes, save commuting costs.",
      "choices": [
        "that",
        "which",
        "what"
      ],
      "ans": 1,
      "okWhy": "Trong mệnh đề bổ sung nằm giữa hai dấu phẩy, luôn dùng which cho sự vật chứ không dùng that.",
      "errWhy": "Không dùng that hoặc what ngay sau dấu phẩy trong mệnh đề quan hệ bổ sung thông tin phụ.",
      "practice": {
        "tab": "writing",
        "id": "wt2-outweigh",
        "label": "Tầng 3: Viết đề Học trực tuyến"
      }
    }
  },
  {
    "num": 9,
    "id": "g2",
    "alias": "grammar-concession",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Từ nối & Câu nhượng bộ",
    "title": "Bài 9. Ba nhóm từ nối và nhượng bộ Although / Despite",
    "sub": "Dùng đúng dấu câu cho 3 nhóm từ nối câu và giới từ nối theo ví dụ Nhà ở.",
    "step1": {
      "headline": "trong bài Nhà ở trên lớp, lỗi dấu câu phổ biến nhất là nhầm nhóm nối câu (However) với liên từ phụ thuộc (Although) và giới từ (Despite, Due to).",
      "example": "**Although** some people find apartments noisy **due to shared walls**, the convenience usually outweighs this drawback.",
      "points": [
        "Although và Whereas mở mệnh đề đầy đủ (chủ ngữ và động từ) và chỉ ngăn bằng dấu phẩy ở giữa, không thêm but.",
        "Despite, In spite of và Due to là giới từ nên đi cùng cụm danh từ hoặc V-ing (despite higher maintenance costs), còn However đứng sau dấu chấm hoặc chấm phẩy."
      ]
    },
    "step2": {
      "rows": [
        [
          "Liên từ phụ thuộc",
          "Although / Whereas / Because + chủ ngữ và động từ",
          "Although houses offer privacy, they require costly renovations."
        ],
        [
          "Giới từ (+ Cụm danh từ)",
          "Despite / In spite of / Due to + cụm danh từ",
          "Despite the higher cost of living, many prefer city apartments."
        ],
        [
          "Trạng từ nối câu",
          "; however, / ; therefore, / . In addition,",
          "Apartments have shared walls; however, they provide modern amenities."
        ]
      ],
      "note": "Thói quen dịch từng chữ tiếng Việt dễ khiến ta viết thừa chữ but sau Although hoặc đặt dấu phẩy ngay trước however để nối hai câu hoàn chỉnh."
    },
    "step3": {
      "wrong": "Although apartments have shared walls, but they offer low maintenance. Despite living costs are high, young workers choose flats.",
      "right": "Although apartments have shared walls, they offer low maintenance. Despite high living costs, young workers choose flats.",
      "why": "Bỏ chữ but sau Although, và rút mệnh đề living costs are high thành cụm danh từ high living costs sau giới từ Despite."
    },
    "step4": {
      "b50": "Apartments have smaller spaces. However, they are close to work and have good facilities.",
      "b65": "**Despite their limited space**, modern apartments **provide useful amenities** and allow residents to live close to their workplace.",
      "why": "Hai kỹ thuật đã dùng: nén câu đầu thành cụm danh từ sau giới từ Despite và nâng từ vựng good facilities thành useful amenities."
    },
    "step5": {
      "q": "Câu nào áp dụng chính xác quy tắc từ nối và giới từ cho chủ đề Nhà ở (bài trên lớp)?",
      "opts": [
        "Despite apartments have shared walls, they offer convenient facilities.",
        "Although apartments have shared walls, but they offer convenient facilities.",
        "Despite shared walls and noise, modern apartments offer convenient amenities."
      ],
      "ans": 2,
      "errCode": "W-SB",
      "okWhy": "Chính xác: sau giới từ Despite là cụm danh từ (shared walls and noise) và vế chính liền mạch không thừa từ nối.",
      "errWhy": "Although không đi kèm but, và sau giới từ Despite phải dùng cụm danh từ hoặc V-ing thay vì mệnh đề đầy đủ.",
      "errLabel": "Lỗi nối câu và dấu câu"
    },
    "step6": {
      "prompt": "Điền giới từ nối đúng trước cụm danh từ cho chủ đề Căn hộ chung cư:",
      "template": "______ the noise from shared walls, many young workers still prefer city apartments.",
      "choices": [
        "Although",
        "However",
        "Despite"
      ],
      "ans": 2,
      "okWhy": "Phía sau chỗ trống là một cụm danh từ (the noise from shared walls) nên dùng giới từ Despite.",
      "errWhy": "Although cần một mệnh đề có đủ chủ ngữ và động từ, còn However không mở đầu cụm danh từ.",
      "practice": {
        "tab": "writing",
        "id": "wt2-discussion",
        "label": "Tầng 3: Viết đề Chung cư hay Nhà riêng"
      }
    }
  },
  {
    "num": 10,
    "id": "g-hedging",
    "alias": "grammar-modal-hedging",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Văn phong trang trọng",
    "title": "Bài 10. Văn phong học thuật và giảm nhẹ Hedging",
    "sub": "Loại bỏ viết tắt, từ văn nói và thói quen vơ đũa cả nắm trong Viết Phần 2.",
    "step1": {
      "headline": "Theo chuẩn Core 2 Writing, những lỗi nhỏ như viết tắt (don't, it's), dùng từ suồng sã (kids, stuff) hay khẳng định cực đoan (everybody, always) làm giọng bài viết thiếu học thuật.",
      "example": "Imposing fines **tends to encourage** **many households** to sort their waste more consistently.",
      "points": [
        "Giữ văn phong trang trọng: viết đầy đủ do not / it is, đổi kids thành children, đổi you/our thành people/families/the government và tránh e.g. ... etc.",
        "Thay từ vơ đũa (everybody, always, never) bằng ngôn ngữ giảm nhẹ chừng mực (many people, tend to, can, may)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Tránh viết tắt & suồng sã",
          "don't, cuz, stuff, kids, get rid of, !",
          "Đổi sang: do not, because, issues, children, eliminate."
        ],
        [
          "Đổi đại từ trang trọng",
          "you / our: people / residents / families",
          "Families tend to recycle more when bins are nearby."
        ],
        [
          "Giảm nhẹ khách quan",
          "everybody / always: many people / tend to / may",
          "Financial penalties may motivate residents to follow rules."
        ]
      ],
      "note": "Không ghép e.g. với etc. trong cùng một cụm liệt kê; hãy dùng such as A and B để câu gọn gàng và đúng chuẩn học thuật."
    },
    "step3": {
      "wrong": "Everybody always throws away stuff cuz recycling isn't easy for you, e.g. glass, plastic, etc.!",
      "right": "Many residents fail to recycle household waste such as glass and plastic because sorting rules can be inconvenient.",
      "why": "Loại bỏ sạch viết tắt (isn't, cuz), từ văn nói (stuff, you), dấu chấm than, cụm e.g...etc. và đổi everybody always sang many residents."
    },
    "step4": {
      "b50": "If you don't fine people, nobody will ever recycle their stuff properly.",
      "b65": "Without clear financial penalties, **many households may fail** to **sort their waste** consistently.",
      "why": "Hai kỹ thuật đã dùng: đổi ngôi you và viết tắt don't sang cụm học thuật Without clear financial penalties, đồng thời thay nobody will ever bằng many households may fail."
    },
    "step5": {
      "q": "Câu nào tuân thủ đúng văn phong học thuật Core 2 và tránh khái quát hóa quá mức?",
      "opts": [
        "Financial fines tend to encourage many residents to recycle household waste more carefully.",
        "Fines always force everybody to get rid of trash stuff, e.g. bottles, cans, etc.!",
        "You shouldn't ignore recycling cuz kids need a clean planet for sure."
      ],
      "ans": 0,
      "errCode": "W-HD",
      "okWhy": "Chính xác: dùng ngôn ngữ giảm nhẹ (tend to, many residents) và giữ văn phong trang trọng, không viết tắt hay dùng từ suồng sã.",
      "errWhy": "Các từ always, everybody, stuff, cuz, shouldn't, kids và cụm e.g...etc. đều không phù hợp với bài luận học thuật IELTS.",
      "errLabel": "Lỗi văn phong trang trọng"
    },
    "step6": {
      "prompt": "Điền cụm ngôn ngữ giảm nhẹ khách quan thay cho cách nói vơ đũa cả nắm:",
      "template": "Financial penalties ______ encourage households to sort plastic and glass more carefully.",
      "choices": [
        "always force everyone to",
        "tend to",
        "for sure"
      ],
      "ans": 1,
      "okWhy": "Cụm tend to diễn đạt xu hướng khách quan và chừng mực trong văn viết trang trọng.",
      "errWhy": "Always force everyone quá cực đoan còn for sure là cách nói suồng sã không hợp văn viết học thuật.",
      "practice": {
        "tab": "writing",
        "id": "wt2-opinion",
        "label": "Tầng 3: Viết đề Phạt không tái chế rác"
      }
    }
  },
  {
    "num": 11,
    "id": "g5",
    "alias": "grammar-nominalization",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Cụm danh từ cô đọng",
    "title": "Bài 11. Danh từ hóa để câu văn gọn và học thuật hơn",
    "sub": "Biến mệnh đề dài dòng thành cụm danh từ súc tích cho Writing.",
    "step1": {
      "headline": "Văn nói thường lặp nhiều đại từ và động từ ngắn (because people buy more cars). Chuyển hành động sang cụm danh từ giúp câu viết súc tích hơn.",
      "example": "**The rapid expansion** of private car ownership has placed heavy pressure on city roads.",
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
          "prices rose sharply đổi thành a sharp rise in prices"
        ],
        [
          "Mệnh đề nguyên nhân",
          "Due to + Cụm danh từ",
          "Because cities grew fast đổi thành Due to rapid urban growth"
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
      "errWhy": "Sau Due to cần một cụm danh từ, và đứng trước danh từ fall phải là tính từ steady chứ không dùng trạng từ steadily.",
      "errLabel": "Lỗi từ loại và giới từ"
    },
    "step6": {
      "prompt": "Điền cụm danh từ chuẩn sau giới từ nguyên nhân Due to:",
      "template": "Due to ______, many families struggle to find affordable housing in major cities.",
      "choices": [
        "cities grow fast",
        "rapidly urban grow",
        "rapid urban growth"
      ],
      "ans": 2,
      "okWhy": "Sau giới từ Due to cần một cụm danh từ gọn gàng gồm tính từ và danh từ (rapid urban growth).",
      "errWhy": "Không đặt cả mệnh đề có động từ chia thì (cities grow) hay trạng từ (rapidly) đứng trực tiếp làm cụm danh từ sau Due to.",
      "practice": {
        "tab": "writing",
        "id": "wt2-discussion",
        "label": "Tầng 3: Viết đề Chung cư cao tầng"
      }
    }
  },
  {
    "num": 12,
    "id": "g-usedto",
    "alias": "grammar-used-to-would",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Thói quen cũ & Hiện tại",
    "title": "Bài 12. Grammar Clinic: used to, be used to, would và since",
    "sub": "Sửa 4 lỗi thì hay gặp nhất trong Nói Phần 1 khi so sánh quá khứ với hiện tại.",
    "step1": {
      "headline": "Theo mục Grammar Clinic của Core 2 Speaking, bốn cấu trúc used to, be used to, would và since + quá khứ đơn rất dễ bị nhầm khi kể chuyện thay đổi thói quen.",
      "example": "Back in high school, I **used to hang out** with my friends daily. **Since I started working**, we **have drifted apart** a little.",
      "points": [
        "used to + động từ nguyên mẫu kể thói quen hoặc trạng thái đã dừng trong quá khứ; còn be / get used to + động từ nguyên mẫu-ing diễn tả việc đã quen ở hiện tại.",
        "would chỉ kể hành động lặp lại (would meet up), không dùng cho trạng thái (know, live); còn sau since + quá khứ đơn, vế chính chia Hiện tại hoàn thành."
      ]
    },
    "step2": {
      "rows": [
        [
          "Quá khứ đã chấm dứt",
          "used to + động từ nguyên mẫu (hành động & trạng thái)",
          "I used to know all my neighbours when I was a kid."
        ],
        [
          "Đã quen hiện tại",
          "be / get used to + động từ nguyên mẫu-ing / danh từ",
          "Now I am used to working long office hours."
        ],
        [
          "Mốc thay đổi (since)",
          "Since + Quá khứ đơn, Hiện tại hoàn thành",
          "Since I moved to the city, I have made new friends."
        ]
      ],
      "note": "Dùng used to cho quá khứ đã qua (không dùng cho thói quen hiện tại; thói quen hiện tại dùng usually hoặc tend to)."
    },
    "step3": {
      "wrong": "I would know all my neighbours back then, and since I moved here, I made a lot of new friends.",
      "right": "I used to know all my neighbours back then, and since I moved here, I have made a lot of new friends.",
      "why": "Know là động từ trạng thái nên dùng used to thay vì would; còn vế chính đi sau since + quá khứ đơn cần chia hiện tại hoàn thành (have made)."
    },
    "step4": {
      "b50": "In high school I hang out with friends every day. After I started work, we are very busy now.",
      "b65": "Back in high school, I **used to hang out** with friends daily, but **since I started working**, we **have all become** much busier.",
      "why": "Hai kỹ thuật đã dùng: đánh dấu thói quen quá khứ bằng used to hang out và nối bước ngoặt thời gian bằng mẫu since + quá khứ đơn, hiện tại hoàn thành."
    },
    "step5": {
      "q": "Câu trả lời Nói Phần 1 nào chia đúng hoàn toàn theo Grammar Clinic?",
      "opts": [
        "When I was ten, I would know every family on my street.",
        "Since I started my new job, I am used to wake up at six.",
        "I used to live in a small town, and since I moved to the city, I have got used to busy traffic."
      ],
      "ans": 2,
      "errCode": "S-G",
      "okWhy": "Chính xác: dùng used to cho trạng thái live, ghép since + moved với have got used to và danh từ busy traffic.",
      "errWhy": "Động từ trạng thái know không đi với would, và sau am used to phải là V-ing (waking).",
      "errLabel": "Lỗi ngữ pháp khi nói"
    },
    "step6": {
      "prompt": "Điền cấu trúc đúng cho thói quen đã quen ở hiện tại (bài Nói Phần 1):",
      "template": "I used to live in a quiet town, but now I ______ commuting in heavy traffic.",
      "choices": [
        "am used to",
        "used to",
        "would"
      ],
      "ans": 0,
      "okWhy": "Sau chỗ trống là động từ thêm đuôi -ing (commuting) ở hiện tại nên dùng am used to.",
      "errWhy": "Used to và would đi với động từ nguyên mẫu cho quá khứ, không đi với động từ đuôi -ing.",
      "practice": {
        "tab": "speaking",
        "id": "part1",
        "label": "Tầng 3: Luyện Nói Phần 1 (Bạn bè & Nhà ở)"
      }
    }
  },
  {
    "num": 13,
    "id": "g-conditionals",
    "alias": "grammar-conditionals",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Câu điều kiện Giải pháp",
    "title": "Bài 13. Mở rộng giải pháp bằng câu điều kiện loại 1 và 2",
    "sub": "Nối giải pháp với kết quả cụ thể để lập luận bài luận và Nói Phần 3 sắc nét hơn.",
    "step1": {
      "headline": "Nếu nêu giải pháp rồi dừng lại ngay, đoạn văn sẽ thiếu chiều sâu. Gắn thêm vế kết quả bằng câu điều kiện giúp bạn chứng minh giải pháp thực sự có ích.",
      "example": "**If local councils subsidise** electric buses, more commuters **will switch** away from private cars.",
      "points": [
        "Câu điều kiện loại 1 (If + Hiện tại đơn, chủ ngữ + will/may + động từ nguyên mẫu): dùng cho giải pháp thực tế, có khả năng áp dụng cao.",
        "Câu điều kiện loại 2 (If + Quá khứ đơn, chủ ngữ + would/could + động từ nguyên mẫu): dùng cho tình huống giả định ở hiện tại để so sánh hoặc lập luận."
      ]
    },
    "step2": {
      "rows": [
        [
          "Loại 1: Giải pháp thực tế",
          "If + động từ hiện tại đơn, chủ ngữ + will/may + động từ nguyên mẫu",
          "If schools teach budgeting, young adults will manage debt better."
        ],
        [
          "Loại 2: Giả định hiện tại",
          "If + động từ quá khứ, chủ ngữ + would/could + động từ nguyên mẫu",
          "If cities banned cars downtown, air quality would improve."
        ],
        [
          "Giả định phủ định",
          "Without + cụm danh từ, chủ ngữ + would + động từ nguyên mẫu",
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
      "q": "Chọn câu điều kiện viết đúng thì giữa hai vế cho đoạn Giải pháp:",
      "opts": [
        "If cities will build more bike lanes, people would cycle more.",
        "If cities build more bike lanes, more residents will cycle to work.",
        "If cities built more bike lanes, more residents will cycle to work."
      ],
      "ans": 1,
      "errCode": "W-T",
      "okWhy": "Chính xác: vế If chia hiện tại đơn (build) khớp hoàn toàn với vế kết quả loại 1 (will cycle).",
      "errWhy": "Không dùng will trong mệnh đề If, và không trộn lẫn quá khứ đơn (built) với will ở vế kết quả.",
      "errLabel": "Lỗi chọn thì động từ"
    },
    "step6": {
      "prompt": "Điền dạng động từ đúng cho câu điều kiện loại 1 (đưa giải pháp thực tế):",
      "template": "If local councils ______ electric buses, more commuters will switch from private cars.",
      "choices": [
        "will subsidise",
        "subsidise",
        "subsidised"
      ],
      "ans": 1,
      "okWhy": "Trong câu điều kiện loại 1 (vế sau có will), mệnh đề If chia ở hiện tại đơn (subsidise).",
      "errWhy": "Không đặt will ngay trong mệnh đề If, và quá khứ đơn subsidised chỉ đi với would ở vế sau.",
      "practice": {
        "tab": "writing",
        "id": "wt2-problem-solution",
        "label": "Tầng 3: Viết đề Nguyên nhân & Giải pháp"
      }
    }
  },
  {
    "num": 14,
    "id": "g-articles",
    "alias": "grammar-articles-plurals",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "Mạo từ & Danh từ số nhiều",
    "title": "Bài 14. Tránh lỗi danh từ đứng trần và danh từ không đếm được",
    "sub": "Xử lý hai lỗi ngữ pháp phổ biến nhất khi dịch từ tiếng Việt sang tiếng Anh.",
    "step1": {
      "headline": "Tiếng Việt không cần mạo từ hay đuôi số nhiều, nhưng tiếng Anh yêu cầu danh từ đếm được số ít luôn có từ hạn định đứng trước.",
      "example": "Recent **research shows** that excessive **homework** places unnecessary pressure on **students**.",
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
      "errWhy": "Research và homework không đếm được nên không đi sau a và không thêm đuôi -s; danh từ đếm được child không đứng trần số ít.",
      "errLabel": "Lỗi mạo từ và số nhiều"
    },
    "step6": {
      "prompt": "Điền cụm danh từ đúng về mạo từ và danh từ không đếm được:",
      "template": "Recent ______ shows that excessive homework places unnecessary pressure on students.",
      "choices": [
        "researches",
        "a research",
        "research"
      ],
      "ans": 2,
      "okWhy": "Research là danh từ không đếm được nên không thêm a và không thêm đuôi số nhiều -s.",
      "errWhy": "Không dùng a hoặc thêm đuôi -s với danh từ không đếm được như research, information, equipment.",
      "practice": {
        "tab": "writing",
        "id": "wt2-opinion",
        "label": "Tầng 3: Viết bài và kiểm tra lỗi"
      }
    }
  },
  {
    "num": 15,
    "id": "g-6lens",
    "alias": "vocab-6lens-paraphrase",
    "skill": "grammar",
    "part": "Ngữ pháp lõi",
    "shortTitle": "6 lăng kính & Diễn đạt lại",
    "title": "Bài 15. Bật ý bằng 6 lăng kính và 3 cách Paraphrase",
    "sub": "Tìm nhanh hai luận điểm và nhận diện đúng 3 kiểu Paraphrase cốt lõi.",
    "step1": {
      "headline": "Để không bí ý ở bài luận Phần 2 và bắt kịp Paraphrase ở Listening/Reading, hãy kết hợp 6 lăng kính đời sống với 3 công thức đổi cách diễn đạt học trên lớp.",
      "example": "Đề gốc: People should be fined for not recycling. Diễn đạt lại: Authorities should **impose financial penalties** on residents who **fail to sort waste**.",
      "points": [
        "Quét nhanh 6 lăng kính thực tế: Tiền bạc, Sức khỏe, Thời gian, Kỹ năng, Xã hội và Môi trường để chọn 2 lý do dễ giải thích nhất.",
        "Nắm 3 cách Paraphrase cốt lõi: dùng từ đồng nghĩa (stunning), phủ định của từ trái nghĩa (not expensive = cheap) và dùng ví dụ cụ thể (dogs, cats = pets)."
      ]
    },
    "step2": {
      "rows": [
        [
          "1. Từ đồng nghĩa",
          "beautiful / stunning · negative effect / downside",
          "Giữ đúng sắc thái ngữ cảnh tự nhiên."
        ],
        [
          "2. Phủ định từ trái nghĩa",
          "cheap / not expensive · different / not the same",
          "Rất hay gặp trong Nghe trắc nghiệm nhiều lựa chọn và Reading."
        ],
        [
          "3. Ví dụ thay từ chung",
          "animals / dogs, cats · children's menu / kid's food",
          "Nghe ví dụ cụ thể để nối về danh từ bao quát."
        ]
      ],
      "note": "Chỉ thay từ đồng nghĩa khi bạn chắc chắn từ đó đi cùng ngữ cảnh thật; ghép từng chữ dịch sát nghĩa từ tiếng Việt rất dễ tạo cụm từ lạ tai."
    },
    "step3": {
      "wrong": "Authorities should donate currency to build tall apartment towers for youngsters.",
      "right": "Local authorities should allocate funding to construct high-rise apartment blocks for urban residents.",
      "why": "Donate là quyên góp từ thiện còn currency là ngoại tệ; cụm tự nhiên trong ngữ cảnh chính sách đô thị là allocate funding và high-rise apartment blocks."
    },
    "step4": {
      "b50": "Some people think tall buildings in big cities are good because they save land and cost less.",
      "b65": "Many argue that **high-rise apartment blocks** offer **cost-effective housing** and help **preserve limited urban land**.",
      "why": "Hai kỹ thuật đã dùng: đổi tall buildings sang cụm học thuật high-rise apartment blocks và gọn hóa cost less thành tính từ cost-effective housing."
    },
    "step5": {
      "q": "Trong bài nghe, đáp án là \"cheap\" nhưng người nói lại diễn đạt là \"not expensive at all\". Đây là cách Paraphrase nào?",
      "opts": [
        "Dùng nghĩa phủ định của từ trái nghĩa.",
        "Dùng danh sách ví dụ cụ thể thay cho từ chung.",
        "Đổi câu chủ động sang câu bị động."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: cheap tương đương not expensive là cách Paraphrase bằng phủ định của từ trái nghĩa, xuất hiện rất thường xuyên trong IELTS.",
      "errWhy": "Not expensive đảo nghĩa của từ trái nghĩa (expensive), không phải liệt kê ví dụ hay đổi thể bị động.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Chọn cụm diễn đạt lại tự nhiên cho ý \"cheap\" theo cách phủ định từ trái nghĩa:",
      "template": "The ticket price was described as affordable, meaning it was ______.",
      "choices": [
        "not expensive",
        "very costly",
        "completely priceless"
      ],
      "ans": 0,
      "okWhy": "Dùng phủ định của từ trái nghĩa (not expensive tương đương cheap / affordable) là cách diễn đạt lại rất hay gặp.",
      "errWhy": "Very costly mang nghĩa ngược lại là đắt đỏ, còn priceless mang nghĩa vô giá.",
      "practice": {
        "tab": "microtest",
        "id": "listening",
        "label": "Tầng 3: Làm đề Nghe nhận diện từ đồng nghĩa"
      }
    }
  },
  {
    "num": 16,
    "id": "w-line",
    "alias": "writing-t1-dynamic",
    "skill": "writing",
    "part": "Viết Phần 1",
    "shortTitle": "Biểu đồ có mốc thời gian",
    "title": "Bài 16. Viết Phần 1: Biểu đồ có thời gian (Tiêu thụ bơ 1981–2007)",
    "sub": "Viết đoạn Tổng quan không số liệu, chọn cách gom nhóm thân bài và dùng chuẩn to / by.",
    "step1": {
      "headline": "Quy luật rút ra: bạn cần một đoạn Tổng quan rõ xu hướng chung và gom nhóm thông minh thay vì kể từng năm.",
      "example": "**Overall**, while consumption of both butter and margarine **declined significantly**, low-fat spreads **followed the opposite trend** by 2007.",
      "points": [
        "Mở bài giữ tên loại biểu đồ (line graph) và tính tổng độ dài giai đoạn (over a 26-year period, from 1981 to 2007); đoạn Tổng quan chỉ nêu xu hướng chính, không chèn số lẻ.",
        "Hai cách gom 2 đoạn thân bài: theo Thời gian (Cách 1: khi các đường cùng hướng) hoặc theo Xu hướng (Cách 2: nhóm giảm đoạn 1, nhóm tăng đoạn 2)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 112\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ Cambridge 9 Test 1 Tiêu thụ 3 loại bơ 1981 đến 2007\">\n      <line x1=\"34\" y1=\"14\" x2=\"34\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <line x1=\"34\" y1=\"90\" x2=\"322\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n      <text x=\"28\" y=\"20\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">160g</text>\n      <text x=\"28\" y=\"54\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">80g</text>\n      <text x=\"28\" y=\"90\" text-anchor=\"end\" fill=\"#64748B\" font-size=\"9\">0g</text>\n      <text x=\"42\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1981</text>\n      <text x=\"104\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1986</text>\n      <text x=\"196\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">1996</text>\n      <text x=\"252\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2001</text>\n      <text x=\"308\" y=\"104\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">2007</text>\n      <path d=\"M42 26 L104 16 L196 46 L252 58 L308 66\" stroke=\"#1E3A5F\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <circle cx=\"104\" cy=\"16\" r=\"3\" fill=\"#1E3A5F\"/>\n      <circle cx=\"308\" cy=\"66\" r=\"3\" fill=\"#1E3A5F\"/>\n      <text x=\"116\" y=\"16\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">Butter 140→160→50g</text>\n      <path d=\"M42 48 L104 46 L196 50 L252 56 L308 72\" stroke=\"#64748B\" stroke-width=\"2\" stroke-dasharray=\"5 3\" stroke-linecap=\"round\"/>\n      <circle cx=\"308\" cy=\"72\" r=\"2.8\" fill=\"#64748B\"/>\n      <text x=\"50\" y=\"43\" fill=\"#64748B\" font-size=\"9.5\">Margarine 90→40g</text>\n      <path d=\"M196 84 L252 56 L308 46\" stroke=\"#C83E37\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"196\" cy=\"84\" r=\"3\" fill=\"#C83E37\"/>\n      <circle cx=\"308\" cy=\"46\" r=\"3.5\" fill=\"#C83E37\"/>\n      <text x=\"234\" y=\"38\" fill=\"#C83E37\" font-size=\"9.5\" font-weight=\"700\">Low-fat 10→85g</text>\n    </svg>",
      "rows": [
        [
          "Mức độ vs Nhịp độ",
          "sharply / slightly (mức độ) · steadily (nhịp đều)",
          "Butter fell steadily to 50g. Rocketed/plummeted đã chỉ độ dốc mạnh nên không ghép slightly."
        ],
        [
          "Cách 2 (Theo xu hướng)",
          "Thân bài 1: Butter & Margarine giảm · Thân bài 2: Low-fat tăng",
          "Cách nhóm mạch lạc nhất khi có đường tăng và đường giảm đối lập."
        ],
        [
          "Giới từ to vs by",
          "rose to 85g (mốc cuối) · rose by 30 percentage points",
          "Từ 20% lên 50%: chạm mốc 50% (to), chênh lệch là 30 điểm phần trăm (by)."
        ]
      ],
      "note": "Phân biệt nhanh remain và maintain: remain đi thẳng với tính từ (remained steady), còn maintain cần danh từ phía sau (maintained a steady level)."
    },
    "step3": {
      "wrong": "Between 1986 and 2007, butter plummeted slightly to 50g, while bus use maintained steady at 500,000.",
      "right": "Between 1986 and 2007, butter fell steadily to 50g, while bus use remained steady at 500,000.",
      "why": "Plummet mang nghĩa rơi thẳng đứng nên mâu thuẫn với slightly; còn sau maintain phải có danh từ, muốn đi thẳng với tính từ steady hãy dùng remain."
    },
    "step4": {
      "b50": "Low-fat spreads started in 1996 at 10g. In 2001 it was bigger than margarine. In 2007 it went up to 85g.",
      "b65": "Low-fat spreads, which only appeared in 1996, **rose rapidly**, **overtaking** margarine around 2001 and **reaching over 85 grams** by 2007.",
      "why": "Hai kỹ thuật đã dùng: gộp mốc xuất hiện bằng mệnh đề quan hệ không xác định (which only appeared) và nối hai cột mốc sau bằng cụm V-ing (overtaking, reaching)."
    },
    "step5": {
      "q": "Thị phần xe đạp ở London tăng từ mức 20% lên mức 50%. Câu nào dùng đúng giới từ và đơn vị?",
      "opts": [
        "Bicycle share rose by 50% between 1990 and 2020.",
        "Bicycle share rose to 50%, an increase of 30 percentage points.",
        "Bicycle share plummeted slightly to 50% in 2020."
      ],
      "ans": 1,
      "errCode": "W-TA",
      "okWhy": "Chính xác: chạm mốc cuối dùng to 50%, và khoảng tăng từ 20% lên 50% là 30 điểm phần trăm (30 percentage points).",
      "errWhy": "Chữ by đi với khoảng chênh lệch chứ không đi với mốc cuối 50%, và plummet mang nghĩa giảm sâu nên không dùng cho xu hướng tăng.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền giới từ chỉ khoảng chênh lệch giữa hai mức tỷ lệ phần trăm:",
      "template": "Bicycle usage rose from 20% to 50%, which was an increase ______ 30 percentage points.",
      "choices": [
        "to",
        "at",
        "of"
      ],
      "ans": 2,
      "okWhy": "Sau danh từ an increase, dùng giới từ of trước mức chênh lệch (an increase of 30 percentage points).",
      "errWhy": "Giới từ to đi với mốc đích cuối cùng (50%), còn đứng sau danh từ an increase để nêu mức tăng thêm hãy dùng of.",
      "practice": {
        "tab": "writing",
        "id": "wt1-dynamic",
        "label": "Tầng 3: Viết đề Biểu đồ Tiêu thụ bơ"
      }
    }
  },
  {
    "num": 17,
    "id": "w-static",
    "alias": "writing-t1-static",
    "skill": "writing",
    "part": "Viết Phần 1",
    "shortTitle": "Biểu đồ tĩnh (1 hoặc 2 năm)",
    "title": "Bài 17. Viết Phần 1: Biểu đồ tĩnh (Thoái hóa đất & Chi tiêu)",
    "sub": "So sánh thứ hạng tĩnh, phân biệt 2 chiến lược nhóm thân bài và tránh động từ tăng giảm.",
    "step1": {
      "headline": "Theo quy tắc cốt lõi trên lớp, khi biểu đồ chỉ chụp một thời điểm (như biểu đồ tròn Thoái hóa đất) hoặc hai mốc đứng tách biệt (1968 và 2018), hãy tập trung so sánh thay vì kể xu hướng.",
      "example": "**Overall**, over-grazing **was the leading cause** of degraded farmland at 35%, while other factors **made up only** 7%.",
      "points": [
        "Chiến lược 1 (1 mốc như Pie Chart): xếp hạng từ cao nhất đến thấp nhất (Over-grazing 35%, Tree clearance 30%, Over-cultivation 28%, Other 7%).",
        "Chiến lược 2 (2 ảnh chụp như Chi tiêu 1968 và 2018): Thân bài 1 gom các mục cao hơn ở 2018 (Leisure, Housing), Thân bài 2 gom mục cao hơn ở 1968 (Food, Clothing) và mục giữ nguyên (7%)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 100\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Biểu đồ tĩnh Thoái hóa đất nông nghiệp Cambridge 8\">\n      <text x=\"12\" y=\"14\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">NGUYÊN NHÂN THOÁI HÓA ĐẤT (1 MỐC · SO SÁNH THỨ HẠNG)</text>\n      <text x=\"12\" y=\"34\" fill=\"#0F172A\" font-size=\"10\" font-weight=\"700\">Over-grazing</text>\n      <rect x=\"116\" y=\"23\" width=\"175\" height=\"14\" rx=\"3\" fill=\"#C83E37\"/>\n      <text x=\"298\" y=\"34\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">35%</text>\n      <text x=\"12\" y=\"54\" fill=\"#0F172A\" font-size=\"10\">Tree clearance</text>\n      <rect x=\"116\" y=\"43\" width=\"150\" height=\"14\" rx=\"3\" fill=\"#1E3A5F\"/>\n      <text x=\"273\" y=\"54\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">30%</text>\n      <text x=\"12\" y=\"74\" fill=\"#0F172A\" font-size=\"10\">Over-cultivation</text>\n      <rect x=\"116\" y=\"63\" width=\"140\" height=\"14\" rx=\"3\" fill=\"#1E3A5F\" opacity=\"0.72\"/>\n      <text x=\"263\" y=\"74\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">28%</text>\n      <text x=\"12\" y=\"94\" fill=\"#64748B\" font-size=\"10\">Other reasons</text>\n      <rect x=\"116\" y=\"83\" width=\"35\" height=\"14\" rx=\"3\" fill=\"#94A3B8\"/>\n      <text x=\"158\" y=\"94\" fill=\"#64748B\" font-size=\"10\" font-weight=\"700\">7%</text>\n    </svg>",
      "rows": [
        [
          "So sánh tỷ lệ gấp bội",
          "more than three times · twice the figure for",
          "Leisure in 2018 (25%) was over three times its 1968 share (8%)."
        ],
        [
          "Nêu tỷ trọng chuẩn",
          "accounted for · made up · represented",
          "Food accounted for 33% of weekly income in 1968."
        ],
        [
          "Phân hạng & Giữ nguyên",
          "ranked first · followed by · remained the same at",
          "Household goods remained the same in both years, at 7%."
        ]
      ],
      "note": "Dùng ngôn ngữ so sánh tĩnh (accounted for, stood at, twice as high as) thay cho rose/fell giúp tránh lỗi suy diễn đường diễn biến giữa hai mốc rời."
    },
    "step3": {
      "wrong": "In 1968, spending on food increased sharply to 33%, while spending on fuel dropped steadily to 6%.",
      "right": "In 1968, food accounted for the largest share of weekly income at 33%, whereas fuel stood at just 6%.",
      "why": "Tại một mốc năm duy nhất (1968), không có số liệu năm trước đó để kết luận tăng hay giảm; cần dùng accounted for và stood at để so sánh."
    },
    "step4": {
      "b50": "In 1968 food was 33% and leisure was 8%. In 2018 food was 18% and leisure was 25%.",
      "b65": "In 1968, food **accounted for a third** of weekly spending, **compared with** just 18% in 2018, **whereas** leisure **was over three times higher** in 2018 at 25%.",
      "why": "Hai kỹ thuật đã dùng: đổi 33% thành phân số a third kết hợp compared with, rồi đối chiếu hạng mục Leisure bằng tỷ lệ over three times higher."
    },
    "step5": {
      "q": "Đề cho biểu đồ tròn về 4 nguyên nhân thoái hóa đất nông nghiệp toàn cầu trong một mốc duy nhất. Câu nào phù hợp với dạng biểu đồ tĩnh này?",
      "opts": [
        "Over-grazing accounted for the highest share at 35%, followed closely by tree clearance at 30%.",
        "Over-grazing experienced a sharp rise to 35%, while tree clearance rose gradually to 30%.",
        "Other reasons fell dramatically to 7% over the period."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: dùng cấu trúc so sánh nhất và thứ hạng followed closely by mà không tự suy diễn xu hướng tăng giảm.",
      "errWhy": "Khi biểu đồ chỉ chụp một thời điểm duy nhất, các động từ diễn biến như sharp rise hay fell dramatically là thiếu cơ sở dữ liệu.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền động từ so sánh tĩnh đúng cho biểu đồ chi tiêu chỉ chụp 2 mốc rời (1968 và 2018):",
      "template": "In 1968, food ______ 33% of weekly household spending, whereas leisure stood at 8%.",
      "choices": [
        "increased sharply to",
        "accounted for",
        "rose steadily to"
      ],
      "ans": 1,
      "okWhy": "Khi so sánh tại một mốc năm cố định (1968), dùng động từ tỷ trọng tĩnh accounted for.",
      "errWhy": "Không dùng động từ diễn biến tăng giảm như increased hay rose cho một ảnh chụp tĩnh.",
      "practice": {
        "tab": "writing",
        "id": "wt1-static",
        "label": "Tầng 3: Viết đề Chi tiêu 1968 và 2018"
      }
    }
  },
  {
    "num": 18,
    "id": "w-maps",
    "alias": "writing-t1-maps",
    "skill": "writing",
    "part": "Viết Phần 1",
    "shortTitle": "Bản đồ thay đổi khu vực",
    "title": "Bài 18. Viết Phần 1: Bản đồ (Chia không gian & giới từ vị trí)",
    "sub": "Quét bản đồ theo trục Bắc Nam và phân biệt chính xác in với to.",
    "step1": {
      "headline": "Để người đọc hình dung rõ bản đồ mà không cần nhìn lại hình, bạn cần chia không gian theo hai nửa gọn gàng và đặt đúng giới từ vị trí.",
      "example": "Overall, the town became far more modernised, with farmland **in the north** replaced by housing and a car park built **to the east of** the clinic.",
      "points": [
        "Đoạn Tổng quan nêu sự biến đổi tổng thể của khu vực (đô thị hóa hơn, thêm tiện ích du lịch hay mở rộng giao thông) trước khi đi vào chi tiết.",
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
      "errWhy": "Cụm in the west of the hospital mang nghĩa bãi đỗ xe nằm lọt bên trong tòa nhà bệnh viện.",
      "errLabel": "Lỗi từ loại và giới từ"
    },
    "step6": {
      "prompt": "Điền đúng giới từ phương hướng khi bãi đỗ xe nằm tách rời bên ngoài tòa bệnh viện:",
      "template": "A new car park was built immediately ______ the west of the main hospital.",
      "choices": [
        "in",
        "inside",
        "to"
      ],
      "ans": 2,
      "okWhy": "Vì bãi đỗ xe nằm tách rời bên ngoài bệnh viện nên dùng giới từ to (to the west of).",
      "errWhy": "Giới từ in hoặc inside mang nghĩa nằm lọt vào bên trong khuôn viên hoặc tòa nhà bệnh viện.",
      "practice": {
        "tab": "writing",
        "id": "wt1-maps",
        "label": "Tầng 3: Viết đề Bản đồ"
      }
    }
  },
  {
    "num": 19,
    "id": "w-process",
    "alias": "writing-t1-process",
    "skill": "writing",
    "part": "Viết Phần 1",
    "shortTitle": "Sơ đồ quy trình các bước",
    "title": "Bài 19. Viết Phần 1: Quy trình (Tóm tắt đủ bước đầu cuối)",
    "sub": "Đếm số giai đoạn, nêu điểm đầu cuối và ghép các bước liền mạch.",
    "step1": {
      "headline": "Với dạng Quy trình (Process), giám khảo kiểm tra xem bạn có bao quát đầy đủ mọi bước theo đúng thứ tự và nêu được điểm đầu, điểm cuối hay không.",
      "example": "Overall, **the linear process comprises seven stages**, **beginning with** collecting used glass bottles and **ending with** distributing new ones.",
      "points": [
        "Đoạn Tổng quan luôn trả lời 3 ý ngắn: quy trình thẳng hay khép kín, gồm bao nhiêu giai đoạn, bắt đầu từ nguyên liệu nào và kết thúc ở sản phẩm nào.",
        "Chia hai thân bài tại điểm chuyển pha tự nhiên (ví dụ: đoạn 1 sơ chế nguyên liệu thô, đoạn 2 xử lý nhiệt và đóng gói thành phẩm)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Sơ đồ ghép bước quy trình bằng Once và after which\">\n      <rect x=\"10\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"58\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">1. Sơ chế</text>\n      <text x=\"58\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">are sorted</text>\n      <path d=\"M108 45 L120 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"122\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"40\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">Once + hoàn tất</text>\n      <text x=\"170\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">after which + bước sau</text>\n      <path d=\"M220 45 L232 45\" stroke=\"#C83E37\" stroke-width=\"2\"/>\n      <rect x=\"234\" y=\"18\" width=\"96\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"282\" y=\"40\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">2. Thành phẩm</text>\n      <text x=\"282\" y=\"57\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">is packaged</text>\n    </svg>",
      "rows": [
        [
          "Mở đầu quy trình",
          "The process begins when + Chủ ngữ + is/are + phân từ hai",
          "The process begins when raw clay is dug from the ground."
        ],
        [
          "Ghép bước giữa",
          "Once + chủ ngữ + has/have been + phân từ hai, ... · after which ...",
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
      "why": "Viết Phần 1 chỉ yêu cầu báo cáo khách quan những gì thấy trên sơ đồ, không viết đoạn kết bài mang ý kiến cá nhân như bài luận Phần 2."
    },
    "step4": {
      "b50": "First, workers sort the bottles. Then machines wash them. Then machines crush them into small pieces.",
      "b65": "At the initial stage, collected bottles **are sorted by colour** and **thoroughly washed**, **before being crushed** into small fragments.",
      "why": "Hai kỹ thuật đã dùng: đổi từ ngữ mở đầu lặp First/Then sang cụm At the initial stage và nối hai bước liên tiếp bằng before being + phân từ hai."
    },
    "step5": {
      "q": "Nội dung nào phù hợp nhất để đưa vào đoạn Tổng quan của bài Quy trình?",
      "opts": [
        "Lời khuyên mọi người nên tái chế nhiều hơn để bảo vệ thiên nhiên.",
        "Chi tiết nhiệt độ cụ thể của từng lò nung ở bước 4 và bước 5.",
        "Tổng số giai đoạn, tính chất tuyến tính hay khép kín, điểm bắt đầu và điểm kết thúc."
      ],
      "ans": 2,
      "errCode": "W-TA",
      "okWhy": "Chính xác: đoạn Tổng quan cần tóm gọn khung tổng thể gồm số bước, loại quy trình và hai đầu vào ra.",
      "errWhy": "Đoạn Tổng quan không đưa ý kiến cá nhân và không đi vào thông số tiểu tiết của từng bước riêng lẻ.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền cụm nối mở đầu hợp lý để tóm gọn hai bước liên tiếp trong quy trình tái chế:",
      "template": "______ the plastic bottles have been washed, they are crushed into tiny fragments.",
      "choices": [
        "Once",
        "During",
        "Despite"
      ],
      "ans": 0,
      "okWhy": "Once đi với mệnh đề hoàn thành (have been washed) báo hiệu xong bước trước mới sang bước sau.",
      "errWhy": "During và Despite là giới từ chỉ đi với cụm danh từ chứ không đi với cả mệnh đề.",
      "practice": {
        "tab": "writing",
        "id": "wt1-process",
        "label": "Tầng 3: Viết đề Quy trình"
      }
    }
  },
  {
    "num": 20,
    "id": "w-mixed",
    "alias": "writing-t1-mixed",
    "skill": "writing",
    "part": "Viết Phần 1",
    "shortTitle": "Hai biểu đồ kết hợp",
    "title": "Bài 20. Viết Phần 1: Hai biểu đồ kết hợp",
    "sub": "Bao quát cả hai biểu đồ trong đoạn Tổng quan và tách hai thân bài rạch ròi.",
    "step1": {
      "headline": "Điểm quan trọng nhất khi gặp hai biểu đồ cùng lúc là đoạn Tổng quan phải nhắc tới đặc điểm nổi bật của cả hai hình, không bỏ quên hình nào.",
      "example": "Overall, total water use **rose steadily** over the decade, **while** agriculture **remained the largest** consuming sector.",
      "points": [
        "Trong đoạn Tổng quan, dành một vế cho xu hướng chính của biểu đồ 1 và một vế cho hạng mục nổi bật của biểu đồ 2, nối bằng while hoặc whereas.",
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
          "Đoạn Tổng quan cân đối",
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
      "why": "Nếu đoạn Tổng quan chỉ đề cập biểu đồ đường mà bỏ sót biểu đồ tròn, bài viết chưa hoàn thành đầy đủ yêu cầu tóm tắt toàn bộ dữ liệu."
    },
    "step4": {
      "b50": "The first chart shows tourist numbers. The second table shows money spent. Tourists went up a lot.",
      "b65": "The bar chart **depicts** annual tourist arrivals, **while** the table **compares** average spending per visitor. Overall, visitor numbers **climbed markedly**, whereas accommodation **took the largest share** of expenses.",
      "why": "Hai kỹ thuật đã dùng: gộp hai câu mở bài thành một câu với while và đặt đủ hai ý chính của cả hai biểu đồ trong cùng một câu Tổng quan."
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
      "errWhy": "Đoạn Tổng quan cần nêu rõ xu hướng/đặc điểm nổi bật của cả hai hình và không chèn số liệu chi tiết hay câu chung chung.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền từ nối đối chiếu để đoạn Tổng quan bao quát đủ cả hai biểu đồ kết hợp:",
      "template": "Overall, visitor numbers climbed markedly, ______ accommodation took the largest share of costs.",
      "choices": [
        "because",
        "therefore",
        "whereas"
      ],
      "ans": 2,
      "okWhy": "Whereas nối mượt hai ý chính của hai biểu đồ khác nhau ngay trong cùng một câu tổng quan.",
      "errWhy": "Hai vế này không có quan hệ nguyên nhân hay kết quả nên không dùng because hay therefore.",
      "practice": {
        "tab": "writing",
        "id": "wt1-mixed",
        "label": "Tầng 3: Viết đề Biểu đồ kết hợp"
      }
    }
  },
  {
    "num": 21,
    "id": "w-future",
    "alias": "writing-t1-future",
    "skill": "writing",
    "part": "Viết Phần 1",
    "shortTitle": "Biểu đồ quá khứ & tương lai",
    "title": "Bài 21. Viết Phần 1: Biểu đồ kết hợp Quá khứ và Tương lai",
    "sub": "Phân chia rõ ranh giới thời gian giữa dữ liệu thực tế và số liệu dự báo.",
    "step1": {
      "headline": "Biểu đồ trải từ năm 2005 đến 2040 có một ranh giới thời gian ở giữa: phần đã xảy ra dùng Quá khứ đơn, còn phần tương lai chuyển sang ngôn ngữ dự báo.",
      "example": "Rail patronage **rose** from 20% in 2005 to 32% in 2020, and this figure **is projected to reach** 45% by 2040.",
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
          "Looking ahead to 2040, S + is projected to + động từ nguyên mẫu",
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
      "errWhy": "Năm 2010 đã qua cần chia quá khứ đơn, còn năm 2040 chưa xảy ra cần dùng mẫu dự báo chứ không chia quá khứ đơn.",
      "errLabel": "Lỗi chọn thì động từ"
    },
    "step6": {
      "prompt": "Điền đúng cấu trúc dự báo cho giai đoạn tương lai (năm 2035):",
      "template": "Bus ridership stood at 25% in 2010 and ______ to reach 45% by 2035.",
      "choices": [
        "is forecast",
        "forecasted",
        "was expected"
      ],
      "ans": 0,
      "okWhy": "Mốc 2035 ở tương lai nên dùng hiện tại bị động dự báo is forecast to (từ forecast giữ nguyên).",
      "errWhy": "Không dùng was expected (quá khứ) hay động từ chủ động cho con số dự báo tương lai.",
      "practice": {
        "tab": "writing",
        "id": "wt1-future",
        "label": "Tầng 3: Viết đề Biểu đồ dự báo"
      }
    }
  },
  {
    "num": 22,
    "id": "w-opinion",
    "alias": "writing-t2-opinion",
    "skill": "writing",
    "part": "Viết Phần 2",
    "shortTitle": "Luận nêu quan điểm",
    "title": "Bài 22. Task 2: Luận nêu quan điểm (Mở bài 3 bước)",
    "sub": "Viết Mở bài 3 bước chuẩn Core 2 và triển khai thân bài theo khung Luận điểm, Giải thích, Ví dụ và Hệ quả.",
    "step1": {
      "headline": "Với đề Opinion trên lớp (như phạt tiền hộ gia đình không tái chế rác), bạn cần nêu rõ lập trường từ Mở bài 3 bước và giữ nguyên lập trường đó đến cuối bài.",
      "example": "Some people think that households should be fined for not recycling. **I completely agree** because fines **create immediate motivation** and **reduce landfill pressure**.",
      "points": [
        "Mở bài 3 bước chuẩn Core 2: (1) Paraphrase đề bằng \"Some people think that...\", (2) Nêu lập trường rõ (\"I completely agree / strongly disagree\"), (3) Kèm sẵn 2 lý do (\"because... and...\").",
        "Mỗi đoạn thân bài đào sâu đúng 1 luận điểm theo chuỗi 4 mắt xích: Point (ý chính), Explain (giải thích), Example (ví dụ gần gũi) và Result (hệ quả)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn mắt xích triển khai đoạn thân bài Luận điểm, Giải thích, Ví dụ và Hệ quả\">\n      <rect x=\"8\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"45\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">1. Luận điểm</text>\n      <text x=\"45\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Ý chính đoạn</text>\n      <rect x=\"92\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"129\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">2. Giải thích</text>\n      <text x=\"129\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Vì sao đúng</text>\n      <rect x=\"176\" y=\"16\" width=\"74\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"213\" y=\"38\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">3. Ví dụ</text>\n      <text x=\"213\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Minh họa thật</text>\n      <rect x=\"260\" y=\"16\" width=\"72\" height=\"52\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"296\" y=\"38\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">4. Hệ quả</text>\n      <text x=\"296\" y=\"54\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"9.5\">Kết quả cuối</text>\n    </svg>",
      "rows": [
        [
          "1. Point (Ý chính)",
          "Firstly, financial penalties motivate families to sort waste.",
          "Bám đúng lý do 1 đã báo ở mở bài."
        ],
        [
          "2. Explain (Giải thích)",
          "This is because people pay closer attention when money is involved.",
          "Làm rõ cơ chế tác động trực tiếp."
        ],
        [
          "3. Example + Result",
          "For instance, cities with bin fines see cleaner recycling. As a result, less rubbish enters landfills.",
          "Đưa ví dụ thực tế rồi chốt hệ quả."
        ]
      ],
      "note": "Giữ nguyên một lập trường xuyên suốt: nếu Mở bài viết I completely agree thì Kết bài tóm lại đúng lập trường đồng ý hoàn toàn, không đổi sang partly agree."
    },
    "step3": {
      "wrong": "Mở bài: \"I completely agree that residents should be fined.\" Kết bài: \"In conclusion, fines have good and bad sides, so I partly agree.\"",
      "right": "Mở bài: \"I completely agree that fines encourage recycling.\" Kết bài: \"In conclusion, I strongly believe financial penalties are an effective way to promote waste sorting.\"",
      "why": "Đổi lập trường từ đồng ý hoàn toàn ở Mở bài sang đồng ý một phần ở Kết bài làm bài luận tự mâu thuẫn về mức độ trả lời đúng yêu cầu đề."
    },
    "step4": {
      "b50": "Fining people for not recycling is good because nobody likes losing money and the city gets cleaner.",
      "b65": "**Imposing financial penalties** encourages households to sort rubbish properly. **This is because** a direct fine creates a clear **financial incentive**, **resulting in** lower landfill waste.",
      "why": "Hai kỹ thuật đã dùng: tách riêng một luận điểm về động lực tài chính thay vì gom hai ý vào một câu, rồi nối cơ chế bằng This is because và cụm kết quả resulting in."
    },
    "step5": {
      "q": "Theo khung Core 2, Mở bài chuẩn 3 bước của dạng Opinion Essay cần bao gồm những thành phần nào?",
      "opts": [
        "Diễn đạt lại đề bài, nêu rõ lập trường đồng ý hay không đồng ý, và giới thiệu ngắn hai lý do chính.",
        "Kể một câu chuyện cá nhân dài, liệt kê ba ví dụ và để dành quan điểm tới đoạn Kết bài.",
        "Viết câu hỏi tu từ, giữ thái độ trung lập không chọn bên nào và chép lại nguyên văn đề."
      ],
      "ans": 0,
      "errCode": "W-TA",
      "okWhy": "Chính xác: Mở bài 3 bước giúp giám khảo nắm ngay lập trường và lộ trình hai đoạn thân bài ngay từ đầu.",
      "errWhy": "Không để dành quan điểm tới Kết bài hay chép nguyên đề; cần paraphrase, chọn lập trường rõ và báo trước hai lý do.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền cụm từ nối vào câu Giải thích trong khung Luận điểm – Giải thích – Ví dụ – Hệ quả:",
      "template": "Financial penalties motivate families to sort waste. ______ people pay closer attention when money is involved.",
      "choices": [
        "This is because",
        "In conclusion,",
        "For example,"
      ],
      "ans": 0,
      "okWhy": "This is because mở ra câu giải thích cơ chế ngay sau câu luận điểm chính.",
      "errWhy": "In conclusion chỉ dùng ở kết bài, còn vế sau đang giải thích lý do chứ chưa đưa ví dụ cụ thể.",
      "practice": {
        "tab": "writing",
        "id": "wt2-opinion",
        "label": "Tầng 3: Viết đề Phạt không tái chế rác"
      }
    }
  },
  {
    "num": 23,
    "id": "w-discuss",
    "alias": "writing-t2-discussion",
    "skill": "writing",
    "part": "Viết Phần 2",
    "shortTitle": "Luận thảo luận hai chiều",
    "title": "Bài 23. Task 2: Thảo luận hai chiều & nêu ý kiến riêng",
    "sub": "Tách bạch giọng người khác với quan điểm của chính bạn trong hai thân bài.",
    "step1": {
      "headline": "Đề bài có hai yêu cầu song song: phân tích công bằng cả hai luồng ý kiến và nêu rõ lập trường cá nhân của bạn ở Mở bài, Thân bài 2 và Kết bài.",
      "example": "**While some believe** university should focus strictly on career skills, **I believe** a broader education prepares graduates better.",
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
      "errWhy": "Dùng I agree sẽ mâu thuẫn với Thân bài 2, còn bác bỏ gay gắt ngay câu đầu khiến phần phân tích phía A thiếu khách quan.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền cụm mở đầu giữ giọng phân tích khách quan cho phía bạn KHÔNG chọn ở Thân bài 1:",
      "template": "______, proponents of detached houses argue that they offer greater privacy for families.",
      "choices": [
        "On the one hand",
        "I completely agree that",
        "In conclusion"
      ],
      "ans": 0,
      "okWhy": "On the one hand kết hợp proponents argue giữ thái độ trung lập cho quan điểm thứ nhất.",
      "errWhy": "Dùng I completely agree ở Thân bài 1 sẽ mâu thuẫn với quan điểm bạn chọn ở Thân bài 2.",
      "practice": {
        "tab": "writing",
        "id": "wt2-discussion",
        "label": "Tầng 3: Viết đề Chung cư hay Nhà riêng"
      }
    }
  },
  {
    "num": 24,
    "id": "w-outweigh",
    "alias": "writing-t2-outweigh",
    "skill": "writing",
    "part": "Viết Phần 2",
    "shortTitle": "Luận so sánh lợi và hại",
    "title": "Bài 24. Task 2: So sánh ưu điểm và nhược điểm",
    "sub": "Phân bổ độ sâu bất đối xứng để chứng minh bên nào nặng ký hơn (ví dụ Online Education).",
    "step1": {
      "headline": "Từ \"outweigh\" yêu cầu đặt hai mặt lên bàn cân xem bên nào lớn hơn. Với chủ đề Học trực tuyến (bài trên lớp), bạn cần phân tích đủ cả hai mặt nhưng làm rõ một bên vượt trội.",
      "example": "**Although** online learning can limit face-to-face interaction, its flexible schedule and cost savings **clearly outweigh** this drawback.",
      "points": [
        "Tránh viết hai đoạn thân bài dài và mạnh ngang nhau rồi đột ngột kết luận một bên lớn hơn, vì lập luận sẽ thiếu sức thuyết phục.",
        "Đặt mặt yếu hơn ở Thân bài 1 (1 hạn chế ngắn kèm Admittedly) và dành Thân bài 2 dài, sâu hơn cho mặt bạn chọn là lớn hơn."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Tỷ lệ độ sâu giữa Thân bài 1 và Thân bài 2 dạng So sánh lợi hại\">\n      <rect x=\"14\" y=\"14\" width=\"136\" height=\"24\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"22\" y=\"30\" fill=\"#1E3A5F\" font-size=\"10.5\" font-weight=\"700\">Thân bài 1: Mặt yếu (~80 từ)</text>\n      <text x=\"160\" y=\"30\" fill=\"#64748B\" font-size=\"10\">Thừa nhận 1 hạn chế</text>\n      <rect x=\"14\" y=\"48\" width=\"218\" height=\"26\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.8\"/>\n      <text x=\"22\" y=\"65\" fill=\"#C83E37\" font-size=\"10.5\" font-weight=\"700\">Thân bài 2: Mặt mạnh (~115 từ)</text>\n      <text x=\"240\" y=\"65\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">Áp đảo rõ</text>\n    </svg>",
      "rows": [
        [
          "Mở bài chọn cán cân",
          "Although [mặt yếu] exists, I believe [mặt mạnh] clearly outweighs it.",
          "Trả lời trực tiếp câu hỏi so sánh ngay câu thứ hai."
        ],
        [
          "Thân bài 1 (Mặt nhẹ hơn)",
          "Admittedly, online study may cause eye strain or social isolation.",
          "Thừa nhận 1 hạn chế thực tế rồi thu hẹp phạm vi."
        ],
        [
          "Thân bài 2 (Mặt nặng hơn)",
          "Nevertheless, these drawbacks are outweighed by global access and cost savings.",
          "Dành hai luận điểm chắc chắn để nghiêng hẳn cán cân."
        ]
      ],
      "note": "Sử dụng cặp tín hiệu Admittedly ở đầu Thân bài 1 và Nevertheless, these drawbacks are outweighed by... ở đầu Thân bài 2 giúp cán cân so sánh rất rõ ràng."
    },
    "step3": {
      "wrong": "Thân bài 1 viết 3 tác hại cực nặng của học online trong 140 từ. Thân bài 2 viết 1 lợi ích ngắn trong 70 từ. Kết bài: \"Advantages outweigh disadvantages.\"",
      "right": "Thân bài 1 thừa nhận ngắn gọn 1 hạn chế (~80 từ). Thân bài 2 phân tích sâu 2 lợi ích dài hạn (~115 từ) rồi chốt lại lợi ích vượt trội hơn.",
      "why": "Sức nặng nội dung của hai đoạn thân bài phải khớp với câu trả lời ở mở bài và kết bài; nếu phần tác hại viết dài gấp đôi lợi ích thì kết luận sẽ thiếu thuyết phục."
    },
    "step4": {
      "b50": "Online classes have some bad points like fewer friends. They also have good points like studying at home cheaply.",
      "b65": "**Admittedly**, online study lacks face-to-face interaction; **nevertheless**, this drawback is **outweighed by** a flexible learning schedule and eliminated commuting costs.",
      "why": "Hai kỹ thuật đã dùng: gắn từ nhượng bộ Admittedly cho mặt yếu và dùng động từ is outweighed by để chốt thẳng cán cân kèm cụm từ trong bài Học trực tuyến."
    },
    "step5": {
      "q": "Nếu bạn chọn quan điểm \"Lợi ích của học trực tuyến vượt trội hơn tác hại\", bố cục thân bài nào thuyết phục nhất?",
      "opts": [
        "Chỉ viết hai đoạn nói về lợi ích và bỏ qua hoàn toàn phần tác hại.",
        "Viết Thân bài 1 phân tích kỹ ba tác hại lớn, còn Thân bài 2 nêu ngắn một lợi ích.",
        "Viết Thân bài 1 thừa nhận ngắn gọn một hạn chế, rồi dùng Thân bài 2 phân tích sâu hai lợi ích vượt trội."
      ],
      "ans": 2,
      "errCode": "W-TA",
      "okWhy": "Chính xác: vừa đề cập đủ hai mặt theo yêu cầu đề, vừa thể hiện rõ sức nặng nghiêng về phía lợi ích.",
      "errWhy": "Bỏ qua hẳn một mặt sẽ thiếu vế câu hỏi, còn viết phần tác hại dài hơn lợi ích lại đi ngược với kết luận của chính bạn.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền cặp từ chuyển trọng tâm để chứng minh lợi ích học trực tuyến nặng ký hơn hạn chế:",
      "template": "Admittedly, online study lacks face-to-face contact; ______, this drawback is outweighed by flexible schedules.",
      "choices": [
        "nevertheless",
        "furthermore",
        "similarly"
      ],
      "ans": 0,
      "okWhy": "Nevertheless báo hiệu sự chuyển chiều đối lập từ mặt yếu sang mặt mạnh vượt trội.",
      "errWhy": "Furthermore và similarly dùng để bổ sung ý cùng chiều chứ không đảo chiều cán cân so sánh.",
      "practice": {
        "tab": "writing",
        "id": "wt2-outweigh",
        "label": "Tầng 3: Viết đề Học trực tuyến"
      }
    }
  },
  {
    "num": 25,
    "id": "w-probsol",
    "alias": "writing-t2-problem-solution",
    "skill": "writing",
    "part": "Viết Phần 2",
    "shortTitle": "Luận nguyên nhân & giải pháp",
    "title": "Bài 25. Task 2: Nguyên nhân và giải pháp khớp 1–1",
    "sub": "Ghép mỗi nguyên nhân với một giải pháp cụ thể có chủ thể thực hiện.",
    "step1": {
      "headline": "Những câu giải pháp chung chung như \"governments should take action\" rất khó tạo ấn tượng. Giải pháp thuyết phục cần khớp trực tiếp với nguyên nhân đã nêu.",
      "example": "**To tackle skill mismatches**, **universities should** co-design practical internships with local employers.",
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
      "errWhy": "Cần bám đúng câu hỏi về nguyên nhân (Causes) và tránh những giải pháp chung chung không nêu rõ ai làm gì.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền cụm dẫn giải pháp khớp trực tiếp với nguyên nhân xe buýt chạy chậm:",
      "template": "A key cause of traffic jams is slow buses. ______, city councils should create dedicated bus lanes.",
      "choices": [
        "To tackle this issue",
        "On the contrary",
        "For instance"
      ],
      "ans": 0,
      "okWhy": "To tackle this issue liên kết trực tiếp giải pháp với đúng nguyên nhân vừa nêu ngay câu trước.",
      "errWhy": "Câu sau là biện pháp khắc phục chứ không phải ý trái ngược (On the contrary) hay ví dụ minh họa.",
      "practice": {
        "tab": "writing",
        "id": "wt2-problem-solution",
        "label": "Tầng 3: Viết đề Nguyên nhân & Giải pháp"
      }
    }
  },
  {
    "num": 26,
    "id": "w-twopart",
    "alias": "writing-t2-two-part",
    "skill": "writing",
    "part": "Viết Phần 2",
    "shortTitle": "Luận hai câu hỏi trực tiếp",
    "title": "Bài 26. Task 2: Trả lời hai câu hỏi trực tiếp",
    "sub": "Phân bổ cân đối một đoạn thân bài cho từng dấu chấm hỏi.",
    "step1": {
      "headline": "Đề Two-Part đặt ra hai câu hỏi riêng biệt (ví dụ: Vì sao xu hướng này xảy ra? Đây là tích cực hay tiêu cực?). Bạn cần trả lời đầy đủ cả hai vế ngay từ mở bài.",
      "example": "**This shift is driven mainly by** rising living costs, and **I consider it a largely positive development** for personal finance.",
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
      "why": "Trả lời sơ sài một trong hai câu hỏi khiến bài viết mất cân đối và ảnh hưởng trực tiếp tới điểm trả lời đúng yêu cầu đề."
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
      "errWhy": "Nếu dồn câu hỏi 2 xuống một câu kết bài hoặc gộp chung lộn xộn, một trong hai yêu cầu đề sẽ bị trả lời quá nông.",
      "errLabel": "Lỗi trả lời đúng yêu cầu đề"
    },
    "step6": {
      "prompt": "Điền cụm mở đầu trả lời dứt khoát cả hai câu hỏi ngay tại Mở bài dạng Hai câu hỏi:",
      "template": "The surge in online shopping ______ busy work schedules, and I regard it as largely beneficial.",
      "choices": [
        "stems primarily from",
        "will discuss both",
        "looks at"
      ],
      "ans": 0,
      "okWhy": "Stems primarily from trả lời thẳng nguyên nhân cho câu hỏi thứ nhất ngay trong câu luận điểm.",
      "errWhy": "Tránh câu hứa hẹn chung chung như will discuss both hay looks at mà không nêu sẵn câu trả lời.",
      "practice": {
        "tab": "writing",
        "id": "wt2-two-part",
        "label": "Tầng 3: Viết đề Hai câu hỏi trực tiếp"
      }
    }
  },
  {
    "num": 27,
    "id": "r-gapfill",
    "alias": "reading-p1-gap-fill",
    "skill": "reading",
    "part": "Bài đọc 1",
    "shortTitle": "Đọc điền từ vào ghi chú",
    "title": "Bài 27. Reading: Điền từ Note Completion (City Brands Index)",
    "sub": "Đoán loại từ trước khi đọc và giữ nguyên dạng từ khớp giới hạn chữ (bài trên lớp).",
    "step1": {
      "headline": "Đa số câu điền từ trong Bài đọc 1 (như bài City Brands Index trên lớp) đi theo đúng thứ tự bài đọc. Bước quyết định tốc độ là đoán loại từ cần điền trước khi quét bài.",
      "example": "Câu ghi chú (một từ): \"cities are marketed like ________.\" Bài đọc: \"...as if they were **products**.\" Đáp án: **products**.",
      "points": [
        "Kiểm tra kỹ giới hạn từ in hoa ở đầu đề (như ONE WORD OR A NUMBER) để biết có được viết số (50) hoặc danh từ số nhiều (categories) hay không.",
        "Nhìn hai chữ ngay trước chỗ trống để đoán loại từ (danh từ, con số hay động từ nguyên mẫu sau to) và chép nguyên dạng từ bài đọc."
      ]
    },
    "step2": {
      "rows": [
        [
          "Trước chỗ trống là a / an",
          "Cần danh từ đếm được số ít",
          "\"produced every ________\" cần danh từ số ít: year."
        ],
        [
          "Trước chỗ trống là số / six",
          "Cần danh từ số nhiều (-s / -es)",
          "\"divided into six ________\" gợi ý số nhiều: categories."
        ],
        [
          "Trước chỗ trống là to",
          "Cần động từ nguyên mẫu",
          "\"places people want to ________\" khớp động từ: live."
        ]
      ],
      "note": "Không tự ý đổi loại từ hoặc cắt đuôi -s của từ gốc trong bài đọc; hãy chọn đúng từ đã khớp sẵn ngữ pháp của câu ghi chú."
    },
    "step3": {
      "wrong": "Đề Chỉ số thương hiệu thành phố giới hạn ONE WORD OR A NUMBER. Bài đọc ghi \"six different categories\". Thí sinh chép \"different categories\" hoặc cắt thành \"category\".",
      "right": "Chép duy nhất từ \"categories\" để vừa khớp giới hạn một từ vừa khớp con số \"six\" đứng ngay phía trước.",
      "why": "Viết thừa một từ vượt giới hạn hoặc tự cắt đuôi -s làm sai ngữ pháp sau chữ six đều không được tính điểm."
    },
    "step4": {
      "b50": "Đọc câu hỏi rồi quét từng chữ giống hệt trong bài đọc, dễ bỏ lỡ khi bài đổi cách diễn đạt.",
      "b65": "Chỉ số thương hiệu thành phố Note: \"useful for local ________.\" Passage: \"The index is **especially valuable** to **city governments**.\" (ONE WORD): **governments**.",
      "why": "Hai kỹ thuật đã dùng: đoán trước cần danh từ chỉ nhóm người sau local, sau đó nối cặp đồng nghĩa useful với valuable để khoanh thẳng từ governments."
    },
    "step5": {
      "q": "Giới hạn: ONE WORD OR A NUMBER. Câu hỏi bài Happy Planet Index: \"Costa Rica scored high in the ________ survey.\" Bài đọc: \"The survey conducted in 2008 ranked Costa Rica first among 143 nations.\" Bạn điền gì?",
      "opts": [
        "in 2008",
        "2008",
        "143 nations"
      ],
      "ans": 1,
      "errCode": "R-V",
      "okWhy": "Chính xác: \"2008\" nằm gọn trong giới hạn một con số và khớp vị trí bổ nghĩa trước chữ survey.",
      "errWhy": "In 2008 có thêm giới từ thừa làm sai ngữ pháp sau mạo từ the, còn 143 nations chỉ số lượng quốc gia chứ không phải tên đợt khảo sát.",
      "errLabel": "Lỗi từ đồng nghĩa khi đọc"
    },
    "step6": {
      "prompt": "Điền đúng dạng từ vào câu ghi chú bài City Brands Index (giới hạn MỘT TỪ):",
      "template": "The survey divides global cities into six different ______ to measure their reputation.",
      "choices": [
        "category",
        "categories",
        "six categories"
      ],
      "ans": 1,
      "okWhy": "Chữ six different đòi hỏi danh từ số nhiều categories và đúng giới hạn một từ.",
      "errWhy": "Category thiếu số nhiều sau chữ six, còn six categories lặp chữ six và vượt giới hạn một từ.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc điền từ ghi chú"
      }
    }
  },
  {
    "num": 28,
    "id": "r-shortans",
    "alias": "reading-p1-short-answer",
    "skill": "reading",
    "part": "Bài đọc 1",
    "shortTitle": "Trả lời ngắn đúng giới hạn từ",
    "title": "Bài 28. Reading & Listening: Trả lời ngắn và bẫy giới hạn từ",
    "sub": "Gạch chân từ để hỏi, tính đúng giới hạn số + từ và chú ý bẫy chữ or.",
    "step1": {
      "headline": "Ở dạng trả lời ngắn (như bài Library Services và Crime Report trên lớp), lỗi hay gặp nhất là chép thừa giới từ hoặc thiếu một vế khi người nói dùng chữ or.",
      "example": "Câu hỏi (không quá hai từ và một số): \"**How long** can a recalled book be kept?\" Đáp án gọn: \"**7 working days**\".",
      "points": [
        "Khoanh tròn từ để hỏi (Who, Where, What, How long) và lưu ý một con số + hai từ vẫn hợp lệ trong giới hạn TWO WORDS AND/OR A NUMBER.",
        "Bẫy chữ or (như bài Crime Report): nhân chứng nói \"blue or green eyes\" thì phải ghi đủ cả hai màu \"blue or green\" mới trọn ý."
      ]
    },
    "step2": {
      "rows": [
        [
          "Số + Từ vẫn hợp lệ",
          "7 working days · 0800 666 000",
          "Con số không bị tính vào giới hạn số từ nếu đề ghi AND/OR A NUMBER."
        ],
        [
          "Bỏ mạo từ / giới từ thừa",
          "opposite the museum (3 từ)",
          "Cắt gọn chữ thừa để giữ đúng hạn mức 2 hoặc 3 từ."
        ],
        [
          "Bẫy liệt kê & chữ or",
          "music groups · blue or green",
          "Không chép lại mục đề đã in sẵn (như theatre) và giữ đủ cả hai màu sau or."
        ]
      ],
      "note": "Từ ghép có dấu gạch ngang (như low-cost, well-known) được tính là một từ duy nhất trong bài thi IELTS."
    },
    "step3": {
      "wrong": "Giới hạn: NO MORE THAN THREE WORDS. Câu hỏi Crime Report: \"What colour were the suspect's eyes?\" Nhân chứng: \"blue or green\". Thí sinh chỉ ghi \"blue\".",
      "right": "Ghi đầy đủ: \"blue or green\".",
      "why": "Nhân chứng không chắc mắt màu xanh dương hay xanh lá nên câu trả lời chỉ ghi một màu bị thiếu thông tin quan trọng."
    },
    "step4": {
      "b50": "Đọc câu dài rồi chép nguyên cụm bốn năm chữ cho yên tâm, dẫn tới vượt giới hạn từ.",
      "b65": "Library Services: \"A fine is charged for **overdue books**.\" Crime Report: \"It happened **opposite the museum**, where **loud music** was playing.\"",
      "why": "Hai kỹ thuật đã dùng: tách đúng cụm danh từ cốt lõi (overdue books, loud music) và cắt sạch động từ thừa để nằm gọn trong giới hạn ba từ."
    },
    "step5": {
      "q": "Giới hạn: NO MORE THAN TWO WORDS AND/OR A NUMBER. Câu hỏi: \"How long do borrowers have to return a recalled book?\" Băng đọc: \"You must bring it back within 7 working days.\" Đáp án nào hợp lệ nhất?",
      "opts": [
        "within 7 working days",
        "7 working days",
        "a week of working days"
      ],
      "ans": 1,
      "errCode": "DQ",
      "okWhy": "Chính xác: \"7 working days\" gồm 1 con số và 2 từ, vừa đủ nghĩa vừa khớp hoàn toàn giới hạn đề.",
      "errWhy": "Within 7 working days có 3 từ + 1 số (vượt giới hạn 2 từ), còn a week of working days dài 5 từ và tự đổi từ gốc.",
      "errLabel": "Lỗi đọc kỹ từ để hỏi và giới hạn từ"
    },
    "step6": {
      "prompt": "Chọn đáp án gọn đúng giới hạn KHÔNG QUÁ BA TỪ cho câu hỏi Báo cáo tội phạm:",
      "template": "Question: Where did the incident take place? Answer: ______.",
      "choices": [
        "right opposite the museum",
        "opposite the museum",
        "it happened opposite the museum"
      ],
      "ans": 1,
      "okWhy": "Opposite the museum gọn đúng 3 từ và trả lời chính xác câu hỏi địa điểm.",
      "errWhy": "Hai phương án còn lại đều có từ 4 từ trở lên, vượt giới hạn đề bài cho phép.",
      "practice": {
        "tab": "microtest",
        "id": "listening",
        "label": "Tầng 3: Làm đề Nghe trả lời ngắn"
      }
    }
  },
  {
    "num": 29,
    "id": "r-tfng",
    "alias": "reading-p1-tfng",
    "skill": "reading",
    "part": "Bài đọc 1",
    "shortTitle": "Đúng / Sai / Không đề cập",
    "title": "Bài 29. Reading: Phân biệt rõ FALSE với NOT GIVEN",
    "sub": "Kiểm chứng bằng chứng trực tiếp trong văn bản thay vì suy diễn ngoài đời.",
    "step1": {
      "headline": "Sự nhầm lẫn giữa FALSE và NOT GIVEN thường đến từ việc dùng kiến thức ngoài đời để tự đoán thêm. Mọi phán đoán đều chỉ dựa vào đúng câu dẫn chứng trong bài.",
      "example": "Bài đọc chỉ nêu giống lúa **SUSIBA2 giảm khí mê-tan**, không nhắc nông dân đã trồng đại trà chưa. Nhận định: **NOT GIVEN**.",
      "points": [
        "TRUE: bài đọc chứa ý trùng khớp với câu hỏi, thường được diễn đạt lại bằng từ đồng nghĩa.",
        "FALSE: bài đọc đưa ra thông tin trái ngược trực tiếp (lệch con số, ngược chiều so sánh, hoặc phủ định rõ ràng)."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 90\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"So sánh Đúng, Sai và Không có thông tin\">\n      <rect x=\"10\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#1E3A5F\" stroke-width=\"1.5\"/>\n      <text x=\"60\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"10\" font-weight=\"700\">ĐÚNG (TRUE)</text>\n      <text x=\"60\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Khớp ý qua cách</text>\n      <text x=\"60\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">diễn đạt tương đương</text>\n      <rect x=\"120\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#C83E37\" stroke-width=\"1.5\"/>\n      <text x=\"170\" y=\"36\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">SAI (FALSE)</text>\n      <text x=\"170\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Có dẫn chứng</text>\n      <text x=\"170\" y=\"66\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">ngược trực tiếp</text>\n      <rect x=\"230\" y=\"14\" width=\"100\" height=\"62\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#64748B\" stroke-width=\"1.5\"/>\n      <text x=\"280\" y=\"36\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">KHÔNG ĐỀ CẬP</text>\n      <text x=\"280\" y=\"53\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">Bài không đủ dữ kiện</text>\n      <text x=\"280\" y=\"66\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"10\">để bác hay nhận</text>\n    </svg>",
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
      "b65": "Passage: \"Vertical farms **currently grow** herbs **rather than** wheat.\" Statement: \"Vertical farms are **unable to** grow wheat in the future.\" Đáp án: **NOT GIVEN**.",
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
      "errWhy": "Mở cửa muộn hơn không đồng nghĩa với việc bài đọc khẳng định hay phủ định số bệnh nhân đông hơn.",
      "errLabel": "Lỗi phân biệt Sai và Không có thông tin"
    },
    "step6": {
      "prompt": "Điền nhãn đúng cho câu hỏi: Bài đọc chỉ nêu giống lúa SUSIBA2 giúp giảm khí mê-tan, không nhắc nông dân đã trồng rộng rãi chưa:",
      "template": "Statement: Most Asian farmers have already switched to SUSIBA2. Verdict: ______.",
      "choices": [
        "TRUE",
        "FALSE",
        "NOT GIVEN"
      ],
      "ans": 2,
      "okWhy": "Bài đọc không có dữ kiện khẳng định hay phủ định mức độ áp dụng đại trà nên chọn NOT GIVEN.",
      "errWhy": "Chỉ chọn FALSE khi có câu dẫn chứng bác bỏ trực tiếp; thiếu dữ kiện thì chọn NOT GIVEN.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc Đúng / Sai / Không có thông tin"
      }
    }
  },
  {
    "num": 30,
    "id": "r-ynng",
    "alias": "reading-p2-ynng",
    "skill": "reading",
    "part": "Bài đọc 2",
    "shortTitle": "Đọc đúng quan điểm tác giả",
    "title": "Bài 30. Reading: Đọc đúng quan điểm tác giả (YES / NO / NG)",
    "sub": "Tách biệt ý kiến của tác giả bài viết với lời trích dẫn của người khác.",
    "step1": {
      "headline": "Dạng YES / NO / NOT GIVEN kiểm tra xem câu hỏi có khớp với quan điểm của chính tác giả bài viết hay không, chứ không chỉ kiểm tra sự kiện thuần túy.",
      "example": "Bài đọc: \"Some economists claim taxes harm growth, **yet evidence suggests** this fear **is overstated**.\" (Quan điểm tác giả nằm sau chữ yet).",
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
      "b65": "Passage: \"Tech firms promise AI will replace teachers, **a prediction that ignores** the emotional support children need.\" Quan điểm tác giả: **NO**.",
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
      "errWhy": "Vế đầu là quan điểm của some city planners; thái độ thực của tác giả nằm sau chữ yet (merely attract more cars).",
      "errLabel": "Lỗi phân biệt Sai và Không có thông tin"
    },
    "step6": {
      "prompt": "Điền từ chuyển ý báo hiệu tác giả chuẩn bị bác bỏ quan điểm người khác vừa trích dẫn:",
      "template": "Some planners claim wider roads reduce traffic jams, ______ long-term data proves extra lanes attract more cars.",
      "choices": [
        "therefore",
        "yet",
        "moreover"
      ],
      "ans": 1,
      "okWhy": "Chữ yet đánh dấu bước ngoặt chuyển sang quan điểm thực sự đối lập của chính tác giả.",
      "errWhy": "Therefore và moreover nối ý cùng chiều, không phù hợp khi vế sau bác bỏ vế đầu.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc quan điểm tác giả"
      }
    }
  },
  {
    "num": 31,
    "id": "r-headings",
    "alias": "reading-p2-headings",
    "skill": "reading",
    "part": "Bài đọc 2",
    "shortTitle": "Chọn tiêu đề cho đoạn văn",
    "title": "Bài 31. Reading: Matching Headings theo trục ý toàn đoạn",
    "sub": "Tóm ý chính cả đoạn trước khi đối chiếu danh sách tiêu đề để né bẫy tiểu tiết.",
    "step1": {
      "headline": "Tiêu đề đúng (Heading) phải bao trùm mục đích chính của cả đoạn văn, không chỉ nhắc lại một ví dụ nhỏ nằm ở giữa đoạn.",
      "example": "Đoạn văn mở bằng quan điểm cũ, rồi chuyển ý \"**However, new scans revealed...**\" để nêu phát hiện mới. Tiêu đề đúng phải bao quát **sự thay đổi nhận thức**.",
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
      "b65": "Đoạn C: \"For decades, scholars praised ancient maps. **However, satellite imaging recently exposed** major coastal errors...\" Ý chính: **Evidence challenging earlier beliefs about ancient maps**.",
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
      "errWhy": "Câu 1 chỉ là bối cảnh dẫn nhập; trọng tâm cả đoạn nằm ở bước tiến công nghệ sau chữ Yet.",
      "errLabel": "Lỗi nắm ý chính toàn đoạn"
    },
    "step6": {
      "prompt": "Khi đọc đoạn văn chọn tiêu đề, bạn nên đặt trọng tâm vào vị trí nào ngay sau câu mở đoạn?",
      "template": "Nếu câu 2 mở đầu bằng từ chuyển ý ______, ý chính toàn đoạn thường nằm ngay phía sau nó.",
      "choices": [
        "For example",
        "Such as",
        "However"
      ],
      "ans": 2,
      "okWhy": "However hoặc Yet đánh dấu sự đảo chiều sang luận điểm thật sự của cả đoạn văn.",
      "errWhy": "For example và Such as chỉ mở đầu chi tiết ví dụ phụ minh họa.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc tổng hợp"
      }
    }
  },
  {
    "num": 32,
    "id": "r-features",
    "alias": "reading-p2-features",
    "skill": "reading",
    "part": "Bài đọc 2",
    "shortTitle": "Nối đặc điểm với tên riêng",
    "title": "Bài 32. Reading: Nối đặc điểm với tên riêng nhanh bằng kỹ thuật quét",
    "sub": "Khoanh toàn bộ tên riêng trước rồi đọc nối tiếp 1–2 câu xung quanh mỗi lần xuất hiện.",
    "step1": {
      "headline": "Câu hỏi Matching Features không đi theo thứ tự bài đọc, nhưng lại có ưu điểm rất lớn: tên riêng, năm tháng hoặc quốc gia cực kỳ dễ quét mắt.",
      "example": "Trong bài Bút bi, khoanh nhanh 3 tên riêng **John Loud (1888)**, **Ladislas Biro (1935)** và **Papermate (1950)** rồi đọc câu kế tiếp.",
      "points": [
        "Tên một nhà nghiên cứu hoặc công ty có thể xuất hiện ở 2–3 đoạn khác nhau trong bài; cần kiểm tra đủ tất cả các vị trí của tên đó.",
        "Luôn đọc thêm 1–2 câu ngay sau câu có tên riêng, vì bài đọc thường dùng đại từ (He adds, They warn) để nêu phát hiện chính của họ."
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
      "b65": "Passage: \"**Dr Patel** heads the coastal survey. **He warns that** rising salinity could cut rice yields by 20%.\" Khớp câu hỏi: \"a prediction about **reduced crop output**\".",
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
      "errWhy": "Câu chứa tên riêng là mốc định vị quan trọng, nhưng ý kiến của họ thường trải dài sang 1–2 câu liền kề phía sau.",
      "errLabel": "Lỗi đối chiếu ngữ pháp khi đọc"
    },
    "step6": {
      "prompt": "Điền thói quen đọc đúng ngay khi bạn tìm thấy tên một nhà khoa học trong bài Nối thông tin:",
      "template": "Sau câu giới thiệu tên \"Dr Patel\", hãy đọc tiếp 1–2 câu có đại từ ______ để bắt trọn kết luận của ông ấy.",
      "choices": [
        "He warns that",
        "In 1888",
        "However many cities"
      ],
      "ans": 0,
      "okWhy": "Câu đầu hay giới thiệu chức danh, còn quan điểm cốt lõi nằm ở câu sau qua đại từ thay thế He warns that.",
      "errWhy": "Bỏ qua câu tiếp theo chứa đại từ he/she là lý do phổ biến nhất khiến bạn hụt thông tin nối tên.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc Nối thông tin"
      }
    }
  },
  {
    "num": 33,
    "id": "r-endings",
    "alias": "reading-p3-endings",
    "skill": "reading",
    "part": "Bài đọc 3",
    "shortTitle": "Nối vế câu đúng ngữ pháp",
    "title": "Bài 33. Reading: Nối vế câu bằng lọc ngữ pháp và nghĩa",
    "sub": "Loại nhanh vế đuôi sai ngữ pháp trước khi kiểm chứng ý trong bài đọc.",
    "step1": {
      "headline": "Ở dạng Matching Sentence Endings, nửa đầu câu hỏi luôn đi theo đúng thứ tự bài đọc. Bạn có thể loại bỏ hơn nửa phương án sai chỉ bằng kiểm tra ngữ pháp nối câu.",
      "example": "Nửa đầu: \"Higher fuel taxes **encouraged factories**...\" (Cấu trúc encourage cần **to + động từ** nên loại ngay các đuôi khác).",
      "points": [
        "Đọc nửa đầu câu hỏi, khoanh tên riêng hoặc từ khóa rồi xác định đúng vị trí câu trong bài đọc trước.",
        "Dùng bộ lọc kép: vế đuôi đúng phải vừa nối mượt về mặt ngữ pháp (chia số ít/nhiều, giới từ, to + động từ nguyên mẫu) vừa khớp chính xác ý bài đọc."
      ]
    },
    "step2": {
      "rows": [
        [
          "Lọc cấu trúc động từ",
          "encourage + đối tượng + to + động từ nguyên mẫu · prevent + đối tượng + from + động từ đuôi -ing",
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
      "b65": "Passage: \"Stricter **carbon levies** prompted carmakers **to invest in battery plants**.\" Stem: \"New emissions fees pushed manufacturers...\" Đuôi khớp: \"**to expand electric battery production**\".",
      "why": "Hai kỹ thuật đã dùng: lọc nhanh động từ pushed + đối tượng + to + động từ nguyên mẫu để chọn nhóm đuôi bắt đầu bằng to, sau đó khớp nghĩa invest in battery plants với expand production."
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
      "okWhy": "Chính xác: động từ prompt đi với to + động từ nguyên mẫu (to start using) và ý nghĩa khớp hoàn toàn với adopt solar ovens trong bài.",
      "errWhy": "Cấu trúc prompt + đối tượng cần theo sau bằng to + động từ nguyên mẫu nguyên mẫu, đồng thời nội dung phải khớp việc chuyển sang lò năng lượng mặt trời.",
      "errLabel": "Lỗi đối chiếu ngữ pháp khi đọc"
    },
    "step6": {
      "prompt": "Điền cụm động từ khớp cấu trúc ngữ pháp của động từ prompt:",
      "template": "Higher electricity bills prompted small bakeries ______ solar-powered ovens.",
      "choices": [
        "switched to",
        "adopting",
        "to adopt"
      ],
      "ans": 2,
      "okWhy": "Cấu trúc đúng là prompt + đối tượng + to + động từ nguyên mẫu (to adopt).",
      "errWhy": "Switched to chia thì quá khứ thừa động từ chính, còn adopting sai cấu trúc sau prompt.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc nâng cao"
      }
    }
  },
  {
    "num": 34,
    "id": "r-mcq",
    "alias": "reading-p3-mcq",
    "skill": "reading",
    "part": "Bài đọc 3",
    "shortTitle": "Trắc nghiệm loại đáp án nhiễu",
    "title": "Bài 34. Reading: Trắc nghiệm nhiều lựa chọn và 3 bẫy nhiễu (bài trên lớp)",
    "sub": "Bắt đúng từ đồng nghĩa (downside), chuỗi nguyên nhân ban đầu và loại nhiễu trùng từ.",
    "step1": {
      "headline": "Qua các bài đọc bài học trên lớp (Rice & Global Warming, Air Conditioning 1902, Air Disasters), đáp án đúng trắc nghiệm luôn nằm ở ý paraphrase chứ không nằm ở câu có nhiều từ trùng nhất.",
      "example": "Câu hỏi: \"What is the **negative effect** of growing rice?\" Bài đọc: \"**The downside** is that rice paddies release 17% of methane.\"",
      "points": [
        "Đọc đoạn chứa dẫn chứng và tự trả lời bằng ý của bạn trước, sau đó mới so bốn lựa chọn A, B, C, D.",
        "Cảnh giác bẫy chuỗi sự kiện (Sequence Trap ở bài Air Disasters): phân biệt nguyên nhân khởi phát (bulkhead tore open) với hệ quả xảy ra sau đó (hydraulics failed)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Paraphrase ý chính",
          "negative effect = downside · printing plant = factory",
          "Willis Carrier phát minh điều hòa năm 1902 để giải quyết độ ẩm nhà in (factory)."
        ],
        [
          "Bẫy chuỗi sự kiện",
          "Initial cause (nguyên nhân gốc) vs Later effect",
          "Kiểm tra câu hỏi hỏi điểm khởi đầu hay hệ quả phía sau."
        ],
        [
          "Nhiễu cực đoan / nửa đúng",
          "only, always, completely · vế sau bịa thêm",
          "Đọc hết đến dấu chấm của từng đáp án trước khi chốt."
        ]
      ],
      "note": "Phương án nhặt nguyên xi 3–4 từ bắt mắt từ bài đọc thường ghép sai mối quan hệ; hãy ưu tiên kiểm tra phương án đổi cách diễn đạt trọn ý."
    },
    "step3": {
      "wrong": "Bài Air Conditioning: \"Willis Carrier built the first air conditioner in 1902 to control humidity in a Brooklyn printing plant.\" Thí sinh chọn \"to cool people's homes in summer\".",
      "right": "Chọn \"to solve a technical problem in a factory\" (printing plant được paraphrase thành factory).",
      "why": "Máy điều hòa đầu tiên được làm cho nhà máy in ấn kiểm soát độ ẩm giấy, không phải để làm mát nhà ở."
    },
    "step4": {
      "b50": "Đọc câu hỏi rồi quét ngay 4 đáp án A, B, C, D xem đáp án nào có nhiều từ trùng bài đọc nhất để chọn.",
      "b65": "Bài Rice: \"The **downside** is that flooded rice paddies produce **17% of global methane**.\" Câu hỏi: \"**negative effect** of rice cultivation\" khớp **releasing a major greenhouse gas**.",
      "why": "Hai kỹ thuật đã dùng: nối trực tiếp cặp từ đồng nghĩa downside với negative effect và quy chiếu methane thành greenhouse gas."
    },
    "step5": {
      "q": "Bài đọc (bài trên lớp): \"In 1902, Willis Carrier designed the first electrical air-conditioning unit to stop paper from expanding due to humidity at a Brooklyn printing plant.\" Mục đích ban đầu của phát minh này là gì?",
      "opts": [
        "To make residential apartments cooler during hot summers.",
        "To reduce electricity costs for printing companies.",
        "To solve a humidity problem inside a factory."
      ],
      "ans": 2,
      "errCode": "R-V",
      "okWhy": "Chính xác: printing plant được diễn đạt lại thành factory, khớp trực tiếp với lý do kiểm soát độ ẩm giấy in.",
      "errWhy": "Bài đọc không nói về làm mát căn hộ hay giảm tiền điện; mục đích ban đầu là xử lý độ ẩm trong nhà máy in.",
      "errLabel": "Lỗi từ đồng nghĩa khi đọc"
    },
    "step6": {
      "prompt": "Điền cụm diễn đạt đồng nghĩa khớp với \"Brooklyn printing plant\" trong bài Máy điều hòa (1902):",
      "template": "Willis Carrier built the first air conditioner to solve a humidity problem inside ______.",
      "choices": [
        "a factory",
        "a private flat",
        "a shopping mall"
      ],
      "ans": 0,
      "okWhy": "Printing plant (nhà máy in) được diễn đạt lại gọn gàng thành a factory trong đáp án trắc nghiệm.",
      "errWhy": "Phát minh năm 1902 phục vụ kiểm soát độ ẩm giấy trong xưởng in, không phải nhà ở hay trung tâm mua sắm.",
      "practice": {
        "tab": "microtest",
        "id": "reading",
        "label": "Tầng 3: Làm đề Đọc Trắc nghiệm nhiều lựa chọn"
      }
    }
  },
  {
    "num": 35,
    "id": "l-form",
    "alias": "listening-p1-distractor",
    "skill": "listening",
    "part": "Phần 1",
    "shortTitle": "Nghe Phần 1: Bẫy tự sửa",
    "title": "Bài 35. Nghe Phần 1: Bẫy tự sửa, thì và số (Collins & Lesson 4)",
    "sub": "Nghe trọn câu chốt sau tín hiệu đính chính, phân biệt -teen/-ty và tầng trệt Anh–Anh.",
    "step1": {
      "headline": "Trong bài nghe trên lớp (Collins Unit 1 và Homestay Interview), người nói thường đưa một ngày, môn thể thao hay phương tiện cũ rồi lập tức đính chính ngay sau đó.",
      "example": "Băng đọc: \"Is that the 23rd of July? **No, that is Saturday**, so it must be **the 24th**.\" (Chốt ngày sau tín hiệu sửa: **24th**).",
      "points": [
        "Bẫy quá khứ & từ chối (Homestay Interview): \"I joined handball, then stopped. Now I play tennis\" và \"The bus is always late, so I take the train.\"",
        "Chú ý ba chi tiết Anh–Anh: số -teen nhấn âm cuối (thir-TEEN) khác -ty nhấn âm đầu (THIR-ty); số 0 đọc là oh; tầng trệt là ground floor."
      ]
    },
    "step2": {
      "rows": [
        [
          "Tín hiệu tự sửa",
          "No, wait / Actually / Stopped / Now I...",
          "Thông tin hiện hành nằm ngay sau tín hiệu đính chính."
        ],
        [
          "Cặp số -teen vs -ty",
          "13 (thir-TEEN) vs 30 (THIR-ty)",
          "Số -teen kéo dài âm cuối; số -ty nhấn mạnh và gọn ở âm đầu."
        ],
        [
          "Đánh vần & Tầng Anh–Anh",
          "G-E-O-double F-R-E-Y · 0 = oh · ground floor",
          "Kiểm tra chữ double + ký tự và số tầng tính từ ground floor."
        ]
      ],
      "note": "Trong 30 giây đọc trước đề Nghe Phần 1, hãy ghi nhanh bên cạnh mỗi chỗ trống loại thông tin cần nghe: ngày tháng, môn thể thao, phương tiện hay tên riêng."
    },
    "step3": {
      "wrong": "Homestay Interview: \"I used to play handball at school, but I stopped. Now I play tennis every weekend.\" Thí sinh nghe chữ handball đầu tiên nên điền luôn handball.",
      "right": "Ghi \"tennis\" vì handball chỉ là thói quen cũ đã dừng (stopped), còn hiện tại là Now I play tennis.",
      "why": "Dừng tập trung ngay khi nghe thấy môn thể thao đầu tiên làm bạn bỏ lỡ động từ phủ định stopped ở vế kế tiếp."
    },
    "step4": {
      "b50": "Nghe thấy phương tiện hoặc ngày đầu tiên là chốt ngay đáp án, bỏ qua phần lý do từ chối phía sau.",
      "b65": "Homestay Interview: \"I tried taking **the bus**, **but it is always late**, so I usually **catch the train** instead.\" Chốt đáp án: **train**.",
      "why": "Hai kỹ thuật đã dùng: chờ qua từ bẻ lái but kèm lý do từ chối (always late) và chốt đúng danh từ nằm sau cụm so ... instead."
    },
    "step5": {
      "q": "Audio (Collins Unit 1): \"Let us book the flight for Saturday the 23rd of July. Oh wait, the conference starts on Monday, so flying on Sunday the 24th is much better.\" Bạn điền ngày nào?",
      "opts": [
        "24th July",
        "23rd July",
        "Saturday"
      ],
      "ans": 0,
      "errCode": "AT",
      "okWhy": "Chính xác: ngày 23 và thứ Bảy là dự tính ban đầu; sau tín hiệu Oh wait, người nói chốt ngày 24 tháng 7.",
      "errWhy": "Cần nghe hết câu qua tín hiệu đính chính Oh wait để lấy ngày cuối cùng được thống nhất.",
      "errLabel": "Lỗi bẫy tự sửa và đồng ý một phần khi nghe"
    },
    "step6": {
      "prompt": "Điền tín hiệu đính chính báo hiệu người nói chuẩn bị sửa lại thông tin ban đầu:",
      "template": "Let us book the flight for 23rd July. ______, that is Saturday, so make it the 24th instead.",
      "choices": [
        "Oh sorry",
        "For example",
        "Furthermore"
      ],
      "ans": 0,
      "okWhy": "Cụm Oh sorry, Actually hoặc Wait báo hiệu con số đúng nằm ngay phía sau.",
      "errWhy": "For example và Furthermore không phải tín hiệu tự sửa lỗi trong hội thoại.",
      "practice": {
        "tab": "microtest",
        "id": "listening",
        "label": "Tầng 3: Làm đề Nghe bẫy tự sửa"
      }
    }
  },
  {
    "num": 36,
    "id": "l-maps",
    "alias": "listening-p2-maps",
    "skill": "listening",
    "part": "Phần 2",
    "shortTitle": "Nghe Phần 2: Định hướng bản đồ",
    "title": "Bài 36. Nghe Phần 2: Định hướng bản đồ và vị trí (Bookshop)",
    "sub": "Bám điểm xuất phát, phân biệt phía trước/sau và nghe kỹ cụm chỉ hướng.",
    "step1": {
      "headline": "Trong Nghe Phần 2 (như bài Bookshop Departments hay sơ đồ khu cắm trại PS Camping trên lớp), người nói thường mô tả vị trí theo lối đi từ cửa vào hoặc khu trung tâm.",
      "example": "Hiệu sách: \"Stationery is **right at the back** so customers walk through the shop, while newspapers sit **at the front**.\"",
      "points": [
        "Trước khi băng chạy, tìm ngay cửa chính (Main Entrance / Front) và các mốc đã có tên (central areas, reception) để giữ định hướng.",
        "Nắm chắc cụm vị trí cốt lõi: opposite (đối diện bên kia lối đi), adjacent to (sát cạnh), at the back / front, in the central areas."
      ]
    },
    "step2": {
      "rows": [
        [
          "Đi thẳng & Rẽ",
          "go straight ahead · take the first turning on the left",
          "Dùng đầu bút di chuyển theo đúng lộ trình người nói."
        ],
        [
          "Đối diện & Sát cạnh",
          "directly opposite · adjacent to · in the central areas",
          "Washing machines ở bài PS Camping nằm tại the central areas."
        ],
        [
          "Trước / Sau / Góc",
          "at the front · right at the back · just before the bridge",
          "Nghe kỹ lý do vị trí để không chọn nhầm hai khu đầu cuối."
        ]
      ],
      "note": "Mỗi câu hỏi mới trên bản đồ thường bắt đầu lại từ cổng chính hoặc điểm mốc lớn vừa nhắc, nên nếu lỡ một câu hãy lập tức bám theo mốc lớn kế tiếp."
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
      "errWhy": "Cần bám đúng chuỗi hành động theo thứ tự thời gian: qua vườn hồng, rẽ trái ở đài phun nước, rồi mới nhìn sang bên phải.",
      "errLabel": "Lỗi bẫy tự sửa và đồng ý một phần khi nghe"
    },
    "step6": {
      "prompt": "Điền giới từ vị trí chuẩn khi tiệm quà tặng nằm phía bên kia sảnh nhìn thẳng sang cửa ra:",
      "template": "Walk past the ticket desk, and the gift shop is located directly ______ the exits.",
      "choices": [
        "opposite",
        "inside",
        "before"
      ],
      "ans": 0,
      "okWhy": "Opposite diễn tả hai địa điểm nằm đối diện nhau qua một khoảng sảnh hoặc con đường.",
      "errWhy": "Inside mang nghĩa ở bên trong còn before mang nghĩa ở trước khi tới cửa ra.",
      "practice": {
        "tab": "microtest",
        "id": "listening",
        "label": "Tầng 3: Làm đề Nghe Bản đồ & Vị trí"
      }
    }
  },
  {
    "num": 37,
    "id": "l-part3",
    "alias": "listening-p3-partly-agree",
    "skill": "listening",
    "part": "Phần 3",
    "shortTitle": "Nghe Phần 3: Đồng ý một phần",
    "title": "Bài 37. Nghe Phần 3: Đồng ý một phần và bẫy chi tiết (bài trên lớp)",
    "sub": "Chờ câu chốt cuối cùng của hai người và cảnh giác bẫy số ngày / từ originally.",
    "step1": {
      "headline": "Qua các bài hội thoại trên lớp (Fashion Event, Art History Group Project, Award Dinner Caterers), người nói luôn tung ra phương án ban đầu rồi mới chỉnh lại khi trao đổi.",
      "example": "Sự kiện thời trang: \"We booked the venue for three days: **Wednesday is setup**, so **the event itself is on the next two days**.\"",
      "points": [
        "Cẩn thận với kiểu đồng ý một phần (\"That is true, but...\", \"Fair point, though...\") và bẫy từ thời gian như originally (ý định ban đầu, sau đó đổi).",
        "Trong bài Art History và Caterers, nghe rõ ai chốt cuối cùng: Mandy gợi ý hai họa sĩ, còn Beth thêm Botticelli vì phong cách khác biệt (very different)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Đồng ý một phần",
          "That is true, but... · Fair point, though...",
          "Vế sau chữ but mới là lý do bác bỏ hoặc đề xuất chính."
        ],
        [
          "Bẫy tổng vs phần thật",
          "Venue 3 days = 1 day setup + 2 days event",
          "Tách ngày chuẩn bị khỏi số ngày diễn ra sự kiện thật."
        ],
        [
          "Bẫy từ originally",
          "Mandy originally suggested a single painter",
          "Phân biệt ý định ban đầu với quyết định sau khi cả nhóm bàn lại."
        ]
      ],
      "note": "Trong Phần 3, đáp án đúng thường paraphrase lại kết luận chung (ví dụ \"the structure was good\" tương đương \"organized\", \"a checklist\" tương đương \"a list of things to be done\")."
    },
    "step3": {
      "wrong": "Fashion Event: \"We have the hall for three days from Wednesday to Friday. Wednesday is for setting up, and the event itself runs on Thursday and Friday.\" Thí sinh chọn 3 days.",
      "right": "Chọn 2 days vì câu hỏi hỏi thời lượng của chính sự kiện (the event itself), không tính ngày dựng sân khấu.",
      "why": "Nghe thấy con số 3 days đầu tiên mà bỏ qua phần tách ngày dựng sân khấu là bẫy rất phổ biến ở Nghe trắc nghiệm nhiều lựa chọn."
    },
    "step4": {
      "b50": "Nghe một sinh viên khen ý tưởng đầu tiên là chọn ngay phương án đó, bỏ lỡ lượt chốt sau cùng.",
      "b65": "Caterers: \"Silver Service is **the cheapest**, **but** Master Caterer is **more reliable** even with a 50% **advance**, so let us **go with Master Caterer**.\"",
      "why": "Hai kỹ thuật đã dùng: đối chiếu từ bẻ lái but sau thông tin giá rẻ và chờ đúng cụm chốt quyết định go with Master Caterer."
    },
    "step5": {
      "q": "Đoạn thoại (Fashion Event): Harry nói: \"We hired the hall for three days, from Wednesday to Friday.\" Christine thêm: \"Yes, Wednesday is just for setting up the stage; the fashion show itself lasts the next two days.\" Sự kiện thời trang diễn ra trong mấy ngày?",
      "opts": [
        "3 ngày.",
        "1 ngày.",
        "2 ngày."
      ],
      "ans": 2,
      "errCode": "AT",
      "okWhy": "Chính xác: thứ Tư chỉ để dựng sân khấu (setting up), còn bản thân sự kiện diễn ra trong hai ngày tiếp theo.",
      "errWhy": "3 ngày là tổng thời gian thuê hội trường bao gồm cả ngày chuẩn bị, không phải số ngày diễn ra sự kiện.",
      "errLabel": "Lỗi bẫy tự sửa và đồng ý một phần khi nghe"
    },
    "step6": {
      "prompt": "Điền từ chuyển ý báo hiệu người nói chỉ đồng ý xã giao một phần rồi chuẩn bị phản bác:",
      "template": "That is true, hiring a live band sounds fun, ______ it would exceed our student budget.",
      "choices": [
        "and",
        "so",
        "but"
      ],
      "ans": 2,
      "okWhy": "Cấu trúc That is true, ... but ... báo hiệu vế sau chữ but mới là lý do bác bỏ đề xuất.",
      "errWhy": "And và so nối hai vế cùng chiều, không phù hợp với lý do phản đối ngân sách ở vế sau.",
      "practice": {
        "tab": "microtest",
        "id": "listening",
        "label": "Tầng 3: Làm đề Nghe Thảo luận nhóm"
      }
    }
  },
  {
    "num": 38,
    "id": "l-lecture",
    "alias": "listening-p4-signposting",
    "skill": "listening",
    "part": "Phần 4",
    "shortTitle": "Nghe Phần 4: Biển báo chuyển mục",
    "title": "Bài 38. Nghe Phần 4: Bài giảng học thuật, Paraphrase và đuôi -s",
    "sub": "Theo kịp 10 câu liên tiếp bằng từ dẫn mục và kiểm tra âm cuối (Medical & Animals).",
    "step1": {
      "headline": "Ở các bài giảng trên lớp (Medical Discoveries, Animals Self-Medication và Social Contact in the UK), diễn giả luôn dùng từ dẫn mục và đổi cách diễn đạt ngay trước đáp án.",
      "example": "Khám phá y học: Đề ghi \"**detailed pictures**\"; bài giảng đọc \"hundreds of **beautiful illustrations**\" (Henry Gray, 1858).",
      "points": [
        "Bám chặt tiêu đề phụ và biển báo chuyển mục (Turning now to..., Moving on to..., Another fascinating case is...) để mắt luôn chạy khớp với tốc độ băng.",
        "Kiểm tra kỹ đuôi số nhiều -s/-es (như \"local customs\" trong bài Social Contact) và mối nối tên riêng với phát hiện (Macaw ăn đất sét, chim chà kiến lấy formic acid)."
      ]
    },
    "step2": {
      "rows": [
        [
          "Biển báo chuyển mục",
          "Moving on to... · Turning now to... · Now let us look at...",
          "Báo hiệu mắt dịch ngay sang gạch đầu dòng kế tiếp."
        ],
        [
          "Paraphrase học thuật",
          "detailed pictures = illustrations · neutralise poisons = clay",
          "Nghe ý chung thay vì chờ đúng từng chữ in trên đề."
        ],
        [
          "Kiểm tra âm cuối -s",
          "learn about local customs · faced severe shortages",
          "Không có a/an trước danh từ đếm được thì kiểm tra ngay đuôi -s."
        ]
      ],
      "note": "Trong bài Animals Self-Medication, dấu hiệu nhận biết động vật tự chữa bệnh là chúng chỉ ăn loại cây/đất đó vào những thời điểm nhất định (at certain times), không ăn hằng ngày."
    },
    "step3": {
      "wrong": "Bài Social Contact in the UK: \"International students should learn about the language and local ________.\" Băng đọc \"local customs\", thí sinh chỉ ghi \"custom\".",
      "right": "Viết đầy đủ dạng số nhiều \"customs\".",
      "why": "Custom (phong tục tập quán) là danh từ đếm được và trước đó không có mạo từ a/an nên dạng số nhiều customs mới đúng cả âm nghe lẫn ngữ pháp."
    },
    "step4": {
      "b50": "Nghe từng chữ rời rạc nên khi thấy từ trên đề bị đổi sang từ đồng nghĩa thì bỏ lỡ đáp án.",
      "b65": "Lecture: \"**Turning now to** self-medication in birds, over 200 species rub **ants** on their feathers because **formic acid** kills tiny parasites.\"",
      "why": "Hai kỹ thuật đã dùng: bám biển báo Turning now to để khóa đúng mục nói về loài chim và nối danh từ chính ants với công dụng của formic acid."
    },
    "step5": {
      "q": "Đề Nghe Phần 4 (ONE WORD ONLY): \"Newcomers can settle in faster by learning the language and local ________.\" Băng nói: \"Understanding both the language and local customs makes a huge difference.\" Đáp án nào đúng?",
      "opts": [
        "customs",
        "custom",
        "local customs"
      ],
      "ans": 0,
      "errCode": "WF",
      "okWhy": "Chính xác: \"customs\" giữ đúng dạng số nhiều theo băng nghe và khớp giới hạn ONE WORD ONLY.",
      "errWhy": "Local customs có hai từ vượt giới hạn, còn bỏ đuôi -s thành custom sẽ thiếu âm cuối và sai ngữ pháp.",
      "errLabel": "Lỗi thiếu âm cuối số nhiều khi nghe"
    },
    "step6": {
      "prompt": "Điền đúng dạng số nhiều của danh từ trong bài nghe Social Contact in the UK:",
      "template": "Newcomers can adapt more smoothly by learning the language and local ______.",
      "choices": [
        "custom",
        "customs",
        "a customs"
      ],
      "ans": 1,
      "okWhy": "Local customs (phong tục tập quán địa phương) luôn giữ đuôi số nhiều -s khi không có mạo từ a/an.",
      "errWhy": "Custom đếm được nên không đứng trần số ít, và không ghép mạo từ a với danh từ số nhiều.",
      "practice": {
        "tab": "microtest",
        "id": "listening",
        "label": "Tầng 3: Luyện Nghe chép chính tả âm cuối"
      }
    }
  },
  {
    "num": 39,
    "id": "s-part1",
    "alias": "speaking-p1-then-now",
    "skill": "speaking",
    "part": "Phần 1",
    "shortTitle": "Nói Phần 1: Trước đây & Hiện tại",
    "title": "Bài 39. Nói Phần 1: Khung Then–Change–Now và 3 công cụ mở ý",
    "sub": "Trả lời tự nhiên 3–4 câu về Bạn bè, Nhà ở và Sở thích đúng bài mẫu trên lớp.",
    "step1": {
      "headline": "Theo giáo án Core 2 Speaking, cách dễ nhất để thoát câu trả lời cụt 1 dòng là dùng khung Then – Change – Now hoặc 3 công cụ: Kể chuyện ngắn, Hỏi Ai, Cái gì, Khi nào, Ở đâu, Tại sao và Kết hợp.",
      "example": "Bạn bè: \"**Back in high school, I used to** hang out daily. **Since I started working**, we **meet up** once or twice a month.\"",
      "points": [
        "Mở đầu thẳng vào câu hỏi, lùi về quá khứ bằng used to, đánh dấu bước ngoặt bằng Since I started..., rồi chốt thói quen hiện tại bằng these days / tend to.",
        "Ghi nhớ cụm động từ thể thao (bài trên lớp): play + bóng/đối kháng (tennis, chess), do + cá nhân (gymnastics, yoga), go + đuôi -ing (swimming, skiing)."
      ]
    },
    "step2": {
      "rows": [
        [
          "1. Trả lời + Then",
          "Not as much as I would like. Back in high school, I used to...",
          "Đưa thẳng câu trả lời và thì quá khứ vào câu đầu."
        ],
        [
          "2. Bước ngoặt (Change)",
          "But since I started working, we have all become much busier...",
          "Tự động nâng điểm ngữ pháp bằng Hiện tại hoàn thành."
        ],
        [
          "3. Hiện tại (Now) + Sở thích",
          "So these days we meet up... / Outdoor walks do wonders for me.",
          "Dùng cụm nâng cao tự nhiên: do wonders for, be inclined towards."
        ]
      ],
      "note": "Ba công cụ mở rộng Part 1 trên lớp: (1) Narrative kể nhanh Then–Change–Now, (2) hỏi Ai, Ở đâu, Khi nào, Tại sao, hoặc (3) Mix kết hợp cả hai trong 20–30 giây."
    },
    "step3": {
      "wrong": "Giám khảo: \"Do you like sports?\" Thí sinh đáp: \"Yes, I play swimming and I do football because it is good.\"",
      "right": "Đáp chuẩn động từ & khung thời gian: \"Quite a lot, actually. I used to play football every weekend at university, though these days I go swimming to unwind after a hectic workday.\"",
      "why": "Swimming đi với go (go swimming) còn football đi với play (play football), đồng thời mở rộng bằng khung Then–Change–Now tự nhiên hơn."
    },
    "step4": {
      "b50": "Do you prefer a house or an apartment? I prefer a flat because it is near my work and has nice facilities.",
      "b65": "To be honest, I **am more inclined towards** residing in a flat, mainly because it sits **within walking distance of** my office and offers **modern amenities**.",
      "why": "Hai kỹ thuật đã dùng: nâng động từ prefer thành be inclined towards và thay cụm cơ bản near/nice facilities bằng within walking distance of và modern amenities."
    },
    "step5": {
      "q": "Câu trả lời Nói Phần 1 nào dùng đúng động từ thể thao (play / do / go) và mở rộng tự nhiên theo khung Then–Change–Now?",
      "opts": [
        "Yes, I like sports. I play swimming every week.",
        "Actually, I used to play basketball in college, but since starting work, I mostly go jogging in the park because it does wonders for my stress.",
        "I do football and go gymnastics every morning for two minutes."
      ],
      "ans": 1,
      "errCode": "S-F",
      "okWhy": "Chính xác: dùng chuẩn play basketball, go jogging, kết hợp mượt Then–Change–Now và cụm nâng cao does wonders for.",
      "errWhy": "Swimming/jogging đi với go, football/basketball đi với play và gymnastics đi với do.",
      "errLabel": "Lỗi độ trôi chảy khi nói"
    },
    "step6": {
      "prompt": "Điền đúng động từ thể thao đi cùng môn bơi lội cho câu trả lời Nói Phần 1:",
      "template": "I used to play football in college, but these days I usually ______ swimming to unwind.",
      "choices": [
        "play",
        "do",
        "go"
      ],
      "ans": 2,
      "okWhy": "Các môn vận động kết thúc bằng đuôi -ing (swimming, jogging, skiing) luôn đi với động từ go.",
      "errWhy": "Play dùng cho môn chơi bóng/đối kháng còn do dùng cho môn rèn luyện cá nhân như yoga, gymnastics.",
      "practice": {
        "tab": "speaking",
        "id": "part1",
        "label": "Tầng 3: Luyện Nói Phần 1 bấm giờ"
      }
    }
  },
  {
    "num": 40,
    "id": "s-part2",
    "alias": "speaking-p2-narrative",
    "skill": "speaking",
    "part": "Phần 2",
    "shortTitle": "Nói Phần 2: Kể chuyện 4 chặng",
    "title": "Bài 40. Nói Phần 2: 4 chặng kể chuyện và Show, Don't Tell",
    "sub": "Kể khoảnh khắc sống động như bài mẫu Ms Hoa thay vì liệt kê tính từ rời rạc.",
    "step1": {
      "headline": "Giáo án bài học trên lớp và Core 2 chỉ ra sự khác biệt lớn nhất giữa mức nền và mức mục tiêu ở Phần 2: đừng chỉ liệt kê tính từ (\"kind, helpful\"), hãy kể một cảnh thật chứng minh điều đó (Show, Don't Tell).",
      "example": "Cô giáo Hoa: Thay vì chỉ nói \"she was patient\", hãy kể \"**when I froze during a talk, she stayed 20 minutes after class to practise with me**.\"",
      "points": [
        "Bốn chặng chuẩn trên lớp cho trọn 2 phút: 1. Set the scene (bối cảnh), 2. The story (kể 1 tình huống cụ thể), 3. The feeling (cảm xúc lúc đó), 4. Why it matters (ý nghĩa đến nay).",
        "Trong 60 giây chuẩn bị, chỉ ghi 8–10 từ khóa cho 4 chặng và nâng tính từ quen: kind thành considerate, friendly thành approachable, calm thành level-headed."
      ]
    },
    "step2": {
      "svg": "<svg viewBox=\"0 0 340 94\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Bốn chặng kể chuyện Nói Phần 2 trên lớp\">\n      <path d=\"M24 70 C80 68, 130 52, 196 22 C236 22, 274 48, 316 58\" stroke=\"#C83E37\" stroke-width=\"2.5\" fill=\"none\"/>\n      <circle cx=\"28\" cy=\"70\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"48\" y=\"86\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">1. Bối cảnh</text>\n      <circle cx=\"116\" cy=\"54\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"122\" y=\"72\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">2. Câu chuyện</text>\n      <circle cx=\"196\" cy=\"22\" r=\"4.5\" fill=\"#C83E37\"/>\n      <text x=\"196\" y=\"13\" text-anchor=\"middle\" fill=\"#C83E37\" font-size=\"10\" font-weight=\"700\">3. Cảm xúc</text>\n      <circle cx=\"312\" cy=\"57\" r=\"4\" fill=\"#1E3A5F\"/>\n      <text x=\"286\" y=\"78\" text-anchor=\"middle\" fill=\"#1E3A5F\" font-size=\"9.5\" font-weight=\"700\">4. Ý nghĩa</text>\n    </svg>",
      "rows": [
        [
          "1. Set the scene (20s)",
          "Ai / Ở đâu / Khi nào",
          "I would like to talk about Ms Hoa, my university lecturer two years ago."
        ],
        [
          "2. The story (50s)",
          "Show, Don't Tell bằng 1 cảnh thật",
          "Once I froze mid-speech, and she stayed 20 minutes after class to coach me."
        ],
        [
          "3. Feeling & 4. Why it matters (50s)",
          "Cảm xúc & Ảnh hưởng dài lâu",
          "I felt relieved and grateful; her approachable style still shapes how I speak today."
        ]
      ],
      "note": "Nếu chợt quên một từ tiếng Anh giữa bài nói, mô tả vòng công dụng của vật đó bằng từ đơn giản ngay lập tức thay vì im lặng đứng hình."
    },
    "step3": {
      "wrong": "Bài mẫu A (liệt kê tính từ): \"Ms Hoa is very kind, friendly, nice, helpful and calm. She is a good teacher and I really like her.\" (Hết ý ở giây thứ 40).",
      "right": "Bài mẫu B (Show, Don't Tell): \"She is remarkably approachable and considerate. I still remember freezing during a class talk, and she stayed 20 minutes afterward to help me rebuild my confidence.\"",
      "why": "Một cảnh chuyện cụ thể vừa chứng minh tính cách thật hơn vừa giúp bạn kéo dài bài nói tự nhiên trọn 2 phút."
    },
    "step4": {
      "b50": "I want to live in a big, quiet apartment near the city with a nice view. It is simple and relaxing.",
      "b65": "Ideally, I would love to **reside in a spacious, minimalist flat** with **breathtaking views**, situated in a **tranquil area** where I can **recharge my batteries** after work.",
      "why": "Hai kỹ thuật đã dùng: thay loạt tính từ cơ bản (big, quiet, nice, simple) bằng bộ từ nâng cao bài Nhà ở (spacious, tranquil, minimalist, breathtaking) và thêm cụm thành ngữ recharge my batteries."
    },
    "step5": {
      "q": "Theo nguyên tắc \"Show, Don't Tell\" (bài mẫu cô giáo Ms Hoa), cách nào giúp bạn nói trọn 2 phút và tạo ấn tượng tốt hơn?",
      "opts": [
        "Liệt kê 8 tính từ khen ngợi liên tiếp trong 30 giây đầu.",
        "Kể một khoảnh khắc cụ thể thể hiện sự kiên nhẫn của người đó theo 4 chặng Set the scene, The story, The feeling và Why it matters.",
        "Đọc lại nguyên văn từng câu hỏi trên thẻ gợi ý rồi trả lời mỗi câu một dòng."
      ],
      "ans": 1,
      "errCode": "S-V",
      "okWhy": "Chính xác: kể một tình huống cụ thể theo 4 chặng vừa thể hiện rõ tính cách vừa giúp bạn giữ mạch nói tự nhiên trọn 2 phút.",
      "errWhy": "Liệt kê tính từ rời rạc hoặc trả lời từng dòng ngắn rất dễ làm bạn hết ý trước mốc 1 phút.",
      "errLabel": "Lỗi chọn từ khi nói"
    },
    "step6": {
      "prompt": "Điền tính từ nâng cấp tự nhiên thay cho từ đơn giản \"friendly\" khi tả cô giáo (Nói Phần 2):",
      "template": "Ms Hoa was remarkably ______, so every student felt comfortable asking her questions after class.",
      "choices": [
        "approachable",
        "hectic",
        "overdue"
      ],
      "ans": 0,
      "okWhy": "Approachable mang nghĩa dễ gần, cởi mở, khớp hoàn toàn với hành động học sinh thoải mái hỏi bài.",
      "errWhy": "Hectic mang nghĩa bận rộn quay cuồng còn overdue là quá hạn (sách/hóa đơn).",
      "practice": {
        "tab": "speaking",
        "id": "part2",
        "label": "Tầng 3: Luyện Nói Phần 2 (4 thẻ gợi ý)"
      }
    }
  },
  {
    "num": 41,
    "id": "s-part3",
    "alias": "speaking-p3-are",
    "skill": "speaking",
    "part": "Phần 3",
    "shortTitle": "Nói Phần 3: Mở rộng ý xã hội",
    "title": "Bài 41. Nói Phần 3: 5 dạng câu hỏi và 5 từ nối lý do (bài trên lớp)",
    "sub": "Nhận diện nhanh 5 dạng câu hỏi xã hội và triển khai mượt bằng Trả lời trực tiếp, Lý do và Ví dụ.",
    "step1": {
      "headline": "Giáo án bài học trên lớp tổng hợp trọn vẹn 5 dạng câu hỏi Nói Phần 3: Đề xuất (Suggestion), Quan điểm (Opinion), So sánh (Comparison), Nguyên nhân (Reason) và Dự đoán (Speculation).",
      "example": "Trả lời mở rộng: \"Many adults struggle to keep hobbies, **mainly due to** long working hours; **for instance**, staff often answer emails at night.\"",
      "points": [
        "Mở rộng góc nhìn từ cá nhân (I) sang xã hội (young workers, urban families, companies) và đi theo 3 bước Trả lời trực tiếp, Lý do và Ví dụ (Answer, Reason, Example).",
        "Xoay vòng 5 nhóm từ nối lý do chuẩn trên lớp: because/since/as (+ S+V), due to/owing to (+ cụm danh từ), This is because..., The main reason is that..., và as a result of."
      ]
    },
    "step2": {
      "rows": [
        [
          "5 dạng câu hỏi Phần 3",
          "Suggestion · Opinion · Comparison · Reason · Speculation",
          "Xác định ngay dạng câu hỏi trong 2 giây để chọn mẫu mở đầu khớp."
        ],
        [
          "5 từ nối lý do (bài trên lớp)",
          "because / since · due to / owing to · The main reason is that",
          "Đổi linh hoạt giữa mệnh đề (because) và cụm danh từ (due to)."
        ],
        [
          "Khung Trả lời trực tiếp, Lý do và Ví dụ",
          "Answer (xã hội) · Reason (lăng kính) · Example (thực tế)",
          "Thêm 1 ví dụ nhóm người cụ thể (For instance, busy parents...)."
        ]
      ],
      "note": "Với dạng Suggestion (What can companies do?) dùng should / could; với dạng Speculation (How will it change?) dùng is likely to / may."
    },
    "step3": {
      "wrong": "Giám khảo hỏi Reason: \"Why do people have less leisure time?\" Thí sinh đáp: \"Due to they work very late every day, and in my house my brother is always tired.\"",
      "right": "Sửa ngữ pháp và góc nhìn: \"The main reason is that office culture has become more demanding; due to longer working hours, many young professionals barely have energy for hobbies on weekdays.\"",
      "why": "Sau due to phải là cụm danh từ (longer working hours) chứ không đi với mệnh đề they work, đồng thời cần mở rộng sang góc nhìn xã hội thay vì chỉ kể riêng anh trai."
    },
    "step4": {
      "b50": "Old people and young people have different hobbies because young people like phones and old people like parks.",
      "b65": "Leisure habits differ noticeably between generations, **mainly because** adolescents tend to enjoy digital entertainment, **whereas** older adults are more inclined towards **tranquil outdoor activities** such as morning walks.",
      "why": "Hai kỹ thuật đã dùng: tách rõ lý do bằng mainly because kèm từ vựng chính xác (adolescents, tranquil outdoor activities) và đối chiếu hai thế hệ bằng whereas."
    },
    "step5": {
      "q": "Câu trả lời Phần 3 nào dùng đúng từ nối lý do (bài trên lớp) và giữ đúng góc nhìn xã hội Trả lời trực tiếp, Lý do và Ví dụ?",
      "opts": [
        "Many urban workers struggle to unwind, mainly due to tight deadlines and long commutes; for instance, a large number of employees still check work messages late at night.",
        "Because of people work too much, my cousin never goes to the gym on Sundays.",
        "Yes, free time is very different nowadays."
      ],
      "ans": 0,
      "errCode": "S-G",
      "okWhy": "Chính xác: dùng chuẩn due to + cụm danh từ, giữ góc nhìn xã hội (urban workers, employees) và đủ 3 bước Answer–Reason–Example.",
      "errWhy": "Sau because of phải là cụm danh từ thay vì mệnh đề people work, và câu Phần 3 cần mở rộng hơn mức một câu ngắn hay chuyện riêng một người.",
      "errLabel": "Lỗi ngữ pháp khi nói"
    },
    "step6": {
      "prompt": "Điền từ nối lý do đúng trước cụm danh từ cho câu trả lời Nói Phần 3:",
      "template": "Many office workers struggle to find time for hobbies, mainly ______ tight deadlines and long commutes.",
      "choices": [
        "because",
        "since",
        "due to"
      ],
      "ans": 2,
      "okWhy": "Tight deadlines and long commutes là cụm danh từ nên phải dùng giới từ due to.",
      "errWhy": "Because và since cần theo sau bởi một mệnh đề hoàn chỉnh có cả chủ ngữ và động từ.",
      "practice": {
        "tab": "speaking",
        "id": "part3",
        "label": "Tầng 3: Luyện Nói Phần 3 (5 dạng câu hỏi)"
      }
    }
  },
  {
    "num": 42,
    "id": "s-pronun",
    "alias": "speaking-pronunciation",
    "skill": "speaking",
    "part": "Phát âm",
    "shortTitle": "Phát âm: Âm cuối & Ngắt cụm",
    "title": "Bài 42. Phát âm: 3 điểm cần chỉnh để người nghe hiểu rõ ngay",
    "sub": "Sửa âm cuối -s/-ed, đặt đúng trọng âm từ và ngắt nhịp theo cụm nghĩa.",
    "step1": {
      "headline": "Giám khảo IELTS không chấm xem giọng bạn giống Anh hay Mỹ. Điều quyết định điểm Pronunciation là độ rõ ràng (intelligibility) để người nghe hiểu ngay không phải đoán.",
      "example": "Ngắt cụm và bật rõ âm cuối: \"**From my perspective**, / **local authorities** / should invest more / in **public parks**.\"",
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
      "errWhy": "Giọng vùng miền không quyết định band điểm IELTS; ưu tiên hàng đầu luôn là sự rõ ràng và nhịp điệu tự nhiên.",
      "errLabel": "Lỗi phát âm âm cuối và ngắt cụm"
    },
    "step6": {
      "prompt": "Chọn cách chia âm cuối quá khứ chuẩn để người nghe nhận ra ngay thì quá khứ khi bạn nói:",
      "template": "Last year, I ______ (/t/) in a large company and improved (/d/) my presentation skills.",
      "choices": [
        "work",
        "worked",
        "working"
      ],
      "ans": 1,
      "okWhy": "Bật rõ âm cuối /t/ ở worked giúp bảo toàn cả độ rõ phát âm lẫn ngữ pháp quá khứ.",
      "errWhy": "Nuốt đuôi -ed thành work làm người nghe hiểu nhầm bạn đang chia sai thì hiện tại.",
      "practice": {
        "tab": "speaking",
        "id": "part1",
        "label": "Tầng 3: Ghi âm và tự kiểm tra phát âm"
      }
    }
  }
];

  // Vocabulary Bank: 8 Core Topics & 7 Communicative Functions (Zero Abbreviations)
  const VOCAB_BANK_8 = [
  {
    "id": "vb-edu",
    "topic": "1. Giáo dục trực tuyến & Học tập",
    "items": [
      {
        "en": "flexible learning schedule",
        "vi": "lịch học linh hoạt",
        "note": "offer a flexible learning schedule"
      },
      {
        "en": "eliminate commuting costs",
        "vi": "loại bỏ chi phí đi lại",
        "note": "online courses eliminate commuting costs"
      },
      {
        "en": "cost-effective alternative",
        "vi": "lựa chọn tiết kiệm chi phí",
        "note": "a cost-effective alternative to conventional schooling"
      },
      {
        "en": "lack of face-to-face interaction",
        "vi": "thiếu tương tác trực tiếp",
        "note": "may inhibit social skills over time"
      },
      {
        "en": "suffer from eye strain",
        "vi": "bị mỏi mắt do nhìn màn hình",
        "note": "extended screen time leads to eye strain"
      },
      {
        "en": "require high self-discipline",
        "vi": "đòi hỏi tính tự giác cao",
        "note": "learners must maintain academic focus"
      },
      {
        "en": "technical barriers",
        "vi": "rào cản kỹ thuật (mạng yếu, thiết bị)",
        "note": "technical barriers adversely affect study"
      }
    ]
  },
  {
    "id": "vb-city",
    "topic": "2. Nhà ở & Chỗ ở",
    "items": [
      {
        "en": "detached house",
        "vi": "nhà ở riêng biệt không chung tường",
        "note": "offers privacy but higher maintenance costs"
      },
      {
        "en": "high-rise apartment block",
        "vi": "tòa chung cư cao tầng (Cambridge 21)",
        "note": "provides modern amenities and security"
      },
      {
        "en": "spacious",
        "vi": "rộng rãi, thoáng đãng (thay cho big)",
        "note": "a spacious flat with a minimalist design"
      },
      {
        "en": "tranquil",
        "vi": "yên bình, tĩnh lặng (thay cho quiet)",
        "note": "a tranquil residential area on the outskirts"
      },
      {
        "en": "within walking distance of",
        "vi": "trong tầm đi bộ tới (thay cho near)",
        "note": "in the vicinity of public parks and shops"
      },
      {
        "en": "modern amenities",
        "vi": "tiện nghi hiện đại (thay cho facilities)",
        "note": "communal garden, gym, en-suite bathroom"
      },
      {
        "en": "be inclined towards",
        "vi": "có xu hướng thích hơn (thay cho prefer)",
        "note": "I am more inclined towards residing in a flat"
      }
    ]
  },
  {
    "id": "vb-health",
    "topic": "3. Sở thích, Thể thao & Thời gian rảnh",
    "items": [
      {
        "en": "do wonders for",
        "vi": "có tác dụng tuyệt vời cho sức khỏe",
        "note": "outdoor walks do wonders for my mood"
      },
      {
        "en": "unwind",
        "vi": "thư giãn, xả hơi (thay cho relax)",
        "note": "unwind after a hectic workday at the office"
      },
      {
        "en": "recharge my batteries",
        "vi": "nạp lại năng lượng, nghỉ ngơi phục hồi",
        "note": "reading before bed helps me recharge my batteries"
      },
      {
        "en": "workaholic",
        "vi": "người nghiện việc, tham công tiếc việc",
        "note": "so caught up in work that I barely rest"
      },
      {
        "en": "strengthen family ties",
        "vi": "gắn kết tình cảm gia đình",
        "note": "weekend picnics strengthen family ties"
      },
      {
        "en": "people from all walks of life",
        "vi": "người từ mọi tầng lớp xã hội",
        "note": "you meet people from all walks of life in parks"
      },
      {
        "en": "make the most of",
        "vi": "tận dụng tối đa thời gian rảnh",
        "note": "make the most of every spare evening"
      }
    ]
  },
  {
    "id": "vb-soc",
    "topic": "4. Bạn bè, Hàng xóm & Tính cách",
    "items": [
      {
        "en": "drift apart",
        "vi": "dần xa cách nhau theo thời gian",
        "note": "since starting work, we have drifted apart"
      },
      {
        "en": "keep in touch with",
        "vi": "giữ liên lạc thường xuyên với",
        "note": "we keep in touch and meet up once a month"
      },
      {
        "en": "considerate",
        "vi": "chu đáo, biết nghĩ cho người khác (thay cho kind)",
        "note": "a considerate friend who always listens"
      },
      {
        "en": "approachable",
        "vi": "dễ gần, dễ bắt chuyện (thay cho friendly)",
        "note": "an approachable lecturer who helps students"
      },
      {
        "en": "down-to-earth",
        "vi": "giản dị, chân thật (thay cho nice)",
        "note": "remains remarkably down-to-earth"
      },
      {
        "en": "level-headed",
        "vi": "điềm tĩnh, sáng suốt (thay cho calm)",
        "note": "stays level-headed under tight deadlines"
      }
    ]
  },
  {
    "id": "vb-env",
    "topic": "5. Môi trường & Tái chế rác thải",
    "items": [
      {
        "en": "impose financial penalties",
        "vi": "áp dụng mức phạt tài chính",
        "note": "impose fines for failing to sort household waste"
      },
      {
        "en": "financial incentive",
        "vi": "động lực tài chính trực tiếp",
        "note": "encourages households to recycle consistently"
      },
      {
        "en": "over-grazing",
        "vi": "chăn thả gia súc quá mức",
        "note": "accounted for 35% of degraded agricultural land"
      },
      {
        "en": "tree clearance",
        "vi": "chặt phá cây rừng",
        "note": "ranked second at 30% of land degradation"
      },
      {
        "en": "carbon emissions",
        "vi": "lượng khí thải carbon",
        "note": "cut harmful emissions from private vehicles"
      },
      {
        "en": "green spaces",
        "vi": "không gian cây xanh đô thị",
        "note": "expand public green spaces in dense cities"
      }
    ]
  },
  {
    "id": "vb-work",
    "topic": "6. Công việc & Cân bằng cuộc sống",
    "items": [
      {
        "en": "work-life balance",
        "vi": "cân bằng công việc và cuộc sống",
        "note": "keep a healthy work-life balance"
      },
      {
        "en": "hectic",
        "vi": "bận rộn quay cuồng (thay cho very busy)",
        "note": "after a hectic day at the office"
      },
      {
        "en": "tight deadlines",
        "vi": "hạn chót công việc gấp gáp",
        "note": "work under tight deadlines"
      },
      {
        "en": "job satisfaction",
        "vi": "sự hài lòng trong công việc",
        "note": "boost employee job satisfaction"
      },
      {
        "en": "remote work",
        "vi": "làm việc từ xa",
        "note": "shift toward flexible remote work"
      }
    ]
  },
  {
    "id": "vb-tech",
    "topic": "7. Đời sống học đường & Bài nghe thực tế",
    "items": [
      {
        "en": "digital literacy",
        "vi": "kỹ năng sử dụng công nghệ số",
        "note": "improve digital literacy among older adults"
      },
      {
        "en": "in advance",
        "vi": "trả trước, đặt trước thời hạn",
        "note": "pay 50% in advance and the balance later"
      },
      {
        "en": "overdue",
        "vi": "quá hạn trả sách hoặc hóa đơn",
        "note": "a small fine is charged for overdue books"
      },
      {
        "en": "burglary",
        "vi": "đột nhập nhà hoặc tòa nhà để trộm cắp",
        "note": "khác robbery (cướp có vũ lực) và theft (trộm chung)"
      },
      {
        "en": "downside",
        "vi": "mặt trái, tác động tiêu cực",
        "note": "từ đồng nghĩa hay gặp của negative effect"
      }
    ]
  },
  {
    "id": "vb-media",
    "topic": "8. Văn hóa, Truyền thông & Tiêu dùng",
    "items": [
      {
        "en": "cultural heritage",
        "vi": "di sản văn hóa truyền thống",
        "note": "preserve local cultural heritage"
      },
      {
        "en": "consumer habits",
        "vi": "thói quen tiêu dùng mua sắm",
        "note": "advertising shapes consumer habits"
      },
      {
        "en": "reliable source",
        "vi": "nguồn thông tin đáng tin cậy",
        "note": "verify news from a reliable source"
      },
      {
        "en": "recreational facilities",
        "vi": "khu vui chơi, thể thao công cộng",
        "note": "upgrade local recreational facilities"
      },
      {
        "en": "local customs",
        "vi": "phong tục tập quán địa phương",
        "note": "luôn giữ đuôi số nhiều -s khi nói chung"
      }
    ]
  }
];

  const FUNCTION_PHRASES_7 = [
  {
    "group": "1. Mở bài 3 bước bài luận Quan điểm",
    "phrases": [
      "Some people think that...",
      "I completely agree / strongly disagree because...",
      "This is because..."
    ]
  },
  {
    "group": "2. So sánh & Tỷ lệ biểu đồ",
    "phrases": [
      "accounted for",
      "roughly two-thirds of",
      "more than three times",
      "compared with",
      "whereas"
    ]
  },
  {
    "group": "3. Năm nhóm từ nối lý do khi Nói Phần 3",
    "phrases": [
      "because / since / as (đi với câu đủ chủ vị)",
      "due to / owing to (đi với cụm danh từ)",
      "The main reason is that...",
      "as a result of"
    ]
  },
  {
    "group": "4. Đưa ví dụ & Chốt hệ quả",
    "phrases": [
      "For instance,",
      "For example,",
      "As a result,",
      "Consequently,"
    ]
  },
  {
    "group": "5. Nhượng bộ & Chuyển chiều đối lập",
    "phrases": [
      "Although (đi với mệnh đề),",
      "Despite (đi với cụm danh từ),",
      "; however,",
      "Admittedly,"
    ]
  },
  {
    "group": "6. Khung thời gian Trước đây – Thay đổi – Hiện tại",
    "phrases": [
      "Back in high school, I used to...",
      "Since I started working, I have...",
      "These days, I tend to..."
    ]
  },
  {
    "group": "7. Giảm nhẹ khách quan & Dự báo tương lai",
    "phrases": [
      "tends to",
      "many residents",
      "is likely to",
      "is projected / forecast to"
    ]
  }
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
