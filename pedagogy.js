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
      { tag: 'Body 2 (P-E-R)', color: 'purple', text: 'Moreover, expanding public transport plays a crucial role in reducing carbon emissions. When trains and buses are affordable and convenient, many residents are willing to leave their cars at home. As a result, urban air quality improves significantly, which benefits public well-being.', note: 'Dùng "many residents" (tránh everyone) + mệnh đề quan hệ ", which benefits...".' },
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
    ]
  };

  // 3. 30-SECOND SPOT-THE-TRAP DRILLS (Active Reading / Listening / Grammar)
  const SPOT_TRAPS = {
    'read-tfng-ynng': [
      {
        q: 'Bài đọc: "Many zoos now focus on educating young visitors about conservation." | Câu hỏi (YNNG): "All zoos now concentrate on teaching young people about wildlife." → YES, NO hay NOT GIVEN?',
        ans: 'NO — Bẫy Qualifiers! Bài đọc nói "many zoos" (nhiều sở thú), câu hỏi viết "All zoos" (TẤT CẢ sở thú) → mâu thuẫn trực tiếp về mức độ.'
      },
      {
        q: 'Bài đọc: "Early electric cars were quieter than petrol cars, though batteries were expensive." | Câu hỏi (TFNG): "Early electric cars were more reliable than petrol cars." → TRUE, FALSE hay NOT GIVEN?',
        ans: 'NOT GIVEN — Bẫy so sánh! Bài đọc chỉ so sánh độ ồn (quieter), KHÔNG hề so sánh độ bền/tin cậy (reliable).'
      }
    ],
    'read-mcq': [
      {
        q: 'Bài đọc: "The bulkhead tore open. The change in pressure blew off the tail fin and destroyed the hydraulic systems." | Câu hỏi: "Why did the plane crash?" — A) The tail fin blew off. B) The bulkhead tore open.',
        ans: 'B — Sequence Trap! Đáp án A là HỆ QUẢ xảy ra sau đó; nguyên nhân ban đầu (initial cause) là vách ngăn bị rách (bulkhead tore open).'
      },
      {
        q: 'Bài đọc: "Rice paddies have a downside for the planet: they produce 17% of methane emissions." | Câu hỏi: "What is the negative effect of rice?" — Từ khóa nào được paraphrase?',
        ans: '"downside" = "negative effect". Đáp án nói "more than half the world eats rice" là bẫy tích cực (positive, không phải negative).'
      }
    ],
    'read-completion': [
      {
        q: 'Đề yêu cầu: "NO MORE THAN TWO WORDS". Bài đọc: "Pandas at the zoo are on loan from China." | Câu hỏi: "Pandas are _______ from China." → Điền "are on loan" hay "on loan"?',
        ans: '"on loan" (2 từ). Nếu điền "are on loan" vừa bị lặp chữ "are" bên ngoài chỗ trống, vừa vượt quá giới hạn 2 từ → 0 điểm!'
      }
    ],
    'read-headings': [
      {
        q: 'Đoạn văn nói về lịch sử làm bản đồ từ bảng đất sét Babylon → học giả Hy Lạp → bản đồ biển thế kỷ 16. Heading A: "How clay tablets were made" | Heading B: "The historical evolution of map-making". Chọn cái nào?',
        ans: 'Heading B (Luật Whole Aim). Heading A là bẫy từ khóa lặp (clay tablets chỉ là 1 chi tiết ở câu đầu tiên).'
      }
    ],
    'list-part1': [
      {
        q: 'Audio: "The library coffee shop is on the ground floor, and the silent zone is on the fourth floor." | Câu hỏi: Tầng trệt ghi gì? Nếu đề hỏi số tầng trên mặt đường 4 tầng thì sao?',
        ans: 'IELTS dùng Anh-Anh: Tầng trệt = "ground floor" (KHÔNG phải first floor). Nghe đúng chính xác từ speaker nói để điền!'
      },
      {
        q: 'Audio: "The witness described the van as blue or green." (NO MORE THAN THREE WORDS). Nếu bạn chỉ ghi "blue" có được điểm không?',
        ans: 'KHÔNG (0 điểm)! Bẫy "Or" answer: sự không chắc chắn chính là đáp án → bắt buộc ghi đầy đủ "blue or green".'
      }
    ],
    'list-part3': [
      {
        q: 'Audio: "Maria: I like the Pluto mission. Simon: That’s true, it’s exciting, but Mars gives us more data to track. Maria: On second thoughts, Mars is better." | Đáp án cuối cùng họ chọn là gì?',
        ans: 'Mars! "Pluto" là bẫy First Idea, "That’s true, ... but" là bẫy Partly Agreeing, và "On second thoughts" chốt đáp án cuối.'
      }
    ],
    'list-mcq-matching': [
      {
        q: 'Audio: "We’ve got the venue for three days, Wednesday to Friday. On Wednesday we set everything up, and the event itself is on the next two days." | Câu hỏi: "The fashion event will last: A) 2 days  B) 3 days  C) 5 days".',
        ans: 'A (2 days) — Number Trap! 3 ngày là thời gian thuê địa điểm (gồm 1 ngày dựng sân khấu), sự kiện chính chỉ diễn ra 2 ngày.'
      }
    ],
    'gram-relative': [
      {
        q: 'Tìm lỗi sai trong câu: "Digital platforms, that provide access to global resources, attract many learners."',
        ans: 'Sai ở ", that" → Đổi thành ", which". Mệnh đề quan hệ không xác định (có dấu phẩy) TUYỆT ĐỐI CẤM dùng "that".'
      }
    ],
    'gram-although-despite': [
      {
        q: 'Tìm lỗi sai: "Despite the maintenance costs can be higher, owning a house offers better privacy."',
        ans: 'Sau "Despite" là mệnh đề (S+V: costs can be higher) → SAI! Sửa thành "Although the maintenance costs can be higher,..." hoặc "Despite the higher maintenance costs,..."'
      }
    ],
    'gram-present-tenses': [
      {
        q: 'Tìm lỗi sai: "Currently, the number of online students increase rapidly, and many companies are belong to the digital economy."',
        ans: '2 lỗi: (1) "Currently" + "the number of" → "is increasing"; (2) "belong" là Stative verb → "belong" (không dùng "are belong").'
      }
    ]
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

  // 5. PARAPHRASE MATRIX (40+ High-Frequency Reading & Listening Paraphrases)
  const PARAPHRASE_MATRIX = [
    // Group 1: Synonyms
    { type: 'Từ đồng nghĩa', q: 'negative effect', text: 'downside / drawback', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'organized', text: 'the structure was good', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'recalled (book)', text: 'requested by another borrower', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'suitable', text: 'appropriate / satisfactory', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'old-fashioned', text: 'dated', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'reasonable (price)', text: 'fair price', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'sufficient', text: 'adequate / enough', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'common', text: 'frequent', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'arrive', text: 'reach the destination / dock at', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'list of things to be done', text: 'a checklist', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'popular with thieves', text: 'attractive to thieves', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'most common', text: 'the general word / the majority', skill: 'Listening' },
    { type: 'Từ đồng nghĩa', q: 'prevent reflection', text: 'inhibit reflection', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'expressed skepticism', text: 'doubted whether', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'repairing historical vessels', text: 'restoring ancient wooden boats', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'local governments', text: 'regional governments / authorities', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'fatal', text: 'deadly / life-threatening', skill: 'Reading' },
    { type: 'Từ đồng nghĩa', q: 'well-known', text: 'famous / prominent', skill: 'Reading' },

    // Group 2: Double Negatives / Opposite of Antonym
    { type: 'Phủ định kép', q: 'cheap / affordable', text: 'not expensive / half price', skill: 'Listening' },
    { type: 'Phủ định kép', q: 'rarely fatal', text: 'not usually fatal', skill: 'Reading' },
    { type: 'Phủ định kép', q: 'different numbers', text: 'not the same', skill: 'Listening' },
    { type: 'Phủ định kép', q: 'variety of work', text: 'never bored', skill: 'Listening' },
    { type: 'Phủ định kép', q: 'unsuccessful', text: 'failed to / did not work properly', skill: 'Reading' },
    { type: 'Phủ định kép', q: 'free of charge', text: 'without paying extra', skill: 'Reading' },

    // Group 3: Specific Examples for General Nouns
    { type: 'Ví dụ thay từ chung', q: 'animals / pets', text: 'dogs, cats, horses...', skill: 'Listening' },
    { type: 'Ví dụ thay từ chung', q: 'children’s menu', text: 'special section with kid’s food', skill: 'Listening' },
    { type: 'Ví dụ thay từ chung', q: 'a lot of information', text: 'so many details', skill: 'Listening' },
    { type: 'Ví dụ thay từ chung', q: 'indoor agriculture', text: 'vertical farms', skill: 'Reading' },
    { type: 'Ví dụ thay từ chung', q: 'energy costs', text: 'high electricity bills', skill: 'Reading' },

    // Group 4: Qualifiers & Traps (TFNG/YNNG)
    { type: 'Bẫy mức độ (YNNG)', q: 'all zoos (NO)', text: 'many zoos (chỉ một phần)', skill: 'Reading' },
    { type: 'Bẫy mức độ (YNNG)', q: 'only / solely (FALSE)', text: 'one of several factors', skill: 'Reading' },
    { type: 'Bẫy mức độ (YNNG)', q: 'always (FALSE)', text: 'often / tend to / occasionally', skill: 'Reading' },
    { type: 'Bẫy mức độ (YNNG)', q: 'ensure animals survive (NO)', text: 'could become less able to survive', skill: 'Reading' },

    // Group 5: Numbers & Time Paraphrases
    { type: 'Số & Thời gian', q: '30 years ago', text: 'three decades ago', skill: 'Reading' },
    { type: 'Số & Thời gian', q: 'every year', text: 'annual / each year', skill: 'Reading' },
    { type: 'Số & Thời gian', q: 'close to / nearby', text: 'a lake nearby (vs river 20km away)', skill: 'Listening' },
    { type: 'Số & Thời gian', q: 'event lasts 2 days', text: 'venue 3 days: 1 day setup + next 2 days event', skill: 'Listening' },
    { type: 'Số & Thời gian', q: 'late at night', text: 'cross the campus late at night (≠ evening)', skill: 'Listening' }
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
    'wt1-dynamic': { time: '5 phút', bloom: 'Áp dụng', goal: 'Viết được đủ 4 đoạn biểu đồ biến động (không Conclusion), gộp nhóm xu hướng ở Overview và dùng đúng 3 cấu trúc mô tả tăng/giảm.' },
    'wt1-static': { time: '5 phút', bloom: 'Phân biệt', goal: 'So sánh được số liệu tại 1 thời điểm mà KHÔNG dùng nhầm động từ biến đổi (rose/fell), dùng chuẩn "accounted for" & "whereas".' },
    'wt1-process': { time: '5 phút', bloom: 'Áp dụng', goal: 'Chuyển được sơ đồ quy trình sang bị động Hiện tại đơn và nối mượt các bước bằng Once / After which / Following this.' },
    'wt1-maps': { time: '5 phút', bloom: 'Áp dụng', goal: 'Phân biệt được "in the north of" vs "to the north of", dùng đúng 12 động từ biến đổi và KHÔNG chia bị động cho "remain".' },
    'wt1-mixed': { time: '5 phút', bloom: 'Tổng hợp', goal: 'Viết được Overview liên kết 2 biểu đồ khác loại và tách Body 1 – Body 2 mạch lạc không sót số liệu chính.' },
    'wt1-future': { time: '5 phút', bloom: 'Áp dụng', goal: 'Dùng chuẩn 4 cấu trúc dự báo (is projected/expected/predicted/forecast to) thay cho "will" lặp lại nhàm chán.' },
    'wt1-table-pie': { time: '4 phút', bloom: 'Phân tích', goal: 'Chọn lọc được số liệu nổi bật nhất (cao nhất, thấp nhất, chênh lệch lớn nhất) thay vì chép lại toàn bộ bảng.' },
    'wt2-opinion': { time: '5 phút', bloom: 'Sáng tạo', goal: 'Viết được Mở bài 3 bước, giữ vững 1 lập trường xuyên suốt và triển khai 2 đoạn Body theo khung P-E-E + Result.' },
    'wt2-discussion': { time: '5 phút', bloom: 'Đánh giá', goal: 'Phân tích công bằng 2 quan điểm ở Body 1–2 và chốt ý kiến cá nhân rõ ràng mà không bị thiên lệch hay lạc đề.' },
    'wt2-adv-outweigh': { time: '5 phút', bloom: 'Đánh giá', goal: 'Trả lời dứt khoát câu hỏi "Outweigh" ngay từ Intro và chứng minh bên mạnh hơn bằng 2 luận điểm sắc nét.' },
    'wt2-problem-solution': { time: '5 phút', bloom: 'Áp dụng', goal: 'Khớp 1–1 từng Nguyên nhân (Body 1) với đúng Giải pháp tương ứng (Body 2), tránh viết giải pháp chung chung.' },
    'wt2-two-part': { time: '4 phút', bloom: 'Áp dụng', goal: 'Trả lời thẳng cả 2 câu hỏi trực tiếp ngay ở Mở bài và chia đều Body 1 cho câu 1, Body 2 cho câu 2.' },
    'wt2-paragraph-style': { time: '5 phút', bloom: 'Áp dụng', goal: 'Xây dựng được đoạn văn chuẩn TS–SS–CS, loại bỏ 5 lỗi văn phong suồng sã và đặt đúng dấu câu cho từ nối.' },
    'read-tfng-ynng': { time: '5 phút', bloom: 'Phân biệt', goal: 'Phân biệt rạch ròi Fact vs View/Claim và chọn đúng NO/FALSE thay vì nhầm sang NOT GIVEN nhờ soi từ mức độ.' },
    'read-mcq': { time: '4 phút', bloom: 'Phân tích', goal: 'Loại bỏ được 4 bẫy nhiễu kinh điển (trùng từ nhưng sai nghĩa, đúng 1 nửa, suy diễn, ngược chiều) trong Reading MCQ.' },
    'read-completion': { time: '4 phút', bloom: 'Áp dụng', goal: 'Dự đoán đúng từ loại cần điền, tuân thủ giới hạn từ và tìm chuẩn cụm Paraphrase quanh chỗ trống.' },
    'read-headings': { time: '5 phút', bloom: 'Tổng hợp', goal: 'Áp dụng luật Whole Aim (đọc ý toàn đoạn) để chọn đúng Heading, không bị đánh lừa bởi 1 chi tiết nhỏ.' },
    'list-part1': { time: '4 phút', bloom: 'Phân biệt', goal: 'Bắt trọn đáp án sau bẫy tự sửa (self-correction) và ghi chính xác chính tả tên riêng, số, ngày tháng.' },
    'list-part2': { time: '5 phút', bloom: 'Áp dụng', goal: 'Theo kịp vị trí trên bản đồ Listening nhờ 10 cụm chỉ hướng (opposite, adjacent to, just past, on the far side).' },
    'list-part3': { time: '5 phút', bloom: 'Phân biệt', goal: 'Phát hiện ngay bẫy đồng ý một phần ("That’s true, but...") để chốt đúng quyết định cuối cùng của 2 người nói.' },
    'list-part4': { time: '5 phút', bloom: 'Phân tích', goal: 'Bám sát 4 nhóm từ dẫn đường (Signposting) để điền liên tục 10 câu bài giảng học thuật mà không bị mất dấu.' },
    'speak-part1': { time: '5 phút', bloom: 'Áp dụng', goal: 'Mở rộng câu trả lời Part 1 tự nhiên 3–4 câu theo khung Then → Change → Now và dùng đúng used to / be used to.' },
    'speak-part2': { time: '5 phút', bloom: 'Sáng tạo', goal: 'Kể được câu chuyện 2 phút mạch lạc theo Narrative Arc 4 chặng (Show, Don’t Tell) thay vì liệt kê tính từ rời rạc.' },
    'speak-part3': { time: '5 phút', bloom: 'Đánh giá', goal: 'Trả lời sâu câu hỏi trừu tượng theo khung A–R–E (Answer–Reason–Example) kết hợp câu giờ tự nhiên.' },
    'speak-pronunciation': { time: '5 phút', bloom: 'Áp dụng', goal: 'Sửa được 3 lỗi phát âm phổ biến của người Việt: âm cuối -s/-ed, trọng âm từ và ngắt cụm (chunking).' }
  };

  return {
    ANNOTATED_SAMPLES,
    CONTRAST_PAIRS,
    SPOT_TRAPS,
    SPEAKING_PROMPTS,
    PARAPHRASE_MATRIX,
    ROADMAP_PHASES,
    LEARNING_OBJECTIVES
  };
})();
