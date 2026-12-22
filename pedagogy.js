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

  // 3B. WRITING EXAM PROMPTS (Cambridge 8-21, Mindset 2, Collins) + Original Chart SVGs + Self-Check
  const WRITING_PROMPTS = {
    'wt1-dynamic': {
      linkedKnowledgeIds: ['writing-t1-dynamic', 'grammar-comparison', 'grammar-past-perfect'],
      svgKey: 'spreadsChart',
      prompt: 'Đề mẫu Cambridge 9 (Test 1) · Tiêu thụ 3 loại bơ (1981–2007): Viết Mở bài diễn đạt lại đề, đoạn Tổng quan không ghi số liệu và 2 đoạn thân bài gom nhóm theo xu hướng.',
      variants: [
        {
          label: 'Cambridge 9 Test 1: Tiêu thụ 3 loại bơ (1981–2007)',
          svgKey: 'spreadsChart',
          prompt: 'Đề mẫu Cambridge 9 (Test 1) · Tiêu thụ 3 loại bơ (1981–2007): Butter 140g→160g→50g, Margarine 90g→40g, Low-fat spreads bắt đầu năm 1996 từ 10g→vượt margarine năm 2001→85g năm 2007.'
        },
        {
          label: 'Đề tài liệu gốc: Thức ăn nhanh thanh thiếu niên Úc (1975–2000)',
          svgKey: 'fastFoodChart',
          prompt: 'Đề mẫu Thức ăn nhanh thanh thiếu niên Úc (1975–2000): Fish & Chips giảm từ 100 xuống 38; Pizza tăng từ 5 lên 85 năm 1995 rồi đi ngang; Hamburgers tăng từ 10, vượt Fish & Chips năm 1985 và chạm 102 năm 2000.'
        },
        {
          label: 'Cambridge 14 Test 2: Xuất khẩu năng lượng (2005–2020)',
          svgKey: 'energyExportsChart',
          prompt: 'Đề mẫu Cambridge 14 (Test 2) · Xuất khẩu năng lượng (2005–2020): Khí tự nhiên tăng đều từ 35 lên 74, dầu mỏ giảm từ 62 xuống 36, năng lượng sạch tăng từ 14 lên 42.'
        }
      ],
      selfCheck: [
        'Mở bài diễn đạt lại đề bằng Hiện tại đơn, giữ tên loại biểu đồ và khoảng thời gian.',
        'Đoạn Tổng quan nêu 2 xu hướng lớn nhất và không chèn số liệu chi tiết.',
        'Chia 2 đoạn thân bài theo thời gian hoặc nhóm tăng giảm, không viết đoạn Kết bài.'
      ],
      buggySample: "The graph showed spreads from 1981 to 2007. Overall, butter went down from 140g to 50g and it's very interesting! In conclusion, low-fat went up a lot."
    },
    'wt1-static': {
      linkedKnowledgeIds: ['writing-t1-static', 'grammar-comparison', 'grammar-articles'],
      svgKey: 'staticLand',
      prompt: 'Đề mẫu Cambridge 8 (Test 1) · Nguyên nhân đất nông nghiệp giảm năng suất: Over-grazing 35%, Tree clearance 30%, Over-cultivation 28%, Other reasons 7%. Chỉ dùng ngôn ngữ so sánh tĩnh.',
      variants: [
        {
          label: 'Cambridge 8 Test 1: Nguyên nhân thoái hóa đất nông nghiệp',
          svgKey: 'staticLand',
          prompt: 'Đề mẫu Cambridge 8 (Test 1) · Biểu đồ 1 mốc thời gian: Over-grazing 35%, Tree clearance 30%, Over-cultivation 28%, Other reasons 7%. Xếp hạng từ cao nhất đến thấp nhất, không dùng động từ tăng giảm.'
        },
        {
          label: 'Đề tài liệu gốc: Chi tiêu hộ gia đình năm 1968 và 2018',
          svgKey: 'spending1968_2018',
          prompt: 'Đề mẫu Chi tiêu hộ gia đình (2 mốc rời 1968 và 2018): Thực phẩm 33% so với 18%, Giải trí 8% so với 25%, Nhà ở 10% so với 20%, Đồ gia dụng giữ nguyên 7%.'
        }
      ],
      selfCheck: [
        'Không dùng động từ diễn biến tăng giảm (rose, fell, increased) cho biểu đồ tĩnh.',
        'Có ít nhất 2 cấu trúc so sánh gấp bội hoặc tỷ trọng (accounted for, twice as high as).',
        'Nêu rõ hạng mục cao nhất, thấp nhất và gom nhóm gọn thành 2 đoạn thân bài.'
      ],
      buggySample: 'In 1968, spending on food increased to 33% while leisure decreased to 8%. Over-grazing was accounted for highest percentage at 35%!'
    },
    'wt1-process': {
      linkedKnowledgeIds: ['writing-t1-process', 'grammar-passive-maps', 'grammar-participle'],
      svgKey: 'processFlow',
      prompt: 'Đề mẫu Quy trình tái chế chai nhựa: Viết đoạn Tổng quan nêu số bước, điểm đầu, điểm cuối và mô tả quá trình rửa, phân loại, nghiền nhỏ bằng bị động Hiện tại đơn.',
      selfCheck: [
        'Tổng quan nêu rõ tổng số bước, điểm bắt đầu và sản phẩm cuối cùng.',
        'Dùng Hiện tại đơn bị động cho các bước do máy móc/con người thực hiện.',
        'Ghép các bước liên tiếp bằng Once hoặc after which thay vì lặp First, Then.'
      ],
      buggySample: "First, workers wash the bottles. Then, it's crushed into small pieces, that are very clean!"
    },
    'wt1-maps': {
      linkedKnowledgeIds: ['writing-t1-maps', 'grammar-passive-maps', 'grammar-past-perfect'],
      svgKey: 'mapsSplit',
      prompt: 'Đề mẫu Bản đồ thay đổi thị trấn (1995–2015): Nông trại phía bắc bị phá để xây khu dân cư và sân thể thao, bãi đỗ xe xây bên ngoài phía đông bệnh viện, con đường chính giữ nguyên.',
      selfCheck: [
        'Phân biệt đúng in the north of (bên trong) và to the east of (tách rời bên ngoài).',
        'Chia bị động cho công trình bị xây/phá và giữ chủ động cho động từ remain.',
        'Chia 2 thân bài theo trục không gian (phía bắc và phía nam) rõ ràng.'
      ],
      buggySample: 'In the north, the farmland was demolished and the main road was remained unchanged!'
    },
    'wt1-mixed': {
      linkedKnowledgeIds: ['writing-t1-mixed', 'grammar-comparison', 'grammar-concession'],
      prompt: 'Đề mẫu Biểu đồ kết hợp: Biểu đồ đường (lượng rác nhựa tăng đều 2000–2020) đi kèm Biểu đồ tròn (bao bì thực phẩm chiếm 65% năm 2020). Viết Tổng quan bao quát cả hai hình.',
      selfCheck: [
        'Đoạn Tổng quan nhắc đủ đặc điểm nổi bật của cả hai biểu đồ.',
        'Thân bài 1 mô tả trọn biểu đồ thứ nhất, Thân bài 2 mô tả biểu đồ thứ hai.'
      ],
      buggySample: 'Overall, plastic waste increased a lot. Food packaging was 65%.'
    },
    'wt1-future': {
      linkedKnowledgeIds: ['writing-t1-future', 'grammar-passive-maps', 'grammar-hedging'],
      prompt: 'Đề mẫu Biểu đồ kết hợp Quá khứ và Tương lai (2010–2040): Năng lượng mặt trời năm 2010 đạt 15% và dự kiến đạt 45% vào năm 2040, còn than đá dự báo giảm mạnh.',
      selfCheck: [
        'Dùng Quá khứ đơn cho năm đã qua (2010) và cấu trúc dự báo (is projected / forecast to) cho năm 2040.',
        'Không lặp từ will nhiều lần liên tiếp.'
      ],
      buggySample: 'In 2040, solar energy will go up to 40%. Coal will drop a lot.'
    },
    'wt1-table-pie': {
      linkedKnowledgeIds: ['writing-t1-table-pie', 'grammar-comparison', 'grammar-articles'],
      svgKey: 'spending1968_2018',
      prompt: 'Đề mẫu Bảng chi tiêu sinh viên 5 nước năm 2022: Chọn lọc 2–3 con số nổi bật nhất (cao nhất, thấp nhất, chênh lệch rõ nhất) thay vì chép lại mọi ô số.',
      selfCheck: [
        'Gom số liệu thành nhóm cao và nhóm thấp thay vì liệt kê từng nước rời rạc.',
        'Dùng ít nhất 2 cấu trúc so sánh cân xứng (compared with, whereas).'
      ],
      buggySample: 'Country A spent 45%. Country B spent 40%. Country C spent 35%. Country D spent 20%.'
    },
    'wt2-opinion': {
      linkedKnowledgeIds: ['writing-t2-opinion', 'grammar-hedging', 'grammar-concession'],
      prompt: 'Đề mẫu Mindset 2 (Bài 6) · Quan điểm: "Some people think that people should be fined for not recycling their household waste. To what extent do you agree or disagree?"',
      variants: [
        {
          label: 'Mindset 2 (Bài 6): Phạt tiền người không tái chế rác thải sinh hoạt',
          prompt: 'Đề mẫu Mindset 2 (Bài 6): "Some people think that people should be fined for not recycling their household waste. To what extent do you agree or disagree?" Viết Mở bài 3 bước và 2 thân bài theo khung Luận điểm, Giải thích, Ví dụ.'
        },
        {
          label: 'Cambridge 20 (Test 1): Cung cấp nước sạch miễn phí cho mọi hộ gia đình',
          prompt: 'Đề mẫu Cambridge 20 (Test 1): "Governments should provide free clean water to every household. To what extent do you agree or disagree?" Chốt rõ lập trường và giữ nguyên đến Kết bài.'
        },
        {
          label: 'Cambridge 21 (Test 1): Xây nhà chung cư cao tầng ở thành phố lớn',
          prompt: 'Đề mẫu Cambridge 21 (Test 1): "In large cities, people should live in tall apartment blocks rather than separate houses. To what extent do you agree or disagree?"'
        }
      ],
      selfCheck: [
        'Mở bài đủ 3 bước: diễn đạt lại đề, chốt 1 lập trường rõ ràng và nêu trước 2 lý do.',
        'Mỗi thân bài phát triển 1 ý sâu theo chuỗi Luận điểm, Giải thích, Ví dụ và Hệ quả.',
        'Giữ văn phong trang trọng: không viết tắt, không dùng từ suồng sã, giữ vững lập trường đến Kết bài.'
      ],
      buggySample: "I think it's a great idea cuz everybody always throws away stuff! Although fines are strict, but we should get rid of trash, e.g. plastic, glass, etc.!"
    },
    'wt2-discussion': {
      linkedKnowledgeIds: ['writing-t2-discussion', 'grammar-concession', 'grammar-relative'],
      prompt: 'Đề mẫu Tài liệu gốc & Cambridge 21: "Some people prefer living in tall apartment blocks in large cities, while others prefer detached houses. Discuss both views and give your own opinion."',
      selfCheck: [
        'Thân bài 1 phân tích khách quan quan điểm bạn không chọn (dùng proponents argue that...).',
        'Thân bài 2 trình bày quan điểm bạn ủng hộ với lập trường rõ ràng.',
        'Kết bài nhắc lại rõ quan điểm cá nhân mà không thêm ý mới.'
      ],
      buggySample: "Everyone knows high-rise flats are super convenient for kids! However, you shouldn't forget that houses are awesome too."
    },
    'wt2-outweigh': {
      linkedKnowledgeIds: ['writing-t2-outweigh', 'grammar-concession', 'grammar-hedging'],
      prompt: 'Đề mẫu Tài liệu gốc (Học trực tuyến): "Online education is becoming increasingly common. Do the advantages outweigh the disadvantages?"',
      selfCheck: [
        'Phân tích đủ cả ưu điểm lẫn nhược điểm của học trực tuyến.',
        'Dành độ sâu lớn hơn cho phía bạn chọn để chứng minh một bên nặng ký hơn rõ ràng.',
        'Dùng từ nối nhượng bộ (Although, Despite, Admittedly, Nevertheless) đúng cấu trúc.'
      ],
      buggySample: "Online courses have a lot of good stuff for you, that makes everyone always happy! It's better for sure."
    },
    'wt2-problem-solution': {
      linkedKnowledgeIds: ['writing-t2-problem-solution', 'grammar-conditionals', 'grammar-passive-maps'],
      prompt: 'Đề mẫu Nguyên nhân và Giải pháp: "Many city residents live an inactive lifestyle. What are the causes and what solutions can be suggested?"',
      selfCheck: [
        'Mỗi nguyên nhân ở Thân bài 1 có một giải pháp khớp trực tiếp 1–1 ở Thân bài 2.',
        'Mỗi giải pháp nêu rõ ai thực hiện, làm cụ thể việc gì và kết quả mang lại.'
      ],
      buggySample: "Kids and adults don't exercise cuz they watch TV, etc. The government must get rid of this problem!"
    },
    'wt2-two-part': {
      linkedKnowledgeIds: ['writing-t2-two-part', 'grammar-concession', 'grammar-articles'],
      prompt: 'Đề mẫu Hai câu hỏi trực tiếp: "Why is online shopping growing so fast? Is this a positive or negative development?"',
      selfCheck: [
        'Trả lời tóm tắt cả hai câu hỏi ngay trong đoạn Mở bài.',
        'Phân bổ độ dài cân đối: Thân bài 1 trả lời câu hỏi 1, Thân bài 2 trả lời câu hỏi 2.'
      ],
      buggySample: "Online shopping is super popular cuz it's cheap and everyone buys stuff online! I think it's awesome."
    },
    'wt2-paragraph-style': {
      linkedKnowledgeIds: ['writing-t2-academic-style', 'grammar-hedging', 'grammar-relative'],
      prompt: 'Luyện sửa văn phong trang trọng: Viết lại câu suồng sã sang văn viết học thuật chuẩn: "Kids shouldn’t use phones too much cuz it causes bad stuff, e.g. tired eyes, etc.!"',
      selfCheck: [
        'Bỏ toàn bộ dạng viết tắt và dấu chấm than.',
        'Thay từ suồng sã (kids, stuff, tired eyes) bằng cụm trang trọng (children, eye strain).'
      ],
      buggySample: "Kids shouldn't use phones too much cuz it causes bad stuff, e.g. tired eyes, etc.! You must get rid of this habit."
    }
  };

  // 4. SPEAKING EXAM PROMPTS (Synced with Phần 2: All Part 1, 4 Part 2 Cue Cards, 5 Part 3 Types)
  const SPEAKING_PROMPTS = {
    'speak-part1': {
      prepSec: 0,
      speakSec: 30,
      title: 'Nói Phần 1: Hỏi đáp ngắn về bản thân (20–30 giây / câu)',
      prompts: [
        '[Nhà ở và chỗ ở] Do you prefer living in a house or an apartment? Why?',
        '[Hoạt động ngoài trời & Sở thích] Do you like outdoor activities? What hobbies help you unwind?',
        '[Bạn bè và hàng xóm] Do you spend much time with your friends compared with the past?',
        '[Bạn bè và hàng xóm] Do you get on well with your neighbours?'
      ],
      selfCheck: [
        'Mở rộng 2–3 câu (20–30 giây) bằng khung Trước đây – Thay đổi – Hiện tại.',
        'Kết hợp trả lời thêm câu hỏi phụ (Ai, Khi nào, Ở đâu, Tại sao).',
        'Dùng đúng động từ thể thao (play, do, go) và cấu trúc used to.'
      ]
    },
    'speak-part2': {
      prepSec: 60,
      speakSec: 120,
      title: 'Nói Phần 2: Độc thoại 1–2 phút (4 thẻ gợi ý trọng tâm)',
      cueCards: [
        {
          label: 'Thẻ 1: Ngôi nhà hoặc căn hộ lý tưởng bạn muốn sống',
          text: 'Describe a house or an apartment you would like to live in.\n• where it would be located\n• what it would look like (spacious, minimalist, tranquil...)\n• who you would live with\n• and explain why you would like to live there.'
        },
        {
          label: 'Thẻ 2: Một hoạt động bạn thường làm lúc rảnh rỗi',
          text: 'Describe an activity you often do in your spare time.\n• what the activity is\n• when and where you usually do it\n• how it helps you unwind or recharge\n• and explain why this hobby matters to you.'
        },
        {
          label: 'Thẻ 3: Một người bạn hoặc giáo viên bạn ngưỡng mộ',
          text: 'Describe a teacher or friend who has influenced you.\n• who this person is and how you know them\n• what they are like (chứng minh bằng 1 hành động cụ thể thay vì chỉ liệt kê tính từ)\n• a specific moment you remember clearly\n• and explain how they influenced you.'
        },
        {
          label: 'Thẻ 4: Một chuyến đi đáng nhớ',
          text: 'Describe a memorable trip you took.\n• where and when you went\n• who you travelled with\n• what happened during the most memorable moment\n• and explain how you felt about that trip.'
        }
      ],
      cueCard: 'Describe a house or an apartment you would like to live in.\n• where it would be located\n• what it would look like\n• who you would live with\n• and explain why you would like to live there.',
      selfCheck: [
        'Đi đủ 4 chặng: Bối cảnh, Câu chuyện cụ thể, Cảm xúc và Ý nghĩa.',
        'Chứng minh tính cách hoặc cảm xúc bằng 1 tình huống thật thay vì chỉ liệt kê tính từ.',
        'Nếu quên từ, giải thích vòng bằng từ đơn giản và tiếp tục nói mạch lạc.'
      ]
    },
    'speak-part3': {
      prepSec: 0,
      speakSec: 45,
      title: 'Nói Phần 3: Thảo luận mở rộng (Đủ 5 dạng câu hỏi)',
      prompts: [
        '[Đề xuất] What can companies do to help employees balance work and leisure time?',
        '[Quan điểm] Do you think tall apartment blocks improve quality of life in big cities?',
        '[So sánh] How do leisure activities differ between older adults and young people?',
        '[Nguyên nhân] Why do many urban workers struggle to make time for hobbies?',
        '[Dự đoán tương lai] How will technology change the way families spend free time in the future?'
      ],
      selfCheck: [
        'Mở rộng góc nhìn sang xã hội (người đi làm, gia đình, doanh nghiệp) thay vì chỉ kể riêng bản thân.',
        'Trả lời trọn 3 phần: Trả lời trực tiếp, Lý do và Ví dụ thực tế.',
        'Dùng linh hoạt các từ nối lý do (because, due to, The main reason is that...).'
      ]
    },
    'speak-pronunciation': {
      prepSec: 0,
      speakSec: 30,
      title: 'Luyện ghi âm và tự kiểm tra phát âm (30 giây)',
      prompts: [
        'Đọc chậm, ngắt theo cụm và bật rõ âm cuối: "Last weekend, / I watched (/t/) a documentary / about sustainable cities. / Local governments / expanded (/ɪd/) public parks / and improved (/d/) bus routes (/s/) / for thousands of commuters (/z/)."'
      ],
      selfCheck: [
        'Bật rõ âm cuối -s và -ed để không nhầm số ít/số nhiều hay thì quá khứ.',
        'Đặt đúng trọng âm từ 2–3 âm tiết và nghỉ nhẹ theo cụm nghĩa.'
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

  // =========================================================================
  // 8. BAND MORPHING SLIDER (5.0 -> 6.5 -> 8.0 on the exact same prompt)
  // =========================================================================
  const BAND_MORPH_SAMPLES = {
    'wt1-dynamic': {
      '5.0': {
        why: 'Band 5.0: Liệt kê số liệu rời rạc từng năm, lặp từ "went up / went down", Overview có lẫn số liệu cụ thể.',
        text: 'The line graph shows people using cars, buses and bikes from 2000 to 2020.\n\nOverall, cars went down from 60% to 35% and buses went up from 25% to 48%.\n\nIn 2000, cars were 60%. In 2010, cars were 45%. In 2020, cars were 35%. Buses were 25% in 2000 and 48% in 2020. Bikes were 15% in 2000 and 17% in 2010 and 2020.'
      },
      '6.5': {
        why: 'Band 6.5: Đủ 4 đoạn sạch sẽ, Overview không số liệu, biết nhóm xu hướng tăng/giảm và đa dạng động từ (declined steadily, peaked, fluctuated).',
        text: 'The line graph illustrates the proportion of commuters using three types of transport in a European city between 2000 and 2020.\n\nOverall, car usage followed a downward trend, whereas public transport and cycling both experienced an upward trend over the twenty-year period. Notably, cars remained the most popular choice at the start, but buses surpassed them by 2020.\n\nIn 2000, cars accounted for 60% of all commuters. However, this figure declined steadily to 45% in 2010 and dropped further to 35% by 2020.\n\nIn contrast, bus travel started at 25% before rising significantly to peak at 48% in the final year. Similarly, the proportion of cyclists grew from 15% to 17% in 2010, and subsequently fluctuated slightly around 17% until 2020.'
      },
      '8.0': {
        why: 'Band 8.0: Khái quát hóa sắc nét ("a clear modal shift"), dùng cụm danh từ hóa ("a sustained contraction"), phân từ rút gọn ("overtaking cars") và so sánh tỷ lệ mượt mà.',
        text: 'The line graph tracks changes in the share of commuters relying on private cars, buses, and bicycles in a European city over a two-decade span from 2000 to 2020.\n\nOverall, the period witnessed a decisive shift away from private motoring toward public transit. While cars initially dominated urban travel, bus ridership expanded steadily, eventually overtaking cars to become the primary mode by the end of the timeframe.\n\nCar commuting experienced a sustained contraction throughout the twenty years. Accounting for three-fifths of all journeys in 2000, its share fell by 15 percentage points over the first decade before narrowing further to just over a third (35%) in 2020.\n\nBy contrast, bus travel nearly doubled, climbing from a quarter of commuters in 2000 to a peak of 48% by 2020. Cycling remained the least prevalent option, edging up modestly from 15% to 17% by 2010 and plateauing around that mark thereafter.'
      }
    },
    'wt1-static': {
      '5.0': {
        why: 'Band 5.0: Lặp cấu trúc "X was 38%, Y was 28%", thiếu phép so sánh chéo giữa 2 quốc gia và dính từ vựng cơ bản.',
        text: 'The bar chart shows money spent on four things in Country A and Country B in 2020.\n\nOverall, housing was the biggest in both countries. Entertainment was the smallest.\n\nIn Country A, housing was 38% and food was 28%. Healthcare was 20% and entertainment was 14%. In Country B, housing was 34% and food was 20%. Healthcare was 26% and entertainment was 20%.'
      },
      '6.5': {
        why: 'Band 6.5: Không dùng động từ tăng/giảm, so sánh song song 2 nước bằng "slightly higher than", "compared with", "respectively" và "whereas".',
        text: 'The bar chart compares the proportion of household budgets allocated to four categories in Country A and Country B in 2020.\n\nOverall, housing accounted for the largest share of spending in both nations, whereas entertainment was the smallest category. Notably, residents in Country A spent a higher proportion on food than those in Country B.\n\nIn Country A, housing made up 38% of total expenses, which was slightly higher than the 34% recorded in Country B. Food ranked second in Country A at 28%, compared with 20% in Country B.\n\nBy contrast, healthcare and entertainment represented smaller shares. Country B allocated 26% and 20% to these two areas, respectively, whereas Country A spent only 20% on healthcare and 14% on leisure.'
      },
      '8.0': {
        why: 'Band 8.0: Nhóm dữ liệu cực thông minh theo điểm tương đồng & khác biệt, dùng "outpaced", "discretionary spending", phân số ("over a third") tự nhiên.',
        text: 'The bar chart breaks down household expenditure across four key areas in Country A and Country B in 2020.\n\nOverall, accommodation absorbed the greatest share of domestic budgets in both economies, whereas leisure attracted the smallest outlay. The primary divergence lay in food and medical costs, with Country A prioritizing groceries and Country B dedicating more to healthcare.\n\nHousing led spending in Country A at 38%, marginally outpacing Country B’s figure of 34%. A wider gap emerged in food expenditure, which claimed 28% of budgets in Country A — eight percentage points above the proportion observed in Country B (20%).\n\nConversely, households in Country B directed over a quarter of their income (26%) to healthcare and a fifth to entertainment, exceeding Country A’s allocations of 20% and 14% in those respective categories.'
      }
    },
    'wt1-process': {
      '5.0': {
        why: 'Band 5.0: Dùng chủ động ("workers wash"), lặp liên tục "Then... Then...", câu ngắn rời rạc.',
        text: 'The picture shows how people recycle plastic bottles.\n\nOverall, there are nine steps from collecting bottles to making new things.\n\nFirst, people put bottles in bins. Then a truck takes them to a center. Then workers sort the bottles and make big blocks. Then a machine crushes and washes them. Then it heats the plastic to make pellets. Finally, factories make bags and clothes.'
      },
      '6.5': {
        why: 'Band 6.5: Chuyển 100% sang Bị động Hiện tại đơn (are placed, are compressed) và nối mượt bằng "Once + have been + V3" cùng ", after which".',
        text: 'The diagram illustrates the process by which used plastic bottles are recycled into new products.\n\nOverall, the recycling process consists of nine main stages, beginning with the collection of discarded bottles and ending with the production of finished goods.\n\nInitially, used bottles are placed in recycling bins and subsequently transferred by truck to a sorting center. Once the bottles have been sorted by hand, they are compressed into large blocks. After this, the blocks are crushed into small pieces and washed thoroughly to remove dirt.\n\nIn the next phase, the clean plastic undergoes a heating process in a machine, after which it is turned into raw pellets. Finally, these pellets are heated again to form raw material, which is used to manufacture everyday items such as bags and clothing.'
      },
      '8.0': {
        why: 'Band 8.0: Đa dạng hóa bị động bằng danh từ hóa ("manual sorting", "thermal processing"), mệnh đề phân từ ("before being compressed") và liên kết mạch lạc tuyệt đối.',
        text: 'The flow diagram outlines the nine-stage industrial cycle through which discarded plastic bottles are reprocessed into consumer goods.\n\nOverall, this closed-loop manufacturing sequence begins with household collection and manual sorting, progresses through mechanical crushing and thermal pelletizing, and culminates in the fabrication of new everyday items.\n\nAt the outset, used bottles deposited in recycling bins are transported by lorry to a sorting facility, where they are manually separated before being compressed into dense bales. These compacted blocks are then fed into a crusher, reduced to fine flakes, and thoroughly rinsed to eliminate impurities.\n\nOnce cleansed, the plastic fragments enter a heating unit and are extruded into uniform pellets. In the concluding stages, these pellets are melted once more to yield raw material, which is ultimately moulded into marketable products including clothing and reusable bags.'
      }
    },
    'wt1-maps': {
      '5.0': {
        why: 'Band 5.0: Mắc lỗi bị động "was remained", thiếu định vị la bàn rõ ràng và lặp động từ "changed / built".',
        text: 'The maps show a town in 1995 and 2015.\n\nOverall, the town changed a lot with many new buildings.\n\nIn 2015, the farmland was gone and there was a golf course and tennis courts. The houses were bigger. The main road was remained the same. Near the sea, the fish market changed to apartments. The cafe moved to the right. The hotel stayed there and a car park was built.'
      },
      '6.5': {
        why: 'Band 6.5: Chuẩn bị động quá khứ (was demolished, was expanded, was relocated), dùng đúng "remained unchanged" (chủ động) và định vị rõ Bắc/Nam/Đông/Tây.',
        text: 'The two maps illustrate how a coastal town developed between 1995 and 2015.\n\nOverall, the town underwent significant modernization, with residential and leisure facilities replacing farmland and fishing areas. However, the main road running through the center remained unchanged.\n\nIn the north of the town, the farmland was demolished to make way for a golf course and tennis courts. Adjacent to the west side of the main road, the housing area was expanded considerably to accommodate more residents.\n\nTurning to the southern coastline, the fish market was removed and converted into modern apartments, while the nearby cafe was relocated to the east of the beach. In contrast, the hotel in the southeast corner stayed in its original location, though a new car park was constructed next to it.'
      },
      '8.0': {
        why: 'Band 8.0: Khái quát tinh tế ("reoriented from agriculture and fishing toward tourism and housing"), dùng "clearing space for", "flanking", "left intact".',
        text: 'The two maps depict the spatial transformation of a coastal town over the twenty-year period from 1995 to 2015.\n\nOverall, the settlement was thoroughly reoriented away from agriculture and fishing toward residential living and leisure. Despite extensive redevelopment along the northern edge and southern waterfront, the central arterial road and the southeastern hotel were left intact.\n\nIn the northern sector, all former farmland was cleared to accommodate recreational amenities, namely a golf course and tennis courts. Directly west of the main road, the residential zone expanded substantially to house a growing population.\n\nAlong the southern seafront, the traditional fish market gave way to contemporary apartment blocks, while the adjacent cafe was repositioned east of the beach. Although the hotel in the southeast corner remained undisturbed, its accessibility was enhanced by the addition of a dedicated car park immediately beside it.'
      }
    },
    'wt1-future': {
      '5.0': {
        why: 'Band 5.0: Lạm dụng "will" 5 lần liên tiếp, không tách rõ giai đoạn quá khứ và tương lai.',
        text: 'The graph shows coal and solar power from 2010 to 2040.\n\nOverall, coal will go down and solar will go up.\n\nIn 2010, coal was 55% and in 2020 it was 40%. Solar was 5% in 2010 and 15% in 2020. In 2040, coal will drop to 18% and solar will rise to 42%. Solar will be higher than coal.'
      },
      '6.5': {
        why: 'Band 6.5: Luân phiên chuẩn 4 cụm dự báo (is expected to, is projected to, is forecast to, is predicted to) và chia thì Quá khứ / Tương lai sạch sẽ.',
        text: 'The line graph illustrates the proportion of electricity generated from coal and solar power between 2010 and 2020, along with projections until 2040.\n\nOverall, coal usage is expected to follow a steady downward trend, whereas solar power is projected to grow significantly and surpass coal by 2040.\n\nBetween 2010 and 2020, coal accounted for the majority of electricity supply, although its share declined from 55% to 40%. During the same decade, solar energy started at just 5% before rising gradually to 15%.\n\nLooking ahead to 2040, coal is forecast to drop further to 18% of total generation. In contrast, solar power is predicted to expand rapidly, reaching 42% by the end of the period.'
      },
      '8.0': {
        why: 'Band 8.0: Diễn đạt dự báo linh hoạt ("anticipated to", "set to overtake", "on course to"), mô tả rõ tỷ lệ thu hẹp và bứt phá.',
        text: 'The line graph charts historical electricity generation from coal and solar power between 2010 and 2020, together with official forecasts extending to 2040.\n\nOverall, the energy mix is anticipated to undergo a complete reversal: coal is on course for sustained decline, whereas solar energy is set to expand sharply and overtake coal well before 2040.\n\nThroughout the 2010s, coal remained the dominant fuel source, yet its share contracted from over half of total output (55%) to 40%. Over the same decade, solar generation tripled from a negligible 5% to 15%.\n\nAccording to projections, this divergence will accelerate markedly over the next twenty years. Coal is estimated to shrink to under a fifth of supply (18%) by 2040, while solar power is forecast to climb nearly threefold to 42%, securing its position as the primary source.'
      }
    },
    'wt2-opinion': {
      '5.0': {
        why: 'Band 5.0: Dính viết tắt ("don’t"), vơ đũa cả nắm ("everyone always"), ý giải thích nông và lặp từ "cars / roads".',
        text: 'Some people think governments should spend more money on public transport, not new roads. I agree with this idea.\n\nFirst, buses and trains are good for traffic jams. Many people can sit on one bus so there are fewer cars on the road. For example, in big cities, everyone always uses the metro so the roads are not busy.\n\nSecond, public transport is good for the environment. Private cars make a lot of bad smoke. If people don’t drive cars, the air is cleaner and people are healthier.\n\nIn conclusion, I think governments should build more buses and trains instead of roads.'
      },
      '6.5': {
        why: 'Band 6.5: Mở bài 3 bước rõ 2 lý do, mỗi đoạn Body đúng khung P-E-E + Result, có Hedging ("tend to", "many residents") và mệnh đề ", which".',
        text: 'It is often argued that governments should allocate more funding to public transport rather than building new roads. From my perspective, I strongly agree with this view because it helps reduce congestion and protects the environment.\n\nFirstly, investing in buses and trains is a more feasible way to solve traffic congestion. This is mainly because a single bus or train can carry dozens of commuters who would otherwise drive private cars. For example, cities with reliable metro systems tend to experience smoother traffic during rush hours. Consequently, people spend less time commuting and enjoy higher productivity.\n\nMoreover, expanding public transport plays a crucial role in reducing carbon emissions. When trains and buses are affordable and convenient, many residents are willing to leave their cars at home. As a result, urban air quality improves significantly, which benefits public well-being.\n\nIn conclusion, prioritizing public transport over road construction is a sustainable strategy for modern cities.'
      },
      '8.0': {
        why: 'Band 8.0: Lập luận sâu có cơ chế kinh tế-đô thị ("induced demand"), collocation tự nhiên ("mass transit", "urban liveability") và đảo ngữ nhẹ "Not only does...".',
        text: 'Whether municipal budgets should prioritize public transit over expanding road networks remains a pressing urban policy debate. I firmly contend that investing in mass transit is the far more effective long-term strategy, both for easing congestion and for curbing urban emissions.\n\nExpanding highways rarely resolves gridlock because wider roads tend to encourage additional car ownership — a phenomenon urban planners call induced demand. By contrast, a high-capacity metro or bus rapid transit line moves thousands of passengers per hour within a fraction of the road space. Cities such as Tokyo and Singapore demonstrate that when public transit is punctual and integrated, commuters willingly shift away from private vehicles, preserving valuable productive hours.\n\nEqually compelling is the environmental dividend. Not only does a shift toward electrified rail and buses sharply lower per-capita carbon emissions, but it also reduces particulate air pollution that drives respiratory illness. Over time, cleaner air and quieter streets translate directly into higher urban liveability and lower healthcare costs.\n\nIn conclusion, channelling public funds into reliable transit systems rather than new roads addresses the root causes of congestion while safeguarding public health.'
      }
    },
    'wt2-discussion': {
      '5.0': {
        why: 'Band 5.0: Hai đoạn Body mất cân đối, thiếu câu chuyển ý khách quan và từ vựng lặp ("work", "study", "good").',
        text: 'Some people think students should go to university after high school, while others think working first is better. I think working first is better.\n\nOn the one hand, going to university early is good because students still remember how to study. They can finish early and get a good job fast.\n\nOn the other hand, working for one year helps young people learn real skills and earn money. They know what they like before choosing a major, so they study better later.\n\nIn conclusion, I think working before university is a good choice for students.'
      },
      '6.5': {
        why: 'Band 6.5: Cân bằng 2 chiều rõ ràng ("proponents argue that..." vs "I believe that..."), đủ ví dụ và câu kết quả ("Consequently,").',
        text: 'While some people believe that high school graduates should enter university immediately, others argue that gaining work experience first is more valuable. Although both perspectives have valid points, I believe that working before higher education can be more beneficial for many students.\n\nOn the one hand, proponents of attending university right away argue that students’ study habits are still fresh. Taking a break may reduce their motivation to return to academic life. For instance, teenagers who continue straight to college often finish their degrees earlier and start their careers sooner.\n\nOn the other hand, I believe that working for a year or two helps young people develop practical skills and financial discipline. By experiencing real workplaces, they gain a clearer perspective on which major truly fits their goals. Consequently, they tend to perform better when they eventually enroll in university.\n\nIn conclusion, although direct university entry saves time, working first provides maturity and clearer career direction.'
      },
      '8.0': {
        why: 'Band 8.0: Diễn đạt tinh tế ("academic momentum", "informed career choices"), cấu trúc nhượng bộ sắc bén và lập luận chặt chẽ.',
        text: 'Opinion is divided on whether school leavers should transition directly into university or spend a period in employment first. While immediate enrolment preserves academic momentum, I am convinced that gaining workplace exposure beforehand equips young adults to make far more purposeful educational choices.\n\nAdvocates of uninterrupted schooling rightly note that recent graduates remain accustomed to exam preparation and structured study. Entering higher education without delay also enables students to complete qualifications earlier, which can be advantageous in competitive professions such as medicine or engineering where training is lengthy.\n\nNevertheless, spending a year or two in the workforce offers maturity that classrooms rarely replicate. Managing real deadlines, collaborating with diverse colleagues, and budgeting an earned income foster self-reliance. Crucially, firsthand exposure to an industry helps young people verify whether a chosen field genuinely suits them, reducing costly degree changes and boosting engagement once they do enrol.\n\nIn conclusion, despite the speed advantage of direct entry, a brief period of employment yields greater clarity, discipline, and long-term academic focus.'
      }
    },
    'wt2-outweigh': {
      '5.0': {
        why: 'Band 5.0: Liệt kê ưu/nhược điểm đơn giản, thiếu từ nối nhượng bộ ("Admittedly / Nevertheless") và chưa nhấn mạnh được bên thắng thế.',
        text: 'Nowadays, many people work from home. I think it has more advantages than disadvantages.\n\nWorking from home has some bad points. Workers stay alone at home and feel lonely. Sometimes it is hard to talk to coworkers quickly.\n\nHowever, working from home has many good points. People do not need to drive to work, so they save time and money. They can exercise or stay with their family. Also, they can work when they feel best.\n\nIn conclusion, remote work is mostly good for modern workers.'
      },
      '6.5': {
        why: 'Band 6.5: Chốt thẳng câu trả lời "outweigh" ở Intro, mở đoạn nhượng bộ bằng "Admittedly,", chuyển sang mặt thắng thế bằng "Nevertheless," dài và thuyết phục hơn.',
        text: 'In recent years, working from home has become an increasingly common phenomenon. Although remote work brings certain drawbacks, I believe that its long-term advantages clearly outweigh the disadvantages.\n\nAdmittedly, working outside an office can lead to social isolation and weaker team bonding. Without daily face-to-face contact, some employees may feel disconnected from colleagues and struggle to collaborate quickly.\n\nNevertheless, the benefits of remote work are far more substantial. Firstly, it eliminates the daily commute, which saves both time and money while reducing traffic congestion. For instance, workers can use those extra hours to exercise or spend time with family, improving their overall well-being. Moreover, greater flexibility allows many professionals to work during their most focused hours, boosting productivity.\n\nIn conclusion, despite minor communication challenges, the time-saving and lifestyle benefits of remote work clearly outweigh its drawbacks.'
      },
      '8.0': {
        why: 'Band 8.0: Khai thác sâu góc nhìn cá nhân + xã hội ("commuting overhead", "hybrid safeguards"), cấu trúc phân từ & liên kết tự nhiên chuẩn Band 8.',
        text: 'Remote employment has evolved from a rare perk into a defining feature of the modern workplace. While working away from a central office introduces genuine coordination hurdles, I believe its structural gains in productivity, well-being, and urban sustainability decisively outweigh these drawbacks.\n\nAdmittedly, prolonged distance from colleagues can erode informal mentorship and leave newer staff feeling socially detached. Complex creative brainstorming may also suffer when spontaneous desk-side conversations are replaced by scheduled video calls.\n\nYet these limitations are increasingly manageable through hybrid schedules, whereas the advantages of remote work are transformative. Removing the daily commute reclaims hours of personal time each week, lowers household transport costs, and eases peak-hour pressure on city infrastructure. Equally important, granting employees autonomy over their working environment enables deep, uninterrupted concentration, allowing organizations to attract talent regardless of geography.\n\nIn conclusion, although remote work demands deliberate team communication, its enduring benefits for workers and cities alike far exceed its disadvantages.'
      }
    },
    'wt2-problem-solution': {
      '5.0': {
        why: 'Band 5.0: Giải pháp còn chung chung ("governments should help"), chưa khớp 1–1 trực tiếp với từng nguyên nhân ở Body 1.',
        text: 'Today, many city people do not exercise enough. This essay will discuss the causes and solutions.\n\nFirst, people sit at computers all day for work and games. Second, cities do not have many parks so people cannot walk outside.\n\nTo solve this, companies and governments should help. Companies should tell workers to exercise more. Governments should build more gyms and parks so people can be healthy.\n\nIn conclusion, sitting too much is a big problem, but we can fix it with better habits.'
      },
      '6.5': {
        why: 'Band 6.5: Khớp 1–1 rõ ràng từng nguyên nhân (sitting hours → movement breaks/standing desks; lack of parks → public parks/pedestrian zones) với chủ thể cụ thể.',
        text: 'Nowadays, a sedentary lifestyle has become a growing health concern in many modern cities. This essay will examine the main causes of this trend and propose feasible solutions to mitigate it.\n\nThere are two primary factors behind this problem. Firstly, office jobs and digital entertainment require people to sit in front of screens for long hours. Secondly, many urban areas lack safe parks or cycling lanes, which discourages residents from exercising outdoors.\n\nTo tackle these issues effectively, both employers and governments need to take action. To address long sitting hours at work, companies should encourage short movement breaks and provide standing desks or gym discounts. Regarding the lack of exercise spaces, local authorities could invest in public parks and pedestrian zones, making daily walking more accessible and enjoyable.\n\nIn conclusion, sedentary habits are largely caused by screen-based work and limited urban facilities, but workplace initiatives and better city planning can significantly improve public health.'
      },
      '8.0': {
        why: 'Band 8.0: Chỉ rõ cơ chế kép (lối sống số + quy hoạch đô thị ưu tiên xe hơi) và khớp giải pháp chính sách cụ thể, ngôn ngữ học thuật sắc nét.',
        text: 'Physical inactivity has emerged as a silent public health crisis across rapidly urbanizing societies. This decline stems primarily from screen-centred occupations and car-dominated city design, yet targeted workplace policies and smarter urban planning can reverse the trend.\n\nTwo reinforcing forces explain why city dwellers move so little. Professionally and socially, daily life now revolves around desks and digital devices, leaving minimal incidental movement. Compounding this habit, densely built neighbourhoods frequently lack shaded pavements, protected cycleways, or nearby parks, rendering outdoor exercise inconvenient and even hazardous.\n\nAddressing these twin drivers requires coordinated intervention. At the workplace level, employers can normalize active routines by subsidizing fitness memberships, installing ergonomic standing desks, and scheduling brief stretch intervals between meetings. On a municipal scale, city councils should repurpose underused road lanes into pedestrian promenades and interconnected bike corridors, making active commuting the default, effortless choice.\n\nIn conclusion, curbing urban sedentarism depends on reshaping both workplace norms and physical infrastructure so that daily movement fits seamlessly into modern life.'
      }
    },
    'speak-part1': {
      '5.0': {
        why: 'Band 5.0: Trả lời ngắn 2 câu đơn, lặp "like / read", chưa mở rộng theo khung Quá khứ → Hiện tại.',
        text: 'Yes, I like reading books. I read books on my phone every day because it is convenient and helps me learn new things.'
      },
      '6.5': {
        why: 'Band 6.5: Áp dụng trọn khung Then → Change → Now, dùng chuẩn "used to + V0", "since + Past → Present Perfect", và "be used to + V-ing".',
        text: 'Honestly, I am quite into reading these days, especially non-fiction. Back in high school, I used to read mostly comic books whenever I wanted to unwind. However, since I started working full-time, my interests have shifted a bit. Now I am used to reading e-books on my phone during my daily commute because it is much more convenient and helps me broaden my knowledge.'
      },
      '8.0': {
        why: 'Band 8.0: Diễn đạt cực kỳ tự nhiên, idiomatic vừa phải ("hooked on", "squeeze in a few chapters"), nhịp điệu sống động như người bản xứ.',
        text: 'Actually, I have become pretty hooked on non-fiction over the last couple of years. When I was a teenager, I used to devour comic books just to switch off after school, and I barely touched anything serious. Once I started working full-time, though, my tastes gradually shifted toward psychology and productivity. These days I have got used to squeezing in a few chapters on my e-reader during my morning commute — it turns dead travel time into something genuinely rewarding.'
      }
    },
    'speak-part2': {
      '5.0': {
        why: 'Band 5.0: Kể lướt qua các gạch đầu dòng, dùng nhiều tính từ chung chung ("nice, beautiful, happy, fun") thay vì kể 1 khoảnh khắc sống động.',
        text: 'I want to talk about a nice trip to Da Lat two years ago with my two university friends. We went there by bus after our exams. At first I was very tired, but the weather was cool and nice. The best part was watching the sunrise and drinking soy milk. It was very beautiful and fun. I felt really happy and want to go again.'
      },
      '6.5': {
        why: 'Band 6.5: Đủ 4 chặng Narrative Arc (Set the scene → Build-up → Highlight → Reflection) với chi tiết cụ thể (5h sáng, sữa đậu nành nóng, sương sớm).',
        text: 'I would like to talk about a memorable trip to Da Lat that I took about two years ago with two close friends from university. Actually, it was a spontaneous decision because we had just finished a stressful exam week and desperately needed to unwind.\n\nAt first, I felt slightly overwhelmed by the long overnight bus ride, as I am not really used to sleeping while travelling. However, the moment we stepped off the bus and breathed in the cool mountain air, all my tiredness disappeared.\n\nThe most memorable moment was on the second morning when we woke up at five to watch the sunrise over the pine hills. We drank hot soy milk from a tiny street stall while the mist was slowly lifting, and it felt completely peaceful compared to our hectic city life. Looking back, that short getaway helped me broaden my perspective on taking care of my mental well-being, and I would definitely love to return there someday.'
      },
      '8.0': {
        why: 'Band 8.0: Kể chuyện giàu hình ảnh ("blanket of mist", "recharge my batteries"), chuyển thì quá khứ hoàn thành / tiếp diễn mượt mà, cảm xúc chân thật.',
        text: 'One getaway that immediately springs to mind is a spontaneous weekend trip to Da Lat that I took with two university friends about two years ago. We had just come out of an exhausting exam period and were desperate to escape the heat and noise of the city.\n\nTo be honest, the overnight sleeper bus got us off to a rough start — I barely slept a wink because I am not used to dozing off on the road. Yet the instant we stepped out at dawn and felt that crisp pine-scented breeze, my exhaustion vanished.\n\nThe absolute highlight came on our second morning, when we dragged ourselves out of bed at five to catch the sunrise from a hilltop. Sitting on plastic stools with steaming cups of fresh soy milk while a thick blanket of mist slowly lifted over the valley felt almost surreal compared to our hectic daily routine. Looking back, that brief escape reminded me how vital it is to slow down and recharge my batteries, and I would jump at the chance to go back.'
      }
    },
    'speak-part3': {
      '5.0': {
        why: 'Band 5.0: Câu trả lời cụt, lặp "because", chỉ nhìn 1 chiều và thiếu ví dụ xã hội cụ thể.',
        text: 'Yes, I think technology makes people talk less face to face because everyone uses smartphones. Young people like texting more than meeting friends. So technology is bad for communication.'
      },
      '6.5': {
        why: 'Band 6.5: Dùng câu giờ tự nhiên, khung A-R-E rõ ràng, ví dụ xã hội chân thực và cân bằng 2 chiều bằng "On the other hand,".',
        text: 'That is an interesting question. Honestly, I think it depends on how people use technology, though it can reduce face-to-face interaction in some cases. The main reason is that smartphones and social media are so convenient that many young people prefer texting rather than meeting in person. For instance, it is very common to see friends sitting at a cafe while everyone is looking at their own screen. On the other hand, from a positive perspective, digital tools make it much easier to stay connected with relatives who live abroad. So overall, technology changes how we socialize rather than completely replacing human connection.'
      },
      '8.0': {
        why: 'Band 8.0: Tư duy phản biện sắc ("double-edged sword", "depth of presence"), diễn đạt mạch lạc tự nhiên không sáo rỗng.',
        text: 'That is a tricky one, because technology really acts as a double-edged sword when it comes to human connection. On one level, it has undeniably eroded the quality of in-person conversations — you only have to glance around a busy coffee shop to see groups of friends half-listening while scrolling through their feeds. That happens largely because apps are engineered to compete for our attention. At the same time, it would be unfair to paint it as purely negative: video calls allow families separated by continents to share everyday moments that would have been impossible a generation ago. Ultimately, technology reshapes how we stay in touch; whether it deepens or weakens relationships comes down to our own boundaries.'
      }
    }
  };

  // =========================================================================
  // 9. MICRO-TESTS (10-MINUTE PRACTICE SETS: CAMBRIDGE 11-19, COLLINS & CLASSROOM)
  // =========================================================================
  const MICRO_TESTS = {
    reading: [
      {
        id: 'mt-read-classroom-rice',
        title: 'Tài liệu gốc: Lúa giảm khí mê-tan, Máy điều hòa (1902) & Thương hiệu thành phố',
        durationSec: 600,
        skill: 'reading',
        linkedKnowledgeIds: ['r-mcq', 'r-gapfill', 'r-tfng'],
        sentences: [
          'Rice is a staple food for more than half the world’s population, providing essential daily calories across Asia and beyond.',
          'The downside of growing rice in flooded paddies, however, is that bacteria in the water produce roughly 17 percent of global methane emissions, a potent greenhouse gas.',
          'To tackle this issue, an international team developed a genetically modified variety called SUSIBA2, which redirects more starch into the grain rather than the roots and cuts methane output dramatically.',
          'In another classic example of industrial innovation, Willis Carrier designed the first modern electrical air-conditioning unit in 1902 for a Brooklyn printing plant.',
          'Carrier’s original goal was not to make homes comfortable, but to control indoor humidity so that printing paper would stop expanding and misaligning colours.',
          'Similarly, the City Brands Index, produced every year by Simon Anholt, examines how 50 major global cities are marketed much like commercial products across six different categories.',
          'The index is particularly valuable to city governments seeking to attract people who want to live, invest, or go on holiday there.'
        ],
        questions: [
          {
            id: 'crq1',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['r-mcq'],
            prompt: 'According to the passage, what is a negative effect of traditional rice farming?',
            options: [
              'A) It fails to provide enough calories for Asian populations',
              'B) Flooded rice fields release a significant share of global methane',
              'C) It requires expensive air-conditioning equipment'
            ],
            correct: 'B) Flooded rice fields release a significant share of global methane',
            evIdx: 1,
            trapType: 'Từ đồng nghĩa trực tiếp (downside = negative effect)',
            paraphrase: 'negative effect tương ứng The downside (17% khí mê-tan toàn cầu)',
            why: 'Câu 2 dùng chữ downside để diễn đạt lại negative effect: ruộng lúa ngập nước tạo ra khoảng 17% lượng khí mê-tan toàn cầu.'
          },
          {
            id: 'crq2',
            type: 'Đúng / Sai / Không có thông tin',
            linkedKnowledgeIds: ['r-tfng'],
            prompt: 'Farmers across most Asian countries have already replaced traditional rice with SUSIBA2.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correct: 'NOT GIVEN',
            evIdx: 2,
            trapType: 'Suy diễn ngoài bài (Không có thông tin)',
            paraphrase: 'developed a variety (mới phát triển) không nói đã trồng đại trà chưa',
            why: 'Câu 3 chỉ nói nhóm nghiên cứu đã phát triển giống SUSIBA2 giúp giảm mê-tan, không đề cập nông dân châu Á đã trồng rộng rãi hay chưa.'
          },
          {
            id: 'crq3',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['r-mcq'],
            prompt: 'Why did Willis Carrier invent the first electrical air-conditioning unit in 1902?',
            options: [
              'A) To keep residential apartments cool during summer heatwaves',
              'B) To solve a humidity problem inside a factory',
              'C) To lower electricity bills for Brooklyn residents'
            ],
            correct: 'B) To solve a humidity problem inside a factory',
            evIdx: 4,
            trapType: 'Diễn đạt lại bằng từ chung (printing plant = factory)',
            paraphrase: 'Brooklyn printing plant tương ứng a factory (kiểm soát độ ẩm giấy in)',
            why: 'Câu 4 và 5 nêu rõ mục đích ban đầu không phải làm mát nhà ở, mà kiểm soát độ ẩm cho nhà máy in ấn.'
          },
          {
            id: 'crq4',
            type: 'Điền từ vào ghi chú (Một từ)',
            linkedKnowledgeIds: ['r-gapfill'],
            prompt: 'ONE WORD ONLY: The City Brands Index looks at how global cities are marketed like ________.',
            options: ['products', 'commercial products', 'product'],
            correct: 'products',
            evIdx: 5,
            trapType: 'Giới hạn một từ và giữ đuôi số nhiều',
            paraphrase: 'marketed like ________ tương ứng marketed much like commercial products',
            why: 'Giới hạn một từ nên bỏ tính từ commercial và giữ nguyên dạng số nhiều products từ bài đọc.'
          },
          {
            id: 'crq5',
            type: 'Điền từ vào ghi chú (Một từ)',
            linkedKnowledgeIds: ['r-gapfill'],
            prompt: 'ONE WORD ONLY: The index is especially useful for local ________ trying to attract residents and tourists.',
            options: ['government', 'city governments', 'governments'],
            correct: 'governments',
            evIdx: 6,
            trapType: 'Từ đồng nghĩa useful = valuable và số nhiều',
            paraphrase: 'useful for local ________ tương ứng valuable to city governments',
            why: 'Giữ nguyên dạng số nhiều governments để đúng giới hạn một từ và khớp ngữ pháp sau tính từ local.'
          }
        ]
      },
      {
        id: 'mt-read-cam12-14-notes',
        title: 'Chuẩn Cambridge 12 & 14: Vỏ cây sồi bần (Cork) & Trò chơi trẻ em',
        durationSec: 600,
        skill: 'reading',
        linkedKnowledgeIds: ['r-gapfill', 'r-shortans', 'r-tfng'],
        sentences: [
          'Cork, the thick bark of the cork oak tree, is harvested every nine years without felling the tree, making it an unusually sustainable natural material.',
          'Because cork cells are packed with tiny air pockets, the bark is waterproof, elastic, and able to prevent fire from spreading quickly through Mediterranean forests.',
          'Most cork is still shaped into stoppers for wine bottles, although synthetic plastic alternatives and aluminium screw caps have grown popular for everyday bottles.',
          'Meanwhile, developmental psychologists studying children’s play in Cambridge 14 found that unstructured outdoor games help youngsters build self-control and flexible problem-solving skills.',
          'Over the past half-century, however, free playtime in neighbourhoods has declined steadily as parents worry about road traffic and schedule more adult-led classes.',
          'Researchers note that giving children open-ended toys such as wooden blocks encourages far richer imagination than battery-powered gadgets with fixed buttons.'
        ],
        questions: [
          {
            id: 'c12q1',
            type: 'Điền từ vào ghi chú (Không quá một từ hoặc một số)',
            linkedKnowledgeIds: ['r-gapfill'],
            prompt: 'Workers strip cork bark from the same oak tree once every ________ years.',
            options: ['9', 'every 9', 'nine years'],
            correct: '9',
            evIdx: 0,
            trapType: 'Giới hạn số lượng từ và không lặp chữ years',
            paraphrase: 'once every ________ years tương ứng harvested every nine years',
            why: 'Câu hỏi đã có sẵn chữ every và years nên chỉ cần điền con số 9 (hoặc nine).'
          },
          {
            id: 'c12q2',
            type: 'Điền từ vào ghi chú (Một từ)',
            linkedKnowledgeIds: ['r-gapfill'],
            prompt: 'Air pockets inside cork cells help protect Mediterranean forests from rapid ________.',
            options: ['fire', 'forest fire', 'waterproof'],
            correct: 'fire',
            evIdx: 1,
            trapType: 'Đoán danh từ sau tính từ rapid và giới hạn một từ',
            paraphrase: 'protect from rapid ________ tương ứng prevent fire from spreading quickly',
            why: 'Giới hạn một từ nên chọn danh từ fire khớp với cụm prevent fire from spreading quickly.'
          },
          {
            id: 'c12q3',
            type: 'Đúng / Sai / Không có thông tin',
            linkedKnowledgeIds: ['r-tfng'],
            prompt: 'Harvesting cork bark requires cutting down the entire oak tree.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN'],
            correct: 'FALSE',
            evIdx: 0,
            trapType: 'Phủ định trực tiếp (without felling the tree)',
            paraphrase: 'cutting down tương ứng felling (nhưng bài ghi without felling)',
            why: 'Câu 1 nêu rõ vỏ cây được thu hoạch mà không cần đốn hạ cây (without felling the tree), trái ngược trực tiếp với câu hỏi.'
          },
          {
            id: 'c12q4',
            type: 'Điền từ vào ghi chú (Một từ)',
            linkedKnowledgeIds: ['r-gapfill'],
            prompt: 'Concern over road ________ is one reason parents restrict children’s free outdoor play.',
            options: ['traffic', 'road traffic', 'classes'],
            correct: 'traffic',
            evIdx: 4,
            trapType: 'Không lặp từ road đã in sẵn trước chỗ trống',
            paraphrase: 'Concern over road ________ tương ứng worry about road traffic',
            why: 'Chữ road đã có sẵn trước chỗ trống nên chỉ cần điền danh từ không đếm được traffic.'
          }
        ]
      },
      {
        id: 'mt-read-cam13-15-mc',
        title: 'Chuẩn Cambridge 13 & 15: Cảm giác buồn chán & Xe không người lái',
        durationSec: 600,
        skill: 'reading',
        linkedKnowledgeIds: ['r-mcq', 'r-ynng', 'r-headings'],
        sentences: [
          'Psychologists who study boredom argue that feeling bored is not simply a flaw to eliminate, because mild boredom often nudges the brain to wander and form creative links.',
          'Rather than one single emotion, researchers classify boredom into five distinct types, ranging from calm indifference to restless frustration when people feel trapped in routine.',
          'Turning to transport technology, advocates of driverless cars predict that removing human error could eventually reduce road collisions dramatically.',
          'Yet urban planners warn that automated vehicles will not automatically solve congestion, because passengers might accept longer daily commutes if they can read or sleep inside the car.',
          'In addition, shared fleets of electric autonomous shuttles could free up huge areas of city-centre parking space for parks and pedestrian paths.'
        ],
        questions: [
          {
            id: 'c13q1',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['r-mcq'],
            prompt: 'According to psychologists in the first sentence, why can mild boredom be useful?',
            options: [
              'A) It proves that a person lacks discipline at work',
              'B) It can prompt creative connections while the mind wanders',
              'C) It completely removes daily frustration'
            ],
            correct: 'B) It can prompt creative connections while the mind wanders',
            evIdx: 0,
            trapType: 'Loại đáp án cực đoan và bắt từ đồng nghĩa (nudges = prompts)',
            paraphrase: 'nudges the brain to wander and form creative links',
            why: 'Câu 1 nói sự buồn chán nhẹ thúc đẩy não bộ liên tưởng sáng tạo, không nói xóa bỏ hoàn toàn bực bội.'
          },
          {
            id: 'c13q2',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['r-mcq'],
            prompt: 'Why do urban planners doubt that driverless cars will automatically end traffic jams?',
            options: [
              'A) Passengers may be willing to travel longer distances each day',
              'B) Automated vehicles cannot run on electric batteries',
              'C) Human drivers will refuse to obey traffic lights'
            ],
            correct: 'A) Passengers may be willing to travel longer distances each day',
            evIdx: 3,
            trapType: 'Bẫy nguyên nhân và hệ quả thực tế trong bài',
            paraphrase: 'accept longer daily commutes tương ứng travel longer distances each day',
            why: 'Câu 4 giải thích hành khách có thể chấp nhận đi quãng đường xa hơn vì có thể đọc sách hoặc ngủ trên xe.'
          },
          {
            id: 'c13q3',
            type: 'Đồng ý / Không đồng ý / Không có thông tin',
            linkedKnowledgeIds: ['r-ynng'],
            prompt: 'Researchers view boredom as a single uniform emotion experienced the same way by everyone.',
            options: ['YES', 'NO', 'NOT GIVEN'],
            correct: 'NO',
            evIdx: 1,
            trapType: 'Trái ngược trực tiếp (single uniform vs five distinct types)',
            paraphrase: 'Rather than one single emotion, researchers classify boredom into five distinct types',
            why: 'Câu 2 bác bỏ trực tiếp: buồn chán không phải một cảm xúc đơn lẻ mà được chia thành 5 loại khác biệt.'
          },
          {
            id: 'c13q4',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['r-mcq'],
            prompt: 'What land-use benefit could shared autonomous shuttles bring to city centres?',
            options: [
              'A) Turning parking space into parks and walkways',
              'B) Building wider motorways through suburbs',
              'C) Lowering the cost of petrol stations'
            ],
            correct: 'A) Turning parking space into parks and walkways',
            evIdx: 4,
            trapType: 'Diễn đạt lại cụm pedestrian paths = walkways',
            paraphrase: 'free up parking space for parks and pedestrian paths',
            why: 'Câu 5 nêu rõ đội xe tự hành dùng chung giúp giải phóng bãi đỗ xe trung tâm cho công viên và lối đi bộ.'
          }
        ]
      }
    ],
    listening: [
      {
        id: 'mt-list-classroom-core1',
        title: 'Tài liệu gốc: Khu cắm trại PS Camping, Sự kiện thời trang & An toàn trường học',
        durationSec: 600,
        skill: 'listening',
        linkedKnowledgeIds: ['l-form', 'l-part3', 'l-lecture'],
        sentences: [
          'Host: At PS Camping sites, every tent comes with an oven and cooking rings fuelled by bottled gas, and you can borrow a barbecue if you ask reception in advance.',
          'Host: Washing machines are located in the central areas of each park, and every site has a cafe and or a small shop nearby.',
          'Harry: For the fashion event, we hired the venue for three days from Wednesday to Friday. Christine: Right, Wednesday is setup day, so the event itself runs on the next two days, and this checklist covers all tasks.',
          'Beth: Our Art History group project focuses on Italian painting. Mandy originally suggested picking a single painter, then proposed Michelangelo and Leonardo da Vinci, while I added Botticelli because his style is very different.',
          'Security Officer: If you ever feel nervous crossing the campus late at night, ring campus security on 3333. Please remember that 3333 is not the same as the national emergency number 999, because campus officers react quickly and get to you faster.'
        ],
        questions: [
          {
            id: 'clq1',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-maps', 'l-form'],
            prompt: 'Where are the washing machines located at PS Camping sites?',
            options: ['A) Inside each tent', 'B) In the central areas', 'C) Outside the main gate'],
            correct: 'B) In the central areas',
            evIdx: 1,
            trapType: 'Xác định vị trí khu vực',
            paraphrase: 'washing machines are located in the central areas',
            why: 'Câu 2 nêu rõ máy giặt nằm tại khu trung tâm của mỗi khu cắm trại.'
          },
          {
            id: 'clq2',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-part3'],
            prompt: 'How many days does the fashion event itself last?',
            options: ['A) Two days', 'B) Three days', 'C) One day'],
            correct: 'A) Two days',
            evIdx: 2,
            trapType: 'Bẫy tổng số ngày thuê so với số ngày sự kiện',
            paraphrase: 'hired venue 3 days: Wednesday is setup + event itself runs on the next two days',
            why: 'Hội trường thuê 3 ngày nhưng thứ Tư chỉ dựng sân khấu; bản thân sự kiện diễn ra trong 2 ngày tiếp theo.'
          },
          {
            id: 'clq3',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-part3'],
            prompt: 'Why did Beth suggest adding Botticelli to the group presentation?',
            options: ['A) He was the only Italian painter', 'B) His painting style is very different', 'C) Mandy originally chose him first'],
            correct: 'B) His painting style is very different',
            evIdx: 3,
            trapType: 'Bẫy tên người và từ chỉ ý định ban đầu (originally)',
            paraphrase: 'I added Botticelli because his style is very different',
            why: 'Mandy ban đầu gợi ý một họa sĩ rồi chọn hai họa sĩ khác; Beth thêm Botticelli vì phong cách rất khác biệt.'
          },
          {
            id: 'clq4',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-form', 'l-lecture'],
            prompt: 'Why should students call 3333 instead of 999 on campus late at night?',
            options: ['A) Both numbers connect to the same desk', 'B) 3333 is only open in the afternoon', 'C) Campus officers can reach students faster'],
            correct: 'C) Campus officers can reach students faster',
            evIdx: 4,
            trapType: 'Phủ định của từ trái nghĩa (not the same = different)',
            paraphrase: 'react quickly and get to you faster tương ứng reach students faster',
            why: 'Câu 5 nêu rõ 3333 khác 999 và đội an ninh trong trường phản ứng nhanh, tới chỗ sinh viên sớm hơn.'
          }
        ]
      },
      {
        id: 'mt-list-cam11-14-short',
        title: 'Chuẩn Cambridge 11 & 14 (Phần 1): Thư viện, Báo cáo tội phạm & Nhà dân',
        durationSec: 600,
        skill: 'listening',
        linkedKnowledgeIds: ['r-shortans', 'l-form', 'l-lecture'],
        sentences: [
          'Librarian: Students pay a daily fine for overdue books, and if a book is recalled by another reader, you must return it within 7 working days.',
          'Officer: Where did you witness the street robbery? Witness: Right opposite the museum, where loud music was playing. I think the suspect had blue or green eyes.',
          'Host Family: What sports do you play now? Student: I joined a handball club back home, actually I stopped last year, so now I play tennis and catch the train because the bus is always late.',
          'Guide: In British universities, the café is on the ground floor at street level, while the language centre is up on the fourth floor.'
        ],
        questions: [
          {
            id: 'c11q1',
            type: 'Trả lời ngắn (Không quá hai từ và/hoặc một số)',
            linkedKnowledgeIds: ['r-shortans'],
            prompt: 'How long can a student keep a recalled library book?',
            options: ['within 7 working days', '7 working days', 'seven days only'],
            correct: '7 working days',
            evIdx: 0,
            trapType: 'Số cộng hai từ vẫn hợp lệ trong giới hạn đề',
            paraphrase: 'return it within 7 working days',
            why: '7 working days gồm 1 con số và 2 từ, bỏ giới từ within để nằm gọn trong giới hạn.'
          },
          {
            id: 'c11q2',
            type: 'Trả lời ngắn (Chú ý đáp án có chữ or)',
            linkedKnowledgeIds: ['r-shortans'],
            prompt: 'What colour were the suspect’s eyes according to the witness?',
            options: ['blue', 'green', 'blue or green'],
            correct: 'blue or green',
            evIdx: 1,
            trapType: 'Bẫy chữ or (phải ghi đủ cả hai màu)',
            paraphrase: 'the suspect had blue or green eyes',
            why: 'Nhân chứng không chắc giữa hai màu nên phải giữ đủ cụm blue or green.'
          },
          {
            id: 'c11q3',
            type: 'Trả lời ngắn (Bẫy quá khứ & tự sửa)',
            linkedKnowledgeIds: ['l-form'],
            prompt: 'Which sport does the homestay student play nowadays?',
            options: ['handball', 'tennis', 'both handball and tennis'],
            correct: 'tennis',
            evIdx: 2,
            trapType: 'Bẫy thói quen cũ đã dừng (stopped)',
            paraphrase: 'actually I stopped last year, so now I play tennis',
            why: 'Handball là câu lạc bộ cũ đã nghỉ; môn hiện tại đang chơi là tennis.'
          },
          {
            id: 'c11q4',
            type: 'Trả lời ngắn (Kiểu Anh – Anh)',
            linkedKnowledgeIds: ['l-form'],
            prompt: 'On which floor is the university café situated?',
            options: ['ground floor', 'first floor', 'fourth floor'],
            correct: 'ground floor',
            evIdx: 3,
            trapType: 'Cách gọi tầng trệt kiểu Anh (ground floor)',
            paraphrase: 'the café is on the ground floor at street level',
            why: 'Tiếng Anh – Anh gọi tầng sát mặt đất là ground floor, còn tầng bốn là trung tâm ngoại ngữ.'
          }
        ]
      },
      {
        id: 'mt-list-cam12-19-part2',
        title: 'Chuẩn Cambridge 12 & 19 (Phần 2): Đặt tiệc, Hiệu sách & Câu lạc bộ thể thao',
        durationSec: 600,
        skill: 'listening',
        linkedKnowledgeIds: ['l-maps', 'l-part3', 'l-form'],
        sentences: [
          'Charlotte: Silver Service is the cheapest caterer we found online, no sorry, Master Caterer costs slightly more and asks for 50 percent in advance with the balance later, yet their menu is far more reliable, so let us book Master Caterer.',
          'Manager: Welcome to the bookshop! Stationery is our most popular section, so we keep it right at the back to make shoppers walk through the store, whereas newspapers stay at the front for quick visits.',
          'Receptionist: At Greenfield Sports Club, student membership used to be thirty-five pounds, actually from this term it dropped to twenty-eight pounds, and open swimming lanes moved from Tuesday to Thursday morning instead.'
        ],
        questions: [
          {
            id: 'c12l1',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-part3'],
            prompt: 'Which catering company do Charlotte and Henry finally decide to hire?',
            options: ['A) Silver Service', 'B) Master Caterer', 'C) Foodwise'],
            correct: 'B) Master Caterer',
            evIdx: 0,
            trapType: 'Bẫy tự sửa và chốt phương án đáng tin cậy hơn',
            paraphrase: 'no sorry... so let us book Master Caterer',
            why: 'Silver Service chỉ rẻ nhất, nhưng hai người chốt đặt Master Caterer vì thực đơn đáng tin cậy hơn.'
          },
          {
            id: 'c12l2',
            type: 'Nối thông tin khu vực',
            linkedKnowledgeIds: ['l-maps'],
            prompt: 'Why is the stationery section placed right at the back of the bookshop?',
            options: ['A) It is the quietest department', 'B) So customers walk past other displays first', 'C) Because it is being removed soon'],
            correct: 'B) So customers walk past other displays first',
            evIdx: 1,
            trapType: 'Lý do sắp xếp vị trí trong cửa hàng',
            paraphrase: 'keep it right at the back to make shoppers walk through the store',
            why: 'Văn phòng phẩm bán chạy nhất nên đặt phía cuối để khách đi xuyên qua toàn bộ cửa hàng.'
          },
          {
            id: 'c12l3',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-form'],
            prompt: 'How much is the current monthly student membership at Greenfield Sports Club?',
            options: ['A) £35', 'B) £28', 'C) £50'],
            correct: 'B) £28',
            evIdx: 2,
            trapType: 'Bẫy thông tin cũ (used to be) và từ đính chính (actually)',
            paraphrase: 'actually from this term it dropped to twenty-eight pounds',
            why: '35 bảng là mức phí cũ; mức phí hiện tại sau chữ actually là 28 bảng.'
          },
          {
            id: 'c12l4',
            type: 'Trắc nghiệm nhiều lựa chọn',
            linkedKnowledgeIds: ['l-form'],
            prompt: 'When are the open swimming lanes available now?',
            options: ['A) Tuesday morning', 'B) Thursday morning', 'C) Friday evening'],
            correct: 'B) Thursday morning',
            evIdx: 2,
            trapType: 'Bẫy đổi lịch với từ instead',
            paraphrase: 'moved from Tuesday to Thursday morning instead',
            why: 'Lịch bơi tự do đã dời từ thứ Ba sang sáng thứ Năm (Thursday morning instead).'
          }
        ]
      }
    ]
  };

  // =========================================================================
  // 10. LISTENING DICTATION SETS (Zero Abbreviations, Classroom + Collins)
  // =========================================================================
  const DICTATION_SETS = [
    {
      id: 'dic-class-1',
      part: 'Luyện nghe Phần 1: Bẫy tự sửa ngày (Collins)',
      linkedKnowledgeIds: ['l-form', 'g-tenses'],
      hint: 'Nghe kỹ cụm tự sửa oh sorry và ngày chốt cuối cùng.',
      text: 'I thought we booked the twenty-third of July, oh sorry, that is Saturday, so make it the twenty-fourth instead.'
    },
    {
      id: 'dic-class-2',
      part: 'Luyện nghe Phần 1: Bẫy quá khứ & từ chối (Phỏng vấn nhà dân)',
      linkedKnowledgeIds: ['l-form', 'g-usedto'],
      hint: 'Chú ý động từ đã dừng (stopped) và phương tiện cuối cùng (train).',
      text: 'I joined the handball club at school, but I stopped, and now I play tennis and catch the train because the bus is always late.'
    },
    {
      id: 'dic-class-3',
      part: 'Luyện nghe Phần 1: Thư viện & Báo cáo tội phạm',
      linkedKnowledgeIds: ['r-shortans', 'l-form'],
      hint: 'Nghe rõ cụm seven working days, recalled books và opposite the museum.',
      text: 'Borrowers have seven working days to return recalled books, and the witness saw the robbery opposite the museum.'
    },
    {
      id: 'dic-class-4',
      part: 'Luyện nghe Phần 2–3: Đặt tiệc & Sự kiện thời trang',
      linkedKnowledgeIds: ['l-part3', 'g2'],
      hint: 'Nghe kỹ in advance, balance và số ngày diễn ra sự kiện thật.',
      text: 'Master Caterer asks for fifty percent in advance and the balance later, while the fashion event itself runs for two days.'
    },
    {
      id: 'dic-class-5',
      part: 'Luyện nghe Phần 4: Bài giảng học thuật & đuôi số nhiều',
      linkedKnowledgeIds: ['l-lecture', 'g-articles'],
      hint: 'Bắt âm cuối số nhiều ở customs, feathers và parasites.',
      text: 'Over two hundred bird species rub ants on their feathers because formic acid kills parasites, and newcomers should learn local customs.'
    },
    {
      id: 'dic-class-6',
      part: 'Luyện nghe Phần 2: Sắp xếp khu vực trong hiệu sách',
      linkedKnowledgeIds: ['l-maps', 'g1'],
      hint: 'Nghe kỹ cụm at the back, adjacent to và front entrance.',
      text: 'Stationery is placed right at the back so customers walk through the shop, while newspapers sit adjacent to the front entrance.'
    }
  ];

  return {
    ANNOTATED_SAMPLES,
    CONTRAST_PAIRS,
    SPOT_TRAPS,
    WRITING_PROMPTS,
    SPEAKING_PROMPTS,
    PARAPHRASE_MATRIX,
    ROADMAP_PHASES,
    LEARNING_OBJECTIVES,
    BAND_MORPH_SAMPLES,
    MICRO_TESTS,
    DICTATION_SETS
  };
})();
