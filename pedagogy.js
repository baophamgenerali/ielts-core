/* ==========================================================================
   IELTS CORE COMPANION — Pedagogical Engine Data
   X-Ray Annotated Samples | Band 4.5 -> 6.5 Contrastive Pairs
   30s Spot-the-Trap Drills | Speaking Exam Prompts | 45+ Paraphrase Matrix
   ========================================================================== */

window.IELTS_PEDAGOGY = (function () {
  // 1. X-RAY ANNOTATED SAMPLES (Sentence-by-sentence structural dissection)
  const ANNOTATED_SAMPLES = {
    'wt1-dynamic': [
      { tag: 'Intro', color: 'blue', text: 'The line graph illustrates the proportion of commuters using three types of transport in a European city between 2000 and 2020.', note: 'Paraphrase đề 1 câu, giữ nguyên "line graph", dùng "illustrates the proportion of".' },
      { tag: 'Overview', color: 'teal', text: 'Overall, car usage followed a downward trend, whereas public transport and cycling both experienced an upward trend over the twenty-year period. Notably, cars remained the most popular choice at the start, but buses surpassed them by 2020.', note: 'KHÔNG số liệu! Bắt đầu bằng "Overall,", nhóm xu hướng bằng "whereas" và nêu bước ngoặt buses vượt cars.' },
      { tag: 'Body 1 (Giảm)', color: 'amber', text: 'In 2000, cars accounted for 60% of all commuters. However, this figure declined steadily to 45% in 2010 and dropped further to 35% by 2020.', note: 'Mô tả điểm đầu (60%) → giữa (45%) → cuối (35%), dùng 2 động từ khác nhau (declined / dropped).' },
      { tag: 'Body 2 (Tăng)', color: 'purple', text: 'In contrast, bus travel started at 25% before rising significantly to peak at 48% in the final year. Similarly, the proportion of cyclists grew from 15% to 17% in 2010, and subsequently fluctuated slightly around 17% until 2020.', note: 'Nối đối lập "In contrast,", dùng rút gọn "before rising" và mô tả dao động nhẹ "fluctuated slightly".' }
    ],
    'wt1-static': [
      { tag: 'Intro', color: 'blue', text: 'The bar chart compares the proportion of household budgets allocated to four categories in Country A and Country B in 2020.', note: 'Dùng "compares" cho dạng tĩnh + "allocated to" rất học thuật.' },
      { tag: 'Overview', color: 'teal', text: 'Overall, housing accounted for the largest share of spending in both nations, whereas entertainment was the smallest category. Notably, residents in Country A spent a higher proportion on food than those in Country B.', note: 'Chỉ nêu cao nhất (housing), thấp nhất (entertainment) và so sánh lớn — 0 số liệu, 0 từ tăng/giảm.' },
      { tag: 'Body 1 (Cao)', color: 'amber', text: 'In Country A, housing made up 38% of total expenses, which was slightly higher than the 34% recorded in Country B. Food ranked second in Country A at 28%, compared with 20% in Country B.', note: 'Gắn mệnh đề quan hệ ", which was..." và "compared with" để so sánh song song 2 nước.' },
      { tag: 'Body 2 (Thấp)', color: 'purple', text: 'By contrast, healthcare and entertainment represented smaller shares. Country B allocated 26% and 20% to these two areas, respectively, whereas Country A spent only 20% on healthcare and 14% on leisure.', note: 'Dùng "respectively" ghép gọn 2 số liệu và đối chiếu bằng "whereas".' }
    ],
    'wt1-process': [
      { tag: 'Intro', color: 'blue', text: 'The diagram illustrates the process by which used plastic bottles are recycled into new products.', note: 'Cấu trúc paraphrase vàng: "the process by which + S + is/are + V3".' },
      { tag: 'Overview', color: 'teal', text: 'Overall, the recycling process consists of nine main stages, beginning with the collection of discarded bottles and ending with the production of finished goods.', note: 'Đủ 3 ý Overview: Tổng số bước (9) + Bước đầu + Bước cuối.' },
      { tag: 'Body 1 (Pha 1)', color: 'amber', text: 'Initially, used bottles are placed in recycling bins and subsequently transferred by truck to a sorting center. Once the bottles have been sorted by hand, they are compressed into large blocks. After this, the blocks are crushed into small pieces and washed thoroughly to remove dirt.', note: '100% Hiện tại đơn bị động + dùng "Once + have been + V3" nối mượt 2 bước.' },
      { tag: 'Body 2 (Pha 2)', color: 'purple', text: 'In the next phase, the clean plastic undergoes a heating process in a machine, after which it is turned into raw pellets. Finally, these pellets are heated again to form raw material, which is used to manufacture everyday items such as bags and clothing.', note: 'Dùng ", after which" và ", which is used to" tạo câu phức Band 6.5.' }
    ],
    'wt1-maps': [
      { tag: 'Intro', color: 'blue', text: 'The two maps illustrate how a coastal town developed between 1995 and 2015.', note: 'Gọn 1 câu: "illustrate how [địa điểm] developed between X and Y".' },
      { tag: 'Overview', color: 'teal', text: 'Overall, the town underwent significant modernization, with residential and leisure facilities replacing farmland and fishing areas. However, the main road running through the center remained unchanged.', note: 'Nêu xu hướng tổng thể (modernization) + chi tiết giữ nguyên (remained unchanged — CHỦ ĐỘNG).' },
      { tag: 'Body 1 (Bắc/Tây)', color: 'amber', text: 'In the north of the town, the farmland was demolished to make way for a golf course and tennis courts. Adjacent to the west side of the main road, the housing area was expanded considerably to accommodate more residents.', note: 'Định vị chuẩn: "In the north of", "Adjacent to" + bị động quá khứ "was demolished / was expanded".' },
      { tag: 'Body 2 (Nam/Đông)', color: 'purple', text: 'Turning to the southern coastline, the fish market was removed and converted into modern apartments, while the nearby cafe was relocated to the east of the beach. In contrast, the hotel in the southeast corner stayed in its original location, though a new car park was constructed next to it.', note: 'Chuyển vùng bằng "Turning to..." + đủ động từ converted into, relocated to, constructed.' }
    ],
    'wt2-opinion': [
      { tag: 'Intro (3 bước)', color: 'blue', text: 'It is often argued that governments should allocate more funding to public transport rather than building new roads. From my perspective, I strongly agree with this view because it helps reduce congestion and protects the environment.', note: 'Đủ 3 bước: Paraphrase + Lập trường rõ (strongly agree) + 2 lý do (congestion & environment).' },
      { tag: 'Point 1', color: 'teal', text: 'Firstly, investing in buses and trains is a more feasible way to solve traffic congestion.', note: 'Topic Sentence ngắn gọn, bám sát lý do 1 ở Mở bài.' },
      { tag: 'Explain + Ex + Result', color: 'amber', text: 'This is mainly because a single bus or train can carry dozens of commuters who would otherwise drive private cars. For example, cities with reliable metro systems tend to experience smoother traffic during rush hours. Consequently, people spend less time commuting and enjoy higher productivity.', note: 'Đủ chuỗi Explain → Example (có Hedging "tend to") → Result ("Consequently,").' },
      { tag: 'Body 2 (P-E-E + Result)', color: 'purple', text: 'Moreover, expanding public transport plays a crucial role in reducing carbon emissions. When trains and buses are affordable and convenient, many residents are willing to leave their cars at home. As a result, urban air quality improves significantly, which benefits public well-being.', note: 'Dùng "many residents" (tránh everyone) + mệnh đề quan hệ ", which benefits...".' },
      { tag: 'Conclusion', color: 'blue', text: 'In conclusion, prioritizing public transport over road construction is a sustainable strategy for modern cities.', note: 'Giữ nguyên 1 lập trường từ đầu đến cuối, không thêm ý mới.' }
    ],
    'wt2-outweigh': [
      { tag: 'Intro', color: 'blue', text: 'In recent years, working from home has become an increasingly common phenomenon. Although remote work brings certain drawbacks, I believe that its long-term advantages clearly outweigh the disadvantages.', note: 'Chốt thẳng câu trả lời "outweigh" ngay ở Mở bài bằng cấu trúc "Although...".' },
      { tag: 'Body 1 (Nhượng bộ)', color: 'rose', text: 'Admittedly, working outside an office can lead to social isolation and weaker team bonding. Without daily face-to-face contact, some employees may feel disconnected from colleagues and struggle to collaborate quickly.', note: 'Đoạn nhượng bộ mở bằng "Admittedly,", dùng Hedging "can lead to / some employees may".' },
      { tag: 'Body 2 (Thắng thế)', color: 'teal', text: 'Nevertheless, the benefits of remote work are far more substantial. Firstly, it eliminates the daily commute, which saves both time and money while reducing traffic congestion. For instance, workers can use those extra hours to exercise or spend time with family, improving their overall well-being. Moreover, greater flexibility allows many professionals to work during their most focused hours, boosting productivity.', note: 'Chuyển hướng bằng "Nevertheless,", viết dài và sâu hơn Body 1 để chứng minh bên này thắng thế.' },
      { tag: 'Conclusion', color: 'blue', text: 'In conclusion, despite minor communication challenges, the time-saving and lifestyle benefits of remote work clearly outweigh its drawbacks.', note: 'Chốt lại bằng "despite + N" và khẳng định lại "outweigh".' }
    ],
    'list-part1': [
      { tag: 'Bối cảnh', color: 'blue', text: 'Caller: Hi, I would like to book a tennis court for Saturday morning, around nine thirty.', note: 'Người gọi đề xuất 9:30 → CẨN THẬN, rất dễ là bẫy!' },
      { tag: 'Distractor ❌ → Answer ✅', color: 'rose', text: 'Receptionist: Let me check. Oh, sorry, nine thirty is fully booked. We have a slot at ten fifteen instead.', note: 'Tín hiệu tự sửa "Oh, sorry... instead" → gạch 9:30, chốt 10:15!' },
      { tag: 'Distractor ❌ → Answer ✅', color: 'teal', text: 'Receptionist: It used to be twelve dollars per hour, but from this month it is fifteen dollars.', note: 'Bẫy giá cũ "used to be $12" → chốt giá hiện tại "$15".' },
      { tag: 'Đánh vần', color: 'amber', text: 'Caller: Alright, my surname is Clarke, that is C-L-A-R-K-E.', note: 'Luôn chờ hết chữ cuối (hay có chữ -e câm ở cuối tên!).' }
    ],
    'list-part3': [
      { tag: 'Ý đầu ❌', color: 'rose', text: 'Liam: For our renewable energy presentation, I think we should start with a ten-minute history of wind turbines.', note: 'First idea (10 phút lịch sử) → KHÔNG chốt vội!' },
      { tag: 'Partly Agreeing ❌', color: 'amber', text: 'Maya: That’s true, background is useful, but ten minutes is far too long. The tutor said we should focus on recent costs instead.', note: 'BẪY KINH ĐIỂN: "That’s true, ... BUT..." → Maya phản đối 10 phút và kéo về chi phí gần đây.' },
      { tag: 'Thương lượng → Chốt ✅', color: 'teal', text: 'Maya: How about we spend just two minutes on history, and use the rest of the time comparing solar and wind prices? Liam: You are spot on. Let us go with that plan.', note: 'Tín hiệu chốt đáp án cuối: "You are spot on. Let us go with that plan."' }
    ],
    'list-part4': [
      { tag: 'Signpost 1 (Mở đầu)', color: 'blue', text: 'First of all, let us look at their environmental benefits. By covering high-rise buildings with trees, architects can significantly lower indoor temperatures and absorb carbon emissions.', note: 'Báo bắt đầu Heading 1 trên đề.' },
      { tag: 'Signpost 2 (Chuyển mục)', color: 'amber', text: 'Turning now to the main challenge, maintaining plants at great heights requires specialized irrigation systems and strong wind resistance.', note: '"Turning now to..." → mắt nhảy ngay xuống mục Challenges trên đề!' },
      { tag: 'Signpost 3 (Đối lập)', color: 'rose', text: 'Surprisingly, despite the higher construction cost, apartments in these buildings tend to sell faster than conventional flats.', note: '"Surprisingly, despite..." báo ngoại lệ quan trọng.' },
      { tag: 'Signpost 4 (Kết luận)', color: 'teal', text: 'To sum up, vertical forests represent a feasible way to bring nature back into crowded cities.', note: 'Báo câu 39–40 sắp kết thúc bài giảng.' }
    ],
    'speak-part1': [
      { tag: 'Direct Answer', color: 'blue', text: 'Honestly, I am quite into reading these days, especially non-fiction.', note: 'Trả lời trực tiếp + dùng "be quite into" (B2).' },
      { tag: 'THEN (Quá khứ)', color: 'amber', text: 'Back in high school, I used to read mostly comic books whenever I wanted to unwind.', note: 'Thì quá khứ với "used to + V0" + từ B2 "unwind".' },
      { tag: 'CHANGE (Bước ngoặt)', color: 'purple', text: 'However, since I started working full-time, my interests have shifted a bit.', note: 'Cấu trúc vàng: "since + Past Simple → Present Perfect"!' },
      { tag: 'NOW (Hiện tại)', color: 'teal', text: 'Now I am used to reading e-books on my phone during my daily commute because it is much more convenient and helps me broaden my knowledge.', note: 'Dùng chuẩn "be used to + V-ing" (quen với việc đọc e-book).' }
    ],
    'speak-part2': [
      { tag: '1. Set the scene', color: 'blue', text: 'I would like to talk about a memorable trip to Da Lat that I took about two years ago with two close friends from university. Actually, it was a spontaneous decision because we had just finished a stressful exam week and desperately needed to unwind.', note: 'Chặng 1 (20s): Nêu rõ địa điểm, thời gian, đi với ai + lý do tự nhiên.' },
      { tag: '2. Build-up', color: 'amber', text: 'At first, I felt slightly overwhelmed by the long overnight bus ride, as I am not really used to sleeping while travelling. However, the moment we stepped off the bus and breathed in the cool mountain air, all my tiredness disappeared.', note: 'Chặng 2 (30s): Cảm xúc ban đầu → bước chuyển cảm xúc.' },
      { tag: '3. Highlight', color: 'purple', text: 'The most memorable moment was on the second morning when we woke up at five to watch the sunrise over the pine hills. We drank hot soy milk from a tiny street stall while the mist was slowly lifting, and it felt completely peaceful compared to our hectic city life.', note: 'Chặng 3 (45s): Chi tiết sống động (5h sáng, sữa đậu nành nóng, sương sớm) — Show, don’t tell!' },
      { tag: '4. Reflection', color: 'teal', text: 'Looking back, that short getaway helped me broaden my perspective on taking care of my mental well-being, and I would definitely love to return there someday.', note: 'Chặng 4 (25s): Bài học & cảm xúc đọng lại.' }
    ],
    'speak-part3': [
      { tag: 'Filler + Answer', color: 'blue', text: 'That is an interesting question. Honestly, I think it depends on how people use technology, though it can reduce face-to-face interaction in some cases.', note: 'Câu giờ tự nhiên + Trả lời linh hoạt "it depends" (tránh tuyệt đối hóa).' },
      { tag: 'Reason', color: 'amber', text: 'The main reason is that smartphones and social media are so convenient that many young people prefer texting rather than meeting in person.', note: 'Dùng "The main reason is that..." thay cho "because".' },
      { tag: 'Example', color: 'purple', text: 'For instance, it is very common to see friends sitting at a cafe while everyone is looking at their own screen.', note: 'Ví dụ thực tế xã hội (không kể chuyện cá nhân).' },
      { tag: 'Other Side + Wrap', color: 'teal', text: 'On the other hand, from a positive perspective, digital tools make it much easier to stay connected with relatives who live abroad. So overall, technology changes how we socialize rather than completely replacing human connection.', note: 'Cân bằng 2 chiều bằng "On the other hand," → chốt Band 6.5+!' }
    ]
  };

  // 2. CONTRASTIVE PAIRS (Band 4.5 Weak/Wrong -> Band 6.5 Upgraded + Why)
  const CONTRAST_PAIRS = {
    'wt1-dynamic': [
      { bad: 'In 2000 cars were 60%. In 2010 cars were 45%. In 2020 cars were 35%.', good: 'Car usage began at 60% in 2000 before declining steadily to 35% by 2020.', why: 'Gộp 3 câu liệt kê rời rạc thành 1 câu phức có xu hướng (declining steadily) + rút gọn before V-ing.' },
      { bad: 'Overall, cars dropped from 60% to 35% and buses rose from 25% to 48%.', good: 'Overall, while car usage followed a downward trend, bus travel rose significantly to become the leading mode by 2020.', why: 'Overview TUYỆT ĐỐI không nhét số liệu cụ thể — chỉ nêu xu hướng & vị trí dẫn đầu.' }
    ],
    'wt1-static': [
      { bad: 'In 2020, housing increased to 38% while entertainment decreased to 14%.', good: 'In 2020, housing accounted for the largest share at 38%, whereas entertainment represented the smallest proportion at just 14%.', why: 'Biểu đồ tĩnh (1 năm) KHÔNG có thời gian để tăng/giảm! Phải đổi sang ngôn ngữ so sánh tĩnh.' }
    ],
    'wt1-process': [
      { bad: 'First, workers wash the bottles. Then, they crush the bottles. Then, they heat them.', good: 'First, the bottles are washed and crushed, after which the clean plastic is heated in a machine.', why: 'Đổi sang Bị động Hiện tại đơn + bỏ lặp "Then... Then..." bằng ", after which".' }
    ],
    'wt1-maps': [
      { bad: 'The main road was remained unchanged and a park built in the north of the river.', good: 'The main road remained unchanged, and a park was constructed to the north of the river.', why: '"Remain" là nội động từ (CẤM was remained); nằm ngoài sông dùng "TO the north of" (không dùng in).' }
    ],
    'wt2-opinion': [
      { bad: 'I think it’s good cuz everyone always loves public transport! In conclusion, I partly agree.', good: 'I completely agree with this view because reliable public transport reduces congestion for many commuters. In conclusion, prioritizing buses and trains is a sustainable choice.', why: 'Sửa 4 lỗi chí mạng: bỏ viết tắt (it’s/cuz), bỏ "!", sửa everyone/always → many commuters, giữ nguyên 1 lập trường!' }
    ],
    'wt2-paragraph-style': [
      { bad: 'There are many bad things for kids, e.g. eye pain, no friends, etc. You must get rid of this stuff!', good: 'Excessive screen time presents several drawbacks for children, such as eye strain or social isolation, which families should address.', why: 'Áp dụng đủ 5 quy tắc Academic Style: kids→children, bỏ etc./!/you/stuff/get rid of, dùng mệnh đề ", which".' }
    ],
    'speak-part1': [
      { bad: 'Yes, I like sports. I do football every Sunday. I used to play tennis now.', good: 'Definitely! I am really into sports because they do wonders for my health. Back in school, I used to play tennis, but these days I tend to play football with friends.', why: 'Sửa "do football" → "play football", bỏ lỗi "used to... now", kéo dài tự nhiên bằng Then → Now.' }
    ],
    'speak-part2': [
      { bad: 'My teacher Ms Hoa was tall and had long black hair. She was very kind, friendly, patient, funny and nice.', good: 'Ms Hoa is the kind of person who notices when someone is struggling. One day, when I froze during a presentation, instead of moving on, she smiled and stayed 20 minutes after class to practise with me.', why: 'Kỹ thuật "Show, Don’t Tell": bỏ liệt kê 5 tính từ sáo rỗng, chứng minh sự kiên nhẫn bằng 1 câu chuyện cụ thể!' }
    ],
    'speak-part3': [
      { bad: 'Yes, hobbies are good because people relax. And because they are happy.', good: 'It is absolutely essential because hobbies allow people to release stress. For instance, many office workers go jogging after work due to heavy workloads.', why: 'Tránh câu cụt 1 dòng (Band 4) và tránh lặp "because" bằng A-R-E + "due to + N".' }
    ],
    'gram-relative': [
      { bad: 'Online courses, that are cheap, attract students. Online learning is flexible, it needs discipline.', good: 'Online courses, which are affordable, attract many learners. Although online learning is flexible, it requires strong self-discipline.', why: 'CẤM "that" sau dấu phẩy (đổi thành which) + sửa lỗi Comma Splice (2 câu nối bằng dấu phẩy).' }
    ],
    'gram-although-despite': [
      { bad: 'Although it is expensive, but many people buy it. Despite it rained, we went out.', good: 'Although it is expensive, many people still buy it. Despite the rain, we went out.', why: 'Xóa ngay "but" khi đã có "Although"; sau "Despite" bắt buộc là Danh từ / V-ing.' }
    ],
    'gram-sva': [
      { bad: 'The number of students are increasing. The proportion of cars were 60%.', good: 'The number of students is increasing. The proportion of cars was 60%.', why: '"The number of" và "The proportion of" có danh từ hạt nhân số ít → động từ BẮT BUỘC số ít!' }
    ],
    'gram-conditionals': [
      { bad: 'If governments will build more parks, people are healthier.', good: 'If governments build more parks, residents will become healthier.', why: 'Mệnh đề If KHÔNG bao giờ chia "will"; mệnh đề kết quả loại 1 dùng "will/can + V0".' }
    ],
    'gram-participle': [
      { bad: 'Comparing with 2000, bus usage increased. This led to less traffic.', good: 'Compared with 2000, bus usage rose sharply, leading to lower congestion.', why: 'Số liệu ĐƯỢC so sánh (Compared — bị động V3) và gộp kết quả gọn bằng ", leading to".' }
    ],
    'gram-articles': [
      { bad: 'The research give useful advices and modern equipments.', good: 'Research provides useful advice and modern equipment.', why: 'Research, advice, equipment đều KHÔNG đếm được → không thêm "-s" và chia động từ số ít.' }
    ],
    'gram-comparisons': [
      { bad: 'Housing was very higher than food, almost twice higher than transport.', good: 'Housing was significantly higher than food and nearly twice as high as transport.', why: 'Không dùng "very + so sánh hơn"; gấp đôi chuẩn là "twice as high as".' }
    ],
    'gram-past-perfect': [
      { bad: 'Online shopping has grown fast in 2018. Since 2020, many shops closed.', good: 'Online shopping grew fast in 2018. Since 2020, many shops have closed.', why: '"in 2018" đã đóng (Past Simple); "Since 2020" kéo dài đến hiện tại (Present Perfect).' }
    ],
    'gram-gerund-inf': [
      { bad: 'I suggest to solve traffic by build more subways.', good: 'I suggest solving congestion by building more subways.', why: 'Sau "suggest" và sau giới từ "by" BẮT BUỘC dùng V-ing.' }
    ],
    'gram-inversion-cleft': [
      { bad: 'Not only remote work saves time, but also it cuts rent.', good: 'Not only does remote work save time, but it also cuts office rent.', why: 'Đưa "Not only" lên đầu câu BẮT BUỘC đảo trợ động từ "does" lên trước chủ ngữ.' }
    ]
  };

  // 3. 30-SECOND SPOT-THE-TRAP DRILLS (Interactive Active Choice + Trap Breakdown)
  const SPOT_TRAPS = {
    'read-tfng-ynng': [
      {
        passage: 'Many zoos now focus on educating young visitors about conservation.',
        question: 'All zoos now concentrate on teaching young people about wildlife. (Dạng YNNG)',
        options: ['YES', 'NO', 'NOT GIVEN'],
        correct: 'NO',
        ans: 'Bẫy từ tuyệt đối (Qualifiers)! Bài đọc nói "many zoos" (nhiều sở thú), câu hỏi viết "All zoos" (TẤT CẢ sở thú) → mâu thuẫn trực tiếp về mức độ.'
      },
      {
        passage: 'Early electric cars were quieter than petrol cars, though batteries were expensive.',
        question: 'Early electric cars were more reliable than petrol cars. (Dạng TFNG)',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correct: 'NOT GIVEN',
        ans: 'Bẫy so sánh! Bài đọc chỉ so sánh độ ồn (quieter), KHÔNG hề so sánh độ bền hay tin cậy (reliable).'
      }
    ],
    'read-mcq': [
      {
        passage: 'The bulkhead tore open. The change in pressure blew off the tail fin and destroyed the hydraulic systems.',
        question: 'Why did the plane crash?',
        options: ['A) The tail fin blew off', 'B) The bulkhead tore open'],
        correct: 'B) The bulkhead tore open',
        ans: 'Bẫy trình tự nhân-quả! Đáp án A là HỆ QUẢ xảy ra sau đó; nguyên nhân ban đầu (initial cause) là vách ngăn bị rách (bulkhead tore open).'
      },
      {
        passage: 'Rice paddies have a downside for the planet: they produce 17% of methane emissions.',
        question: 'Cụm nào trong bài đồng nghĩa với "negative effect" trong câu hỏi?',
        options: ['A) a downside', 'B) rice paddies', 'C) the planet'],
        correct: 'A) a downside',
        ans: '"downside" = "negative effect" (mặt trái / tác động tiêu cực).'
      }
    ],
    'read-completion': [
      {
        passage: 'Pandas at the zoo are on loan from China. (Giới hạn: NO MORE THAN TWO WORDS)',
        question: 'Pandas are _______ from China.',
        options: ['are on loan', 'on loan'],
        correct: 'on loan',
        ans: 'Chọn "on loan" (2 từ). Nếu điền "are on loan" vừa bị lặp chữ "are" bên ngoài chỗ trống, vừa vượt quá giới hạn 2 từ → 0 điểm!'
      }
    ],
    'read-headings': [
      {
        passage: 'Đoạn văn kể lịch sử làm bản đồ từ bảng đất sét Babylon → học giả Hy Lạp → bản đồ biển thế kỷ 16.',
        question: 'Chọn Heading đúng theo luật Whole Aim (Ý toàn đoạn):',
        options: ['A) How clay tablets were made', 'B) The historical evolution of map-making'],
        correct: 'B) The historical evolution of map-making',
        ans: 'Heading A là bẫy lặp từ khóa (clay tablets chỉ là 1 chi tiết nhỏ ở câu đầu tiên). Heading B bao quát cả đoạn.'
      }
    ],
    'list-part1': [
      {
        passage: 'Audio: "The library coffee shop is on the ground floor, and the silent zone is on the fourth floor."',
        question: 'Tầng trệt sát mặt đường trong IELTS (Anh-Anh) ghi là gì?',
        options: ['ground floor', 'first floor'],
        correct: 'ground floor',
        ans: 'IELTS dùng Anh-Anh: Tầng trệt = "ground floor" (KHÔNG ghi first floor).'
      },
      {
        passage: 'Audio: "The witness described the van as blue or green." (NO MORE THAN THREE WORDS)',
        question: 'Nên điền gì vào chỗ trống để ăn trọn điểm?',
        options: ['blue', 'blue or green'],
        correct: 'blue or green',
        ans: 'Bẫy "Or" answer: sự không chắc chắn chính là đáp án → bắt buộc ghi đủ "blue or green"!'
      }
    ],
    'list-part3': [
      {
        passage: 'Liam: "Let’s start with a 10-minute history of Pluto." | Maya: "That’s true, it’s exciting, but Mars gives us more data." | Liam: "On second thoughts, Mars is better."',
        question: 'Đáp án cuối cùng 2 bạn thống nhất chọn là gì?',
        options: ['Pluto', 'Mars'],
        correct: 'Mars',
        ans: '"Pluto" là bẫy ý đầu tiên, "That’s true, ... but" là bẫy đồng ý 1 phần, và "On second thoughts" chốt đáp án cuối là Mars.'
      }
    ],
    'list-mcq-matching': [
      {
        passage: 'Audio: "We’ve got the venue for three days, Wednesday to Friday. On Wednesday we set everything up, and the event itself is on the next two days."',
        question: 'The fashion event will last:',
        options: ['A) 2 days', 'B) 3 days', 'C) 5 days'],
        correct: 'A) 2 days',
        ans: 'Bẫy con số (Number Trap)! 3 ngày là thời gian thuê địa điểm (gồm 1 ngày dựng sân khấu), sự kiện chính chỉ diễn ra 2 ngày.'
      }
    ],
    'gram-relative': [
      {
        passage: '"Digital platforms, that provide access to global resources, attract many learners."',
        question: 'Sửa lỗi sai trong câu trên thế nào cho chuẩn Band 6.5?',
        options: ['Đổi ", that" → ", which"', 'Xóa "many"', 'Đổi "attract" → "attracts"'],
        correct: 'Đổi ", that" → ", which"',
        ans: 'Mệnh đề quan hệ không xác định (có dấu phẩy) TUYỆT ĐỐI CẤM dùng "that" → phải đổi sang ", which".'
      }
    ],
    'gram-although-despite': [
      {
        passage: '"Despite the maintenance costs can be higher, owning a house offers better privacy."',
        question: 'Vì sao câu trên bị trừ điểm ngữ pháp?',
        options: ['Sau Despite là mệnh đề (S + V)', 'Thiếu chữ "but" ở giữa'],
        correct: 'Sau Despite là mệnh đề (S + V)',
        ans: 'Sau "Despite" chỉ đi với Cụm danh từ/V-ing! Sửa thành "Although the maintenance costs can be higher,..." hoặc "Despite the higher maintenance costs,..."'
      }
    ],
    'gram-present-tenses': [
      {
        passage: '"Currently, the number of online students increase rapidly, and many companies are belong to the digital economy."',
        question: 'Câu này mắc bao nhiêu lỗi ngữ pháp?',
        options: ['1 lỗi', '2 lỗi'],
        correct: '2 lỗi',
        ans: '2 lỗi: (1) "Currently" + "the number of" → "is increasing"; (2) "belong" là động từ trạng thái → "belong" (không chia "are belong").'
      }
    ]
  };

  // 3B. WRITING MINI PROMPTS & BUGGY TEST SAMPLES (Avoid blank-page syndrome in Tab 6)
  const WRITING_PROMPTS = {
    'wt1-dynamic': {
      prompt: 'Viết thử 1 câu Overview hoặc 2 câu Body mô tả biểu đồ: Tỷ lệ đi ô tô giảm từ 60% (2000) xuống 35% (2020), còn xe buýt tăng từ 25% lên 48%.',
      buggySample: "Overall, cars dropped from 60% to 35% and it's very interesting! In conclusion, buses went up a lot."
    },
    'wt1-static': {
      prompt: 'Viết thử 2 câu so sánh chi tiêu năm 2020 (1 năm duy nhất): Nhà ở chiếm cao nhất 38%, còn Giải trí thấp nhất 14%.',
      buggySample: 'In 2020, housing increased to 38% while entertainment decreased to 14%. It was a big trend!'
    },
    'wt1-process': {
      prompt: 'Viết thử 2 câu bị động Hiện tại đơn mô tả bước: Chai nhựa được rửa sạch, sau đó nghiền nhỏ thành hạt.',
      buggySample: "First, workers wash the bottles. Then, it's crushed into small pieces, that are very clean!"
    },
    'wt1-maps': {
      prompt: 'Viết thử 2 câu mô tả bản đồ 1995 → 2015: Nông trại phía bắc bị phá để xây sân golf, còn con đường chính giữ nguyên.',
      buggySample: 'In the north, the farmland was demolished and the main road was remained unchanged!'
    },
    'wt2-opinion': {
      prompt: 'Đề luyện tập: "Governments should invest more money in public transport than in building new roads. To what extent do you agree or disagree?" — Hãy viết thử Mở bài 3 bước hoặc 1 đoạn Body.',
      buggySample: "I think it's a great idea cuz everyone always loves cheap buses! Although building roads is good, but we should get rid of traffic stuff, e.g. cars, etc.!"
    },
    'wt2-discussion': {
      prompt: 'Đề luyện tập: "Some people think students should go straight to university, while others believe working first is better. Discuss both views and give your opinion." — Viết thử Intro hoặc Body 1.',
      buggySample: "Everyone knows going to university is super good for kids! However, you shouldn't forget that work experience is awesome too."
    },
    'wt2-outweigh': {
      prompt: 'Đề luyện tập: "Working from home is becoming more common. Do the advantages outweigh the disadvantages?" — Viết thử Mở bài chốt rõ bên nào mạnh hơn.',
      buggySample: "Remote work has a lot of good stuff for you, that makes everyone always happy! It's better for sure."
    },
    'wt2-problem-solution': {
      prompt: 'Đề luyện tập: "Many city residents live an inactive lifestyle. What are the causes and what solutions can be suggested?" — Viết thử 1 cặp Nguyên nhân – Giải pháp khớp 1–1.',
      buggySample: "Kids and adults don't exercise cuz they watch TV, etc. The government must get rid of this problem!"
    },
    'wt2-two-part': {
      prompt: 'Đề luyện tập: "Why is online shopping growing so fast? Is this a positive or negative development?" — Viết thử Mở bài trả lời thẳng cả 2 câu hỏi.',
      buggySample: "Online shopping is super popular cuz it's cheap and everyone buys stuff online! I think it's awesome."
    },
    'wt2-paragraph-style': {
      prompt: 'Thử viết lại câu suồng sã sau sang văn phong học thuật: "Kids shouldn’t use phones too much cuz it causes bad stuff, e.g. tired eyes, etc.!"',
      buggySample: "Kids shouldn't use phones too much cuz it causes bad stuff, e.g. tired eyes, etc.! You must get rid of this habit."
    }
  };

  // 4. SPEAKING EXAM PROMPTS (For Timed Speaking Studio)
  const SPEAKING_PROMPTS = {
    'speak-part1': {
      prepSec: 0,
      speakSec: 30,
      title: 'Luyện phản xạ Part 1 (Mục tiêu 20–30 giây / câu)',
      prompts: [
        'Do you spend much time with your friends? (Gợi ý: Then → Change → Now)',
        'Do you like outdoor activities? What outdoor activities are popular in your country?',
        'Do you prefer living in a house or an apartment? Why?',
        'Do you still live in the same neighbourhood as when you were a child?'
      ]
    },
    'speak-part2': {
      prepSec: 60,
      speakSec: 120,
      title: 'Cue Card Part 2 (1 phút ghi 4 ô từ khóa → 2 phút nói)',
      cueCard: 'Describe a person who has influenced you.\nYou should say:\n• who this person is\n• how you know him or her\n• what he or she is like (Show, don’t tell!)\n• and explain how he or she influenced you.'
    },
    'speak-part3': {
      prepSec: 0,
      speakSec: 45,
      title: 'Thảo luận Part 3 (Mục tiêu 35–45 giây / câu — Khung A-R-E)',
      prompts: [
        '[Suggestion] What can companies do to help people balance work and leisure time?',
        '[Comparison] How does leisure time differ between older and younger generations?',
        '[Reason/Cause] Why do some people struggle to make time for hobbies?',
        '[Prediction] How do you think leisure activities will change as technology develops?'
      ]
    },
    'speak-pronunciation': {
      prepSec: 0,
      speakSec: 30,
      title: 'Ghi âm kiểm tra 3 lỗi phát âm người Việt (30 giây)',
      prompts: [
        'Đọc chậm & bật rõ âm cuối: "Last weekend, / I watched (/t/) a documentary / about sustainable cities. / Local governments / expanded (/ɪd/) public parks / and improved (/d/) bus routes (/s/) / for thousands of commuters (/z/)."'
      ]
    }
  };

  // 5. PARAPHRASE MATRIX (High-Frequency Reading & Listening Paraphrases with Vietnamese meanings)
  const PARAPHRASE_MATRIX = [
    // Group 1: Synonyms
    { type: 'Từ đồng nghĩa', q: 'negative effect', text: 'downside / drawback', vi: 'tác động tiêu cực, mặt trái', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'organized', text: 'the structure was good', vi: 'có tổ chức, bố cục rõ ràng', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'recalled (book)', text: 'requested by another borrower', vi: 'sách bị thu hồi vì có người khác mượn', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'suitable', text: 'appropriate / satisfactory', vi: 'phù hợp, đạt yêu cầu', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'old-fashioned', text: 'dated', vi: 'lỗi thời, cũ kỹ', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'reasonable (price)', text: 'fair price', vi: 'giá cả hợp lý, phải chăng', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'sufficient', text: 'adequate / enough', vi: 'đầy đủ, vừa đủ', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'common', text: 'frequent', vi: 'phổ biến, thường xuyên', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'arrive', text: 'reach the destination / dock at', vi: 'đến nơi / cập bến', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'list of things to be done', text: 'a checklist', vi: 'danh sách việc cần làm', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'popular with thieves', text: 'attractive to thieves', vi: 'dễ bị trộm nhắm tới', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'most common', text: 'the general word / the majority', vi: 'phổ biến nhất, đa số', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'prevent reflection', text: 'inhibit reflection', vi: 'ngăn phản chiếu ánh sáng', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'expressed skepticism', text: 'doubted whether', vi: 'bày tỏ sự nghi ngờ liệu rằng', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'repairing historical vessels', text: 'restoring ancient wooden boats', vi: 'phục chế tàu thuyền gỗ cổ', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'local governments', text: 'regional governments / authorities', vi: 'chính quyền địa phương', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'fatal', text: 'deadly / life-threatening', vi: 'gây chết người, đe dọa tính mạng', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'well-known', text: 'famous / prominent', vi: 'nổi tiếng, nổi bật', skill: 'Reading' },

    // Group 2: Double Negatives / Opposite of Antonym
    { type: 'Phủ định kép', q: 'cheap / affordable', text: 'not expensive / half price', vi: 'rẻ, giá phải chăng', skill: 'Listening' },
    { type: 'Phủ định kép', q: 'rarely fatal', text: 'not usually fatal', vi: 'hiếm khi gây tử vong', skill: 'Reading' },
    { type: 'Phủ định kép', q: 'different numbers', text: 'not the same', vi: 'số lượng khác nhau', skill: 'Listening' },
    { type: 'Phủ định kép', q: 'variety of work', text: 'never bored', vi: 'công việc đa dạng, không nhàm chán', skill: 'Listening' },
    { type: 'Phủ định kép', q: 'unsuccessful', text: 'failed to / did not work properly', vi: 'không thành công, thất bại', skill: 'Reading' },
    { type: 'Phủ định kép', q: 'free of charge', text: 'without paying extra', vi: 'miễn phí, không mất thêm tiền', skill: 'Reading' },

    // Group 3: Specific Examples for General Nouns
    { type: 'Ví dụ thay từ chung', q: 'animals / pets', text: 'dogs, cats, horses...', vi: 'thú cưng / động vật', skill: 'Listening' },
    { type: 'Ví dụ thay từ chung', q: 'children’s menu', text: 'special section with kid’s food', vi: 'thực đơn dành riêng cho trẻ em', skill: 'Listening' },
    { type: 'Ví dụ thay từ chung', q: 'a lot of information', text: 'so many details', vi: 'rất nhiều thông tin chi tiết', skill: 'Listening' },
    { type: 'Ví dụ thay từ chung', q: 'indoor agriculture', text: 'vertical farms', vi: 'nông nghiệp trong nhà', skill: 'Reading' },
    { type: 'Ví dụ thay từ chung', q: 'energy costs', text: 'high electricity bills', vi: 'chi phí năng lượng / tiền điện', skill: 'Reading' },

    // Group 4: Qualifiers & Traps (TFNG/YNNG)
    { type: 'Bẫy mức độ (YNNG)', q: 'all zoos (NO)', text: 'many zoos (chỉ một phần)', vi: 'mâu thuẫn TẤT CẢ vs NHIỀU', skill: 'Reading' },
    { type: 'Bẫy mức độ (YNNG)', q: 'only / solely (FALSE)', text: 'one of several factors', vi: 'mâu thuẫn DUY NHẤT vs MỘT TRONG NHIỀU', skill: 'Reading' },
    { type: 'Bẫy mức độ (YNNG)', q: 'always (FALSE)', text: 'often / tend to / occasionally', vi: 'mâu thuẫn LUÔN LUÔN vs THƯỜNG/THI THOẢNG', skill: 'Reading' },
    { type: 'Bẫy mức độ (YNNG)', q: 'ensure animals survive (NO)', text: 'could become less able to survive', vi: 'mâu thuẫn ĐẢM BẢO SỐNG vs KÉM KHẢ NĂNG SỐNG', skill: 'Reading' },

    // Group 5: Numbers & Time Paraphrases
    { type: 'Số & Thời gian', q: '30 years ago', text: 'three decades ago', vi: '30 năm = 3 thập kỷ trước', skill: 'Reading' },
    { type: 'Số & Thời gian', q: 'every year', text: 'annual / each year', vi: 'hằng năm', skill: 'Reading' },
    { type: 'Số & Thời gian', q: 'close to / nearby', text: 'a lake nearby (vs river 20km away)', vi: 'gần ngay cạnh', skill: 'Listening' },
    { type: 'Số & Thời gian', q: 'event lasts 2 days', text: 'venue 3 days: 1 day setup + next 2 days event', vi: 'sự kiện kéo dài 2 ngày (bẫy 3 ngày)', skill: 'Listening' },
    { type: 'Số & Thời gian', q: 'late at night', text: 'cross the campus late at night (≠ evening)', vi: 'đêm muộn (khác buổi tối)', skill: 'Listening' }
  ];

  // =========================================================================
  // 6. 4-PHASE VISUAL LEARNING ROADMAP (Band 4.5 -> 5.0 -> 5.5 -> 6.0+)
  // =========================================================================
  const ROADMAP_PHASES = [
    {
      id: 'phase-1',
      step: 'Chặng 1',
      band: 'Band 4.5 → 5.0',
      title: 'Xây móng Ngữ pháp & Văn phong',
      goal: 'Viết câu đúng cấu trúc học thuật, hết lỗi viết tắt, dấu câu, bị động & hòa hợp chủ-vị.',
      color: '#047857',
      categories: ['grammar'],
      includeIds: ['wt2-paragraph-style'],
      excludeIds: []
    },
    {
      id: 'phase-2',
      step: 'Chặng 2',
      band: 'Band 5.0 → 5.5',
      title: 'Ăn điểm nhanh Reading & Listening',
      goal: 'Nhận diện bẫy nhiễu (distractor), đọc hiểu Paraphrase và xử lý gọn 14 dạng Reading + 4 Part Listening.',
      color: '#0F766E',
      categories: ['reading', 'listening'],
      includeIds: [],
      excludeIds: []
    },
    {
      id: 'phase-3',
      step: 'Chặng 3',
      band: 'Band 5.5 → 6.0',
      title: 'Làm chủ khung Writing Task 1 & 2',
      goal: 'Lắp ghép trơn tru 7 dạng Task 1 và 5 dạng Task 2 đúng thì, giữ vững lập trường & đủ 4 đoạn.',
      color: '#2554C7',
      categories: ['wt1', 'wt2'],
      includeIds: [],
      excludeIds: ['wt2-paragraph-style']
    },
    {
      id: 'phase-4',
      step: 'Chặng 4',
      band: 'Band 6.0+',
      title: 'Bứt phá Speaking & Phát âm chuẩn',
      goal: 'Mở rộng câu trả lời tự nhiên (Then–Change–Now, Show Don’t Tell, A-R-E) và sửa 3 lỗi phát âm người Việt.',
      color: '#BE123C',
      categories: ['speaking'],
      includeIds: [],
      excludeIds: []
    }
  ];

  // =========================================================================
  // 7. BLOOM'S TAXONOMY MEASURABLE LEARNING OBJECTIVES (per lesson)
  // =========================================================================
  const LEARNING_OBJECTIVES = {
    'wt1-dynamic': { time: '5 phút', tag: 'Cốt lõi', goal: 'Viết được đủ 4 đoạn biểu đồ biến động (không Conclusion), gộp nhóm xu hướng ở Overview và dùng đúng 3 cấu trúc mô tả tăng/giảm.' },
    'wt1-static': { time: '5 phút', tag: 'Hay dính bẫy', goal: 'So sánh được số liệu tại 1 thời điểm mà KHÔNG dùng nhầm động từ biến đổi (rose/fell), dùng chuẩn "accounted for" & "whereas".' },
    'wt1-process': { time: '5 phút', tag: 'Dễ ăn điểm', goal: 'Chuyển được sơ đồ quy trình sang bị động Hiện tại đơn và nối mượt các bước bằng Once / After which / Following this.' },
    'wt1-maps': { time: '5 phút', tag: 'Hay dính bẫy', goal: 'Phân biệt được "in the north of" vs "to the north of", dùng đúng 12 động từ biến đổi và KHÔNG chia bị động cho "remain".' },
    'wt1-mixed': { time: '5 phút', tag: 'Tăng Band', goal: 'Viết được Overview liên kết 2 biểu đồ khác loại và tách Body 1 – Body 2 mạch lạc không sót số liệu chính.' },
    'wt1-future': { time: '5 phút', tag: 'Dễ ăn điểm', goal: 'Dùng chuẩn 4 cấu trúc dự báo (is projected/expected/predicted/forecast to) thay cho "will" lặp lại nhàm chán.' },
    'wt1-table-pie': { time: '4 phút', tag: 'Cốt lõi', goal: 'Chọn lọc được số liệu nổi bật nhất (cao nhất, thấp nhất, chênh lệch lớn nhất) thay vì chép lại toàn bộ bảng.' },
    'wt2-opinion': { time: '5 phút', tag: 'Cốt lõi', goal: 'Viết được Mở bài 3 bước, giữ vững 1 lập trường xuyên suốt và triển khai 2 đoạn Body theo khung P-E-E + Result.' },
    'wt2-discussion': { time: '5 phút', tag: 'Tăng Band', goal: 'Phân tích công bằng 2 quan điểm ở Body 1–2 và chốt ý kiến cá nhân rõ ràng mà không bị thiên lệch hay lạc đề.' },
    'wt2-outweigh': { time: '5 phút', tag: 'Hay dính bẫy', goal: 'Trả lời dứt khoát câu hỏi "Outweigh" ngay từ Intro và chứng minh bên mạnh hơn bằng 2 luận điểm sắc nét.' },
    'wt2-problem-solution': { time: '5 phút', tag: 'Dễ ăn điểm', goal: 'Khớp 1–1 từng Nguyên nhân (Body 1) với đúng Giải pháp tương ứng (Body 2), tránh viết giải pháp chung chung.' },
    'wt2-two-part': { time: '4 phút', tag: 'Dễ ăn điểm', goal: 'Trả lời thẳng cả 2 câu hỏi trực tiếp ngay ở Mở bài và chia đều Body 1 cho câu 1, Body 2 cho câu 2.' },
    'wt2-paragraph-style': { time: '5 phút', tag: 'Nền tảng', goal: 'Viết được đoạn văn chuẩn 3 phần (Ý chính – Giải thích – Chốt), bỏ sạch 5 lỗi văn phong suồng sã và đặt đúng dấu câu.' },
    'read-tfng-ynng': { time: '5 phút', tag: 'Hay dính bẫy', goal: 'Phân biệt rạch ròi Fact vs View/Claim và chọn đúng NO/FALSE thay vì nhầm sang NOT GIVEN nhờ soi từ mức độ.' },
    'read-mcq': { time: '4 phút', tag: 'Hay dính bẫy', goal: 'Loại bỏ được 4 bẫy nhiễu kinh điển (trùng từ nhưng sai nghĩa, đúng 1 nửa, suy diễn, ngược chiều) trong Reading MCQ.' },
    'read-completion': { time: '4 phút', tag: 'Dễ ăn điểm', goal: 'Dự đoán đúng từ loại cần điền, tuân thủ giới hạn từ và tìm chuẩn cụm Paraphrase quanh chỗ trống.' },
    'read-headings': { time: '5 phút', tag: 'Tăng Band', goal: 'Áp dụng luật Whole Aim (đọc ý toàn đoạn) để chọn đúng Heading, không bị đánh lừa bởi 1 chi tiết nhỏ.' },
    'list-part1': { time: '4 phút', tag: 'Dễ ăn điểm', goal: 'Bắt trọn đáp án sau bẫy tự sửa (self-correction) và ghi chính xác chính tả tên riêng, số, ngày tháng.' },
    'list-part2': { time: '5 phút', tag: 'Hay dính bẫy', goal: 'Theo kịp vị trí trên bản đồ Listening nhờ 10 cụm chỉ hướng (opposite, adjacent to, just past, on the far side).' },
    'list-part3': { time: '5 phút', tag: 'Hay dính bẫy', goal: 'Phát hiện ngay bẫy đồng ý một phần ("That’s true, but...") để chốt đúng quyết định cuối cùng của 2 người nói.' },
    'list-part4': { time: '5 phút', tag: 'Tăng Band', goal: 'Bám sát 4 nhóm từ dẫn đường (Signposting) để điền liên tục 10 câu bài giảng học thuật mà không bị mất dấu.' },
    'speak-part1': { time: '5 phút', tag: 'Dễ ăn điểm', goal: 'Mở rộng câu trả lời Part 1 tự nhiên 3–4 câu theo khung Then → Change → Now và dùng đúng used to / be used to.' },
    'speak-part2': { time: '5 phút', tag: 'Thực chiến', goal: 'Kể được câu chuyện 2 phút mạch lạc theo 4 chặng (Show, Don’t Tell) thay vì liệt kê tính từ rời rạc.' },
    'speak-part3': { time: '5 phút', tag: 'Tăng Band', goal: 'Trả lời sâu câu hỏi trừu tượng theo khung A–R–E (Answer–Reason–Example) kết hợp câu giờ tự nhiên.' },
    'speak-pronunciation': { time: '5 phút', tag: 'Cốt lõi', goal: 'Sửa được 3 lỗi phát âm phổ biến của người Việt: âm cuối -s/-ed, trọng âm từ và ngắt cụm (chunking).' },
    'gram-conditionals': { time: '4 phút', tag: 'Tăng Band', goal: 'Dùng chuẩn Câu điều kiện 1–2–3 và Unless cho Giải pháp & Giả định mà không nhầm "will" trong mệnh đề If.' },
    'gram-participle': { time: '4 phút', tag: 'Tăng Band', goal: 'Rút gọn mượt câu dài bằng V-ing (chủ động/kết quả) và V3/ed (bị động/so sánh) cho cả Task 1 & 2.' },
    'gram-articles': { time: '4 phút', tag: 'Hay dính bẫy', goal: 'Dùng đúng a/an/the và tránh lỗi thêm "-s" vào 10 danh từ không đếm được hay thi IELTS nhất.' },
    'gram-comparisons': { time: '4 phút', tag: 'Dễ ăn điểm', goal: 'Nâng cấp câu so sánh lên Band 6.5+ bằng gấp lần (twice as high as), mức độ (far/slightly) và so sánh kép.' },
    'gram-past-perfect': { time: '4 phút', tag: 'Hay dính bẫy', goal: 'Chia đúng Quá khứ đơn (in 2015) vs Hiện tại hoàn thành (since 2015 / in recent years) không nhầm lẫn.' },
    'gram-gerund-inf': { time: '4 phút', tag: 'Cốt lõi', goal: 'Chia chuẩn V-ing hay to V sau giới từ và các động từ vàng IELTS (suggest, avoid, allow, enable).' },
    'gram-inversion-cleft': { time: '4 phút', tag: 'Tăng Band', goal: 'Áp dụng tự nhiên 1 câu Đảo ngữ (Not only does...) hoặc Câu chẻ (It is... that...) để bứt điểm GRA.' }
  };

  return {
    ANNOTATED_SAMPLES,
    CONTRAST_PAIRS,
    SPOT_TRAPS,
    WRITING_PROMPTS,
    SPEAKING_PROMPTS,
    PARAPHRASE_MATRIX,
    ROADMAP_PHASES,
    LEARNING_OBJECTIVES
  };
})();
