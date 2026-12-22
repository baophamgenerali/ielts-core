/* ==========================================================================
   IELTS CORE COMPANION — Knowledge Database (Band 4.5-5.0 -> 6.0+)
   Structured for 2-second lookup, absolute accuracy, natural Band 6.0+ English
   ========================================================================== */

window.IELTS_DATA = (function () {
  const CATEGORIES = [
    { id: 'wt1', name: 'Writing Task 1', short: 'Task 1', countLabel: '7 dạng', color: '#2554C7', bg: '#EEF3FF', desc: 'Biểu đồ, Quy trình, Bản đồ & Dự báo' },
    { id: 'wt2', name: 'Writing Task 2', short: 'Task 2', countLabel: '5 dạng + Style', color: '#6D28D9', bg: '#F3EEFF', desc: 'Nghị luận 5 dạng, viết đoạn & Văn phong học thuật' },
    { id: 'reading', name: 'Reading Academic', short: 'Reading', countLabel: '14 dạng đề', color: '#0F766E', bg: '#ECFEFF', desc: 'Theo thứ tự & Không theo thứ tự' },
    { id: 'listening', name: 'Listening', short: 'Listening', countLabel: 'Part 1-4 + MCQ', color: '#B45309', bg: '#FFFBEB', desc: 'Tự sửa, Maps, MCQ/Matching, Part 3 & Signposting' },
    { id: 'speaking', name: 'Speaking & Phát âm', short: 'Speaking', countLabel: 'Part 1–3 + Âm', color: '#BE123C', bg: '#FFF1F2', desc: 'Then-Change-Now, Show Don\'t Tell, 5 dạng Part 3' },
    { id: 'grammar', name: 'Ngữ pháp 6.0+', short: 'Ngữ pháp', countLabel: '15 chuyên đề', color: '#047857', bg: '#ECFDF5', desc: '15 điểm ngữ pháp sống còn lên Band 6.0+' }
  ];

  // =========================================================================
  // 1. VOCABULARY DICTIONARY (Band 5.5 - 6.5+ auto-highlight for Band 4.5-5.0)
  // =========================================================================
  const VOCAB_BANK = [
    // Writing Task 1
    { w: 'illustrates', base: 'illustrate', pos: 'v', band: '6.0', ipa: '/ˈɪl.ə.streɪt/', vi: 'minh họa, thể hiện (dùng thay "shows")', simple45: 'shows', ex: 'The line graph illustrates how energy consumption changed between 2000 and 2020.' },
    { w: 'compares', base: 'compare', pos: 'v', band: '5.5', ipa: '/kəmˈpeər/', vi: 'so sánh giữa các đối tượng', simple45: 'shows the difference', ex: 'The bar chart compares the proportion of household spending in five countries.' },
    { w: 'proportion', base: 'proportion', pos: 'n', band: '6.0', ipa: '/prəˈpɔː.ʃən/', vi: 'tỷ lệ, phần trăm (thay cho "percentage")', simple45: 'percentage / part', ex: 'A significant proportion of residents used public transport in 2015.' },
    { w: 'significant', base: 'significant', pos: 'adj', band: '6.0', ipa: '/sɪɡˈnɪf.ɪ.kənt/', vi: 'đáng kể, rõ rệt', simple45: 'big / large', ex: 'There was a significant increase in online sales after 2018.' },
    { w: 'significantly', base: 'significantly', pos: 'adv', band: '6.0', ipa: '/sɪɡˈnɪf.ɪ.kənt.li/', vi: 'một cách đáng kể', simple45: 'a lot / very much', ex: 'Car ownership rose significantly over the twenty-year period.' },
    { w: 'fluctuated', base: 'fluctuate', pos: 'v', band: '6.5', ipa: '/ˈflʌk.tʃu.eɪt/', vi: 'dao động lên xuống không ổn định', simple45: 'went up and down', ex: 'Oil prices fluctuated slightly between 2010 and 2015.' },
    { w: 'peaked', base: 'peak', pos: 'v', band: '6.0', ipa: '/piːk/', vi: 'đạt đỉnh cao nhất (đi với "at")', simple45: 'reached the highest point', ex: 'Visitor numbers peaked at 4.5 million in August.' },
    { w: 'declined', base: 'decline', pos: 'v', band: '6.0', ipa: '/dɪˈklaɪn/', vi: 'giảm xuống (trang trọng hơn "go down")', simple45: 'went down / dropped', ex: 'Newspaper readership steadily declined throughout the decade.' },
    { w: 'steadily', base: 'steadily', pos: 'adv', band: '6.0', ipa: '/ˈsted.əl.i/', vi: 'đều đặn, ổn định', simple45: 'slowly and regularly', ex: 'The figure grew steadily from 20% to 45%.' },
    { w: 'overall', base: 'overall', pos: 'adv', band: '5.5', ipa: '/ˌəʊ.vəˈrɔːl/', vi: 'nhìn chung, tổng quan (từ mở đầu Overview)', simple45: 'in general', ex: 'Overall, renewable energy saw an upward trend while coal fell.' },
    { w: 'upward trend', base: 'upward trend', pos: 'n.p', band: '6.0', ipa: '/ˈʌp.wəd trend/', vi: 'xu hướng tăng lên', simple45: 'going up', ex: 'All three age groups followed an upward trend in smartphone use.' },
    { w: 'downward trend', base: 'downward trend', pos: 'n.p', band: '6.0', ipa: '/ˈdaʊn.wəd trend/', vi: 'xu hướng giảm xuống', simple45: 'going down', ex: 'Printed books experienced a clear downward trend.' },
    { w: 'whereas', base: 'whereas', pos: 'conj', band: '6.0', ipa: '/weəˈræz/', vi: 'trong khi đó (nối 2 vế đối lập)', simple45: 'while / but', ex: 'Japan spent 30% on food, whereas the UK allocated only 15%.' },
    { w: 'respectively', base: 'respectively', pos: 'adv', band: '6.5', ipa: '/rɪˈspek.tɪv.li/', vi: 'lần lượt là (đặt cuối câu liệt kê số liệu)', simple45: 'in that order', ex: 'France and Spain recorded 40% and 35%, respectively.' },
    { w: 'accounted for', base: 'account for', pos: 'v.p', band: '6.5', ipa: '/əˈkaʊnt fɔːr/', vi: 'chiếm (bao nhiêu phần trăm)', simple45: 'made up / was', ex: 'Housing accounted for the largest share of monthly expenses.' },
    { w: 'allocated', base: 'allocate', pos: 'v', band: '6.5', ipa: '/ˈæl.ə.keɪt/', vi: 'phân bổ (tiền, nguồn lực)', simple45: 'spent / gave', ex: 'The government allocated 25% of its budget to healthcare.' },
    { w: 'notably', base: 'notably', pos: 'adv', band: '6.0', ipa: '/ˈnəʊ.tə.bli/', vi: 'đáng chú ý là', simple45: 'especially', ex: 'Notably, electricity remained the smallest category in both years.' },
    { w: 'subsequently', base: 'subsequently', pos: 'adv', band: '6.5', ipa: '/ˈsʌb.sɪ.kwənt.li/', vi: 'sau đó, tiếp theo (dùng cho Process)', simple45: 'then / after that', ex: 'The beans are washed and subsequently dried under the sun.' },
    { w: 'undergoes', base: 'undergo', pos: 'v', band: '6.5', ipa: '/ˌʌn.dəˈɡəʊ/', vi: 'trải qua (một quá trình biến đổi)', simple45: 'goes through', ex: 'The raw plastic undergoes a heating process before molding.' },
    { w: 'transferred', base: 'transfer', pos: 'v', band: '6.0', ipa: '/trænsˈfɜːr/', vi: 'được vận chuyển / chuyển sang', simple45: 'moved / sent', ex: 'Once sorted, the bottles are transferred to a recycling plant.' },
    { w: 'demolished', base: 'demolish', pos: 'v', band: '6.5', ipa: '/dɪˈmɒl.ɪʃ/', vi: 'bị phá dỡ hoàn toàn (dùng cho Map)', simple45: 'destroyed / knocked down', ex: 'The old factory was demolished to make way for a public park.' },
    { w: 'converted', base: 'convert', pos: 'v', band: '6.0', ipa: '/kənˈvɜːt/', vi: 'được chuyển đổi công năng thành', simple45: 'changed into', ex: 'The warehouse was converted into a modern art gallery.' },
    { w: 'relocated', base: 'relocate', pos: 'v', band: '6.5', ipa: '/ˌriː.ləʊˈkeɪt/', vi: 'được di dời sang vị trí mới', simple45: 'moved to a new place', ex: 'The bus station was relocated to the southern edge of the town.' },
    { w: 'expanded', base: 'expand', pos: 'v', band: '6.0', ipa: '/ɪkˈspænd/', vi: 'được mở rộng quy mô', simple45: 'made bigger', ex: 'The hospital was expanded to include a new emergency wing.' },
    { w: 'make way for', base: 'make way for', pos: 'phr', band: '6.5', ipa: '/meɪk weɪ fɔːr/', vi: 'nhường chỗ cho (công trình mới)', simple45: 'give space for', ex: 'Several shops were removed to make way for a pedestrian zone.' },
    { w: 'remained unchanged', base: 'remain unchanged', pos: 'phr', band: '6.0', ipa: '/rɪˈmeɪn ʌnˈtʃeɪndʒd/', vi: 'giữ nguyên không đổi (KHÔNG chia bị động)', simple45: 'stayed the same', ex: 'The main road and the river remained unchanged over the period.' },
    { w: 'adjacent to', base: 'adjacent to', pos: 'adj.p', band: '6.5', ipa: '/əˈdʒeɪ.sənt tuː/', vi: 'nằm ngay sát cạnh', simple45: 'next to', ex: 'A new car park was constructed adjacent to the railway station.' },
    { w: 'projected', base: 'project', pos: 'v', band: '6.5', ipa: '/prəˈdʒekt/', vi: 'được dự báo, ước tính (tương lai)', simple45: 'expected / guessed', ex: 'Solar energy is projected to reach 40% of total supply by 2040.' },
    { w: 'forecast', base: 'forecast', pos: 'v', band: '6.0', ipa: '/ˈfɔː.kɑːst/', vi: 'dự báo (quá khứ & phân từ 2 vẫn là forecast)', simple45: 'predicted', ex: 'Urban populations are forecast to grow rapidly in the next decade.' },
    { w: 'correlation', base: 'correlation', pos: 'n', band: '6.5', ipa: '/ˌkɒr.əˈleɪ.ʃən/', vi: 'mối tương quan giữa 2 biểu đồ', simple45: 'link / connection', ex: 'There is a clear correlation between higher income and car ownership.' },
    { w: 'surpassed', base: 'surpass', pos: 'v', band: '6.5', ipa: '/səˈpɑːs/', vi: 'vượt qua (số liệu của đối tượng khác)', simple45: 'became higher than', ex: 'In 2015, mobile internet users surpassed desktop users.' },

    // Writing Task 2 & Academic
    { w: 'outweigh', base: 'outweigh', pos: 'v', band: '6.5', ipa: '/ˌaʊtˈweɪ/', vi: 'lớn hơn, vượt trội hơn (lợi ích vs bất lợi)', simple45: 'be bigger than', ex: 'I believe the long-term benefits of remote work outweigh its drawbacks.' },
    { w: 'drawbacks', base: 'drawback', pos: 'n', band: '6.0', ipa: '/ˈdrɔː.bæk/', vi: 'nhược điểm, mặt hạn chế', simple45: 'disadvantages / problems', ex: 'Despite its convenience, online learning has several practical drawbacks.' },
    { w: 'tend to', base: 'tend to', pos: 'v.p', band: '6.0', ipa: '/tend tuː/', vi: 'có xu hướng (dùng để Hedging thay "always")', simple45: 'often / usually', ex: 'Young professionals tend to prefer flexible working hours.' },
    { w: 'accessible', base: 'accessible', pos: 'adj', band: '6.0', ipa: '/əkˈses.ə.bəl/', vi: 'dễ tiếp cận, dễ sử dụng', simple45: 'easy to get / use', ex: 'Digital courses make quality education more accessible to rural students.' },
    { w: 'productivity', base: 'productivity', pos: 'n', band: '6.0', ipa: '/ˌprɒd.ʌkˈtɪv.ə.ti/', vi: 'năng suất làm việc', simple45: 'work speed and output', ex: 'Avoiding daily commutes can boost employees’ productivity.' },
    { w: 'sedentary', base: 'sedentary', pos: 'adj', band: '6.5', ipa: '/ˈsed.ən.tər.i/', vi: 'ít vận động, ngồi nhiều', simple45: 'sitting a lot', ex: 'A sedentary lifestyle increases the risk of heart disease.' },
    { w: 'congestion', base: 'congestion', pos: 'n', band: '6.5', ipa: '/kənˈdʒes.tʃən/', vi: 'tắc nghẽn giao thông', simple45: 'traffic jams', ex: 'Improving bus routes is an effective way to reduce traffic congestion.' },
    { w: 'implement', base: 'implement', pos: 'v', band: '6.5', ipa: '/ˈɪm.plɪ.ment/', vi: 'triển khai, áp dụng (chính sách/giải pháp)', simple45: 'start / put in place', ex: 'Governments should implement stricter regulations on industrial waste.' },
    { w: 'mitigate', base: 'mitigate', pos: 'v', band: '6.5', ipa: '/ˈmɪt.ɪ.ɡeɪt/', vi: 'giảm nhẹ (tác hại/vấn đề)', simple45: 'make less bad', ex: 'Planting urban trees can help mitigate air pollution.' },
    { w: 'sustainable', base: 'sustainable', pos: 'adj', band: '6.0', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững, thân thiện môi trường lâu dài', simple45: 'good for the future', ex: 'Cities need to invest in sustainable transport systems.' },
    { w: 'foster', base: 'foster', pos: 'v', band: '6.5', ipa: '/ˈfɒs.tər/', vi: 'thúc đẩy, nuôi dưỡng (kỹ năng/mối quan hệ)', simple45: 'help grow / encourage', ex: 'Group projects foster teamwork and communication skills.' },
    { w: 'isolation', base: 'isolation', pos: 'n', band: '6.0', ipa: '/ˌaɪ.səˈleɪ.ʃən/', vi: 'sự cô lập, thiếu kết nối xã hội', simple45: 'being alone', ex: 'Working from home full-time may lead to social isolation.' },
    { w: 'crucial', base: 'crucial', pos: 'adj', band: '6.0', ipa: '/ˈkruː.ʃəl/', vi: 'vô cùng quan trọng, thiết yếu', simple45: 'very important', ex: 'Parental guidance plays a crucial role in children’s screen habits.' },
    { w: 'financial burden', base: 'financial burden', pos: 'n.p', band: '6.5', ipa: '/faɪˈnæn.ʃəl ˈbɜː.dən/', vi: 'gánh nặng tài chính', simple45: 'money problem', ex: 'Rising tuition fees place a heavy financial burden on families.' },
    { w: 'consequently', base: 'consequently', pos: 'adv', band: '6.0', ipa: '/ˈkɒn.sɪ.kwənt.li/', vi: 'do đó, kết quả là (dùng cho câu Result)', simple45: 'so / as a result', ex: 'Fewer people drive to work; consequently, emissions drop.' },
    { w: 'moreover', base: 'moreover', pos: 'adv', band: '6.0', ipa: '/mɔːˈrəʊ.vər/', vi: 'hơn nữa (bổ sung ý cùng chiều)', simple45: 'also / in addition', ex: 'Moreover, public libraries provide quiet study spaces for free.' },
    { w: 'nevertheless', base: 'nevertheless', pos: 'adv', band: '6.5', ipa: '/ˌnev.ə.ðəˈles/', vi: 'tuy nhiên, dù vậy', simple45: 'however / still', ex: 'Technology saves time; nevertheless, face-to-face contact remains vital.' },
    { w: 'affordable', base: 'affordable', pos: 'adj', band: '6.0', ipa: '/əˈfɔː.də.bəl/', vi: 'có giá cả phải chăng', simple45: 'cheap enough to buy', ex: 'Public transport should be clean, reliable, and affordable.' },
    { w: 'well-being', base: 'well-being', pos: 'n', band: '6.0', ipa: '/ˌwelˈbiː.ɪŋ/', vi: 'sức khỏe thể chất & tinh thần', simple45: 'health and happiness', ex: 'Regular exercise significantly improves mental well-being.' },
    { w: 'curriculum', base: 'curriculum', pos: 'n', band: '6.0', ipa: '/kəˈrɪk.jə.ləm/', vi: 'chương trình giảng dạy', simple45: 'school subjects', ex: 'Financial literacy should be included in the high school curriculum.' },
    { w: 'incentives', base: 'incentive', pos: 'n', band: '6.5', ipa: '/ɪnˈsen.tɪv/', vi: 'chính sách khuyến khích, ưu đãi', simple45: 'rewards / reasons', ex: 'Tax incentives can encourage companies to adopt solar power.' },
    { w: 'phenomenon', base: 'phenomenon', pos: 'n', band: '6.5', ipa: '/fəˈnɒm.ɪ.nən/', vi: 'hiện tượng (xã hội/tự nhiên)', simple45: 'trend / event', ex: 'Job-hopping has become a common phenomenon among graduates.' },
    { w: 'detrimental', base: 'detrimental', pos: 'adj', band: '6.5', ipa: '/ˌdet.rɪˈmen.təl/', vi: 'có hại, gây bất lợi', simple45: 'harmful / bad', ex: 'Excessive screen time can be detrimental to teenagers’ sleep.' },
    { w: 'feasible', base: 'feasible', pos: 'adj', band: '6.5', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi, có thể thực hiện được', simple45: 'possible to do', ex: 'Expanding metro lines is a feasible long-term solution.' },

    // Reading / Listening / Speaking
    { w: 'contradicts', base: 'contradict', pos: 'v', band: '6.5', ipa: '/ˌkɒn.trəˈdɪkt/', vi: 'mâu thuẫn trực tiếp, trái ngược với', simple45: 'says the opposite of', ex: 'The passage contradicts the statement, so the answer is FALSE.' },
    { w: 'paraphrased', base: 'paraphrase', pos: 'v', band: '6.0', ipa: '/ˈpær.ə.freɪz/', vi: 'diễn đạt lại bằng từ khác đồng nghĩa', simple45: 'said in different words', ex: 'Keywords in IELTS Reading are almost always paraphrased.' },
    { w: 'distractors', base: 'distractor', pos: 'n', band: '6.0', ipa: '/dɪˈstræk.tər/', vi: 'thông tin gây nhiễu / bẫy đánh lạc hướng', simple45: 'trap answers', ex: 'Watch out for distractors when the speaker changes their mind.' },
    { w: 'hesitate', base: 'hesitate', pos: 'v', band: '6.0', ipa: '/ˈhez.ɪ.teɪt/', vi: 'do dự, ngập ngừng', simple45: 'pause / stop to think', ex: 'Use natural fillers instead of hesitating in silence.' },
    { w: 'memorable', base: 'memorable', pos: 'adj', band: '6.0', ipa: '/ˈmem.ər.ə.bəl/', vi: 'đáng nhớ, khó quên', simple45: 'easy to remember', ex: 'That trip to Da Lat was one of the most memorable experiences of my life.' },
    { w: 'overwhelmed', base: 'overwhelmed', pos: 'adj', band: '6.5', ipa: '/ˌəʊ.vəˈwelmd/', vi: 'bị choáng ngợp, quá tải', simple45: 'too stressed / too much', ex: 'At first, I felt overwhelmed by the workload at university.' },
    { w: 'perspective', base: 'perspective', pos: 'n', band: '6.0', ipa: '/pəˈspek.tɪv/', vi: 'góc nhìn, quan điểm', simple45: 'point of view', ex: 'From an economic perspective, tourism creates thousands of local jobs.' },
    { w: 'spontaneous', base: 'spontaneous', pos: 'adj', band: '6.5', ipa: '/spɒnˈteɪ.ni.əs/', vi: 'tự phát, ngẫu hứng', simple45: 'unplanned / natural', ex: 'It was a spontaneous decision to visit my hometown that weekend.' },
    { w: 'unwind', base: 'unwind', pos: 'v', band: '6.0', ipa: '/ʌnˈwaɪnd/', vi: 'thư giãn, xả hơi sau giờ làm', simple45: 'relax', ex: 'Listening to acoustic music helps me unwind after a long day.' },
    { w: 'hectic', base: 'hectic', pos: 'adj', band: '6.0', ipa: '/ˈhek.tɪk/', vi: 'bận rộn quay cuồng', simple45: 'very busy', ex: 'People in big cities often lead a hectic lifestyle.' },
    { w: 'shift', base: 'shift', pos: 'n/v', band: '6.0', ipa: '/ʃɪft/', vi: 'sự chuyển dịch, thay đổi hướng', simple45: 'change', ex: 'There has been a noticeable shift toward cashless payments.' },
    { w: 'emissions', base: 'emission', pos: 'n', band: '6.0', ipa: '/ɪˈmɪʃ.ən/', vi: 'khí thải', simple45: 'polluting gas', ex: 'Electric buses help cut carbon emissions in city centers.' },
    { w: 'flexibility', base: 'flexibility', pos: 'n', band: '6.0', ipa: '/ˌflek.səˈbɪl.ə.ti/', vi: 'sự linh hoạt', simple45: 'freedom to change', ex: 'Online learning offers greater flexibility for working adults.' },
    { w: 'inevitable', base: 'inevitable', pos: 'adj', band: '6.5', ipa: '/ɪˈnev.ɪ.tə.bəl/', vi: 'không thể tránh khỏi', simple45: 'sure to happen', ex: 'Automation in routine factory jobs seems almost inevitable.' },
    { w: 'broaden', base: 'broaden', pos: 'v', band: '6.0', ipa: '/ˈbrɔː.dən/', vi: 'mở rộng (kiến thức, tầm nhìn)', simple45: 'make wider', ex: 'Travelling abroad helps young people broaden their horizons.' },
    { w: 'discipline', base: 'discipline', pos: 'n', band: '6.0', ipa: '/ˈdɪs.ə.plɪn/', vi: 'tính kỷ luật, tự giác', simple45: 'self-control', ex: 'Self-study requires strong personal discipline.' },
    { w: 'conventional', base: 'conventional', pos: 'adj', band: '6.5', ipa: '/kənˈven.ʃən.əl/', vi: 'truyền thống, thông thường', simple45: 'traditional / usual', ex: 'Conventional classrooms allow immediate interaction with teachers.' },
    { w: 'reliant', base: 'reliant', pos: 'adj', band: '6.5', ipa: '/rɪˈlaɪ.ənt/', vi: 'phụ thuộc vào (đi với "on")', simple45: 'depending on', ex: 'Modern students have become heavily reliant on digital tools.' },
    { w: 'commute', base: 'commute', pos: 'n/v', band: '6.0', ipa: '/kəˈmjuːt/', vi: 'quãng đường / việc đi làm hằng ngày', simple45: 'travel to work', ex: 'A shorter commute leaves more time for family and exercise.' },

    // Core 1 & Core 2 B1->B2 Upgrades (Hobbies, Accommodation, Personality, Online Ed)
    { w: 'do wonders for', base: 'do wonders for', pos: 'idiom', band: '6.5', ipa: '/duː ˈwʌn.dəz fɔːr/', vi: 'có tác dụng kỳ diệu cho (sức khỏe/tinh thần)', simple45: 'be very good for', ex: 'Outdoor activities do wonders for our mental and physical health.' },
    { w: 'recharge my batteries', base: 'recharge my batteries', pos: 'idiom', band: '6.5', ipa: '/ˌriːˈtʃɑːdʒ maɪ ˈbæt.ər.iz/', vi: 'nạp lại năng lượng, nghỉ ngơi phục hồi', simple45: 'relax / rest', ex: 'For me, reading at night is my way of recharging my batteries.' },
    { w: 'workaholic', base: 'workaholic', pos: 'n', band: '6.0', ipa: '/ˌwɜː.kəˈhɒl.ɪk/', vi: 'người tham công tiếc việc', simple45: 'addicted to work', ex: 'I am kind of a workaholic, so I rarely have free evenings.' },
    { w: 'caught up in', base: 'caught up in', pos: 'adj.p', band: '6.0', ipa: '/kɔːt ʌp ɪn/', vi: 'bị cuốn vào (công việc, dự án)', simple45: 'very focused on', ex: 'I am so caught up in my work that I forget to relax.' },
    { w: 'therapeutic', base: 'therapeutic', pos: 'adj', band: '6.5', ipa: '/ˌθer.əˈpjuː.tɪk/', vi: 'có tính trị liệu, giúp thư giãn tinh thần', simple45: 'relaxing / healing', ex: 'There is something incredibly therapeutic about pottery.' },
    { w: 'invigorating', base: 'invigorating', pos: 'adj', band: '6.5', ipa: '/ɪnˈvɪɡ.ər.eɪ.tɪŋ/', vi: 'làm sảng khoái, tràn đầy sinh lực', simple45: 'refreshing / energizing', ex: 'A brisk walk in the morning air feels truly invigorating.' },
    { w: 'make the most of', base: 'make the most of', pos: 'phr', band: '6.0', ipa: '/meɪk ðə məʊst ɒv/', vi: 'tận dụng tối đa (thời gian/cơ hội)', simple45: 'make good use of', ex: 'I always try to make the most of any free time I have.' },
    { w: 'all walks of life', base: 'people from all walks of life', pos: 'idiom', band: '6.5', ipa: '/ɔːl wɔːks ɒv laɪf/', vi: 'người từ mọi tầng lớp xã hội', simple45: 'all kinds of people', ex: 'You can see people from all walks of life jogging in parks.' },
    { w: 'strengthen family ties', base: 'strengthen family ties', pos: 'colloc', band: '6.5', ipa: '/ˈstreŋ.θən ˈfæm.əl.i taɪz/', vi: 'củng cố sự gắn kết gia đình', simple45: 'connect with family', ex: 'Going on picnics together helps strengthen family ties.' },
    { w: 'in the long run', base: 'in the long run', pos: 'phr', band: '6.0', ipa: '/ɪn ðə lɒŋ rʌn/', vi: 'về lâu về dài', simple45: 'in the future', ex: 'Regular exercise reduces the risk of illness in the long run.' },
    { w: 'adolescents', base: 'adolescent', pos: 'n', band: '6.5', ipa: '/ˌæd.əˈles.ənt/', vi: 'thanh thiếu niên', simple45: 'young people / teenagers', ex: 'Most adolescents prefer active outdoor activities like football.' },
    { w: 'unconventional', base: 'unconventional', pos: 'adj', band: '6.5', ipa: '/ˌʌn.kənˈven.ʃən.əl/', vi: 'độc đáo, khác biệt truyền thống', simple45: 'unusual / different', ex: 'Listening to music while reading is an unconventional hobby.' },
    { w: 'spacious', base: 'spacious', pos: 'adj', band: '6.0', ipa: '/ˈspeɪ.ʃəs/', vi: 'rộng rãi, thoáng đãng', simple45: 'big / large', ex: 'Ideally, it would be a spacious three-bedroom apartment.' },
    { w: 'tranquil', base: 'tranquil', pos: 'adj', band: '6.5', ipa: '/ˈtræŋ.kwɪl/', vi: 'yên bình, tĩnh lặng', simple45: 'very quiet', ex: 'Having a tranquil neighbourhood is crucial after a hectic day.' },
    { w: 'vicinity', base: 'in the vicinity of', pos: 'phr', band: '6.5', ipa: '/vɪˈsɪn.ə.ti/', vi: 'ở vùng lân cận, gần với', simple45: 'near / close to', ex: 'I want to live in the vicinity of my office and a public park.' },
    { w: 'amenities', base: 'modern amenities', pos: 'n', band: '6.5', ipa: '/əˈmiː.nə.tiz/', vi: 'tiện nghi hiện đại (gym, hồ bơi, siêu thị)', simple45: 'facilities', ex: 'I like living in the city because it has modern amenities.' },
    { w: 'reside', base: 'reside in', pos: 'v', band: '6.5', ipa: '/rɪˈzaɪd/', vi: 'cư trú tại, sinh sống ở', simple45: 'live in', ex: 'If I had the chance, I would love to reside in a high-rise flat.' },
    { w: 'inclined towards', base: 'be inclined towards', pos: 'v.p', band: '6.5', ipa: '/ɪnˈklaɪnd təˈwɔːdz/', vi: 'có xu hướng thiên về, thích hơn', simple45: 'prefer', ex: 'To be honest, I am more inclined towards living in a house.' },
    { w: 'breathtaking', base: 'breathtaking', pos: 'adj', band: '6.0', ipa: '/ˈbreθ.teɪ.kɪŋ/', vi: 'đẹp đến nghẹt thở, ngoạn mục', simple45: 'very beautiful', ex: 'I would love a balcony with breathtaking views of the skyline.' },
    { w: 'minimalist', base: 'minimalist', pos: 'adj', band: '6.0', ipa: '/ˈmɪn.ɪ.məl.ɪst/', vi: 'tối giản, gọn gàng hiện đại', simple45: 'simple', ex: 'I prefer a minimalist design with clean lines and natural light.' },
    { w: 'top priority', base: 'top priority', pos: 'n.p', band: '6.0', ipa: '/tɒp praɪˈɒr.ə.ti/', vi: 'ưu tiên hàng đầu', simple45: 'most important thing', ex: 'A convenient location is my top priority when renting a flat.' },
    { w: 'outskirts', base: 'on the outskirts of', pos: 'n', band: '6.0', ipa: '/ˈaʊt.skɜːts/', vi: 'vùng ngoại ô thành phố', simple45: 'edge of the city', ex: 'It is situated in a quiet residential area on the outskirts of the city.' },
    { w: 'considerate', base: 'considerate', pos: 'adj', band: '6.0', ipa: '/kənˈsɪd.ər.ət/', vi: 'chu đáo, biết nghĩ cho cảm xúc người khác', simple45: 'kind', ex: 'She is very considerate and always asks how her friends are doing.' },
    { w: 'approachable', base: 'approachable', pos: 'adj', band: '6.0', ipa: '/əˈprəʊ.tʃə.bəl/', vi: 'dễ gần, dễ bắt chuyện', simple45: 'friendly', ex: 'Our teacher was very approachable, so students felt safe asking questions.' },
    { w: 'down-to-earth', base: 'down-to-earth', pos: 'adj', band: '6.5', ipa: '/ˌdaʊn.tuːˈɜːθ/', vi: 'giản dị, chân thật, không kiêu ngạo', simple45: 'nice / simple', ex: 'Even though he is successful, he remains remarkably down-to-earth.' },
    { w: 'level-headed', base: 'level-headed', pos: 'adj', band: '6.5', ipa: '/ˌlev.əlˈhed.ɪd/', vi: 'bình tĩnh, sáng suốt trước áp lực', simple45: 'calm', ex: 'She stays level-headed even when facing tight deadlines.' },
    { w: 'drift apart', base: 'drift apart', pos: 'v.p', band: '6.0', ipa: '/drɪft əˈpɑːt/', vi: 'dần xa cách nhau theo thời gian', simple45: 'become less close', ex: 'Since we went to different universities, we have drifted apart a bit.' },
    { w: 'adversely affect', base: 'adversely affect', pos: 'v.p', band: '6.5', ipa: '/ˈæd.vɜːs.li əˈfekt/', vi: 'ảnh hưởng tiêu cực đến', simple45: 'harm / affect badly', ex: 'Technical barriers can adversely affect students’ learning.' },
    { w: 'cost-effective', base: 'cost-effective', pos: 'adj', band: '6.5', ipa: '/ˌkɒst.ɪˈfek.tɪv/', vi: 'hiệu quả về chi phí, tiết kiệm', simple45: 'cheap and useful', ex: 'Online education is a cost-effective alternative to conventional schooling.' },
    { w: 'inhibit', base: 'inhibit', pos: 'v', band: '6.5', ipa: '/ɪnˈhɪb.ɪt/', vi: 'kìm hãm, cản trở sự phát triển', simple45: 'stop / limit', ex: 'Online-only study may inhibit young learners’ social skills.' },
    { w: 'levelled off', base: 'level off', pos: 'v.p', band: '6.5', ipa: '/ˈlev.əl ɒf/', vi: 'chững lại, đi ngang ổn định (sau khi tăng/giảm)', simple45: 'stayed flat', ex: 'Pizza consumption rose until 1995 before levelling off at 85.' },
    { w: 'overtook', base: 'overtake', pos: 'v', band: '6.5', ipa: '/ˌəʊ.vəˈteɪk/', vi: 'vượt lên trên (đường khác trên biểu đồ)', simple45: 'passed / became higher', ex: 'By 1985, hamburgers had overtaken fish and chips.' },
    { w: 'overtaking', base: 'overtake', pos: 'v', band: '6.5', ipa: '/ˌəʊ.vəˈteɪk/', vi: 'vượt lên dẫn trước (số liệu khác trên biểu đồ)', simple45: 'passing / going above', ex: 'Low-fat spreads rose rapidly, overtaking margarine around 2001.' },
    { w: 'downside', base: 'downside', pos: 'n', band: '6.0', ipa: '/ˈdaʊn.saɪd/', vi: 'mặt trái, tác động tiêu cực (paraphrase của negative effect)', simple45: 'bad side / negative effect', ex: 'The downside is that flooded rice paddies release methane.' },
    { w: 'overdue', base: 'overdue', pos: 'adj', band: '6.0', ipa: '/ˌəʊ.vəˈdjuː/', vi: 'quá hạn (sách thư viện, hóa đơn)', simple45: 'late', ex: 'Borrowers must pay a daily fine for overdue books.' },
    { w: 'recalled', base: 'recalled book', pos: 'adj', band: '6.0', ipa: '/rɪˈkɔːld/', vi: 'bị thu hồi gấp vì có người khác đặt mượn', simple45: 'asked to return early', ex: 'You have 7 working days to return a recalled book.' },
    { w: 'in advance', base: 'in advance', pos: 'phr', band: '6.0', ipa: '/ɪn ədˈvɑːns/', vi: 'trước thời hạn, đặt cọc trước', simple45: 'beforehand / early', ex: 'Master Caterer requires 50% payment in advance.' },
    { w: 'balance', base: 'balance', pos: 'n', band: '6.0', ipa: '/ˈbæl.əns/', vi: 'số tiền còn lại phải thanh toán sau khi đặt cọc', simple45: 'remaining money', ex: 'You pay half in advance and the balance at the end of the event.' },
    { w: 'burglary', base: 'burglary', pos: 'n', band: '6.5', ipa: '/ˈbɜː.ɡlər.i/', vi: 'tội đột nhập vào nhà hoặc tòa nhà để trộm cắp', simple45: 'breaking into a house to steal', ex: 'Locking windows properly helps prevent burglary.' },
    { w: 'robbery', base: 'robbery', pos: 'n', band: '6.0', ipa: '/ˈrɒb.ər.i/', vi: 'tội cướp có dùng vũ lực hoặc đe dọa', simple45: 'stealing with force', ex: 'The witness reported a street robbery opposite the museum.' },
    { w: 'theft', base: 'theft', pos: 'n', band: '6.0', ipa: '/θeft/', vi: 'hành vi trộm cắp nói chung', simple45: 'stealing', ex: 'Smartphones are especially attractive targets for theft.' },
    { w: 'detached house', base: 'detached house', pos: 'n.p', band: '6.0', ipa: '/dɪˈtætʃt haʊs/', vi: 'nhà ở riêng biệt không chung tường với nhà bên', simple45: 'separate house', ex: 'A detached house offers more privacy than a terraced house.' },
    { w: 'high-rise apartment block', base: 'high-rise apartment block', pos: 'n.p', band: '6.5', ipa: '/ˈhaɪ.raɪz əˈpɑːt.mənt blɒk/', vi: 'tòa chung cư cao tầng trong thành phố lớn', simple45: 'tall flat building', ex: 'Living in a high-rise apartment block saves commuting time.' },
    { w: 'shared walls', base: 'shared walls', pos: 'n.p', band: '6.0', ipa: '/ʃeəd wɔːlz/', vi: 'tường chung giữa hai căn hộ dễ truyền tiếng ồn', simple45: 'walls between flats', ex: 'Some residents complain about noise due to shared walls.' },
    { w: 'maintenance costs', base: 'maintenance costs', pos: 'n.p', band: '6.0', ipa: '/ˈmeɪn.tən.əns kɒsts/', vi: 'chi phí bảo trì, sửa chữa định kỳ', simple45: 'repair costs', ex: 'Houses generally involve higher maintenance costs than flats.' },
    { w: 'within walking distance of', base: 'within walking distance of', pos: 'phr', band: '6.5', ipa: '/wɪˈðɪn ˈwɔː.kɪŋ ˈdɪs.təns ɒv/', vi: 'trong tầm đi bộ tới nơi nào đó', simple45: 'very near / easy to walk to', ex: 'My flat sits within walking distance of a supermarket and park.' },
    { w: 'flexible learning schedule', base: 'flexible learning schedule', pos: 'n.p', band: '6.5', ipa: '/ˈflek.sə.bəl ˈlɜː.nɪŋ ˈʃed.juːl/', vi: 'lịch học linh hoạt theo quỹ thời gian cá nhân', simple45: 'easy study timetable', ex: 'Working adults value the flexible learning schedule of online courses.' },
    { w: 'eye strain', base: 'suffer from eye strain', pos: 'n.p', band: '6.0', ipa: '/aɪ streɪn/', vi: 'tình trạng mỏi mắt do nhìn màn hình lâu', simple45: 'tired eyes', ex: 'Long online classes can cause students to suffer from eye strain.' },
    { w: 'technical barriers', base: 'technical barriers', pos: 'n.p', band: '6.5', ipa: '/ˈtek.nɪ.kəl ˈbær.i.əz/', vi: 'rào cản kỹ thuật (mạng yếu, lỗi thiết bị)', simple45: 'internet or device problems', ex: 'Technical barriers can disrupt live virtual lessons.' },
    { w: 'customs', base: 'local customs', pos: 'n', band: '6.0', ipa: '/ˈkʌs.təmz/', vi: 'phong tục tập quán địa phương (thường dùng số nhiều)', simple45: 'local traditions', ex: 'Learning the language and local customs helps newcomers settle in.' },
    { w: 'financial penalties', base: 'impose financial penalties', pos: 'n.p', band: '6.5', ipa: '/faɪˈnæn.ʃəl ˈpen.əl.tiz/', vi: 'mức phạt tài chính / tiền phạt', simple45: 'money fines', ex: 'Imposing financial penalties encourages households to sort waste.' },
    { w: 'financial incentive', base: 'financial incentive', pos: 'n.p', band: '6.5', ipa: '/faɪˈnæn.ʃəl ɪnˈsen.tɪv/', vi: 'động lực tài chính trực tiếp', simple45: 'money reason', ex: 'A fine creates an immediate financial incentive to recycle.' },
    { w: 'over-grazing', base: 'over-grazing', pos: 'n', band: '6.5', ipa: '/ˌəʊ.vəˈɡreɪ.zɪŋ/', vi: 'chăn thả gia súc quá mức làm thoái hóa đất', simple45: 'too many animals eating grass', ex: 'Over-grazing accounted for 35% of degraded farmland.' },
    { w: 'tree clearance', base: 'tree clearance', pos: 'n.p', band: '6.5', ipa: '/triː ˈklɪə.rəns/', vi: 'chặt phá cây rừng (paraphrase của deforestation)', simple45: 'cutting down trees', ex: 'Tree clearance ranked second at 30% of land degradation.' },
    { w: 'get on well with', base: 'get on well with', pos: 'v.p', band: '6.0', ipa: '/ɡet ɒn wel wɪð/', vi: 'hòa thuận, có quan hệ tốt với ai', simple45: 'have a good relationship with', ex: 'I get on well with my next-door neighbour even though we are busy.' }
  ];

  // =========================================================================
  // 2. LESSONS DATABASE (Complete Core 1-2 + 2026 Missing Types)
  // =========================================================================
  const LESSONS = [
    // ================= WRITING TASK 1 (7 TYPES) =================
    {
      id: 'wt1-dynamic',
      category: 'wt1',
      badge: 'Task 1 • Dạng 1/7',
      title: 'Dynamic Charts (Biểu đồ có thời gian)',
      subtitle: 'Line, Bar, Table, Pie có từ 2 mốc thời gian trở lên',
      keywords: ['dynamic', 'line', 'bar', 'trend', 'xu huong', 'tang giam', 'thoi gian', '4 doan', 'no conclusion', 'task 1'],
      core: {
        essence: 'Mô tả sự thay đổi (tăng, giảm, dao động, giữ nguyên) của số liệu qua thời gian. Bố cục chuẩn BẮT BUỘC 4 đoạn: Intro → Overview → Body 1 → Body 2. Tuyệt đối KHÔNG viết đoạn Conclusion và KHÔNG đưa ý kiến cá nhân hay suy đoán nguyên nhân ngoài biểu đồ.',
        traps: [
          'Viết thừa đoạn Conclusion: Kết bài lặp lại Overview ở Task 1 → mất điểm Task Achievement!',
          'Nhét số liệu vào Overview: Overview chỉ nêu xu hướng lớn & đối tượng cao/thấp nhất, tuyệt đối không ghi con số cụ thể.',
          'Dùng từ cảm tính hoặc từ nối Process: Tránh "interesting, remarkable, amazing" và tránh "First, Then, Next, Finally" (chỉ dành cho Process).',
          'Liệt kê máy móc từng năm một: Thay vì chép từng năm, hãy chia Body theo Thời gian (nếu các đường cùng xu hướng) hoặc theo Nhóm tăng/giảm.'
        ],
        checklist: [
          'Bước nhảy Band 5 → 6 lớn nhất: (1) Có Overview rõ không số liệu + (2) Nhóm thông tin logic (Approach A Chronological hoặc Approach B By Trend).',
          'Tính khoảng thời gian trong Intro: "over a 26-year period, from 1981 to 2007" (giữ nguyên tên biểu đồ line graph/bar chart, không tự chế đồng nghĩa).',
          'Dùng ít nhất 3 động từ xu hướng khác nhau (rose/climbed/surged; fell/declined/dipped; levelled off; overtook) + Quá khứ hoàn thành với "By [năm cuối], S + had + V3".'
        ]
      },
      templates: [
        {
          part: '1. Introduction (Paraphrase + Tính tổng số năm — 1 câu)',
          text: 'The [line graph / bar chart] illustrates changes in [chủ đề] in [địa điểm] over a [X]-year period, from [năm đầu] to [năm cuối].',
          note: 'Giữ nguyên "line graph / bar chart". Đổi "shows" → "illustrates changes in". Không thêm từ cảm tính.'
        },
        {
          part: '2. Overview (Xu hướng chung — 1–2 câu, KHÔNG số liệu)',
          text: 'Overall, while [nhóm A - cùng xu hướng] [declined / rose] significantly over the period, [nhóm B] followed the opposite trend, becoming the highest by the end.',
          note: 'Nếu TẤT CẢ cùng tăng/giảm: "Overall, all [items] rose over the period, although [X] experienced the most dramatic change."'
        },
        {
          part: '3. Cách chia Body A (Chronological — khi các đường CÙNG xu hướng)',
          text: '• Body 1 (Năm đầu): In [năm đầu], [item 1] was by far the highest at approximately [số], followed by [item 2] at [số] (roughly two-thirds of [item 1]).\n• Body 2 (Xu hướng & Năm cuối): Over the following decades, dramatic changes occurred. By [năm cuối], [item 1] had fallen/risen significantly to [số], while [item 2] had reached [số].',
          note: 'Cấu trúc "By [năm cuối], S + had + V3" (Past Perfect) là điểm cộng ngữ pháp Band 6.5+!'
        },
        {
          part: '4. Cách chia Body B (By Trend — khi có đường TĂNG & đường GIẢM)',
          text: '• Body 1 (Nhóm xu hướng 1): [Item A] and [Item B] both experienced a downward/upward trend. [Item A] began at [số] and peaked at [số] in [năm], before falling steadily to [số] by [năm cuối]. Similarly, [Item B] dropped from [số] to [số].\n• Body 2 (Nhóm đối lập): In contrast, [Item C], which appeared in [năm], followed the opposite pattern, climbing rapidly and overtaking [Item B] to reach [số] by [năm cuối].',
          note: 'Ưu tiên Approach B khi biểu đồ có xu hướng trái ngược nhau.'
        },
        {
          part: '5. Bảng cụm chỉ Thời gian chuẩn Task 1 (Time Expressions)',
          text: '• Mốc đầu-cuối: from 2010 to 2020 | between 2011 and 2015 | until 2020\n• Khoảng thời gian: over a ten-year period | for two years | during the first/second half of the year\n• Vị trí thời gian: at the beginning/end of the decade | in the early/late 20th century',
          note: 'Nhớ: "between X AND Y" (không dùng to); "from X TO Y" (không dùng and).'
        }
      ],
      grammar: {
        tense: 'Quá khứ đơn (Past Simple) nếu mốc thời gian trong quá khứ; Hiện tại hoàn thành nếu kéo dài đến hiện tại.',
        structures: [
          'Cấu trúc 1 (Động từ + Trạng từ): [Chủ ngữ] rose/declined + steadily/significantly + from X to Y.',
          'Cấu trúc 2 (There was + a/an + Tính từ + Danh từ): There was a significant increase in [X] from A to B.',
          'Cấu trúc 3 (Thời gian làm chủ ngữ): The period from 2010 to 2020 witnessed a sharp drop in [X].',
          'Cấu trúc 4 (Mệnh đề rút gọn): Starting at 20%, the figure climbed to 55% in 2018.'
        ],
        connectors: ['Overall,', 'In contrast,', 'Similarly,', 'Whereas', 'Before + V-ing', 'Following this,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Tỷ lệ sử dụng phương tiện giao thông (2000–2020)',
        text: 'The line graph illustrates the proportion of commuters using three types of transport in a European city between 2000 and 2020.\n\nOverall, car usage followed a downward trend, whereas public transport and cycling both experienced an upward trend over the twenty-year period. Notably, cars remained the most popular choice at the start, but buses surpassed them by 2020.\n\nIn 2000, cars accounted for 60% of all commuters. However, this figure declined steadily to 45% in 2010 and dropped further to 35% by 2020.\n\nIn contrast, bus travel started at 25% before rising significantly to peak at 48% in the final year. Similarly, the proportion of cyclists grew from 15% to 17% in 2010, and subsequently fluctuated slightly around 17% until 2020.'
      }
    },
    {
      id: 'wt1-static',
      category: 'wt1',
      badge: 'Task 1 • Dạng 2/7',
      title: 'Static Charts (Biểu đồ tĩnh — 1 mốc thời gian)',
      subtitle: 'Bar, Pie, Table chỉ có 1 năm hoặc không có năm',
      keywords: ['static', 'tinh', 'so sanh', 'khong thoi gian', 'bar', 'pie', 'table', 'cam tang giam', 'task 1'],
      core: {
        essence: 'Chỉ chụp ảnh số liệu tại MỘT thời điểm duy nhất (hoặc 2 ảnh chụp riêng lẻ đặt cạnh nhau, VD: 1968 và 2018). QUY TẮC VÀNG: Ngay cả khi có 2 năm rời rạc, hãy coi như 2 tấm ảnh để SO SÁNH (cao nhất, thấp nhất, gấp đôi, chênh lệch), tuyệt đối KHÔNG kể chuyện tăng/giảm.',
        traps: [
          'LỖI CHẾT NGƯỜI: Dùng động từ thay đổi theo thời gian (increase, decrease, rise, fall, trend, peak). Biểu đồ tĩnh KHÔNG dùng động từ thay đổi — chỉ dùng so sánh tĩnh (is/was higher than, twice as high as, accounted for)!',
          'Liệt kê từng cột rời rạc mà không chia nhóm theo 2 chiến lược chuẩn: Strategy 1 (Xếp hạng Cao → Thấp cho 1 snapshot) hoặc Strategy 2 (Nhóm theo mẫu cho 2 snapshots: Body 1 = cao hơn ở năm B, Body 2 = cao hơn ở năm A).',
          'Lặp đi lặp lại cấu trúc "X was 30%. Y was 20%."'
        ],
        checklist: [
          'Kiểm tra lại toàn bài: 0 từ chỉ xu hướng thời gian (no rose/fell/increased/decreased).',
          'Dùng đa dạng phép so sánh tĩnh: accounted for / made up / took up / stood at; double / three times as much as / half as much as; identical to / remained the same at X%.',
          'Chọn đúng cách chia Body: 1 biểu đồ tròn/cột 1 năm → Rank Highest → Lowest; 2 năm đặt cạnh nhau → Group by Pattern.'
        ]
      },
      templates: [
        {
          part: '1. Introduction (Paraphrase)',
          text: 'The [bar chart / pie chart / table] compares the proportion of [chủ đề] across [số lượng] [quốc gia / nhóm tuổi] in [năm].',
          note: 'Ưu tiên dùng động từ "compares / illustrates". Đổi "the percentage of" → "the proportion of"; "households" → "families".'
        },
        {
          part: '2. Overview (Cao nhất & Thấp nhất — KHÔNG số liệu)',
          text: 'Overall, [hạng mục A] accounted for the largest share in [nhóm/năm], while [hạng mục B] represented the smallest proportion. In addition, spending on [X] was considerably higher in [năm 2] than in [năm 1].',
          note: '2–3 câu, tuyệt đối không ghi số liệu cụ thể.'
        },
        {
          part: '3. Strategy 1 — Rank Highest → Lowest (Cho 1 snapshot: 1 Pie/Bar)',
          text: '• Body 1 (Nhóm cao nhất): [Mục 1] is the leading factor, accounting for the largest share at [số]%. [Mục 2] is a very similar figure, close behind at [số]%.\n• Body 2 (Nhóm còn lại): [Mục 3] makes up [số]%, whereas [Mục 4] accounts for only a small proportion, at just [số]%.',
          note: 'Cực kỳ mượt cho 1 biểu đồ tròn hoặc 1 biểu đồ cột 1 năm.'
        },
        {
          part: '4. Strategy 2 — Group by Pattern (Cho 2 snapshots: VD 1968 vs 2018)',
          text: '• Body 1 (Các mục cao hơn ở năm B): Looking first at categories that were higher in [năm B], [mục 1] accounted for [số]% — more than three times the proportion in [năm A] ([số]%). [Mục 2] followed a similar pattern...\n• Body 2 (Các mục cao hơn ở năm A & giữ nguyên): In contrast, [mục 3] made up by far the largest share in [năm A] at [số]%, almost twice the figure for [năm B]. Meanwhile, [mục 4] remained the same in both years, at [số]%.',
          note: 'Cách nhóm này được giám khảo đánh giá rất cao về Coherence & Cohesion!'
        }
      ],
      grammar: {
        tense: 'Quá khứ đơn nếu có năm trong quá khứ (in 2019); Hiện tại đơn nếu biểu đồ KHÔNG ghi năm.',
        structures: [
          'So sánh nhất: [X] accounted for the largest proportion, at 42%.',
          'So sánh gấp lần: The figure for A (40%) was twice as high as that for B (20%).',
          'Dùng "whereas / while": Japan allocated 30% to housing, whereas Spain spent only 18%.',
          'Dùng "compared to / compared with": Students spent 35% on rent, compared to just 10% on leisure.'
        ],
        connectors: ['Overall,', 'By contrast,', 'Whereas', 'Compared with', 'Respectively', 'Notably,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Chi tiêu hộ gia đình tại 2 quốc gia năm 2020',
        text: 'The bar chart compares the proportion of household budgets allocated to four categories in Country A and Country B in 2020.\n\nOverall, housing accounted for the largest share of spending in both nations, whereas entertainment was the smallest category. Notably, residents in Country A spent a higher proportion on food than those in Country B.\n\nIn Country A, housing made up 38% of total expenses, which was slightly higher than the 34% recorded in Country B. Food ranked second in Country A at 28%, compared with 20% in Country B.\n\nBy contrast, healthcare and entertainment represented smaller shares. Country B allocated 26% and 20% to these two areas, respectively, whereas Country A spent only 20% on healthcare and 14% on leisure.'
      }
    },
    {
      id: 'wt1-process',
      category: 'wt1',
      badge: 'Task 1 • Dạng 3/7',
      title: 'Process Diagrams (Quy trình sản xuất & Tự nhiên)',
      subtitle: 'Mô tả các bước tuần tự từ nguyên liệu đến thành phẩm hoặc vòng đời',
      keywords: ['process', 'quy trinh', 'bi dong', 'passive', 'once', 'after which', 'cycle', 'san xuat', 'task 1'],
      core: {
        essence: 'Mô tả từng bước theo đúng trình tự mũi tên. Quy trình NHÂN TẠO (sản xuất) dùng chủ yếu Bị động Hiện tại đơn (is/are + V3). Quy trình TỰ NHIÊN (vòng đời ếch, vòng tuần hoàn nước) dùng chủ yếu Chủ động Hiện tại đơn.',
        traps: [
          'Quên chia Bị động (viết "The bottles wash" thay vì "The bottles are washed").',
          'Bỏ sót 1 bước nhỏ trên hình → mất nặng điểm Task Achievement.',
          'Lạm dụng "Then... Then... Then..." làm bài rời rạc, câu đơn cụt lủn.'
        ],
        checklist: [
          'Overview PHẢI trả lời 3 câu: (1) Có bao nhiêu bước? (2) Bắt đầu & kết thúc ở đâu? (3) Có chia 2 khu vực/giai đoạn không (VD: dưới lòng đất vs trên mặt đất; trên nông trại vs trong nhà máy)?',
          'Đa dạng 4 vị trí đặt Time Markers (Band 6+): đầu câu ("First,"), GIỮA câu ("is then/next + V3"), đầu mệnh đề ("Once + has/have been + V3,"), nối 2 bước (", after which").',
          'Chia 2 đoạn Body theo 2 chiến lược: Strategy 1 (Cắt đôi: bước 1–5 / 6–10) hoặc Strategy 2 (Theo địa điểm/giai đoạn: farm vs factory / underground vs surface).'
        ]
      },
      templates: [
        {
          part: '1. Introduction (3 cách Paraphrase chuẩn Core 2)',
          text: '• Cách 1 (how): The diagram illustrates how [sản phẩm] is produced / recycled.\n• Cách 2 (the process by which): The diagram illustrates the process by which [electricity is generated / bricks are made].\n• Cách 3 (the process of): The diagram illustrates the process of [making chocolate / recycling paper].',
          note: 'Không copy nguyên đề. Đổi "shows" → "illustrates"; "is used to produce" → "is generated".'
        },
        {
          part: '2. Overview (Số bước + Điểm đầu → Điểm cuối + 2 giai đoạn)',
          text: 'Overall, there are [số] main stages in the process, beginning with [bước đầu: V-ing / N] and ending with [bước cuối: N]. The early stages take place [nơi 1: e.g. on a farm / underground], while the final stages happen [nơi 2: e.g. in a factory / on the surface].',
          note: 'Nếu là vòng đời tự nhiên (frog/salmon): dùng động từ CHỦ ĐỘNG và thêm "forming a continuous cycle".'
        },
        {
          part: '3. 4 Vị trí đặt Time Markers ăn điểm Band 6+',
          text: '1. Đầu câu: First, / Next, / After that, / Meanwhile, / Finally, + [Clause].\n2. Giữa câu (tránh lặp đầu câu!): The footage is THEN edited. / The steam is NEXT used to power a turbine.\n3. Với Once: Once + S + has/have been + V3, S + is/are + V3.\n4. Nối 2 bước: [Clause 1], after which [Clause 2].',
          note: 'Đừng đặt tất cả từ nối ở đầu câu! Xen kẽ vị trí 2, 3, 4 giúp câu văn tự nhiên hẳn.'
        },
        {
          part: '4. Body 1 & Body 2 (Chia đôi hoặc Chia theo địa điểm)',
          text: '• Body 1 (Giai đoạn 1): First, [nguyên liệu] is [V3]. Once it has been [V3], it is then [V3] before being [V3].\n• Body 2 (Giai đoạn 2): At the next stage, [vật liệu] is [V3], after which it is [V3]. Finally, the finished product is [V3].',
          note: 'Nhớ dùng "can/must be + V3" nếu hình có bước tùy chọn/bắt buộc (e.g. "Some stories can be cut").'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn (Present Simple): Bị động (is/are + V3) cho quy trình sản xuất; Chủ động cho vòng đời tự nhiên.',
        structures: [
          'Once + S + is/are + V3, S + is/are + V3: Once the glass is sorted, it is washed.',
          'Clause 1, after which + Clause 2: The beans are roasted, after which they are ground.',
          'Before + being + V3: The mixture is cooled before being poured into molds.',
          'Where + S + is/are + V3: It is sent to a factory, where it is melted.'
        ],
        connectors: ['Initially,', 'Once...', ', after which', 'Subsequently,', 'Before being + V3', 'Finally,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Quy trình tái chế chai nhựa',
        text: 'The diagram illustrates the process by which used plastic bottles are recycled into new products.\n\nOverall, the recycling process consists of nine main stages, beginning with the collection of discarded bottles and ending with the production of finished goods.\n\nInitially, used bottles are placed in recycling bins and subsequently transferred by truck to a sorting center. Once the bottles have been sorted by hand, they are compressed into large blocks. After this, the blocks are crushed into small pieces and washed thoroughly to remove dirt.\n\nIn the next phase, the clean plastic undergoes a heating process in a machine, after which it is turned into raw pellets. Finally, these pellets are heated again to form raw material, which is used to manufacture everyday items such as bags and clothing.'
      }
    },
    {
      id: 'wt1-maps',
      category: 'wt1',
      badge: 'Task 1 • Dạng 4/7',
      title: 'Maps (Bản đồ biến đổi khu vực)',
      subtitle: 'So sánh 2 bản đồ của cùng 1 khu vực qua 2 mốc thời gian',
      keywords: ['map', 'maps', 'ban do', 'in the north', 'to the north', 'remain', 'demolish', 'convert', 'relocate', 'phuong huong', 'task 1'],
      core: {
        essence: 'Mô tả sự biến đổi về vị trí và cơ sở hạ tầng (phá bỏ, xây mới, mở rộng, di dời, chuyển đổi công năng, giữ nguyên) kết hợp chính xác giới từ phương hướng.',
        traps: [
          'NHẦM PHƯƠNG HƯỚNG: "in the north of X" = nằm BÊN TRONG phía bắc của X; "to the north of X" = nằm BÊN NGOÀI về phía bắc của X.',
          'LỖI KINH ĐIỂN VỚI "REMAIN": Viết "was remained unchanged" → SAI! "Remain" là nội động từ, TUYỆT ĐỐI KHÔNG chia bị động (đúng: "remained unchanged").',
          'Chỉ liệt kê từng công trình mà không định vị rõ ràng bằng la bàn (north, south, east, west, northwest...).'
        ],
        checklist: [
          'Thuộc 12 động từ biến đổi vàng: demolished, knocked down, replaced by, converted into, relocated to, expanded, extended, constructed, built, added, removed, remained unchanged.',
          'Overview phải nêu được xu hướng tổng thể (VD: hiện đại hóa, đô thị hóa, mở rộng du lịch/tiện ích, giảm mảng xanh).',
          'Dùng đúng thì: 2 năm quá khứ → Quá khứ đơn; Quá khứ & Hiện tại → Quá khứ đơn + Hiện tại hoàn thành; Hiện tại & Tương lai → Hiện tại đơn + is planned/projected to.'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'The two maps illustrate how [tên khu vực / thị trấn] changed between [năm 1] and [năm 2].',
          note: 'Nếu có tương lai: "illustrate the current layout of X and the planned developments for [năm]".'
        },
        {
          part: '2. Overview (Bức tranh biến đổi tổng thể)',
          text: 'Overall, the area underwent significant modernization, with the addition of [tiện ích mới] and the replacement of [khu cũ] with [khu mới]. Meanwhile, [công trình giữ nguyên] remained unchanged.',
          note: 'Không kể chi tiết từng vị trí nhỏ trong Overview.'
        },
        {
          part: '3. Body 1 (Khu vực phía Bắc / Phía Tây)',
          text: 'In the north of the town, the old [công trình A] was demolished to make way for a new [công trình B]. Adjacent to this area, the [công trình C] was converted into [công trình D].',
          note: 'Chia bản đồ theo trục Bắc-Nam hoặc Tây-Đông để người chấm dễ hình dung.'
        },
        {
          part: '4. Body 2 (Khu vực phía Nam / Phía Đông & Phần giữ nguyên)',
          text: 'Turning to the southern part, the [công trình E] was relocated to the east of the main road, while the [công trình F] was expanded considerably. In contrast, the [con sông / công viên] remained unchanged throughout the period.',
          note: 'Nhớ: "remained unchanged" (Chủ động, KHÔNG có was/were).'
        }
      ],
      grammar: {
        tense: 'Quá khứ đơn bị động (was/were + V3) cho 2 mốc quá khứ; Hiện tại hoàn thành bị động (has/have been + V3) cho mốc Quá khứ → Hiện tại.',
        structures: [
          'Phân biệt vị trí: IN the north of the village (bên trong làng) vs TO the north of the river (nằm ngoài, phía bắc con sông).',
          'Nhường chỗ: [A] was demolished/removed to make way for [B].',
          'Chuyển đổi: [A] was converted/transformed into [B].',
          'Giữ nguyên: [A] remained unchanged / stayed in the same location.'
        ],
        connectors: ['In the north of...', 'To the east of...', 'Adjacent to...', 'Opposite...', 'Turning to the southern area,', 'In contrast,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Sự thay đổi của thị trấn ven biển (1995–2015)',
        text: 'The two maps illustrate how a coastal town developed between 1995 and 2015.\n\nOverall, the town underwent significant modernization, with residential and leisure facilities replacing farmland and fishing areas. However, the main road running through the center remained unchanged.\n\nIn the north of the town, the farmland was demolished to make way for a golf course and tennis courts. Adjacent to the west side of the main road, the housing area was expanded considerably to accommodate more residents.\n\nTurning to the southern coastline, the fish market was removed and converted into modern apartments, while the nearby cafe was relocated to the east of the beach. In contrast, the hotel in the southeast corner stayed in its original location, though a new car park was constructed next to it.'
      }
    },
    {
      id: 'wt1-mixed',
      category: 'wt1',
      badge: 'Task 1 • Dạng 5/7',
      title: 'Mixed Charts (Biểu đồ kết hợp)',
      subtitle: '2 biểu đồ khác loại cùng xuất hiện (VD: Pie + Table, Line + Bar)',
      keywords: ['mixed', 'multiple', 'ket hop', '2 bieu do', 'correlation', 'pie table', 'line bar', 'task 1'],
      core: {
        essence: 'Gồm 2 biểu đồ bổ trợ nhau về cùng một chủ đề. Chiến thuật đơn giản nhất cho Band 6.0+: Overview tóm tắt ý chính của CẢ HAI biểu đồ (và nêu mối tương quan nếu có), Body 1 viết trọn biểu đồ 1, Body 2 viết trọn biểu đồ 2.',
        traps: [
          'Viết lan man quá dài (trên 230 từ) vì cố nhét toàn bộ số liệu của cả 2 hình.',
          'Quên đề cập 1 trong 2 biểu đồ trong đoạn Overview → bị kẹt Band 5.0 Task Achievement.',
          'Trộn lẫn số liệu của 2 hình trong cùng 1 đoạn gây rối cho người đọc.'
        ],
        checklist: [
          'Intro giới thiệu đủ cả 2 biểu đồ bằng "while" hoặc "and".',
          'Overview có 2 câu: Câu 1 cho hình 1, Câu 2 cho hình 2 (hoặc nêu correlation).',
          'Chọn lọc số liệu lớn nhất / nhỏ nhất / nổi bật nhất của mỗi hình.'
        ]
      },
      templates: [
        {
          part: '1. Introduction (Giới thiệu cả 2 hình)',
          text: 'The [biểu đồ 1] illustrates [chủ đề 1], while the [biểu đồ 2] compares [chủ đề 2].',
          note: 'Dùng "while" ghép gọn 2 biểu đồ trong 1 câu.'
        },
        {
          part: '2. Overview (Mỗi hình 1 ý chính)',
          text: 'Overall, [xu hướng/điểm lớn nhất hình 1]. In addition, [điểm lớn nhất hình 2], showing a clear correlation between [A] and [B].',
          note: 'Chỉ viết câu "correlation" nếu 2 hình thực sự có liên hệ logic.'
        },
        {
          part: '3. Body 1 (Chi tiết Biểu đồ 1)',
          text: 'Regarding the [biểu đồ 1], [mô tả số liệu nổi bật nhất và so sánh 2-3 mục chính].',
          note: 'Giữ độ dài khoảng 55–65 từ.'
        },
        {
          part: '4. Body 2 (Chi tiết Biểu đồ 2)',
          text: 'Turning to the [biểu đồ 2], [mô tả số liệu nổi bật nhất và so sánh 2-3 mục chính].',
          note: 'Giữ độ dài cân đối với Body 1.'
        }
      ],
      grammar: {
        tense: 'Kiểm tra kỹ năm của TỪNG biểu đồ (có thể hình 1 ở quá khứ, hình 2 không có năm ở hiện tại).',
        structures: [
          'The pie chart illustrates X, while the table provides data on Y.',
          'Regarding the first chart, ... / Turning to the table, ...',
          'There is a noticeable correlation between [A] and [B].'
        ],
        connectors: ['While', 'Regarding the first chart,', 'Turning to the table,', 'In addition,', 'Whereas']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Nguyên nhân ô nhiễm không khí & Chi phí xử lý',
        text: 'The pie chart illustrates the main sources of air pollution in a major city in 2020, while the table compares the annual cost of reducing each source.\n\nOverall, road transport accounted for the largest proportion of emissions, whereas agriculture contributed the least. Turning to costs, controlling industrial pollution required the highest budget.\n\nRegarding the pie chart, road transport made up 45% of total air pollution, followed by factories at 30%. Household heating represented 15%, while agriculture accounted for only 10%.\n\nTurning to the table, reducing factory emissions was the most expensive measure at 50 million dollars per year. Road transport ranked second at 35 million dollars, whereas household heating and agriculture required significantly lower budgets, at 12 million and 8 million dollars, respectively.'
      }
    },
    {
      id: 'wt1-future',
      category: 'wt1',
      badge: 'Task 1 • Dạng 6/7',
      title: 'Future Projections (Biểu đồ dự báo tương lai)',
      subtitle: 'Biểu đồ có mốc thời gian kéo dài tới 2030, 2040, 2050...',
      keywords: ['future', 'du bao', 'tuong lai', 'projected', 'expected', 'predicted', 'forecast', '2030', '2040', '2050', 'task 1'],
      core: {
        essence: 'Kết hợp mô tả dữ liệu quá khứ/hiện tại với ngôn ngữ DỰ BÁO cho các mốc tương lai. Tuyệt đối không dùng "will" quá nhiều lần vì thiếu tính học thuật — hãy dùng cụm bị động dự báo.',
        traps: [
          'Lạm dụng "will increase, will drop, will reach" lặp lại 5–6 lần trong bài.',
          'Quên đổi thì khi chuyển từ năm quá khứ (2010–2020) sang năm tương lai (2030–2050).',
          'Khẳng định chắc chắn như sự thật đã xảy ra thay vì dùng ngôn ngữ dự đoán.'
        ],
        checklist: [
          'Dùng luân phiên 4 động từ vàng: is projected to / is expected to / is predicted to / is forecast to.',
          'Tách rõ phần Quá khứ (Body 1) và phần Dự báo tương lai (Body 2), hoặc nhóm theo xu hướng có ghi rõ mốc năm.',
          'Lưu ý động từ "forecast": quá khứ và phân từ 2 đều là "forecast" (is forecast to).'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'The [line graph / bar chart] illustrates [chủ đề] from [năm đầu] to [năm hiện tại], along with projections until [năm tương lai].',
          note: 'Cụm "along with projections until..." cực kỳ tự nhiên và ăn điểm.'
        },
        {
          part: '2. Overview',
          text: 'Overall, [đối tượng A] is expected to continue its upward trend, whereas [đối tượng B] is projected to decline by [năm cuối].',
          note: 'Bao quát cả chặng quá khứ lẫn tương lai.'
        },
        {
          part: '3. Body 1 (Giai đoạn quá khứ)',
          text: 'Between [năm 1] and [năm 2], [đối tượng A] rose steadily from [số 1] to [số 2]. Meanwhile, [đối tượng B] declined from [số 3] to [số 4].',
          note: 'Chia Quá khứ đơn sạch sẽ.'
        },
        {
          part: '4. Body 2 (Giai đoạn dự báo tương lai)',
          text: 'Looking ahead to [năm tương lai], [đối tượng A] is forecast to reach [số], surpassing [đối tượng B]. Conversely, [đối tượng B] is predicted to fall further to [số] by [năm cuối].',
          note: 'Luân phiên: is projected to / is expected to / is forecast to / is predicted to.'
        }
      ],
      grammar: {
        tense: 'Quá khứ đơn cho năm đã qua + Hiện tại đơn bị động dự báo (is/are projected/expected/predicted/forecast + to V) cho năm tương lai.',
        structures: [
          'S + is/are projected to + V: Solar energy is projected to double by 2040.',
          'It is predicted that + S + will + V: It is predicted that coal use will fall to 10%.',
          'Projections indicate that + S + will + V.',
          'By + [năm tương lai], S + is expected to reach [số].'
        ],
        connectors: ['Along with projections until...', 'Looking ahead to...', 'Conversely,', 'By 2040,', 'Surpassing...']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Nguồn cung năng lượng (2010–2040)',
        text: 'The line graph illustrates the proportion of electricity generated from coal and solar power between 2010 and 2020, along with projections until 2040.\n\nOverall, coal usage is expected to follow a steady downward trend, whereas solar power is projected to grow significantly and surpass coal by 2040.\n\nBetween 2010 and 2020, coal accounted for the majority of electricity supply, although its share declined from 55% to 40%. During the same decade, solar energy started at just 5% before rising gradually to 15%.\n\nLooking ahead to 2040, coal is forecast to drop further to 18% of total generation. In contrast, solar power is predicted to expand rapidly, reaching 42% by the end of the period.'
      }
    },
    {
      id: 'wt1-table-pie',
      category: 'wt1',
      badge: 'Task 1 • Dạng 7/7',
      title: 'Tables & Multiple Pies (Bảng số liệu & Biểu đồ tròn)',
      subtitle: 'Xử lý bảng nhiều số liệu & 2-3 biểu đồ tròn không bị ngợp',
      keywords: ['table', 'pie', 'bang so lieu', 'bieu do tron', 'account for', 'make up', 'nhom so lieu', 'task 1'],
      core: {
        essence: 'Đề bảng số liệu (Table) hoặc 2–3 Pie Charts thường có rất nhiều con số (15–25 số). Kỹ năng cốt lõi là NHÓM SỐ LIỆU thông minh (lớn nhất, nhỏ nhất, thay đổi mạnh nhất) chứ không chép lại toàn bộ bảng.',
        traps: [
          'Cố gắng đưa hết 20 con số vào bài → bài dài lê thê, thiếu so sánh, không kịp giờ.',
          'Dùng sai đơn vị (nhầm % với triệu người hoặc nghìn đô la).',
          'Lặp cụm "the percentage of" liên tục.'
        ],
        checklist: [
          'Xác định ngay bảng/pie này là Static (1 năm) hay Dynamic (nhiều năm).',
          'Đa dạng cách diễn đạt %: accounted for 25% / made up a quarter / represented a fifth / stood at 25%.',
          'Nhóm các mục nhỏ lại với nhau (VD: "The remaining three categories each accounted for under 10%").'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'The [table / pie charts] compare(s) the distribution of [chủ đề] across [số] categories in [năm / các năm].',
          note: 'Kiểm tra kỹ đơn vị trong ngoặc của bảng (%, thousands, millions).'
        },
        {
          part: '2. Overview',
          text: 'Overall, [mục lớn nhất] represented the dominant share in [tất cả/hầu hết các năm], while [mục nhỏ nhất] remained minimal.',
          note: 'Tóm gọn trong 2 câu sắc nét.'
        },
        {
          part: '3. Body 1 (Các mục chiếm tỷ trọng lớn)',
          text: 'Looking at the major categories, [mục A] stood at [số]%, making up nearly half of the total. This was followed by [mục B] at [số]%.',
          note: 'Quy đổi tỷ lệ dễ nhớ: 50% = half, 33% = a third, 25% = a quarter, 20% = a fifth.'
        },
        {
          part: '4. Body 2 (Các mục nhỏ & gộp nhóm)',
          text: 'Turning to the smaller figures, [mục C] accounted for [số]%, whereas [mục D] and [mục E] made up just [số 1]% and [số 2]%, respectively.',
          note: 'Gộp các mục nhỏ vào cùng 1 câu giúp bài cực kỳ súc tích.'
        }
      ],
      grammar: {
        tense: 'Theo mốc năm trên bảng/biểu đồ tròn.',
        structures: [
          '[Category] accounted for / made up / represented [X]% of the total.',
          'Just over a quarter (26%) / Almost a third (32%) / Roughly half (49%).',
          'Followed closely by [Y] at [số]%.'
        ],
        connectors: ['Overall,', 'Looking at the major categories,', 'Followed by', 'Turning to the smaller figures,', 'Respectively']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Phân bổ thời gian sử dụng Internet của sinh viên',
        text: 'The pie chart compares the proportion of time university students spent on five online activities in 2022.\n\nOverall, social media and video streaming accounted for the majority of online usage, whereas online shopping represented the smallest share.\n\nLooking at the major categories, social media led the chart at 35%, making up slightly over a third of total screen time. This was followed by video streaming at 28%, while academic research accounted for roughly a fifth of the total, at 19%.\n\nTurning to the smaller figures, online gaming made up 12% of students’ time. Notably, online shopping was the least common activity, representing only 6% of total usage.'
      }
    },

    // ================= WRITING TASK 2 (5 TYPES) =================
    {
      id: 'wt2-opinion',
      category: 'wt2',
      badge: 'Task 2 • Dạng 1/5',
      title: 'Opinion Essay (Agree or Disagree)',
      subtitle: 'To what extent do you agree or disagree?',
      keywords: ['opinion', 'agree', 'disagree', 'task 2', 'p-e-e', 'hedging', 'cam viet tat', 'overgeneralization', 'mo bai 3 buoc'],
      core: {
        essence: 'Nêu rõ lập trường ngay từ Mở bài (Hoàn toàn đồng ý/không đồng ý, hoặc Đồng ý một phần) và giữ vững lập trường đó xuyên suốt 2 đoạn thân bài theo khung P-E-E + Result (Point → Explain → Example → Result).',
        traps: [
          'ĐỔI LẬP TRƯỜNG GIỮA CHỪNG (One-side rule): Mở bài viết "I completely agree..." nhưng Kết bài lại đổi thành "I partly agree..." → mất điểm Task Response!',
          'Nhầm Opinion với Discussion: "To what extent do you agree or disagree?" = chọn 1 phía (cả 2 Body bảo vệ phía đó); "Discuss both views and give your own opinion" = Body 1 phía A, Body 2 phía B + ý kiến.',
          'Vi phạm Văn phong học thuật (Academic Style): Viết tắt (don’t, it’s, cuz), dùng từ suồng sã (stuff, things, kids, get rid of, for sure, !), liệt kê "e.g. ... etc.", dùng "you / our" thay vì "people / families", hoặc vơ đũa cả nắm (everyone/always).'
        ],
        checklist: [
          'Mở bài 3 bước chuẩn: (1) Paraphrase đề ("Some people think that...") → (2) Nêu quan điểm ("I completely agree / strongly disagree") → (3) Nêu luôn 2 lý do ("...because [reason 1] and [reason 2]").',
          'Mỗi đoạn Body theo khung P-E-E + Result: Point (Topic sentence) → Explain (This is because...) → Example (For example/For instance — cụ thể, thực tế) → Result (As a result / Consequently).',
          'Kết bài giữ nguyên 1 lập trường + tóm tắt 2 lý do bằng từ khác, KHÔNG thêm ý mới.'
        ]
      },
      templates: [
        {
          part: '1. Introduction (Mở bài 3 bước — Kèm 2 lý do)',
          text: '[Bước 1 - Paraphrase]: Some people think that / It is often argued that [paraphrase đề bài bằng từ của mình].\n[Bước 2 - Quan điểm]: I completely agree / strongly disagree with this view\n[Bước 3 - 2 lý do]: because [lý do 1] and [lý do 2].',
          note: 'Đặt sẵn 2 lý do ngay trong Intro giúp giám khảo thấy ngay bố cục Body 1 & Body 2!'
        },
        {
          part: '2. Body 1 (Khung P-E-E + Result)',
          text: '[Point]: Firstly, [luận điểm chính 1].\n[Explain]: This is mainly because [giải thích nguyên nhân].\n[Example]: For example, [ví dụ cụ thể, thực tế].\n[Result]: Consequently, [kết quả dẫn tới].',
          note: 'Giữ mỗi đoạn Body khoảng 85–100 từ.'
        },
        {
          part: '3. Body 2 (Khung P-E-E + Result)',
          text: '[Point]: Moreover, another compelling reason is that [luận điểm chính 2].\n[Explain]: In other words, [diễn giải sâu hơn].\n[Example]: For instance, [ví dụ thực tế].\n[Result]: As a result, [tác động tích cực/tiêu cực].',
          note: 'Nếu chọn "Partly agree", Body 1 viết mặt đối lập, Body 2 viết mặt mình ủng hộ mạnh hơn.'
        },
        {
          part: '4. Conclusion (Tóm tắt + Khẳng định lại)',
          text: 'In conclusion, I strongly believe that [paraphrase lại quan điểm] because of [tóm tắt ý 1] and [tóm tắt ý 2].',
          note: 'Tuyệt đối không viết thêm luận điểm mới ở kết bài.'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn (Present Simple) cho lập luận chung; Động từ khuyết thiếu (can, may, might, should) để làm mềm câu (Hedging).',
        structures: [
          'Hedging: Many individuals tend to believe that... / This may lead to...',
          'Câu phức nguyên nhân: Because / Since + clause, clause.',
          'Mệnh đề quan hệ bổ sung: ..., which can significantly improve [X].'
        ],
        connectors: ['From my perspective,', 'Firstly,', 'This is mainly because', 'For instance,', 'Consequently,', 'Moreover,', 'In conclusion,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Chính phủ có nên đầu tư vào giao thông công cộng hơn đường bộ?',
        text: 'It is often argued that governments should allocate more funding to public transport rather than building new roads. From my perspective, I strongly agree with this view because it helps reduce congestion and protects the environment.\n\nFirstly, investing in buses and trains is a more feasible way to solve traffic congestion. This is mainly because a single bus or train can carry dozens of commuters who would otherwise drive private cars. For example, cities with reliable metro systems tend to experience smoother traffic during rush hours. Consequently, people spend less time commuting and enjoy higher productivity.\n\nMoreover, expanding public transport plays a crucial role in reducing carbon emissions. When trains and buses are affordable and convenient, many residents are willing to leave their cars at home. As a result, urban air quality improves significantly, which benefits public well-being.\n\nIn conclusion, prioritizing public transport over road construction is a sustainable strategy for modern cities.'
      }
    },
    {
      id: 'wt2-discussion',
      category: 'wt2',
      badge: 'Task 2 • Dạng 2/5',
      title: 'Discussion Essay (Discuss Both Views)',
      subtitle: 'Discuss both views and give your own opinion',
      keywords: ['discussion', 'both views', 'hai quan diem', 'task 2', 'give your opinion'],
      core: {
        essence: 'Phân tích công bằng CẢ HAI quan điểm (Body 1: Quan điểm A; Body 2: Quan điểm B) và PHẢI nêu rõ quan điểm cá nhân của bạn (đặt ở Mở bài, nhắc lại ở Body 2 và Kết bài).',
        traps: [
          'Chỉ thảo luận 2 mặt mà QUÊN nêu quan điểm cá nhân (đề có "and give your own opinion") → bị kẹt Band 5.0.',
          'Viết Body 1 quá ngắn (30 từ) và Body 2 quá dài (150 từ) → mất cân đối.',
          'Dùng "I think" ở cả 2 đoạn Body khiến giám khảo không biết bạn theo phe nào.'
        ],
        checklist: [
          'Body 1 trình bày khách quan quan điểm bạn KHÔNG chọn ("On the one hand, proponents of X argue that...").',
          'Body 2 trình bày quan điểm bạn ỦNG HỘ ("On the other hand, I believe that...").',
          'Không viết tắt, áp dụng Hedging (tend to, may, many people).'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'While some people believe that [quan điểm A], others argue that [quan điểm B]. Although both perspectives have valid points, I am more inclined to support [quan điểm bạn chọn].',
          note: 'Nêu đủ cả 2 luồng ý kiến + vị trí của bản thân.'
        },
        {
          part: '2. Body 1 (Quan điểm bạn không chọn — Khách quan)',
          text: 'On the one hand, there are several reasons why some individuals favor [quan điểm A]. Firstly, [lý do 1 + giải thích]. For instance, [ví dụ]. Therefore, they feel that [kết luận cho phe A].',
          note: 'Dùng chủ ngữ khách quan: "supporters of this view", "they argue that".'
        },
        {
          part: '3. Body 2 (Quan điểm bạn ủng hộ)',
          text: 'On the other hand, I believe that [quan điểm B] is more beneficial in the long run. The main reason is that [lý do 1 + giải thích + ví dụ]. Furthermore, [lý do 2]. Consequently, [kết quả].',
          note: 'Thể hiện rõ lập trường của mình ở đoạn này.'
        },
        {
          part: '4. Conclusion',
          text: 'In conclusion, although [quan điểm A] offers certain advantages, I firmly believe that [quan điểm B] is a better choice overall.',
          note: 'Tóm gọn cân đối bằng cấu trúc "Although..."'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn + cấu trúc tương phản (While, Although, On the one hand / On the other hand).',
        structures: [
          'While some people argue that [A], others contend that [B].',
          'Although [A] has certain merits, I believe that [B].',
          'Proponents of [X] point out that...'
        ],
        connectors: ['While...', 'On the one hand,', 'On the other hand,', 'Proponents argue that', 'Furthermore,', 'In conclusion,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Học đại học hay đi làm sớm?',
        text: 'While some people believe that high school graduates should enter university immediately, others argue that gaining work experience first is more valuable. Although both perspectives have valid points, I believe that working before higher education can be more beneficial for many students.\n\nOn the one hand, proponents of attending university right away argue that students’ study habits are still fresh. Taking a break may reduce their motivation to return to academic life. For instance, teenagers who continue straight to college often finish their degrees earlier and start their careers sooner.\n\nOn the other hand, I believe that working for a year or two helps young people develop practical skills and financial discipline. By experiencing real workplaces, they gain a clearer perspective on which major truly fits their goals. Consequently, they tend to perform better when they eventually enroll in university.\n\nIn conclusion, although direct university entry saves time, working first provides maturity and clearer career direction.'
      }
    },
    {
      id: 'wt2-outweigh',
      category: 'wt2',
      badge: 'Task 2 • Dạng 3/5',
      title: 'Advantages / Disadvantages & Outweigh',
      subtitle: 'Do the advantages outweigh the disadvantages?',
      keywords: ['advantages', 'disadvantages', 'outweigh', 'loi ich', 'bat loi', 'uu nhuoc diem', 'task 2'],
      core: {
        essence: 'Phân tích cả Mặt lợi (Advantages) và Mặt hại (Disadvantages). Nếu đề có từ "OUTWEIGH", bạn BẮT BUỘC phải chốt rõ bên nào nặng ký hơn ngay từ Mở bài, và đoạn của bên thắng thế phải thuyết phục hơn.',
        traps: [
          'Chỉ liệt kê ưu và nhược điểm mà QUÊN trả lời câu hỏi "outweigh" (bên nào lớn hơn).',
          'Đặt tên đoạn Body 2 là mặt yếu hơn nhưng lại viết dài và thuyết phục hơn mặt mình chọn.',
          'Dùng lặp từ "advantages / disadvantages" quá nhiều (hãy thay bằng benefits, merits, drawbacks, limitations).'
        ],
        checklist: [
          'Mở bài trả lời thẳng: "...the benefits significantly outweigh the drawbacks" (hoặc ngược lại).',
          'Body 1 viết về phía yếu hơn (nhượng bộ); Body 2 viết về phía thắng thế (nhấn mạnh tầm quan trọng dài hạn).',
          'Dùng từ nối nhượng bộ: "Despite these drawbacks, the advantages are far more substantial."'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'In recent years, [xu hướng đề bài] has become increasingly common. Although this trend brings certain drawbacks, I believe that its long-term advantages far outweigh the disadvantages.',
          note: 'Nếu thấy bất lợi lớn hơn, đảo ngược 2 vế.'
        },
        {
          part: '2. Body 1 (Mặt yếu hơn — Nhượng bộ)',
          text: 'Admittedly, [chủ đề] has some noticeable limitations. The main drawback is that [nhược điểm 1 + giải thích ngắn]. For example, [ví dụ]. Additionally, [nhược điểm 2 nếu cần].',
          note: 'Từ "Admittedly," cực kỳ tự nhiên để mở đoạn nhượng bộ.'
        },
        {
          part: '3. Body 2 (Mặt thắng thế — Trọng tâm)',
          text: 'Nevertheless, the benefits of [chủ đề] are far more significant. Firstly, [ưu điểm 1 + giải thích + ví dụ]. Moreover, [ưu điểm 2 + kết quả dài hạn].',
          note: 'Đây là đoạn chứng minh vì sao bên này "outweigh" bên kia.'
        },
        {
          part: '4. Conclusion',
          text: 'In conclusion, despite minor issues such as [nhược điểm], the positive impacts on [ưu điểm 1] and [ưu điểm 2] clearly outweigh the drawbacks.',
          note: 'Khẳng định lại câu trả lời cho "outweigh".'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn + Hiện tại hoàn thành cho xu hướng gần đây (has become increasingly common).',
        structures: [
          'Although [chủ đề] brings certain drawbacks, its benefits outweigh them.',
          'Despite + Noun/V-ing, S + V: Despite the risk of isolation, remote work boosts productivity.',
          'Not only does it [V1], but it also [V2].'
        ],
        connectors: ['Admittedly,', 'Nevertheless,', 'Despite + N/V-ing,', 'Moreover,', 'Far more significant', 'In conclusion,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Làm việc từ xa (Remote Work): Lợi có lớn hơn hại?',
        text: 'In recent years, working from home has become an increasingly common phenomenon. Although remote work brings certain drawbacks, I believe that its long-term advantages clearly outweigh the disadvantages.\n\nAdmittedly, working outside an office can lead to social isolation and weaker team bonding. Without daily face-to-face contact, some employees may feel disconnected from colleagues and struggle to collaborate quickly.\n\nNevertheless, the benefits of remote work are far more substantial. Firstly, it eliminates the daily commute, which saves both time and money while reducing traffic congestion. For instance, workers can use those extra hours to exercise or spend time with family, improving their overall well-being. Moreover, greater flexibility allows many professionals to work during their most focused hours, boosting productivity.\n\nIn conclusion, despite minor communication challenges, the time-saving and lifestyle benefits of remote work clearly outweigh its drawbacks.'
      }
    },
    {
      id: 'wt2-problem-solution',
      category: 'wt2',
      badge: 'Task 2 • Dạng 4/5',
      title: 'Problem & Solution (Khớp 1-1)',
      subtitle: 'What are the causes/problems and what solutions can be suggested?',
      keywords: ['problem', 'solution', 'cause', 'nguyen nhan', 'giai phap', 'khop 1-1', 'task 2'],
      core: {
        essence: 'Body 1 phân tích 2 Nguyên nhân (hoặc Vấn đề); Body 2 đề xuất 2 Giải pháp KHỚP 1-1 tương ứng với 2 vấn đề ở Body 1. Cách khớp 1-1 giúp mạch bài chặt chẽ tuyệt đối (Coherence & Cohesion Band 6.5+).',
        traps: [
          'Body 1 nói về vấn đề A và B, nhưng Body 2 lại đề xuất giải pháp cho vấn đề C (lệch pha, không khớp 1-1).',
          'Đưa giải pháp quá chung chung ("Governments should solve this problem") mà không nói RÕ ai làm gì, làm thế nào.',
          'Nhầm lẫn giữa câu hỏi "Causes" (Nguyên nhân) và "Problems" (Hệ quả/Vấn đề).'
        ],
        checklist: [
          'Đọc kỹ đề hỏi Causes (nguyên nhân) hay Problems (vấn đề) để viết đúng Body 1.',
          'Mỗi giải pháp ở Body 2 đều chỉ rõ: Chủ thể thực hiện (government / schools / individuals) + Hành động cụ thể + Kết quả.',
          'Dùng từ vựng giải pháp chuẩn: implement regulations, launch awareness campaigns, provide financial incentives.'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'Nowadays, [vấn đề đề bài] has become a serious concern in many countries. This essay will examine the primary causes of this issue and propose feasible solutions to address it.',
          note: 'Đổi "causes" thành "problems" nếu đề hỏi Problems.'
        },
        {
          part: '2. Body 1 (Vấn đề / Nguyên nhân 1 & 2)',
          text: 'There are two main factors behind this problem. Firstly, [vấn đề/nguyên nhân 1 + giải thích + ví dụ]. Secondly, [vấn đề/nguyên nhân 2 + giải thích].',
          note: 'Chọn 2 ý rõ ràng để dễ khớp giải pháp ở Body 2.'
        },
        {
          part: '3. Body 2 (Giải pháp 1 & 2 — KHỚP 1-1)',
          text: 'To tackle these issues effectively, several measures should be implemented. To address [vấn đề 1], governments could [giải pháp 1 cụ thể], which would [kết quả]. Regarding [vấn đề 2], [chủ thể 2] should [giải pháp 2 cụ thể].',
          note: 'Cụm "To address [vấn đề 1]" & "Regarding [vấn đề 2]" thể hiện rõ khớp 1-1.'
        },
        {
          part: '4. Conclusion',
          text: 'In conclusion, [vấn đề] is mainly driven by [ý 1] and [ý 2]. However, through [giải pháp 1] and [giải pháp 2], this situation can be significantly mitigated.',
          note: 'Gọn, đầy đủ cả 2 vế câu hỏi.'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn cho vấn đề + Động từ khuyết thiếu (should, could, need to) & Bị động (should be implemented) cho giải pháp.',
        structures: [
          'To address this issue, governments should implement [giải pháp].',
          'One feasible solution is to + V: One feasible solution is to provide tax incentives.',
          'If + Hiện tại đơn, S + can/will + V (Điều kiện loại 1 cho tác dụng giải pháp).'
        ],
        connectors: ['Firstly,', 'Secondly,', 'To tackle these issues,', 'To address...', 'Regarding...', 'As a result,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Lối sống ít vận động ở đô thị: Nguyên nhân & Giải pháp',
        text: 'Nowadays, a sedentary lifestyle has become a growing health concern in many modern cities. This essay will examine the main causes of this trend and propose feasible solutions to mitigate it.\n\nThere are two primary factors behind this problem. Firstly, office jobs and digital entertainment require people to sit in front of screens for long hours. Secondly, many urban areas lack safe parks or cycling lanes, which discourages residents from exercising outdoors.\n\nTo tackle these issues effectively, both employers and governments need to take action. To address long sitting hours at work, companies should encourage short movement breaks and provide standing desks or gym discounts. Regarding the lack of exercise spaces, local authorities could invest in public parks and pedestrian zones, making daily walking more accessible and enjoyable.\n\nIn conclusion, sedentary habits are largely caused by screen-based work and limited urban facilities, but workplace initiatives and better city planning can significantly improve public health.'
      }
    },
    {
      id: 'wt2-two-part',
      category: 'wt2',
      badge: 'Task 2 • Dạng 5/5',
      title: 'Two-Part / Direct Questions (Câu hỏi 2 vế)',
      subtitle: 'Đề có 2 câu hỏi trực tiếp riêng biệt (VD: Why? + Is it positive or negative?)',
      keywords: ['two-part', 'direct', 'hai cau hoi', 'positive or negative', 'why', 'task 2'],
      core: {
        essence: 'Đề bài đưa ra 2 câu hỏi trực tiếp (VD: "Why is this happening?" và "Is this a positive or negative development?"). Bố cục cực kỳ rõ ràng: Body 1 trả lời trọn vẹn Câu hỏi 1, Body 2 trả lời trọn vẹn Câu hỏi 2.',
        traps: [
          'Trả lời rất kỹ câu hỏi 1 nhưng chỉ viết qua loa 2 dòng cho câu hỏi 2 → mất điểm Task Response.',
          'Không nêu câu trả lời trực tiếp cho cả 2 câu hỏi ngay ở đoạn Mở bài.',
          'Nhầm sang dạng Discussion rồi tự bịa ra "some people think A, others think B".'
        ],
        checklist: [
          'Mở bài trả lời sơ lược CẢ 2 câu hỏi (đặc biệt nếu câu 2 hỏi Positive/Negative thì chốt luôn ngay ở Intro).',
          'Body 1 = 100% Câu hỏi 1 (có Topic Sentence rõ ràng).',
          'Body 2 = 100% Câu hỏi 2 (cân đối độ dài với Body 1).'
        ]
      },
      templates: [
        {
          part: '1. Introduction',
          text: 'It is evident that [paraphrase hiện tượng]. This trend is driven by [tóm tắt câu trả lời 1], and I believe it is largely a [positive / negative] development.',
          note: 'Trả lời thẳng cả 2 câu hỏi ngay trong Intro.'
        },
        {
          part: '2. Body 1 (Trả lời Câu hỏi 1)',
          text: 'There are several reasons why [nhắc lại câu hỏi 1]. Chief among these is [lý do 1 + giải thích + ví dụ]. In addition, [lý do 2 + giải thích].',
          note: 'Tập trung 100% vào câu hỏi 1.'
        },
        {
          part: '3. Body 2 (Trả lời Câu hỏi 2)',
          text: 'From my perspective, this shift brings mostly [positive / negative] outcomes. Firstly, [luận điểm 1 + giải thích + ví dụ]. Furthermore, [luận điểm 2 + kết quả].',
          note: 'Nếu câu hỏi 2 hỏi điều khác (VD: "How does it affect families?"), điều chỉnh Topic Sentence khớp đúng câu hỏi.'
        },
        {
          part: '4. Conclusion',
          text: 'In conclusion, [hiện tượng] mainly stems from [ý Body 1], and overall it represents a [positive / negative] trend because [ý Body 2].',
          note: 'Đảm bảo tóm tắt đủ cả 2 vế.'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn / Hiện tại hoàn thành.',
        structures: [
          'This trend stems from / is driven by [nguyên nhân].',
          'Chief among these is [lý do chính].',
          'Overall, it represents a positive/negative development because...'
        ],
        connectors: ['It is evident that', 'Chief among these is', 'In addition,', 'From my perspective,', 'Furthermore,', 'In conclusion,']
      },
      sample: {
        title: 'Bài mẫu Band 6.5 — Vì sao ngày càng nhiều người mua sắm online? Tích cực hay tiêu cực?',
        text: 'It is evident that online shopping has become the preferred method for many consumers worldwide. This trend is mainly driven by convenience and wider product choices, and I believe it is largely a positive development.\n\nThere are two primary reasons why people choose to shop online. Chief among these is time-saving convenience, as shoppers can order groceries or clothing from home at any hour without dealing with traffic. In addition, e-commerce platforms allow customers to compare prices and read reviews easily, helping them find more affordable options.\n\nFrom my perspective, this shift brings mostly positive outcomes for society. Firstly, it creates new opportunities for small local businesses to reach nationwide customers without paying high shop rent. Furthermore, busy families can spend less time running errands and more time on work or leisure.\n\nIn conclusion, online shopping stems from convenience and variety, and overall it represents a positive trend for modern life.'
      }
    },
    {
      id: 'wt2-paragraph-style',
      category: 'wt2',
      badge: 'Task 2 • Nền tảng',
      title: 'Cấu trúc 1 đoạn chuẩn & Văn phong học thuật',
      subtitle: 'Ý chính – Giải thích – Chốt đoạn + 5 quy tắc & 3 nhóm từ nối',
      keywords: ['paragraph', 'ts', 'ss', 'cs', 'topic sentence', 'academic style', 'formal', 'contractions', 'cohesive devices', 'coordinators', 'subordinators', 'etc', 'kids', 'stuff', 'task 2'],
      core: {
        essence: 'Nền tảng bắt buộc trước khi viết mọi bài Task 2: (1) Mỗi đoạn chỉ nói MỘT ý chính theo khung TS (Topic Sentence) → SS (Supporting Sentences) → CS (Concluding Sentence paraphrase lại TS); (2) Tuân thủ 5 quy tắc Academic Style; (3) Dùng đúng dấu câu cho 3 nhóm từ nối (SC, Coordinators, Subordinators).',
        traps: [
          'Topic Sentence quá hẹp (chỉ nói 1 chi tiết nhỏ) hoặc quá rộng (không khớp các câu hỗ trợ bên dưới).',
          '5 LỖI ACADEMIC STYLE HAY MẤT ĐIỂM: (1) Viết tắt (it’s, don’t, cuz); (2) Từ suồng sã (stuff, things, kids, get rid of, for sure, dấu chấm than !); (3) Liệt kê "e.g. ... etc." → phải viết "for example, A or B"; (4) Dùng "you / our" → đổi sang "people / families / the government"; (5) Lặp từ liên tục thay vì dùng "it/this/they", từ đồng nghĩa & mệnh đề ", which".',
          'Nhầm dấu câu từ nối: "However" là Sentence Connector (cần dấu chấm hoặc chấm phẩy `; however,`), KHÔNG nối 2 câu bằng mỗi dấu phẩy!'
        ],
        checklist: [
          'Mọi câu trong đoạn đều phải phục vụ Topic Sentence — câu nào lạc đề thì xóa ngay.',
          'Concluding Sentence (CS) diễn đạt lại ý chính của TS bằng từ khác (VD: "several distinct advantages" → "convenience, cost-effectiveness, and accessibility").',
          'Phân biệt rõ: Sau because / since / as / although / as long as = MỆNH ĐỀ (S + V); Sau despite / in spite of / due to / owing to = CỤM DANH TỪ (Noun Phrase).'
        ]
      },
      templates: [
        {
          part: '1. Khung nâng cấp Topic Sentence (Band 5.5 → 6.5)',
          text: '• Advantages: There are a number of compelling advantages to [X] that are worth considering.\n• Disadvantages: Despite its benefits, [X] presents a number of significant drawbacks.\n• Both sides: While [X] offers clear benefits, it also comes with notable drawbacks.\n• Cause-Effect: [X] leads to a range of consequences, both direct and indirect.',
          note: 'Dùng thay cho câu đơn giản "There are several advantages to X."'
        },
        {
          part: '2. 5 Quy tắc Academic Style (Sửa nhanh trước khi nộp bài)',
          text: '1. No contractions: it’s → it is | don’t → do not | cuz → because\n2. No informal words: kids → children | get rid of → eliminate/prevent | for sure → certainly | bỏ dấu "!"\n3. No lists with etc.: e.g. A, B, etc. → for example, A or B\n4. General subjects: you / our → people / residents / families / governments\n5. No repetition: problem → issue | apartments → these buildings, which...',
          note: 'Dành 2 phút cuối giờ soát đúng 5 gạch đầu dòng này là tránh sạch lỗi văn phong!'
        },
        {
          part: '3. Bảng 3 Nhóm Từ nối chuẩn ngữ pháp (Cohesive Devices)',
          text: '• Sentence Connectors (SC — đứng đầu câu mới hoặc sau dấu ";"): However, / Therefore, / Consequently, / Furthermore, / Moreover, / Besides, / Otherwise,\n• Coordinators (C — nối 2 mệnh đề độc lập, có dấu "," phía trước): , and / , but / , yet / , or / , so\n• Subordinators (S — tạo câu phức): Although / Whereas / While / Because / Since / As / If / Unless / As long as + [S + V]',
          note: 'Giới từ + Cụm danh từ: Despite / In spite of / Due to / Owing to / Such as + [Noun Phrase].'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn cho sự thật/ưu nhược điểm chung; Hiện tại tiếp diễn cho xu hướng đang diễn ra (currently, these days, increasingly).',
        structures: [
          'Sentence Connector: [Clause 1]; however, [Clause 2].',
          'Coordinator: [Clause 1], but [Clause 2].',
          'Subordinator: Although [Clause 1], [Clause 2].',
          'Noun-phrase connector: Due to / Despite + [Noun Phrase], [Clause].'
        ],
        connectors: ['To begin with,', 'Furthermore,', 'However,', 'Although', 'Due to + N', 'Despite + N', 'In summary,']
      },
      sample: {
        title: 'Đoạn văn mẫu chuẩn TS–SS–CS (Band 6.5 — Online Education)',
        text: 'There are several distinct advantages to online education for modern students. Firstly, it offers great flexibility, allowing learners to study at their own pace and schedule. Furthermore, online courses are often more affordable than conventional schooling because they eliminate commuting costs. Digital platforms also provide access to a wide range of resources from top universities worldwide that might otherwise be unavailable. In summary, due to its convenience, cost-effective nature, and accessibility, online learning has become an excellent alternative to traditional classrooms.'
      }
    },

    // ================= READING ACADEMIC (6 GROUPS / 14 TYPES) =================
    {
      id: 'read-tfng-ynng',
      category: 'reading',
      badge: 'Reading • Theo thứ tự (Nhóm 1/6)',
      title: 'TFNG & YNNG (Fact vs View / NO vs NOT GIVEN)',
      subtitle: 'True/False/Not Given & Yes/No/Not Given',
      keywords: ['tfng', 'ynng', 'true', 'false', 'not given', 'yes', 'no', 'reading', 'fact', 'view', 'claim', 'theo thu tu'],
      core: {
        essence: 'Cả 2 dạng đều chạy THEO THỨ TỰ trong bài đọc. Điểm khác biệt cốt lõi: TFNG kiểm tra SỰ THẬT (Facts — số liệu, ngày tháng, tên, chuyện đã xảy ra), còn YNNG kiểm tra QUAN ĐIỂM (View = ý kiến cá nhân, VD: "Sadly, many people do not care") và NHẬN ĐỊNH (Claim = tác giả trình bày như sự thật nhưng thực chất là đánh giá chủ quan, VD: "The biggest problem is...").',
        traps: [
          'NHẦM FALSE/NO VỚI NOT GIVEN: FALSE/NO = bài đọc nói TRÁI NGƯỢC trực tiếp (contradicts). NOT GIVEN = KHÔNG thể biết tác giả nghĩ gì hoặc thiếu dữ kiện so sánh.',
          'Bẫy so sánh: Câu hỏi nói "A is more popular than B", bài đọc nói cả A và B đều phổ biến nhưng KHÔNG so sánh hơn kém → NOT GIVEN!',
          'Bẫy từ tuyệt đối (Qualifiers): only, all, always, never, solely, first. Bài đọc nói "many zoos" mà câu hỏi viết "All zoos" → NO / FALSE.',
          'Ghi nhầm phiếu đáp án: Viết TRUE/FALSE vào câu hỏi YNNG (hoặc ngược lại) → mất trọn điểm câu đó!'
        ],
        checklist: [
          'Kiểm tra yêu cầu đề trước: Xem kỹ đề bắt ghi YES/NO hay TRUE/FALSE để không mất điểm oan.',
          'Đọc câu TRƯỚC và câu SAU từ khóa: Scan tìm vị trí đồng nghĩa rồi đọc đủ ngữ cảnh trước khi chốt.',
          'Soi từ chỉ quan điểm (View/Claim): argue, claim, suggest, believe, sadly, the most..., should...'
        ]
      },
      templates: [
        {
          part: 'Công thức phân biệt FALSE/NO vs NOT GIVEN',
          text: '• TRUE / YES: Thông tin trong bài = Paraphrase của câu hỏi (khớp 100% ý).\n• FALSE / NO: Thông tin trong bài MÂU THUẪN trực tiếp với câu hỏi (A ≠ B).\n• NOT GIVEN: Thiếu dữ kiện kết nối (đặc biệt hay rơi vào phép so sánh, nguyên nhân, hoặc chi tiết không được đề cập).',
          note: 'Nếu tìm mãi không thấy ở đúng đoạn giữa câu trên và câu dưới → khả năng rất cao là NOT GIVEN.'
        },
        {
          part: 'Bảng từ Qualifiers hay gài bẫy',
          text: '• Câu hỏi: only / all / never / always / must\n• Bài đọc: some / many / occasionally / tend to / may\n→ Mâu thuẫn về mức độ = FALSE / NO.',
          note: 'Luôn khoanh tròn các từ chỉ số lượng & tần suất.'
        }
      ],
      grammar: {
        tense: 'Chú ý thì câu hỏi (đã xảy ra vs đang dự định vs từng xảy ra trong quá khứ) — sai thì cũng có thể thành FALSE.',
        structures: [
          'Nhận diện quan điểm tác giả trong YNNG: "It is clear that...", "Unfortunately...", "fail to...", "remarkably..."',
          'Động từ phủ định ẩn: "rarely", "seldom", "little evidence", "hardly" = nghĩa phủ định.'
        ],
        connectors: ['However', 'Yet', 'Despite', 'In fact', 'Rather than', 'Only']
      },
      sample: {
        title: 'Ví dụ minh họa — Phân biệt NO và NOT GIVEN',
        text: 'Passage: "Although early electric cars were quieter than petrol models, their high battery cost limited sales mainly to wealthy buyers in large cities." Statement 1: "Early electric cars were affordable for most city residents." -> FALSE (contradicts "high battery cost limited sales mainly to wealthy buyers"). Statement 2: "Early electric cars were more reliable than petrol cars." -> NOT GIVEN (the passage compares noise, not reliability).'
      }
    },
    {
      id: 'read-mcq',
      category: 'reading',
      badge: 'Reading • Theo thứ tự (Nhóm 2/6)',
      title: 'Multiple Choice Questions (MCQ — 4 Bẫy nhiễu)',
      subtitle: 'Chọn 1 đáp án đúng (A/B/C/D) hoặc chọn 2 trong 5 ý',
      keywords: ['mcq', 'multiple choice', 'trac nghiem', '4 bay', 'distractors', 'reading', 'theo thu tu'],
      core: {
        essence: 'Các câu hỏi chạy THEO THỨ TỰ bài đọc. Giám khảo thiết kế 3 đáp án sai bằng 4 kiểu bẫy nhiễu (distractors) kinh điển. Cách làm chuẩn: Đọc câu hỏi → Tìm đúng đoạn → Tự trả lời trong đầu → Loại trừ 3 đáp án bẫy.',
        traps: [
          'Bẫy 1 — Word-matching (Bẫy trùng từ): Đáp án chép nguyên xi từ vựng trong bài nhưng bị đảo nghĩa bởi từ phủ định ẩn (rarely, barely, unless, only when).',
          'Bẫy 2 — Extreme/Overgeneralization: Dùng "all, only, completely, never" trong khi bài chỉ nói một phần.',
          'Bẫy 3 — True but Irrelevant: Thông tin CÓ trong bài nhưng KHÔNG trả lời đúng câu hỏi đang hỏi.',
          'Bẫy 4 — Sequence Trap (Bẫy trình tự nhân-quả): Đề hỏi NGUYÊN NHÂN ban đầu (initial cause), nhưng đáp án nhiễu lại nêu HỆ QUẢ xảy ra sau đó (effect)!'
        ],
        checklist: [
          'Quy tắc "Đọc bao nhiêu câu?": Nếu 4 đáp án chỉ khác nhau bởi 1 tính từ / con số → chỉ cần đọc 1 CÂU; Nếu khác nhau về ý nghĩa → phải đọc NHIỀU CÂU hoặc cả đoạn.',
          'Đọc kỹ câu dẫn (stem) trước, tìm đúng vị trí bằng từ khóa mắt dễ bắt (số, năm, tên riêng, chữ in nghiêng).',
          'Loại trừ (Process of Elimination): chứng minh rõ 3 đáp án kia SAI (False/Not Given) thay vì chọn bừa câu "nghe có vẻ đúng".'
        ]
      },
      templates: [
        {
          part: 'Quy trình 4 bước giải MCQ tốc độ cao',
          text: '1. Đọc câu hỏi (stem) + gạch từ khóa định vị.\n2. Scan tìm đúng 2-3 câu chứa từ khóa trong bài.\n3. Đọc hiểu kỹ 2-3 câu đó và tự tóm tắt câu trả lời.\n4. So với A/B/C/D → gạch bỏ 3 bẫy nhiễu → chọn bản Paraphrase chuẩn.',
          note: 'Đừng đọc A-B-C-D trước khi tìm thấy vị trí trong bài.'
        }
      ],
      grammar: {
        tense: 'Chú ý động từ khuyết thiếu & mệnh đề mục đích (in order to, aimed to, resulted in).',
        structures: [
          'Phân biệt Nguyên nhân (caused by / due to) vs Kết quả (led to / resulted in).',
          'Nhận diện mục đích tác giả: "criticize", "highlight", "compare", "question".'
        ],
        connectors: ['However', 'In contrast', 'As a result', 'Rather than', 'Primarily']
      },
      sample: {
        title: 'Ví dụ nhận diện Bẫy trùng từ (Word-matching)',
        text: 'Passage: "Many visitors expected the museum renovation to focus on modern art, yet the curators spent most of the budget restoring ancient wooden boats." Question: What was the main focus of the renovation? Distractor A: "expanding the modern art collection" (Word-matching trap). Correct Answer C: "repairing historical vessels" (paraphrased from "restoring ancient wooden boats").'
      }
    },
    {
      id: 'read-completion',
      category: 'reading',
      badge: 'Reading • Theo thứ tự (Nhóm 3/6)',
      title: 'Completion Tasks (Điền từ & Giới hạn từ)',
      subtitle: 'Note, Table, Summary, Sentence, Flow-chart & Diagram Labelling',
      keywords: ['completion', 'summary', 'note', 'table', 'sentence', 'diagram', 'flow-chart', 'dien tu', 'gioi han tu', 'one word', 'reading'],
      core: {
        essence: 'Đây là nhóm dễ gỡ điểm nhất trong Reading! Phần lớn chạy THEO THỨ TỰ (trừ một số Summary/Diagram gom ý từ 1–2 đoạn). Bí quyết: Đoán TỪ LOẠI trước khi tìm và tuân thủ tuyệt đối GIỚI HẠN TỪ.',
        traps: [
          'VI PHẠM GIỚI HẠN TỪ: Đề ghi "ONE WORD ONLY" mà điền 2 từ → 0 điểm ngay lập tức.',
          'Chép thừa từ đã được paraphrase sẵn bên ngoài chỗ trống (VD: trước chỗ trống đã có "a" hoặc "in").',
          'Sai chính tả hoặc thiếu "-s" số nhiều khi copy từ bài đọc xuống.',
          'Riêng Summary Completion có hộp từ cho sẵn (Word List): từ trong hộp là TỪ ĐỒNG NGHĨA, không phải từ nguyên gốc trong bài.'
        ],
        checklist: [
          'Khoanh tròn giới hạn từ ngay lập tức: ONE WORD ONLY / NO MORE THAN TWO WORDS AND/OR A NUMBER.',
          'Xác định từ loại cần điền vào chỗ trống (Danh từ số ít/nhiều, Tính từ, Động từ hay Số?).',
          'Từ gạch nối (VD: well-known) tính là 1 từ; số (VD: 1995) tính là 1 số.'
        ]
      },
      templates: [
        {
          part: 'Quy trình 3 bước điền từ chính xác 100%',
          text: '1. Đọc giới hạn từ (VD: ONE WORD ONLY).\n2. Phân tích ngữ pháp quanh chỗ trống:\n   • a/an + [Danh từ số ít]\n   • the + [Danh từ]\n   • be + [Tính từ / V3]\n   • to + [Động từ nguyên mẫu]\n3. Scan từ khóa lân cận → copy nguyên gốc từ trong bài → đọc lại câu kiểm tra ngữ pháp.',
          note: 'Không bao giờ tự đổi dạng từ khi đề yêu cầu lấy từ trực tiếp trong bài.'
        }
      ],
      grammar: {
        tense: 'Khớp chính xác cấu trúc ngữ pháp của câu chứa chỗ trống (số ít/nhiều, chia thì, giới từ đi kèm).',
        structures: [
          'Cấu trúc song song: "A, B and [C]" → C phải cùng từ loại với A và B.',
          'Giới từ báo hiệu: "made of + [vật liệu]", "discovered by + [tên người]", "used for + [V-ing/N]".'
        ],
        connectors: ['Such as', 'Including', 'Known as', 'Referred to as', 'Consists of']
      },
      sample: {
        title: 'Ví dụ phân tích chỗ trống (ONE WORD ONLY)',
        text: 'Passage: "During winter, Arctic foxes grow a thick white coat that provides insulation against freezing winds." Question: "In winter, the fox’s fur offers _______ from cold winds." -> Before gap: verb "offers" needs a NOUN. Paraphrase: "provides" = "offers", "freezing" = "cold". Exact word from passage: "insulation".'
      }
    },
    {
      id: 'read-headings',
      category: 'reading',
      badge: 'Reading • KHÔNG theo thứ tự (Nhóm 4/6)',
      title: 'Matching Headings (Luật Whole Aim)',
      subtitle: 'Chọn tiêu đề đại diện cho ý chính của cả đoạn văn',
      keywords: ['headings', 'matching headings', 'tieu de', 'whole aim', 'khong theo thu tu', 'reading'],
      core: {
        essence: 'Dạng KHÔNG theo thứ tự. Tiêu đề đúng phải bao quát MỤC ĐÍCH CHÍNH CỦA CẢ ĐOẠN (Whole Aim), tuyệt đối không phải một chi tiết nhỏ hay một ví dụ lướt qua trong 1 câu.',
        traps: [
          'Bẫy từ khóa lặp (Keyword Trap): Một từ trong Heading xuất hiện y hệt trong 1 câu ví dụ của đoạn, nhưng đó KHÔNG phải ý chính của cả đoạn.',
          'Chỉ đọc câu đầu tiên rồi chốt luôn: Nhiều đoạn có câu 1 là dẫn nhập, đến câu 2 hoặc câu sau "However / But" mới lộ ý chính thật sự!',
          'Mất quá nhiều thời gian đọc hết cả danh sách 10 Headings trước khi đọc đoạn.'
        ],
        checklist: [
          'Đọc ĐOẠN VĂN NGẮN NHẤT trước để làm ấm và loại bớt Heading.',
          'Đọc 2 câu đầu + câu cuối + quét các từ chuyển hướng (However, Yet, In fact, Therefore) để tóm ý chính của đoạn bằng 5–7 từ tiếng Việt/Anh.',
          'So bản tóm tắt của mình với danh sách Headings → chọn câu bao quát nhất (Whole Aim).'
        ]
      },
      templates: [
        {
          part: 'Công thức đọc đoạn theo Luật Whole Aim',
          text: '1. Đọc đoạn (ưu tiên đoạn ngắn trước): Câu 1-2 + từ chuyển hướng (However/But) + Câu cuối.\n2. Tự hỏi: "Cả đoạn này tác giả viết ra để làm gì?" (So sánh? Giải thích nguyên nhân? Nêu nhược điểm? Kể lịch sử?).\n3. Đối chiếu danh sách Headings → Gạch chéo Heading đã dùng xong.',
          note: 'Nên làm Matching Headings CÙNG LÚC hoặc SAU các dạng câu hỏi chi tiết để đã nắm sẵn nội dung bài.'
        }
      ],
      grammar: {
        tense: 'Chú ý danh từ bao quát (Abstract Nouns) thường mở đầu Heading.',
        structures: [
          'Nhóm từ Heading phổ biến: A comparison of... / The origin of... / Reasons for... / Unexpected consequences of... / A solution to... / Contrasting views on...',
          'Nếu đoạn có 2–3 ví dụ cùng minh họa 1 điều → tìm danh từ số nhiều (factors, benefits, methods, challenges).'
        ],
        connectors: ['However', 'In contrast', 'Consequently', 'For example (bỏ qua khi tìm ý chính)', 'Overall']
      },
      sample: {
        title: 'Ví dụ Luật Whole Aim vs Bẫy từ khóa',
        text: 'Paragraph B: "Early maps were drawn on clay tablets in ancient Babylon. Centuries later, Greek scholars introduced latitude lines, and by the 16th century, European sailors relied on printed sea charts." Trap Heading: "How clay tablets were made" (only 1 detail). Correct Heading: "The historical evolution of map-making" (covers the whole aim of the paragraph).'
      }
    },
    {
      id: 'read-features-info',
      category: 'reading',
      badge: 'Reading • KHÔNG theo thứ tự (Nhóm 5/6)',
      title: 'Matching Features & Matching Information',
      subtitle: 'Nối tên nhà nghiên cứu/năm/nhóm & Tìm đoạn chứa thông tin',
      keywords: ['matching features', 'matching information', 'which paragraph', 'scan ten rieng', 'nha nghien cuu', 'khong theo thu tu', 'reading'],
      core: {
        essence: 'Cả 2 dạng đều KHÔNG theo thứ tự. Với Matching Features (nối tên người/tổ chức/giai đoạn), chiến thuật vàng là SCAN TÊN RIÊNG trong bài trước. Với Matching Information (Which paragraph contains...), hãy làm SAU CÙNG khi đã đọc các dạng câu hỏi khác.',
        traps: [
          'Một tên người (A, B, C) có thể xuất hiện ở 2–3 đoạn khác nhau — nếu chỉ đọc lần xuất hiện đầu tiên sẽ bỏ sót đáp án ở lần xuất hiện thứ 2!',
          'Không để ý dòng "NB: You may use any letter more than once" (có nghĩa là CHẮC CHẮN có ít nhất 1 chữ cái dùng 2 lần).',
          'Làm Matching Information đầu tiên → phải đọc đi đọc lại cả bài, cực kỳ tốn thời gian.'
        ],
        checklist: [
          'Matching Features: Khoanh tròn TẤT CẢ vị trí xuất hiện của các tên riêng trong bài trước khi nối.',
          'Matching Information: Gạch chân danh từ báo hiệu (a mention of, a comparison, a reason why, an example of).',
          'Luôn làm Matching Information CUỐI CÙNG trong passage đó.'
        ]
      },
      templates: [
        {
          part: 'Chiến thuật Matching Features (Scan Tên Riêng)',
          text: '1. Khoanh tròn toàn bộ tên người / tổ chức / mốc năm trong bài đọc.\n2. Bắt đầu từ cái tên chỉ xuất hiện ĐÚNG 1 LẦN (dễ khớp nhất).\n3. Đọc kỹ lời nói / phát hiện của người đó (trong ngoặc kép hoặc sau argues/found/believes) → nối với câu hỏi.',
          note: 'Tên riêng không bao giờ bị paraphrase — đây là mỏ neo tốc độ cực nhanh.'
        }
      ],
      grammar: {
        tense: 'Chú ý động từ tường thuật quan điểm: claimed, doubted, demonstrated, warned, proposed.',
        structures: [
          'Nhận diện đại từ thay thế cho tên riêng ở câu sau: "Dr. Chen argued... She also noted that..."',
          'Phân biệt ai nói câu nào khi 2 nhà nghiên cứu đứng trong cùng 1 đoạn.'
        ],
        connectors: ['According to', 'In contrast to', 'Agreed that', 'Questioned whether']
      },
      sample: {
        title: 'Ví dụ Scan tên riêng & Paraphrase động từ tường thuật',
        text: 'Passage: "Professor Adams doubted whether vertical farms could replace traditional wheat fields due to high electricity bills." Question: "Who expressed skepticism about the energy costs of indoor agriculture?" -> Scan "Adams", match "doubted" = "expressed skepticism", "vertical farms" = "indoor agriculture", "electricity bills" = "energy costs".'
      }
    },
    {
      id: 'read-endings',
      category: 'reading',
      badge: 'Reading • Theo thứ tự (Nhóm 6/6)',
      title: 'Matching Sentence Endings & Short Answer',
      subtitle: 'Nối nửa câu sau (Lọc ngữ pháp) & Trả lời ngắn',
      keywords: ['sentence endings', 'matching endings', 'loc ngu phap', 'short answer', 'reading'],
      core: {
        essence: 'Matching Sentence Endings chạy THEO THỨ TỰ câu đầu (stems) trong bài. Bí quyết tiết kiệm 50% thời gian: LỌC NGỮ PHÁP (thì, số ít/nhiều, giới từ, từ loại) để loại ngay 2–3 vế sau vô lý trước khi đối chiếu nghĩa với bài đọc.',
        traps: [
          'Chỉ ghép cho "nghe có vẻ hợp lý" theo kiến thức cá nhân mà KHÔNG kiểm tra lại trong bài đọc.',
          'Chọn nhầm vế sau đúng ngữ pháp nhưng sai nghĩa (bẫy từ trùng lắp).',
          'Short Answer: Viết thừa giới hạn từ (NO MORE THAN THREE WORDS).'
        ],
        checklist: [
          'Đọc nửa đầu câu hỏi → dự đoán cấu trúc ngữ pháp của nửa sau (cần V nguyên mẫu, V-ing, hay mệnh đề?).',
          'Scan tìm thông tin của nửa đầu trong bài đọc → đọc hiểu ý → chọn nửa sau vừa ĐÚNG NGỮ PHÁP vừa KHỚP NGHĨA.',
          'Nhớ có nhiều vế sau dư thừa (VD: 4 câu hỏi nhưng có 7 lựa chọn A–G).'
        ]
      },
      templates: [
        {
          part: 'Quy trình 2 màng lọc cho Sentence Endings',
          text: '• Màng lọc 1 (Ngữ pháp): Nửa đầu kết thúc bằng "to" → nửa sau phải là V nguyên mẫu / Danh từ. Nửa đầu chủ ngữ số ít → động từ nửa sau chia số ít.\n• Màng lọc 2 (Nghĩa trong bài): Quay lại bài đọc xác nhận chính xác ý tác giả, không đoán mò.',
          note: 'Ghép 2 nửa xong hãy đọc thành 1 câu hoàn chỉnh xem có mượt ngữ pháp không.'
        }
      ],
      grammar: {
        tense: 'Hòa hợp chủ - vị (S-V agreement) và cấu trúc động từ đi kèm giới từ.',
        structures: [
          '...led to + [Noun / V-ing]',
          '...enabled researchers + [to V]',
          '...is likely + [to V]',
          '...was primarily caused by + [Noun]'
        ],
        connectors: ['Because of', 'Resulted in', 'In order to', 'Rather than']
      },
      sample: {
        title: 'Ví dụ Lọc Ngữ Pháp trước khi chốt nghĩa',
        text: 'Stem: "The new coastal barrier was designed..." Options: A) "because rising tides damaged houses" / B) "to protect low-lying farmland from salt water" / C) "built in less than six months". Grammar filter immediately favors B ("was designed to + V"). Checking the passage confirms it stops seawater reaching crops -> Answer: B.'
      }
    },

    // ================= LISTENING (PART 1 - 4) =================
    {
      id: 'list-part1',
      category: 'listening',
      badge: 'Listening • Part 1',
      title: 'Part 1: Hội thoại đời sống & Bẫy tự sửa',
      subtitle: 'Điền form (Tên, SĐT, Ngày tháng, Giá tiền, Địa chỉ)',
      keywords: ['part 1', 'listening', 'self-correction', 'tu sua', 'distractor', 'spelling', 'nghe'],
      core: {
        essence: 'Hội thoại 2 người trong tình huống hằng ngày (đặt phòng, đăng ký CLB, hỏi thông tin). Mục tiêu Band 6.0+ là phải ăn trọn 8–10/10 câu ở Part 1 bằng cách né sạch Bẫy Tự Sửa (Self-correction).',
        traps: [
          'Bẫy tự sửa (Correction Trap): Người nói đọc thông tin A rồi lập tức sửa lại thành B ("No, sorry...", "Actually...", "I mean...", "Wait, let me check..."). Đáp án đúng LUÔN là thông tin được sửa SAU CÙNG!',
          'Bẫy số tầng Anh-Anh (IELTS dùng British English): Ground floor = tầng trệt (sát mặt đường), First floor = tầng 1 trên trệt, Fourth floor = tầng 4 trên trệt (khác tiếng Mỹ!).',
          'Bẫy "Or" & The List Trap: Nếu người nói không chắc ("blue or green") → PHẢI ghi cả 2 ("blue or green"). Nếu đề đã cho sẵn 1 mục trong danh sách 3 mục → bỏ mục đã cho, ghi 2 mục còn lại.',
          'Nhầm âm & số: 13–19 (thir-TEEN) vs 30–90 (THIR-ty); chữ cái dễ nhầm B/P, D/T, M/N, S/F; số điện thoại đọc số "0" là "oh" và lặp 2 số là "double" (VD: 07988 → oh-seven-nine-double-eight); thiếu "-s" số nhiều (customs ≠ custom).'
        ],
        checklist: [
          'Tận dụng 30 giây chuẩn bị để đoán trước ô trống là: Tên riêng / Số / Ngày / Giá tiền / Danh từ.',
          'Nghe xong đáp án đầu tiên VẪN giữ bút sẵn sàng 3 giây phòng trường hợp người nói tự sửa!',
          'Viết hoa toàn bộ đáp án trên phiếu giấy (hoặc kiểm tra chính tả kỹ trên máy).'
        ]
      },
      templates: [
        {
          part: '5 cụm tín hiệu báo Bẫy Tự Sửa',
          text: '1. "Oh, sorry, I meant..." (Ồ xin lỗi, ý tôi là...)\n2. "Actually, we changed it to..." (Thật ra chúng tôi đã đổi thành...)\n3. "Wait a second, that is the old..." (Khoan đã, đó là cái cũ...)\n4. "No, not [A], it is [B]."\n5. "Used to be [A], but now [B]."',
          note: 'Cứ nghe thấy các cụm này là gạch ngay đáp án vừa ghi và chép thông tin mới!'
        }
      ],
      grammar: {
        tense: 'Phân biệt thông tin quá khứ (used to / was) với thông tin hiện tại/mới đặt (now / will be).',
        structures: [
          'Đơn vị tiền & đo lường: Nếu đề đã in sẵn ký hiệu "$" hoặc "km", KHÔNG cần viết lại.',
          'Ngày tháng chấp nhận cả "14 July", "July 14", "14th July".'
        ],
        connectors: ['Actually,', 'Oh, sorry,', 'Wait,', 'Instead,', 'No longer']
      },
      sample: {
        title: 'Đoạn hội thoại mẫu Part 1 — Bẫy tự sửa (Nghe 1.0x / 0.85x)',
        text: 'Receptionist: Good morning, Riverview Sports Club. How can I help you? Caller: Hi, I would like to book a tennis court for Saturday morning, around nine thirty. Receptionist: Let me check. Oh, sorry, nine thirty is fully booked. We have a slot at ten fifteen instead. Caller: Ten fifteen works great. How much is the fee? Receptionist: It used to be twelve dollars per hour, but from this month it is fifteen dollars. Caller: Alright, my surname is Clarke, that is C-L-A-R-K-E.',
        dialogue: [
          { role: 'female', speaker: 'Receptionist', line: 'Good morning, Riverview Sports Club. How can I help you?' },
          { role: 'male', speaker: 'Caller', line: 'Hi, I would like to book a tennis court for Saturday morning, around nine thirty.' },
          { role: 'female', speaker: 'Receptionist', line: 'Let me check. Oh, sorry, nine thirty is fully booked. We have a slot at ten fifteen instead.' },
          { role: 'male', speaker: 'Caller', line: 'Ten fifteen works great. How much is the fee?' },
          { role: 'female', speaker: 'Receptionist', line: 'It used to be twelve dollars per hour, but from this month it is fifteen dollars.' },
          { role: 'male', speaker: 'Caller', line: 'Alright, my surname is Clarke, that is C, L, A, R, K, E.' }
        ]
      }
    },
    {
      id: 'list-part2',
      category: 'listening',
      badge: 'Listening • Part 2',
      title: 'Part 2: Độc thoại & Bản đồ (Maps)',
      subtitle: 'Giới thiệu địa điểm, sự kiện & định vị trên bản đồ',
      keywords: ['part 2', 'listening', 'map', 'maps', 'opposite', 'adjacent to', 'chi duong', 'ban do', 'nghe'],
      core: {
        essence: 'Một người nói giới thiệu khu du lịch, bảo tàng, công viên hoặc trường học. Dạng phổ biến và dễ mất phương hướng nhất là Map Labelling. Bí quyết: Tìm ngay điểm xuất phát ("You are here" / Main Entrance) và di chuyển đầu bút theo lời dẫn.',
        traps: [
          'Mất dấu vị trí chỉ vì không xác định hướng nhìn ban đầu (đang đi lên hướng Bắc hay rẽ phải?).',
          'Bẫy vị trí cũ: "There used to be a cafe on your left, but we moved it opposite the lake" → nghe nhầm chỗ cũ.',
          'Không phân biệt được: opposite (đối diện bên kia đường) vs adjacent to (nằm sát ngay cạnh cùng bên).'
        ],
        checklist: [
          'Trước khi audio chạy: Khoanh tròn điểm bắt đầu (Entrance), la bàn (N-S-E-W) và các mốc đã có sẵn tên.',
          'Khi nghe: Dùng ngón tay / đầu bút đi theo đúng đường người nói chỉ.',
          'Nắm chắc bộ từ vị trí: opposite, adjacent to, across from, at the far end, just before, on the corner of, clockwise.'
        ]
      },
      templates: [
        {
          part: 'Bộ từ vựng vàng chỉ đường Part 2 Maps',
          text: '• Đối diện: opposite / directly across from / facing\n• Sát cạnh: adjacent to / right next to / alongside\n• Góc / Cuối đường: on the corner of / at the far end / at the junction\n• Di chuyển: go straight ahead / take the first turning on the left / branch off to the east / go past [mốc A]',
          note: 'Phân biệt "go past" (đi ngang qua, chưa dừng) vs "stop at" (dừng tại đó).'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn & Mệnh lệnh thức (Walk past..., Turn right...).',
        structures: [
          'As you enter through the main gate, you will see [X] directly ahead of you.',
          'Just before you reach the bridge, turn left and [Y] is adjacent to the pond.',
          'In the northeast corner lies [Z].'
        ],
        connectors: ['As you enter,', 'Directly opposite', 'Adjacent to', 'Just beyond', 'At the far end']
      },
      sample: {
        title: 'Đoạn dẫn đường mẫu Part 2 — Công viên sinh thái',
        text: 'Welcome everyone to Greenfield Eco Park. As you enter through the main south gate, you will see the visitor center directly ahead of you. To find the picnic area, walk past the visitor center and turn right at the fountain; it is located adjacent to the duck pond. If you want to visit the butterfly garden, go back to the fountain and take the path heading west. The garden sits directly opposite the wooden bridge, right in the northwest corner of the park.'
      }
    },
    {
      id: 'list-part3',
      category: 'listening',
      badge: 'Listening • Part 3',
      title: 'Part 3: Thảo luận học thuật & Bẫy Partly Agreeing',
      subtitle: '2–3 sinh viên & giảng viên bàn về bài tập/nghiên cứu',
      keywords: ['part 3', 'listening', 'partly agreeing', 'thats true but', 'thao luan', 'mcq', 'dong y mot phan', 'nghe'],
      core: {
        essence: '2 sinh viên thảo luận về dự án/bài thuyết trình. Khó nhất là bắt được QUAN ĐIỂM THỐNG NHẤT CUỐI CÙNG. Rất nhiều câu hỏi gài bẫy "Đồng ý một phần" (Partly agreeing): người B có vẻ đồng ý ở vế đầu nhưng lập tức phản bác ở vế sau!',
        traps: [
          '4 BẪY KINH ĐIỂN PART 3 (Core 2): (1) Same words, wrong thing (từ y hệt trong audio nhưng nói về dự án khác); (2) True, but not the answer (đúng sự thật nhưng không trả lời câu hỏi); (3) Wrong person (nhầm người nói: mẹ của Alfonso bị ốm chứ không phải Alfonso); (4) First idea, not final idea (ý ban đầu bị bác bỏ sau đó).',
          'BẪY PARTLY AGREEING: "That’s true, but...", "Maybe, but...", "Fair point, though..." → Vế sau "but/however/though" mới là quan điểm thật!',
          'Bỏ qua dấu hiệu đổi ý ("On second thoughts...", "Maybe X is right") hoặc thái độ trung lập ("I can take it or leave it").'
        ],
        checklist: [
          '3 Bước làm Part 3 MCQ: (1) Trước khi nghe: gạch chân AI (Hugo? Chantal? hay BOTH?) + từ khóa; (2) Khi nghe: chờ quan điểm/thống nhất CUỐI CÙNG; (3) Sau khi nghe: kiểm tra "Đúng đối tượng? Đúng người? Đúng ý cuối cùng?"',
          'Nắm trọn 6 nhóm cụm từ thái độ Part 3: Giving opinion, Agreeing, Partly agreeing, Disagreeing, No strong opinion, Changing your mind.',
          'Đợi hết lượt trao đổi của cả 2–3 người rồi mới chốt đáp án.'
        ]
      },
      templates: [
        {
          part: '6 Nhóm cụm từ Thái độ & Quan điểm trong Part 3 (Core 2)',
          text: '1. Nêu quan điểm: "If you ask me,..." / "Personally, I think..."\n2. Đồng ý: "I agree (with...)" / "...has a point." / "Exactly." / "That’s right."\n3. Đồng ý 1 phần (BẪY!): "That’s true, but..." / "Maybe, but..." / "Fair point, though..."\n4. Không đồng ý: "I’m not so sure about that." / "I don’t think..."\n5. Trung lập: "I don’t have much of an opinion." / "I can take it or leave it."\n6. Đổi ý (Chốt đáp án!): "On second thoughts,..." / "Maybe [X] is right."',
          note: 'Đừng bao giờ khoanh ngay đáp án đầu tiên khi chưa nghe phản hồi của người thứ 2!'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn, Quá khứ đơn (những gì đã làm) và Động từ khuyết thiếu (should, could, might) cho kế hoạch.',
        structures: [
          'Đồng ý hoàn toàn: "Absolutely", "You’re spot on", "Let’s go with that".',
          'Từ chối khéo: "I’m not totally convinced", "Wouldn’t it be better to...?"'
        ],
        connectors: ['That’s true, but', 'However,', 'Though', 'Instead,', 'Fair point, yet']
      },
      sample: {
        title: 'Hội thoại mẫu Part 3 — Bẫy Partly Agreeing (Giọng Nam & Nữ)',
        text: 'Liam: For our renewable energy presentation, I think we should start with a ten-minute history of wind turbines. Maya: That’s true, background is useful, but ten minutes is far too long. The tutor said we should focus on recent costs instead. Liam: Fair point, though people might get confused without a brief introduction. Maya: How about we spend just two minutes on history, and use the rest of the time comparing solar and wind prices? Liam: You are spot on. Let us go with that plan.',
        dialogue: [
          { role: 'male', speaker: 'Liam', line: 'For our renewable energy presentation, I think we should start with a ten-minute history of wind turbines.' },
          { role: 'female', speaker: 'Maya', line: 'That is true, background is useful, but ten minutes is far too long. The tutor said we should focus on recent costs instead.' },
          { role: 'male', speaker: 'Liam', line: 'Fair point, though people might get confused without a brief introduction.' },
          { role: 'female', speaker: 'Maya', line: 'How about we spend just two minutes on history, and use the rest of the time comparing solar and wind prices?' },
          { role: 'male', speaker: 'Liam', line: 'You are spot on. Let us go with that plan.' }
        ]
      }
    },
    {
      id: 'list-part4',
      category: 'listening',
      badge: 'Listening • Part 4',
      title: 'Part 4: Academic Lecture & 4 Nhóm Signposting',
      subtitle: 'Bài giảng đại học chạy liền 10 câu (Câu 31–40) không ngắt nghỉ',
      keywords: ['part 4', 'listening', 'lecture', 'signposting', '10 cau', 'khong nghi', 'bai giang', 'nghe'],
      core: {
        essence: 'Một giảng viên nói liên tục 10 câu (31–40) KHÔNG có quãng nghỉ ở giữa. Để không bao giờ bị lạc dòng ("trôi mất không biết đang ở câu nào"), bạn phải bám sát các TIÊU ĐỀ phụ trên đề và 4 nhóm từ chuyển ý (Signposting).',
        traps: [
          'Lỡ 1 câu rồi cố nghĩ lại → trôi luôn 3–4 câu phía sau! (Lỡ là bỏ ngay, nhảy mắt xuống đầu mục kế tiếp).',
          'Chờ nghe đúng từ gốc trên đề trong khi giảng viên đã PARAPHRASE toàn bộ câu trước chỗ trống.',
          'Quên chia số nhiều "-s" hoặc sai chính tả các từ học thuật thông dụng.'
        ],
        checklist: [
          '45 giây chuẩn bị: Gạch chân các Heading/Bullet chính + đoán từ loại cho cả 10 chỗ trống.',
          'Luôn nhìn trước 2 câu cùng lúc (câu hiện tại + câu kế tiếp) để nếu lỡ 1 câu vẫn bắt kịp ngay.',
          'Bắt nhạy 4 nhóm Signposting: Mở đầu/Chuyển mục, Bổ sung, Đối lập, Kết luận.'
        ]
      },
      templates: [
        {
          part: '4 Nhóm Signposting sống còn trong Part 4',
          text: '1. Mở đầu & Chuyển mục (Báo sắp sang Heading mới):\n   "First of all...", "Turning now to...", "Let’s move on to...", "Another key aspect is..."\n2. Bổ sung & Ví dụ (Báo sắp tới chỗ trống liệt kê):\n   "In addition,", "Furthermore,", "A good example of this is..."\n3. Đối lập & Ngoại lệ (Báo bẫy hoặc ý quan trọng):\n   "However,", "On the other hand,", "Surprisingly,", "Despite this,"\n4. Tóm tắt & Kết luận (Báo câu 39–40):\n   "To sum up,", "In short,", "Finally, it is worth noting that..."',
          note: 'Cứ nghe cụm nhóm 1 là mắt tự động nhảy xuống tiểu mục mới trên đề!'
        }
      ],
      grammar: {
        tense: 'Thường là Hiện tại đơn (kiến thức khoa học) hoặc Quá khứ đơn (lịch sử nghiên cứu).',
        structures: [
          'Đáp án 85% là Danh từ (số ít/nhiều) hoặc Tính từ — kiểm tra mạo từ (a/an/the) và động từ chia số ít/nhiều quanh chỗ trống.',
          'Nghe kỹ âm đuôi -s/-es ở cuối danh từ.'
        ],
        connectors: ['Turning now to', 'Moving on to', 'Furthermore', 'However', 'Surprisingly', 'To sum up']
      },
      sample: {
        title: 'Đoạn bài giảng mẫu Part 4 — Kiến trúc xanh (Signposting rõ nét)',
        text: 'Today, I want to talk about vertical forests in modern urban architecture. First of all, let us look at their environmental benefits. By covering high-rise buildings with trees, architects can significantly lower indoor temperatures and absorb carbon emissions. Turning now to the main challenge, maintaining plants at great heights requires specialized irrigation systems and strong wind resistance. Surprisingly, despite the higher construction cost, apartments in these buildings tend to sell faster than conventional flats. To sum up, vertical forests represent a feasible way to bring nature back into crowded cities.'
      }
    },
    {
      id: 'list-mcq-matching',
      category: 'listening',
      badge: 'Listening • Chiến thuật cốt lõi',
      title: 'Chiến thuật Listening MCQ & Matching (3 Cách Paraphrase)',
      subtitle: 'Xử lý chọn A/B/C, chọn 2 trong 5 (A–E) & nối thông tin (A–H)',
      keywords: ['listening mcq', 'matching', 'paraphrase', '3 cach paraphrase', 'choose two', 'distractor', 'listening', 'nghe'],
      core: {
        essence: 'MCQ và Matching xuất hiện dày đặc ở Part 2 & Part 3. Audio gần như KHÔNG BAO GIỜ đọc nguyên xi chữ trong đáp án — mà luôn dùng 3 cách Paraphrase kinh điển: (1) Từ đồng nghĩa, (2) Phủ định của từ trái nghĩa, (3) Dùng ví dụ cụ thể thay cho danh từ chung.',
        traps: [
          'Nghe thấy 1 từ trùng y hệt trong đáp án A rồi khoanh vội — trong khi audio nhắc CẢ 3 đáp án A, B, C và chỉ xác nhận 1 đáp án sau từ đối lập (but, however, although, instead).',
          'Bẫy số ngày / thời gian (Number Trap): "We’ve got the venue for 3 days, Wed to Fri. Wed is setup, the event itself is on the NEXT TWO DAYS" → Đáp án là 2 ngày, không phải 3!',
          'Viết cả chữ thay vì CHỮ CÁI (A, B, C) vào phiếu đáp án MCQ/Matching.'
        ],
        checklist: [
          'MCQ: Gạch chân TỪ KHÁC BIỆT DUY NHẤT giữa A, B, C (Option difference spotting) trước khi băng chạy.',
          'Matching: Đọc kỹ hộp lựa chọn A–F trước → nghe tên đối tượng (được đọc theo ĐÚNG THỨ TỰ câu hỏi 1–5) → chờ mô tả paraphrase khớp với hộp A–F.',
          'Kiểm tra dòng hướng dẫn: "Use each letter ONCE ONLY" vs "You may use any letter more than once".'
        ]
      },
      templates: [
        {
          part: '3 Cách Paraphrase kinh điển trong IELTS Listening (Lesson 6)',
          text: '1. Dùng từ đồng nghĩa: suitable = appropriate | traditional = conventional | old-fashioned = dated | reasonable = fair | sufficient = adequate | common = frequent | organized = the structure was good.\n2. Dùng nghĩa trái của từ trái nghĩa: cheap = not expensive | rarely = not very often | free = no extra charge.\n3. Dùng ví dụ thay danh từ chung: animals → "dogs, cats..." | transport → "buses, trains".',
          note: 'Luyện phản xạ nghe Ý NGHĨA thay vì săn đúng từ in trên giấy!'
        },
        {
          part: 'Quy trình 30 giây chuẩn bị trước khi băng chạy',
          text: '1. Đọc tiêu đề để nắm bối cảnh (ai nói với ai, ở đâu).\n2. Gạch từ khóa câu hỏi + khoanh từ phủ định (NOT, never, originally).\n3. So sánh 3 đáp án A/B/C → gạch 1–2 từ làm chúng KHÁC NHAU.\n4. Loại trước 1 đáp án nghe có vẻ sai rõ rệt (nếu có) và dự đoán từ đồng nghĩa.',
          note: 'Câu hỏi MCQ & Matching luôn chạy THEO THỨ TỰ bài nghe.'
        }
      ],
      grammar: {
        tense: 'Chú ý bẫy thì trong Listening: "I joined the handball team, but I stopped. Now I play tennis" (hỏi hiện tại → tennis).',
        structures: [
          'Cấu trúc phủ định loại trừ: "It’s not close to the sea, but there’s a lake nearby."',
          'Cấu trúc gợi ý: "Why don’t we make a checklist?" = "make a list of things to be done".'
        ],
        connectors: ['But', 'However', 'Instead', 'Although', 'Actually', 'Originally']
      },
      sample: {
        title: 'Hội thoại mẫu MCQ — Bẫy số ngày & Paraphrase (Nam & Nữ)',
        text: 'Harry: So, where are you now with the fashion event plan? Christine: We have done most of the preparation, but I am feeling a bit worried because there are so many details. Harry: Why do we not make a checklist? Christine: Good idea! We have booked the venue for three days, Wednesday to Friday. On Wednesday we set everything up, and the event itself is on the next two days.',
        dialogue: [
          { role: 'male', speaker: 'Harry', line: 'So, where are you now with the fashion event plan?' },
          { role: 'female', speaker: 'Christine', line: 'We have done most of the preparation, but I am feeling a bit worried because there are so many details.' },
          { role: 'male', speaker: 'Harry', line: 'Why do we not make a checklist?' },
          { role: 'female', speaker: 'Christine', line: 'Good idea! We have booked the venue for three days, Wednesday to Friday. On Wednesday we set everything up, and the event itself is on the next two days.' }
        ]
      }
    },

    // ================= SPEAKING (PART 1-2-3 & PRONUNCIATION) =================
    {
      id: 'speak-part1',
      category: 'speaking',
      badge: 'Speaking • Part 1',
      title: 'Part 1: Then → Change → Now & Used to / Would',
      subtitle: 'Trả lời tự nhiên 2–4 câu, kéo dài ý mượt mà không cụt lủn',
      keywords: ['speaking', 'part 1', 'then change now', 'used to', 'be used to', 'would', 'noi'],
      core: {
        essence: 'Part 1 hỏi về bản thân & thói quen hằng ngày (4–5 phút, mỗi câu 20–30 giây / 2–4 câu). Chọn đúng 1 trong 3 công cụ trả lời: (1) Narrative (Then → Change → Now → Next) cho câu hỏi về quá khứ/thay đổi ("still", "anymore", "than before"); (2) WH (Who/What/When/Where/Why/How) cho sự thật/sở thích hiện tại; (3) Mix (mở đầu bằng WH rồi nối ngắn Then/Now).',
        traps: [
          'Trả lời quá ngắn 1 câu ("Yes, I do.") hoặc học thuộc lòng nghe như robot.',
          'LỖI BAND 4 VỚI THỂ THAO (play / do / go): Nói "I do football" → SAI! Quy tắc: PLAY + môn đối kháng/bóng (play football, tennis, chess); DO + cá nhân/võ/thể dục (do gymnastics, judo, karate, athletics); GO + V-ing di chuyển/ngoài trời (go swimming, cycling, fishing, skiing).',
          'NHẦM LẪN 4 QUY TẮC QUÁ KHỨ:\n• used to + V0 (CHỈ dùng cho quá khứ — CẤM viết "I used to visit... now").\n• would + V0: CHỈ dùng cho HÀNH ĐỘNG lặp lại, KHÔNG dùng cho trạng thái (live/have/know).\n• be/get used to + V-ing/N: QUEN VỚI việc gì ở hiện tại.\n• Since + Past Simple → Present Perfect ("Since I moved to the city, I’ve made many new friends").'
        ],
        checklist: [
          'Trả lời trực tiếp câu hỏi ở câu 1 (Yes / Not really / It depends / To be honest...) → Chọn công cụ Narrative, WH hoặc Mix.',
          'Kéo dài bằng Then → Change → Now (+ chặng 4 tùy chọn NEXT: "I’m planning to... / I’d love to... someday") để dùng đủ 3 thì!',
          'Dùng ít nhất 1 từ vựng B2 tự nhiên (be keen on, do wonders for, hectic schedule, make the most of, drift apart, get on well with).'
        ]
      },
      templates: [
        {
          part: '1. Công thức Then → Change → Now (+ Next)',
          text: '• [Direct Answer]: Not as much as I’d like to, to be honest. / Honestly, I’m really into [chủ đề] these days.\n• [THEN - Quá khứ]: Back in high school, I used to + V0... / When I was a kid, I would + V0...\n• [CHANGE - Bước ngoặt]: But since I started [uni / working], [mệnh đề Present Perfect]...\n• [NOW - Hiện tại]: So these days, I tend to + V0... / I’m more into + V-ing...\n• [NEXT - Tùy chọn]: I’m planning to + V0... / I’d love to + V0... someday.',
          note: 'Chỉ 3–4 câu nhưng ăn trọn điểm Grammatical Range (3–4 thì khác nhau)!'
        },
        {
          part: '2. Công cụ WH & Quy tắc Play / Do / Go',
          text: '• WH chunks: Who (with my close friends / on my own) · When (at weekends / after work) · Where (at a coffee shop / in my neighbourhood) · Why (because / to + V) · How (It makes me feel... / I find it...).\n• PLAY (bóng/đối thủ): play football, tennis, basketball, chess.\n• DO (cá nhân/võ): do gymnastics, judo, karate, athletics, yoga.\n• GO (V-ing ngoài trời): go swimming, skiing, canoeing, bowling, fishing.',
          note: 'Chọn Narrative khi thấy từ khóa: past, change, still, anymore, than before. Chọn WH khi hỏi sở thích hiện tại.'
        },
        {
          part: '3. Grammar Clinic: 4 lỗi dễ mất điểm nhất Part 1',
          text: '• used to + V0 (quá khứ) ≠ be used to + V-ing (quen ở hiện tại).\n• would = HÀNH ĐỘNG quá khứ (✓ would play badminton; ✗ would know/have).\n• Since + Past Simple → Present Perfect ("Since I moved..., I have made...").\n• used to CHỈ cho quá khứ (✗ I used to visit... now → ✓ These days I tend to visit...).',
          note: 'Kiểm tra kỹ câu chứa "since" và "used to" khi luyện ghi âm!'
        }
      ],
      grammar: {
        tense: 'Kết hợp Quá khứ đơn / used to + Hiện tại hoàn thành + Hiện tại đơn.',
        structures: [
          'Used to + V nguyên mẫu (đã từng, giờ không còn).',
          'Be / Get used to + V-ing (quen / dần quen với).',
          'Whenever I have free time, I tend to + V.'
        ],
        connectors: ['Honestly,', 'Back then,', 'However, since...', 'So nowadays,', 'Especially when...']
      },
      sample: {
        title: 'Câu trả lời mẫu Band 6.5 — "Do you like reading books?"',
        text: 'Honestly, I am quite into reading these days, especially non-fiction. Back in high school, I used to read mostly comic books whenever I wanted to unwind. However, since I started working full-time, my interests have shifted a bit. Now I am used to reading e-books on my phone during my daily commute because it is much more convenient and helps me broaden my knowledge.'
      }
    },
    {
      id: 'speak-part2',
      category: 'speaking',
      badge: 'Speaking • Part 2',
      title: 'Part 2: Narrative Arc 4 Chặng (Kể chuyện 2 phút)',
      subtitle: 'Nói liên tục 1.5–2 phút không bị bí ý với 1 phút chuẩn bị',
      keywords: ['speaking', 'part 2', 'cue card', 'narrative arc', '4 chang', '2 phut', 'ke chuyen'],
      core: {
        essence: 'Bạn có 1 phút chuẩn bị và nói 1.5–2 phút theo Cue Card. Biến Cue Card thành 1 CÂU CHUYỆN theo cấu trúc Narrative Arc 4 chặng: (1) Set the scene → (2) The story → (3) The feeling → (4) Why it matters. Đặc biệt với đề TẢ NGƯỜI (Describe a Person), áp dụng quy tắc vàng "SHOW, DON’T TELL": 1 tính từ + 1 câu chuyện cụ thể chứng minh tính cách đó!',
        traps: [
          'Liệt kê 5 tính từ sáo rỗng khi tả người ("She was kind, friendly, funny, patient, hard-working") và tả ngoại hình dài dòng → CHỈ tả ngoại hình tối đa 1 câu, dùng 1 câu chuyện ngắn để SHOW tính cách!',
          'Nói hết ý chỉ trong 45 giây rồi im lặng nhìn giám khảo.',
          'Viết cả câu dài trong 1 phút chuẩn bị (chỉ nên ghi 2–4 từ khóa mỗi chặng).'
        ],
        checklist: [
          'Chặng 1 — Set the scene (20s): Khi nào? Ở đâu? Ai? ("I am kind of a...", "I’d like to talk about...").',
          'Chặng 2 — The story (45s): Kể từng bước hoặc 1 khoảnh khắc cụ thể ("The first thing I do is...", "I remember one time when...").',
          'Chặng 3 — The feeling (30s): Cảm xúc + phẩm chất ngưỡng mộ ("There’s something incredibly therapeutic about...", "What I admire most about her is...").',
          'Chặng 4 — Why it matters (25s): Ý nghĩa / sự thay đổi ("For me, it’s my way of recharging...", "Thanks to her, I...").'
        ]
      },
      templates: [
        {
          part: '1. Narrative Arc 4 Chặng (Cho Hoạt động / Trải nghiệm / Nơi chốn)',
          text: '1. Set the scene: "I am kind of a [workaholic]. Whenever I get a rare free evening, I make the most of it."\n2. The story: "The first thing I do is [dim the lights and put on soft music], then I..."\n3. The feeling: "There’s something incredibly [therapeutic / invigorating / refreshing] about..."\n4. Why it matters: "For me, it’s my way of [recharging my batteries] before another busy week."',
          note: 'Áp dụng được cho hầu hết mọi Cue Card Part 2!'
        },
        {
          part: '2. Kỹ thuật "Show, Don’t Tell" — Tả Người (Band 6.5+ Core 2)',
          text: '1. Set the scene: "I’d like to talk about [tên], who [mối quan hệ]. I’ve known him/her since..."\n2. The story (SHOW tính cách): "I remember one time when [tình huống khó khăn]. Instead of [phản ứng thường], he/she [hành động cụ thể], even though..."\n3. The feeling + Relative Clause: "I remember feeling so relieved and grateful. She’s the kind of person who [thói quen tốt], and what I admire most about her is..."\n4. Why it matters: "Thanks to him/her, I now..."',
          note: 'Nâng cấp tính cách: kind → considerate/generous | friendly → easy-going/approachable | nice → supportive/down-to-earth | good → reliable | calm → patient/level-headed.'
        }
      ],
      grammar: {
        tense: 'Quá khứ đơn (kể sự việc) + Quá khứ tiếp diễn (miêu tả bối cảnh) + Hiện tại đơn (cảm nhận hiện tại ở chặng 4).',
        structures: [
          'It was a spontaneous decision to + V.',
          'While we were [V-ing], [sự việc bất ngờ xảy ra].',
          'Looking back, I realize that...'
        ],
        connectors: ['I would like to talk about', 'At first,', 'The most memorable moment was when', 'On top of that,', 'Looking back,']
      },
      sample: {
        title: 'Bài nói mẫu Band 6.5 — Describe a memorable trip you took',
        text: 'I would like to talk about a memorable trip to Da Lat that I took about two years ago with two close friends from university. Actually, it was a spontaneous decision because we had just finished a stressful exam week and desperately needed to unwind. At first, I felt slightly overwhelmed by the long overnight bus ride, as I am not really used to sleeping while travelling. However, the moment we stepped off the bus and breathed in the cool mountain air, all my tiredness disappeared. The most memorable moment was on the second morning when we woke up at five to watch the sunrise over the pine hills. We drank hot soy milk from a tiny street stall while the mist was slowly lifting, and it felt completely peaceful compared to our hectic city life. Looking back, that short getaway helped me broaden my perspective on taking care of my mental well-being, and I would definitely love to return there someday.'
      }
    },
    {
      id: 'speak-part3',
      category: 'speaking',
      badge: 'Speaking • Part 3',
      title: 'Part 3: Công thức A-R-E & Câu giờ tự nhiên',
      subtitle: 'Thảo luận trừu tượng, xã hội & so sánh quá khứ - tương lai',
      keywords: ['speaking', 'part 3', 'a-r-e', 'cau gio', 'fillers', 'answer reason example', 'thao luan'],
      core: {
        essence: 'Part 3 gồm đúng 5 DẠNG CÂU HỎI xã hội trừu tượng: (1) Suggestion (Đề xuất), (2) Opinion (Quan điểm), (3) Comparison (So sánh), (4) Reason/Cause (Nguyên nhân), (5) Speculation/Prediction (Dự đoán tương lai). Mọi câu hỏi đều trả lời mượt 3–5 câu bằng công thức A-R-E (Answer → Reason → Example) + đa dạng từ nối lý do.',
        traps: [
          'Chỉ trả lời 1 câu rồi dừng (One-sentence answer = Band 4!) hoặc chỉ nêu mỗi Ví dụ mà quên Giải thích Lý do.',
          'Lặp đi lặp lại mỗi chữ "because" ở tất cả các câu thay vì đổi sang since / as / due to / owing to / the main reason is that / as a result of.',
          'Im lặng "ơ... ờ..." kéo dài khi gặp câu hỏi khó hoặc nói quá tuyệt đối ("Everyone hates...") thay vì Hedging ("It largely depends on...", "Generally speaking...").'
        ],
        checklist: [
          'Nhận diện nhanh 1 trong 5 dạng câu hỏi Part 3 ngay khi nghe xong câu hỏi.',
          'Đủ 3 nhịp A-R-E: Answer (trực diện) → Reason (đổi từ nối lý do) → Example (cụ thể, thực tế ở Việt Nam/thế giới).',
          'So sánh 2 nhóm đối tượng bằng: "While adults tend to..., adolescents prefer..." hoặc "while the former tend to..., the latter are more inclined towards...".'
        ]
      },
      templates: [
        {
          part: '1. Khung A-R-E cho 5 Dạng câu hỏi Part 3 (Core 2 Lesson 8)',
          text: '1. Suggestion (What can be done?): "I think [companies/schools] could... This would help because... For instance,..."\n2. Opinion (Do you think...?): "Yes, I definitely think... This is important because... For example,..."\n3. Comparison (How does X differ from Y?): "It largely depends on... While [group A] tend to..., [group B] prefer... This is mainly because..."\n4. Reason/Cause (Why do people...?): "I think it’s mostly due to... This happens because... For example,..."\n5. Speculation/Prediction (How will X change?): "I believe [X] will become... This is likely because... For instance,..."',
          note: 'Luôn nối đủ Reason + Example (không chỉ có Reason hoặc chỉ có Example)!'
        },
        {
          part: '2. Bảng 5 Từ nối Lý do (Tránh lặp "because") & Câu giờ tự nhiên',
          text: '• + Mệnh đề (S + V): because / since / as | This is because... | The main reason is that...\n• + Cụm danh từ (Noun Phrase): due to / owing to / as a result of (e.g. "due to the rising cost of living").\n• Câu giờ tự nhiên: "That’s an interesting question — let me think for a second." / "Well, it largely depends on..." / "That said / Having said that,..."',
          note: 'Mỗi câu trả lời thử đổi 1 từ nối lý do khác nhau để nâng điểm Grammar!'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn + Hedging (tend to, may, might) + Cấu trúc so sánh (Compared to the past, ...).',
        structures: [
          'Compared to twenty years ago, people nowadays tend to...',
          'From an economic / social perspective, ...',
          'If governments invest in [X], people will be more likely to [Y].'
        ],
        connectors: ['Off the top of my head,', 'The main reason is that', 'For instance,', 'On the other hand,', 'Generally speaking,']
      },
      sample: {
        title: 'Câu trả lời mẫu Band 6.5 — "Do you think technology makes people less social?"',
        text: 'That is an interesting question. Honestly, I think it depends on how people use technology, though it can reduce face-to-face interaction in some cases. The main reason is that smartphones and social media are so convenient that many young people prefer texting rather than meeting in person. For instance, it is very common to see friends sitting at a cafe while everyone is looking at their own screen. On the other hand, from a positive perspective, digital tools make it much easier to stay connected with relatives who live abroad. So overall, technology changes how we socialize rather than completely replacing human connection.'
      }
    },
    {
      id: 'speak-pronunciation',
      category: 'speaking',
      badge: 'Speaking • Phát âm',
      title: 'Sửa 3 Lỗi Phát Âm Chí Mạng Người Việt',
      subtitle: 'Âm cuối (-s/-ed), Trọng âm từ/câu & Ngắt cụm (Chunking)',
      keywords: ['phat am', 'pronunciation', 'am cuoi', 'ending sounds', 's', 'ed', 'trong am', 'stress', 'ngat cum', 'chunking', 'speaking'],
      core: {
        essence: 'Người Việt học IELTS Band 4.5–5.0 thường bị kẹt điểm Pronunciation không phải vì giọng (accent), mà vì 3 lỗi hệ thống làm giám khảo khó hiểu: (1) Nuốt âm cuối -s/-ed/-t/-k, (2) Đọc đều đều không trọng âm, (3) Đọc rời từng chữ không ngắt cụm.',
        traps: [
          'Lỗi 1 — Nuốt âm cuối: Đọc "like", "life", "light", "line" giống hệt nhau; quên bật /s/, /z/, /t/, /d/ khiến giám khảo tưởng bạn sai ngữ pháp (quên số nhiều / quên thì quá khứ)!',
          'Lỗi 2 — Sai trọng âm: Đọc đều mọi âm tiết như tiếng Việt hoặc nhấn sai trọng âm làm đổi nghĩa từ (VD: PRE-sent danh từ vs pre-SENT động từ).',
          'Lỗi 3 — Ngắt nghỉ sai chỗ: Dừng giữa cụm danh từ ("a very... big... problem") thay vì ngắt theo cụm nghĩa ("a very big problem / in modern cities").'
        ],
        checklist: [
          'Quy tắc -ed: Sau /t, d/ đọc /ɪd/ (wanted, needed); sau âm vô thanh /p, k, f, s, ʃ, tʃ/ đọc /t/ (worked, watched); còn lại đọc /d/ (played, lived).',
          'Quy tắc -s/-es: Sau âm gió /s, z, ʃ, ʒ, tʃ, dʒ/ đọc /ɪz/ (watches, boxes); sau vô thanh /p, t, k, f, θ/ đọc /s/ (books, stops); còn lại đọc /z/ (cars, plays).',
          'Ghi âm 15 giây câu mẫu bên dưới và tự nghe lại xem đã rõ âm cuối chưa!'
        ]
      },
      templates: [
        {
          part: 'Bài tập 30 giây sửa 3 lỗi mỗi ngày',
          text: '1. Âm cuối (-s/-ed): Đọc rõ 3 cặp: "worked (/t/) — lived (/d/) — needed (/ɪd/)" và "books (/s/) — cars (/z/) — changes (/ɪz/)".\n2. Trọng âm câu: Nhấn mạnh từ mang nghĩa (Danh, Động, Tính, Trạng) — đọc lướt từ chức năng (a, the, to, of, in).\n3. Ngắt cụm (Chunking): "In my opinion / working from home / saves a lot of time / and reduces daily stress."',
          note: 'Dấu "/" là chỗ nghỉ hơi nhẹ 0.3 giây giúp giọng nói cực kỳ tự nhiên và có nhịp điệu.'
        }
      ],
      grammar: {
        tense: 'Phát âm rõ đuôi -ed và -s giúp giám khảo nghe thấy bạn chia đúng thì Quá khứ và Hòa hợp chủ - vị.',
        structures: [
          'Nối âm tự nhiên (Linking): "work_in" → /wɜːkɪn/, "a lot_of" → /ə lɒt əv/, "look_at" → /lʊk æt/.',
          'Trọng âm từ có đuôi -tion / -ic / -ity: Nhấn ngay âm tiết TRƯỚC nó (edu-CA-tion, eco-NO-mic, pro-duc-TI-vity).'
        ],
        connectors: ['In my opinion /', 'For example /', 'On the other hand /', 'As a result /']
      },
      sample: {
        title: 'Câu luyện đọc đủ 3 kỹ thuật (Âm cuối + Trọng âm + Ngắt cụm)',
        text: 'Last weekend, / I watched an inspiring documentary / about sustainable cities. / It explained / how local governments / expanded public parks / and improved bus routes / for thousands of commuters.'
      }
    },

    // ================= GRAMMAR 6.0+ (7 ESSENTIAL TOPICS) =================
    {
      id: 'gram-relative',
      category: 'grammar',
      badge: 'Ngữ pháp • 1/15',
      title: 'Mệnh đề quan hệ (Cấm "that" sau dấu phẩy)',
      subtitle: 'Relative Clauses — Nâng cấp câu đơn thành câu phức Band 6.5',
      keywords: ['relative', 'menh de quan he', 'which', 'who', 'that', 'dau phay', 'grammar', 'ngu phap'],
      core: {
        essence: 'Mệnh đề quan hệ giúp ghép 2 câu ngắn rời rạc thành 1 câu phức mượt mà (cực kỳ ăn điểm ở cả Task 1 và Task 2). Đặc biệt mạnh là cấu trúc ", which + V" để bổ sung kết quả cho cả mệnh đề phía trước.',
        traps: [
          'LỖI CHẾT NGƯỜI: Dùng "that" sau dấu phẩy! SAI: "Online courses, that are affordable, help students." → ĐÚNG: "...which are affordable..."',
          'Quên chia động từ số ít sau ", which" khi bổ nghĩa cho cả câu trước (ĐÚNG: "..., which reduces pollution", KHÔNG dùng "reduce").',
          'Lặp lại đại từ thừa: SAI: "The city which I live in it" → ĐÚNG: "The city where I live / which I live in".'
        ],
        checklist: [
          'Không có dấu phẩy (Xác định): dùng who / which / that đều được.',
          'Có dấu phẩy (Không xác định): CHỈ dùng who / which — TUYỆT ĐỐI CẤM "that".',
          'Dùng ", which + V(s/es)" cuối câu Task 2 để nêu hệ quả cực gọn.'
        ]
      },
      templates: [
        {
          part: '3 công thức Mệnh đề quan hệ hay dùng nhất trong IELTS',
          text: '1. Bổ nghĩa cho cả câu trước (Task 2):\n   [Mệnh đề 1], which + V(s/es) + [kết quả].\n   → "Public buses carry many people, which significantly reduces traffic congestion."\n2. Mô tả số liệu (Task 1):\n   [Số liệu A], which was twice as high as [số liệu B].\n3. Mô tả nơi chốn (Process/Map):\n   ...to a factory, where it is washed and sorted.',
          note: 'Chỉ cần dùng chuẩn 2–3 câu dạng này trong bài Writing là điểm Grammar tăng rõ rệt.'
        }
      ],
      grammar: {
        tense: 'Động từ trong mệnh đề quan hệ chia theo danh từ đứng ngay trước nó (hoặc số ít nếu ", which" thay cho cả mệnh đề).',
        structures: [
          'Người: who / whom / whose (sở hữu).',
          'Vật: which / that (không dùng that sau dấu phẩy).',
          'Nơi chốn: where (= in/at which).'
        ],
        connectors: ['who', 'which', 'where', 'whose', ', which']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 6.5 (Trước & Sau khi nâng cấp)',
        text: 'Basic (4.5): "Many people work from home. This saves commuting time." Upgraded (6.5): "Many professionals work from home, which saves daily commuting time and improves their well-being. Furthermore, employees who have flexible schedules tend to show higher productivity."'
      }
    },
    {
      id: 'gram-although-despite',
      category: 'grammar',
      badge: 'Ngữ pháp • 2/15',
      title: 'Although / Even though vs Despite / In spite of',
      subtitle: 'Diễn đạt sự nhượng bộ chuẩn ngữ pháp, không thừa "but"',
      keywords: ['although', 'even though', 'despite', 'in spite of', 'but', 'nhuong bo', 'grammar', 'ngu phap'],
      core: {
        essence: 'Cấu trúc nhượng bộ là vũ khí bắt buộc cho Overview, Discussion và Outweigh. Khác biệt duy nhất cần nhớ: Although/Even though + MỆNH ĐỀ (S + V); Despite/In spite of + DANH TỪ / V-ING.',
        traps: [
          'LỖI NGƯỜI VIỆT HAY MẮC NHẤT: Dùng cả "Although" lẫn "but" trong cùng 1 câu! SAI: "Although it is expensive, but many people buy it." → Xóa ngay chữ "but"!',
          'Viết "Despite of" (SAI — chỉ có "Despite" hoặc "In spite of").',
          'Đặt mệnh đề trực tiếp sau "Despite": SAI: "Despite it rained..." → ĐÚNG: "Despite the rain..." hoặc "Despite the fact that it rained...".'
        ],
        checklist: [
          'Although / Though / Even though + S + V, S + V (KHÔNG có "but").',
          'Despite / In spite of + Noun / V-ing / the fact that + S + V, S + V.',
          'Kiểm tra lại mọi câu bắt đầu bằng Although xem có lỡ tay gõ "but" ở giữa không.'
        ]
      },
      templates: [
        {
          part: 'Công thức chuyển đổi qua lại siêu nhanh',
          text: '• Dùng Although: "Although online learning has several drawbacks, it remains accessible to millions of students."\n• Dùng Despite + N: "Despite its drawbacks, online learning remains accessible to millions of students."\n• Dùng Despite + V-ing: "Despite costing more initially, solar panels save money in the long run."',
          note: 'Chỉ dùng Despite + V-ing khi 2 vế có CÙNG chủ ngữ!'
        }
      ],
      grammar: {
        tense: 'Linh hoạt theo ngữ cảnh bài viết.',
        structures: [
          'Although + S + V, S + V.',
          'Despite + Noun Phrase, S + V.',
          'In spite of + the fact that + S + V, S + V.'
        ],
        connectors: ['Although', 'Even though', 'Despite', 'In spite of', 'Nevertheless']
      },
      sample: {
        title: 'Câu mẫu Band 6.5 cho Writing Task 2',
        text: 'Although conventional classrooms offer immediate face-to-face feedback, digital platforms provide unmatched flexibility for working adults. Despite the initial financial burden of buying a laptop, online courses tend to be far more affordable overall.'
      }
    },
    {
      id: 'gram-stative',
      category: 'grammar',
      badge: 'Ngữ pháp • 3/15',
      title: 'Stative Verbs (Động từ trạng thái — Cấm V-ing)',
      subtitle: 'Nhóm động từ không chia thì tiếp diễn (know, believe, belong, remain...)',
      keywords: ['stative', 'stative verbs', 'v-ing', 'tiep dien', 'know', 'believe', 'remain', 'own', 'grammar', 'ngu phap'],
      core: {
        essence: 'Động từ trạng thái mô tả suy nghĩ, cảm xúc, sở hữu hoặc trạng thái (không phải hành động vật lý), nên KHÔNG chia ở thì tiếp diễn (is/are + V-ing).',
        traps: [
          'Viết/nói: "I am knowing him", "People are believing that...", "This car is belonging to me" → SAI ngữ pháp cơ bản!',
          'Dùng "would" với Stative verbs cho quá khứ: SAI: "I would know many people there" → ĐÚNG: "I used to know...".',
          'Nhầm động từ 2 nghĩa: "have" (sở hữu → không V-ing: I have a car) vs "have" (trải nghiệm → có V-ing: I am having lunch).'
        ],
        checklist: [
          'Nhóm suy nghĩ: know, believe, understand, remember, realize, agree, prefer.',
          'Nhóm sở hữu & tồn tại: own, possess, belong, contain, consist of, include, remain.',
          'Nhóm cảm xúc: love, hate, want, need, seem, appear.'
        ]
      },
      templates: [
        {
          part: 'Sửa nhanh các lỗi Stative Verbs phổ biến',
          text: '• SAI: "Many students are preferring online classes." → ĐÚNG: "Many students prefer online classes."\n• SAI: "The process is consisting of six stages." → ĐÚNG: "The process consists of six stages."\n• SAI: "I am understanding your point." → ĐÚNG: "I understand your point."',
          note: 'Cực kỳ chú ý "consists of" và "remains" trong Writing Task 1!'
        }
      ],
      grammar: {
        tense: 'Luôn chia thì Đơn (Present Simple / Past Simple / Present Perfect), không dùng Continuous.',
        structures: [
          'The diagram consists of [N] stages. (Không viết "is consisting").',
          'This trend seems to be inevitable. (Không viết "is seeming").'
        ],
        connectors: ['Consists of', 'Belongs to', 'Remains', 'Prefers', 'Appears to']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 6.5 dùng Stative Verbs chính xác',
        text: 'Many educators believe that teamwork belongs in every school curriculum. Although some parents prefer traditional exams, project-based learning consists of practical tasks that seem more relevant to modern workplaces.'
      }
    },
    {
      id: 'gram-passive',
      category: 'grammar',
      badge: 'Ngữ pháp • 4/15',
      title: 'Câu Bị Động (Passive Voice — Process & Map)',
      subtitle: 'Cấu trúc Be + V3 và các nội động từ CẤM chia bị động',
      keywords: ['passive', 'bi dong', 'be v3', 'remain', 'happen', 'occur', 'process', 'map', 'grammar', 'ngu phap'],
      core: {
        essence: 'Câu bị động (Be + V3/ed) là xương sống của Task 1 Process & Maps, và giúp Task 2 khách quan hơn ("Measures should be implemented"). Tuy nhiên, các NỘI ĐỘNG TỪ (không có tân ngữ) như remain, happen, occur, appear, rise, fall TUYỆT ĐỐI KHÔNG chia bị động.',
        traps: [
          'Chia bị động cho nội động từ: SAI "was happened", "was remained unchanged", "was increased", "was occurred" → ĐÚNG: "happened", "remained unchanged", "increased", "occurred".',
          'Quên động từ "be" hoặc quên chia V3: SAI "The plastic is wash" / "The factory demolished" → ĐÚNG: "is washed" / "was demolished".'
        ],
        checklist: [
          'Hiện tại đơn bị động (Process): is / are + V3.',
          'Quá khứ đơn bị động (Map quá khứ): was / were + V3.',
          'Hiện tại hoàn thành bị động (Map quá khứ → hiện tại): has / have been + V3.',
          'Khuyết thiếu bị động (Giải pháp Task 2): should / must / can be + V3.'
        ]
      },
      templates: [
        {
          part: '4 công thức Bị động dùng xuyên suốt IELTS',
          text: '1. Process: "The raw beans are washed and subsequently dried."\n2. Map (Past): "The old warehouse was converted into a library."\n3. Map (Past → Now): "A new metro station has been constructed in the north."\n4. Task 2 Solution: "Stricter laws should be implemented to reduce emissions."',
          note: 'Cấm bị động: remain, happen, occur, exist, rise, fall, decline, appear.'
        }
      ],
      grammar: {
        tense: 'Thì của câu nằm ở động từ "be" (is/are, was/were, has/have been, will be); động từ chính luôn ở V3/ed.',
        structures: [
          'Before being + V3: "The glass is crushed before being melted."',
          'Once + S + has/have been + V3: "Once the fruit has been sorted, it is packed."'
        ],
        connectors: ['Once', 'Before being + V3', 'Subsequently', 'To make way for']
      },
      sample: {
        title: 'Ví dụ phân biệt Bị động đúng vs Nội động từ',
        text: 'Between 2005 and 2020, the old cinema was demolished and replaced by a shopping mall. Meanwhile, a major increase in local traffic occurred, while the central park remained unchanged.'
      }
    },
    {
      id: 'gram-hedging',
      category: 'grammar',
      badge: 'Ngữ pháp • 5/15',
      title: 'Modals & Hedging (Làm mềm câu học thuật)',
      subtitle: 'Biến câu khẳng định cực đoan (4.5) thành lập luận học thuật (6.5)',
      keywords: ['hedging', 'overgeneralization', 'tend to', 'everyone', 'always', 'never', 'than trong', 'grammar', 'ngu phap'],
      core: {
        essence: 'Trong văn phong học thuật IELTS, khẳng định tuyệt đối ("Everyone uses AI", "Online learning always fails") bị trừ điểm Task Response vì phi thực tế (Overgeneralization). Hedging là nghệ thuật "làm mềm" câu nói để lập luận chặt chẽ, khó bị phản bác.',
        traps: [
          'Dùng từ tuyệt đối: everyone, all people, nobody, always, never, definitely, proves that.',
          'Làm mềm quá đà trong cùng 1 câu (SAI: "It might possibly perhaps tend to be...") → chỉ cần 1 công cụ Hedging mỗi câu là đủ đẹp!'
        ],
        checklist: [
          'Đổi chủ ngữ tuyệt đối: Everyone → Many people / A large proportion of individuals.',
          'Đổi động từ tuyệt đối: causes → may cause / can lead to / tends to result in.',
          'Đổi trạng từ tuyệt đối: always → often / frequently / generally / in many cases.'
        ]
      },
      templates: [
        {
          part: 'Bảng nâng cấp câu bằng Hedging (4.5 → 6.5)',
          text: '• 4.5: "Everyone is addicted to smartphones."\n  → 6.5: "Many people have become heavily reliant on smartphones."\n• 4.5: "Remote work always reduces productivity."\n  → 6.5: "Remote work can sometimes reduce productivity for employees who lack discipline."\n• 4.5: "Playing games makes children violent."\n  → 6.5: "Excessive gaming may have a detrimental effect on some children’s behavior."',
          note: 'Chỉ cần thay 1–2 từ là giọng văn lập tức trở nên khách quan và thuyết phục.'
        }
      ],
      grammar: {
        tense: 'Hiện tại đơn kết hợp Modal Verbs (may, might, could, can) và động từ (tend to, appear to, seem to).',
        structures: [
          'S + tend(s) to + V: "Young graduates tend to prioritize flexible jobs."',
          'S + may / might / can + V: "Higher fuel taxes may discourage private car use."',
          'It is likely that + S + V.'
        ],
        connectors: ['Generally speaking,', 'In many cases,', 'Tend to', 'Is likely to', 'Arguably']
      },
      sample: {
        title: 'Đoạn văn mẫu áp dụng Hedging tự nhiên Band 6.5',
        text: 'Generally speaking, artificial intelligence is likely to transform routine office jobs over the next decade. While automation may replace certain repetitive tasks, it can also create new roles that require creativity and human judgment.'
      }
    },
    {
      id: 'gram-usedto-would',
      category: 'grammar',
      badge: 'Ngữ pháp • 6/15',
      title: 'Used to vs Would vs Be/Get used to',
      subtitle: '3 cấu trúc cực hay dùng trong Speaking Part 1-2 & Task 2',
      keywords: ['used to', 'would', 'be used to', 'get used to', 'thoi quen qua khu', 'grammar', 'ngu phap'],
      core: {
        essence: 'Phân biệt rạch ròi 3 cấu trúc có chữ "used to" và "would" để không mất điểm oan trong Speaking & Writing.',
        traps: [
          'Nhầm "used to + V" (đã từng) với "be used to + V-ing" (quen với việc gì).',
          'Dùng "would" cho trạng thái quá khứ (live, be, have, like) → SAI! Chỉ dùng "would" cho hành động lặp đi lặp lại trong quá khứ.',
          'Quên bỏ "-d" ở thể phủ định & câu hỏi: "Did you use to...?", "I didn’t use to..." (KHÔNG viết didn’t used to).'
        ],
        checklist: [
          'Used to + V: Cả HÀNH ĐỘNG lẫn TRẠNG THÁI quá khứ (nay đã chấm dứt).',
          'Would + V: CHỈ dùng cho HÀNH ĐỘNG lặp lại quá khứ (thường đi với mốc thời gian: When I was a child, we would...).',
          'Be/Get used to + V-ing / Noun: Đã quen / đang dần quen với điều gì (dùng được mọi thì).'
        ]
      },
      templates: [
        {
          part: '3 mẫu câu ghi nhớ 1 lần nhớ mãi',
          text: '1. Trạng thái quá khứ (Chỉ dùng Used to):\n   "There used to be a small market near my house." (Cấm dùng would)\n2. Hành động lặp lại quá khứ (Used to hoặc Would):\n   "When I was a kid, my family would gather every Sunday evening."\n3. Quen với việc gì (+ V-ing / Noun):\n   "At first the traffic was stressful, but now I am used to commuting by motorbike."',
          note: 'Nhớ nhanh: Thấy "am/is/are/was/get" trước "used to" → phía sau BẮT BUỘC là V-ing hoặc Danh từ.'
        }
      ],
      grammar: {
        tense: 'Used to / Would chỉ dùng cho quá khứ; Be/Get used to chia được ở quá khứ, hiện tại, tương lai.',
        structures: [
          'S + used to + V (phủ định: didn’t use to + V).',
          'S + be/get used to + V-ing / Noun.',
          'When I was younger, I would + V (action verb).'
        ],
        connectors: ['Back in...', 'When I was a child,', 'At first,', 'Eventually,']
      },
      sample: {
        title: 'Ví dụ thực chiến Speaking Part 1',
        text: 'I used to live in a quiet coastal town, and every weekend my friends and I would cycle to the beach. After moving to Ho Chi Minh City for university, it took me a few months to get used to living in such a hectic environment.'
      }
    },
    {
      id: 'gram-sva',
      category: 'grammar',
      badge: 'Ngữ pháp • 7/15',
      title: 'Hòa hợp Chủ ngữ - Động từ (Subject-Verb Agreement)',
      subtitle: 'Chặn đứng lỗi chia sai động từ số ít / số nhiều ở câu dài',
      keywords: ['hoa hop', 'subject verb', 'sva', 'chu vi', 'the number of', 'a number of', 'v-ing', 'grammar', 'ngu phap'],
      core: {
        essence: 'Khi viết câu dài Band 6.0+, học sinh rất dễ bị "lạc chủ ngữ chính" và chia động từ theo danh từ đứng ngay sát nó. Nắm chắc 5 quy tắc hòa hợp sau sẽ loại bỏ 90% lỗi ngữ pháp vụn vặt.',
        traps: [
          'NHẦM "THE NUMBER OF" vs "A NUMBER OF":\n• The number of + N(nhiều) + V(SỐ ÍT): The number of students IS rising.\n• A number of + N(nhiều) + V(SỐ NHIỀU): A number of students ARE studying online.',
          'Chủ ngữ có cụm giới từ ở giữa: "The proportion of young people [IS / ARE]?" → Chủ ngữ chính là "proportion" (số ít) → chia IS!',
          'Chủ ngữ là V-ing (Gerund): "Investing in renewable energy creates jobs" → LUÔN chia động từ SỐ ÍT.'
        ],
        checklist: [
          'Tìm ĐÚNG danh từ hạt nhân trước giới từ "of / in / with / along with".',
          'V-ing làm chủ ngữ → Động từ SỐ ÍT.',
          'Everyone, somebody, each, every + N → Động từ SỐ ÍT.',
          'Neither A nor B / Either A or B → Chia theo chủ ngữ gần động từ nhất (B).'
        ]
      },
      templates: [
        {
          part: '5 Quy tắc Hòa hợp Chủ - Vị hay thi nhất',
          text: '1. [N1] of [N2] → Chia theo N1:\n   "The percentage of older workers HAS increased."\n2. The number of + N(nhiều) + V(ít) ≠ A number of + N(nhiều) + V(nhiều).\n3. V-ing làm chủ ngữ + V(ít):\n   "Building new parks improves mental well-being."\n4. Each / Every + N(ít) + V(ít):\n   "Every student needs access to reliable internet."\n5. Danh từ không đếm được (information, equipment, research, advice, traffic) + V(ít).',
          note: 'Cực kỳ hay gặp trong Task 1 ("The proportion of cars WAS...")!'
        }
      ],
      grammar: {
        tense: 'Áp dụng cho Hiện tại đơn (V/Vs, is/are, has/have) và Quá khứ đơn (was/were).',
        structures: [
          'The proportion/percentage/figure of + N(nhiều) + was/is/has...',
          'A growing number of commuters + prefer/use...',
          'Research suggests that... (KHÔNG viết "researches suggest").'
        ],
        connectors: ['The number of', 'A number of', 'The proportion of', 'Along with', 'As well as']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 6.5 áp dụng Hòa hợp Chủ - Vị',
        text: 'The proportion of university graduates choosing remote jobs has increased steadily in recent years. While a number of companies still prefer office-based teams, providing flexible hours remains a crucial factor in attracting young talent.'
      }
    },
    {
      id: 'gram-present-tenses',
      category: 'grammar',
      badge: 'Ngữ pháp • 8/15',
      title: 'Present Simple vs Present Continuous & Trạng từ tần suất',
      subtitle: 'Chia đúng thì cho sự thật vs xu hướng đang diễn ra + vị trí trạng từ + Play/Do/Go',
      keywords: ['present simple', 'present continuous', 'hien tai don', 'hien tai tiep dien', 'adverbs of frequency', 'play do go', 'currently', 'these days', 'grammar', 'ngu phap'],
      core: {
        essence: 'Trong IELTS Writing Task 2 & Speaking Part 1, giám khảo kiểm tra rất kỹ độ chính xác giữa Hiện tại đơn (sự thật, thói quen, ưu/nhược điểm lâu dài) và Hiện tại tiếp diễn (xu hướng đang biến đổi: currently, these days, right now, increasingly).',
        traps: [
          'Lỗi chia sai thì khi gặp dấu hiệu xu hướng: SAI "Currently, the number of online students increase" → ĐÚNG: "Currently, the number of online students is increasing."',
          'Đặt sai vị trí Trạng từ tần suất (always, usually, often, sometimes, rarely, never): Đứng SAU động từ "to be" (My flat is usually quiet) nhưng đứng TRƯỚC động từ thường (I rarely cook). SAI: "She goes to bed always early."',
          'Nhầm động từ "think": "What do you think of the show?" (hỏi quan điểm → Present Simple, không V-ing) vs "What are you thinking about?" (đang suy nghĩ trong đầu → Present Continuous).'
        ],
        checklist: [
          'Present Simple: Thói quen, sự thật hiển nhiên, ưu/nhược điểm bền vững, lịch trình.',
          'Present Continuous: Hành động đang xảy ra ngay lúc nói, tình huống tạm thời (this week), xu hướng đang phát triển (these days, currently, increasingly).',
          'Trạng từ tần suất: SAU "to be", TRƯỚC động từ thường.'
        ]
      },
      templates: [
        {
          part: '1. So sánh nhanh Present Simple vs Present Continuous (Task 2)',
          text: '• Sự thật / Ưu điểm lâu dài (Present Simple): "Online courses offer great flexibility and eliminate commuting costs."\n• Xu hướng đang diễn ra (Present Continuous): "These days, the number of students choosing online courses is increasing rapidly."\n• Kết hợp 2 thì trong 1 câu: "Although conventional schooling still remains important, online learning is becoming a popular alternative."',
          note: 'Cặp "remains (Stative — Present Simple) + is becoming (Ongoing trend — Present Continuous)" cực kỳ ăn điểm!'
        },
        {
          part: '2. Vị trí Trạng từ tần suất & Quy tắc Play / Do / Go',
          text: '• Thang tần suất: always (100%) → usually (90%) → often (70%) → sometimes (50%) → occasionally (30%) → rarely (10%) → never (0%).\n• Vị trí: My neighbourhood IS USUALLY tranquil. | I RARELY eat fast food.\n• Thể thao: PLAY + bóng/đối thủ (football, tennis, chess) | DO + cá nhân/võ (judo, karate, yoga, gymnastics) | GO + V-ing (swimming, cycling, fishing).',
          note: 'Kiểm tra kỹ lỗi "She is study" → phải là "She studies" (thói quen) hoặc "She is studying" (ngay lúc này).'
        }
      ],
      grammar: {
        tense: 'Present Simple (V / V-s/es) vs Present Continuous (am/is/are + V-ing).',
        structures: [
          'Currently / These days, [xu hướng] is becoming / is increasing...',
          'Although [sự thật - Present Simple], [xu hướng - Present Continuous].',
          'Subject + is/are + [adverb] + Adj | Subject + [adverb] + V.'
        ],
        connectors: ['Currently,', 'These days,', 'Increasingly,', 'Usually', 'Rarely', 'Although']
      },
      sample: {
        title: 'Đoạn mẫu áp dụng chuẩn Present Simple & Present Continuous',
        text: 'These days, the number of learners who choose digital platforms is increasing rapidly. Firstly, online education offers great flexibility and eliminates commuting costs. Although conventional schooling still remains crucial for young children, online learning is becoming a cost-effective alternative for busy adults.'
      }
    },
    {
      id: 'gram-conditionals',
      category: 'grammar',
      badge: 'Ngữ pháp • 9/15',
      title: 'Conditionals 1–2–3 (Câu điều kiện Giải pháp & Giả định)',
      subtitle: 'Dùng If loại 1 cho giải pháp, loại 2 cho giả định xã hội, loại 3 cho tiếc nuối',
      keywords: ['conditional', 'conditionals', 'if', 'cau dieu kien', 'unless', 'provided that', 'would', 'grammar', 'ngu phap'],
      core: {
        essence: 'Câu điều kiện là công cụ nhanh nhất để tăng điểm Grammatical Range (GRA) trong Task 2 & Speaking Part 3: Loại 1 nêu kết quả thực tế của giải pháp, Loại 2 giả định tình huống trái hiện tại, Loại 3 đánh giá quá khứ.',
        traps: [
          'Dùng "will" trong mệnh đề If: SAI "If governments will invest..." → ĐÚNG: "If governments invest..., traffic will decrease."',
          'Nhầm lẫn Loại 1 và Loại 2: Đưa giải pháp khả thi thì dùng Loại 1 (If + Present, will/can); giả định khó xảy ra ("Nếu không có Internet...") dùng Loại 2 (If + Past, would/could).',
          'Dùng "Unless" kèm thêm phủ định: SAI "Unless people do not recycle..." → ĐÚNG: "Unless people recycle..." (Unless = If ... not).'
        ],
        checklist: [
          'Loại 1 (Có thật): If + Present Simple, S + will / can / may + V0.',
          'Loại 2 (Giả định hiện tại): If + Past Simple (were), S + would / could + V0.',
          'Loại 3 (Giả định quá khứ): If + had + V3, S + would have + V3.'
        ]
      },
      templates: [
        {
          part: '3 mẫu Câu điều kiện ghi điểm ngay trong Task 2 & Speaking',
          text: '• Loại 1 (Giải pháp): If [chủ thể] [V hiện tại], [kết quả] will/can [V0].\n• Loại 2 (Giả định): If [điều kiện trái hiện tại - Past], [hệ quả] would [V0].\n• Loại 3 (Quá khứ): If [chính phủ] had [V3] earlier, [vấn đề] would not have [V3].',
          note: 'Có thể thay "If" bằng "Provided that" (với điều kiện là) hoặc "Unless" (trừ phi) để tránh lặp.'
        }
      ],
      grammar: {
        tense: 'Mệnh đề If KHÔNG bao giờ chia "will / would" — luôn lùi 1 bậc thì so với mệnh đề chính.',
        structures: [
          'Loại 1 (Giải pháp thực tế): If governments subsidize public transport, more commuters will leave their cars at home.',
          'Loại 2 (Giả định): If schools removed physical education, childhood obesity would rise significantly.',
          'Dùng Unless: Unless stricter laws are enforced, air pollution will continue to worsen.'
        ],
        connectors: ['If...', 'Unless...', 'Provided that...', 'Otherwise,', 'Without + N, S + would...']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 6.5 dùng Điều kiện Loại 1 & 2',
        text: 'If local authorities invest more in safe cycling lanes, many urban residents will choose bicycles for short journeys.\n\nConversely, if cities relied solely on private cars, air quality would deteriorate rapidly and commuting times would become unbearable.'
      }
    },
    {
      id: 'gram-participle',
      category: 'grammar',
      badge: 'Ngữ pháp • 10/15',
      title: 'Participle Clauses (Mệnh đề phân từ rút gọn)',
      subtitle: 'Rút gọn mệnh đề bằng V-ing (chủ động) & V3/ed (bị động) nâng Band 6.5+',
      keywords: ['participle', 'v-ing', 'v3', 'rut gon menh de', 'leading to', 'followed by', 'compared with', 'grammar', 'ngu phap'],
      core: {
        essence: 'Mệnh đề phân từ giúp gộp 2 câu đơn rời rạc thành 1 câu phức gọn sắc nét. Quy tắc vàng: dùng V-ing khi mang nghĩa CHỦ ĐỘNG (hoặc nêu kết quả), dùng V3/ed khi mang nghĩa BỊ ĐỘNG — và 2 vế phải chung chủ ngữ (trừ cụm kết quả ", leading to...").',
        traps: [
          'Lệch chủ ngữ (Dangling participle): SAI "Walking to school, the rain started" (mưa không thể đi bộ!) → ĐÚNG: "Walking to school, I got caught in the rain."',
          'Nhầm chủ động V-ing với bị động V3: SAI "Comparing with 2010, the figure rose" → ĐÚNG: "Compared with 2010, the figure rose." (số liệu ĐƯỢC so sánh).'
        ],
        checklist: [
          'V-ing rút gọn kết quả (Task 2): ..., leading to / resulting in / making it easier to...',
          'V3/ed rút gọn so sánh & bị động (Task 1): Followed by... / Compared with... / Faced with...',
          'Kiểm tra chủ ngữ vế sau có khớp với hành động V-ing/V3 ở đầu câu không.'
        ]
      },
      templates: [
        {
          part: '4 công thức Mệnh đề phân từ ăn điểm tức thì',
          text: '• Nêu kết quả (Task 2): [Mệnh đề 1], leading to / resulting in [hệ quả].\n• Bắt đầu số liệu (Task 1): Starting at [số đầu], [đối tượng] climbed to [số cuối].\n• So sánh bị động (Task 1): [Mục A] led at [số]%, followed closely by [Mục B] at [số]%.\n• Bị động đầu câu (Task 2): Faced with [thách thức], [chủ thể] need to [giải pháp].',
          note: 'Chỉ cần dùng 1–2 câu rút gọn phân từ trong bài là điểm Ngữ pháp (GRA) nhảy vọt rõ rệt!'
        }
      ],
      grammar: {
        tense: 'V-ing (chủ động) / V3-ed (bị động) không chia thì — thì chính nằm ở mệnh đề độc lập còn lại.',
        structures: [
          'V-ing chỉ kết quả: Factories release untreated waste, severely polluting nearby rivers.',
          'V3/ed chỉ bị động: Constructed in 2015, the new bridge reduced traffic congestion by half.',
          'Having + V3 (xảy ra trước): Having finished their degrees, many graduates seek internships abroad.'
        ],
        connectors: ['Starting at...', 'Followed by...', 'Compared with...', 'Faced with...', ', leading to...', ', resulting in...']
      },
      sample: {
        title: 'Ví dụ Band 6.5 dùng Participle Clauses trong Task 1 & 2',
        text: 'Starting at 25% in 2000, bus usage rose steadily to 48% in 2020, overtaking private cars as the leading mode of transport.\n\nFaced with rising housing costs, many young families are moving to suburban areas, leading to longer daily commutes.'
      }
    },
    {
      id: 'gram-articles',
      category: 'grammar',
      badge: 'Ngữ pháp • 11/15',
      title: 'Articles (a/an/the) & Danh từ không đếm được',
      subtitle: 'Sửa sạch lỗi thiếu "a/the" và lỗi thêm "s" vào advice, information, equipment',
      keywords: ['articles', 'a an the', 'mao tu', 'uncountable', 'khong dem duoc', 'information', 'equipment', 'research', 'grammar', 'ngu phap'],
      core: {
        essence: 'Người học Việt Nam rất hay bị trừ điểm vì tiếng Việt không có mạo từ (a/an/the) và hay đếm danh từ không đếm được. Chỉ cần thuộc 3 quy tắc mạo từ + 10 danh từ không đếm được hay thi nhất là tránh được hàng loạt lỗi vụn.',
        traps: [
          'Để danh từ đếm được số ít đứng trơ trọi không mạo từ: SAI "Government should build park" → ĐÚNG: "The government should build a park / parks."',
          'Thêm "a" hoặc "-s" vào danh từ không đếm được: SAI "an advice", "informations", "equipments", "researches", "knowledges" → ĐÚNG: "advice", "information", "equipment", "research", "knowledge".',
          'Dùng "the" trước danh từ số nhiều nói chung chung: SAI "The children love the games" → ĐÚNG: "Children love games."'
        ],
        checklist: [
          'A / An: Danh từ đếm được số ít nhắc lần đầu (chú ý phát âm: an hour, a university).',
          'The: Đối tượng đã xác định, duy nhất (the environment, the internet, the government) hoặc so sánh nhất (the highest).',
          'Zero article (không mạo từ): Danh từ số nhiều & không đếm được nói chung chung (Education is vital; Cars cause pollution).'
        ]
      },
      templates: [
        {
          part: '10 Danh từ Không đếm được cấm thêm "-s" trong IELTS',
          text: '• Học tập & Nghiên cứu: information | research | knowledge | advice | evidence\n• Đời sống & Cơ sở vật chất: equipment | furniture | accommodation | traffic | pollution',
          note: 'Muốn đếm hãy dùng: a piece of advice/information, a great deal of research, much/little (KHÔNG dùng many/few).'
        }
      ],
      grammar: {
        tense: 'Danh từ không đếm được luôn đi với động từ SỐ ÍT (is / was / has / shows).',
        structures: [
          'Nói chung chung (Zero article): Technology transforms modern workplaces. (KHÔNG viết "The technology").',
          'Xác định bằng "of" (Dùng The): The technology used in hospitals has improved rapidly.',
          'Lượng từ đúng: a large amount of / much / little + Uncountable; a large number of / many / few + Plural Countable.'
        ],
        connectors: ['The environment', 'The government', 'A great deal of', 'A piece of', 'An increasing number of']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 6.5 (Mạo từ & Danh từ không đếm được)',
        text: 'Recent research shows that reliable information helps consumers make smarter choices. Therefore, the government should invest a great deal of funding in modern medical equipment rather than relying on outdated facilities.'
      }
    },
    {
      id: 'gram-comparisons',
      category: 'grammar',
      badge: 'Ngữ pháp • 12/15',
      title: 'Advanced Comparisons (So sánh nâng cao Task 1 & 2)',
      subtitle: 'So sánh gấp lần, mức độ chênh lệch (far more / slightly) & so sánh kép The more...',
      keywords: ['comparison', 'comparisons', 'so sanh', 'twice as', 'far more', 'slightly', 'the more', 'task 1', 'grammar', 'ngu phap'],
      core: {
        essence: 'Ở Band 4.5–5.0, người học chỉ dùng "higher than" hoặc "more expensive than". Lên Band 6.5+ cần bổ sung trạng từ mức độ (significantly / slightly / far), so sánh gấp lần (twice as high as) và so sánh kép (The more..., the more...).',
        traps: [
          'Dùng "very" trước so sánh hơn: SAI "very higher than" / "more higher" → ĐÚNG: "much / far / significantly higher than".',
          'Sai công thức gấp lần: SAI "twice higher than" → ĐÚNG chuẩn học thuật: "twice as high as" (hoặc "double the figure for...").',
          'So sánh khập khiễng 2 đối tượng khác loại: SAI "The population of Tokyo is larger than London" → ĐÚNG: "...larger than THAT OF London."'
        ],
        checklist: [
          'Chênh lệch lớn: far / much / considerably / significantly + so sánh hơn.',
          'Chênh lệch nhỏ: slightly / marginally + so sánh hơn.',
          'So sánh song song tránh lặp danh từ: dùng "that of" (số ít) hoặc "those of" (số nhiều).'
        ]
      },
      templates: [
        {
          part: '4 mẫu So sánh ăn điểm Band 6.5–7.0',
          text: '• Gấp lần (Task 1): The figure for [A] was twice / three times as high as that for [B].\n• Mức độ (Task 1 & 2): [A] is significantly / slightly more [adj] than [B].\n• So sánh kép (Task 2): The more [S1 + V1], the more [S2 + V2].\n• Xếp hạng (Task 1): [A] was by far the largest [danh mục], at [số]%.',
          note: 'Nhớ cụm "by far the + so sánh nhất" (vượt trội hẳn so với phần còn lại) cực hợp cho Task 1!'
        }
      ],
      grammar: {
        tense: 'Linh hoạt theo mốc thời gian của bài.',
        structures: [
          'Gấp lần: Spending on food (40%) was twice as high as that on transport (20%).',
          'Chênh lệch nhỏ: Country A recorded a slightly higher rate than Country B.',
          'So sánh kép: The more convenient public transport becomes, the fewer private cars people use.'
        ],
        connectors: ['Twice as ... as', 'Significantly higher than', 'Slightly lower than', 'By far the most', 'Compared with']
      },
      sample: {
        title: 'Ví dụ Band 6.5 dùng So sánh nâng cao',
        text: 'In 2020, household spending on housing in Country A (38%) was nearly three times as high as that on entertainment (14%), making it by far the largest expense.\n\nIn general, the more affordable public transport becomes, the more willing commuters are to leave private vehicles at home.'
      }
    },
    {
      id: 'gram-past-perfect',
      category: 'grammar',
      badge: 'Ngữ pháp • 13/15',
      title: 'Past Simple vs Present Perfect (Quá khứ đơn vs HTHT)',
      subtitle: 'Phân biệt mốc thời gian đã đóng (in 2010) với kéo dài tới nay (since 2010)',
      keywords: ['past simple', 'present perfect', 'qua khu don', 'hien tai hoan thanh', 'since', 'for', 'in recent years', 'grammar', 'ngu phap'],
      core: {
        essence: 'Đây là cặp thì hay bị chia nhầm nhất trong Task 1 Maps (Quá khứ → Hiện tại), Mở bài Task 2 ("In recent years...") và Speaking Part 1. Quy tắc chốt: Có mốc thời gian ĐÃ CHẤM DỨT (in 2010, last year, ago) → Past Simple; Kéo dài ĐẾN HIỆN TẠI (since 2010, over the past decade, recently) → Present Perfect.',
        traps: [
          'Dùng Present Perfect với mốc năm quá khứ cụ thể: SAI "Online sales have increased in 2015" → ĐÚNG: "Online sales increased in 2015."',
          'Dùng Past Simple với "since / over the last 10 years": SAI "Since 2010, the city built two parks" → ĐÚNG: "Since 2010, the city has built two parks."',
          'Quên đổi sang Present Perfect ở phần Mở bài Task 2 có "In recent years": "In recent years, remote work HAS BECOME increasingly popular."'
        ],
        checklist: [
          'Past Simple (V2/ed): in 2010, between 1995 and 2015, last decade, two years ago.',
          'Present Perfect (has/have + V3): since 2010, over the past decade, in recent years, so far, recently.',
          'Cấu trúc kết hợp vàng (Speaking & Writing): Since + Past Simple, S + Present Perfect.'
        ]
      },
      templates: [
        {
          part: '3 ngữ cảnh dùng chuẩn Past Simple vs Present Perfect',
          text: '• Mở bài Task 2: Over the past decade, [xu hướng] has become increasingly common.\n• Map (Quá khứ → Hiện tại): Since [năm quá khứ], [công trình cũ] has been replaced by [công trình mới].\n• Kết hợp 2 thì: Since I moved to the city in 2022, my daily routine has changed dramatically.',
          note: 'Cặp "Since + Past Simple, Present Perfect" ăn điểm ngay cả ở Speaking Part 1 lẫn Writing!'
        }
      ],
      grammar: {
        tense: 'Past Simple (V2/ed — was/were + V3) vs Present Perfect (has/have + V3 — has/have been + V3).',
        structures: [
          'Mốc quá khứ đóng: Between 2000 and 2015, car sales dropped by 20%.',
          'Kéo dài tới hiện tại: Since 2015, solar power capacity has more than doubled.',
          'Bị động Map (Past → Now): The old factory has been converted into a community center.'
        ],
        connectors: ['In 2015,', 'Between X and Y,', 'Since 2015,', 'Over the past decade,', 'In recent years,']
      },
      sample: {
        title: 'Ví dụ Band 6.5 phối hợp 2 thì chuẩn xác',
        text: 'In 2010, the coastal town consisted mainly of small fishing shops. However, since the local council launched a redevelopment plan five years ago, the old port has been transformed into a modern marina and tourist numbers have surged.'
      }
    },
    {
      id: 'gram-gerund-inf',
      category: 'grammar',
      badge: 'Ngữ pháp • 14/15',
      title: 'Gerund (V-ing) vs To-Infinitive (to V)',
      subtitle: 'Dùng đúng V-ing hay to V sau động từ, giới từ & làm chủ ngữ học thuật',
      keywords: ['gerund', 'infinitive', 'v-ing', 'to v', 'avoid', 'suggest', 'encourage', 'allow', 'enable', 'grammar', 'ngu phap'],
      core: {
        essence: 'Chia sai V-ing / to V sau động từ phổ biến ("suggest to do", "avoid to buy", "allow do") là lỗi cực hay gặp ở Band 4.5–5.0. Học theo 3 nhóm động từ thực chiến IELTS dưới đây sẽ giải quyết gọn gàng.',
        traps: [
          'Sau giới từ dùng "to V": SAI "by reduce traffic", "interested in learn" → ĐÚNG: "by reducing traffic", "interested in learning" (MỌI giới từ + V-ing!).',
          'Nhầm "suggest / avoid / consider / enjoy": SAI "I suggest to invest..." → ĐÚNG: "I suggest investing..." (hoặc "suggest that governments should invest...").',
          'Quên tân ngữ với "allow / enable / encourage": ĐÚNG: "allow/enable/encourage + [Ai đó] + to V" (VD: allows students to learn).'
        ],
        checklist: [
          'Nhóm + V-ing: avoid, consider, enjoy, suggest, risk, keep, recommend, look forward to, be used to.',
          'Nhóm + to V: decide, tend, afford, manage, struggle, fail, aim, refuse.',
          'Nhóm + Object + to V: allow, enable, encourage, force, motivate, persuade.'
        ]
      },
      templates: [
        {
          part: '3 công thức V-ing & to V dùng nhiều nhất trong Writing',
          text: '• V-ing làm chủ ngữ (+ V số ít): [Investing in education] plays a vital role in...\n• Động từ + O + to V: [Công nghệ] enables/allows [người dùng] to [V0].\n• Giới từ + V-ing: Governments can cut emissions by [promoting public transport].',
          note: 'Cẩn thận chữ "to" là giới từ trong: "contribute to + V-ing", "lead to + V-ing", "be used to + V-ing"!'
        }
      ],
      grammar: {
        tense: 'Không đổi dạng theo thì — phụ thuộc vào động từ hoặc giới từ đứng ngay trước nó.',
        structures: [
          'Sau giới từ (+ V-ing): By implementing stricter fines, cities can deter illegal dumping.',
          'Cấu trúc Enable/Allow: Online platforms enable busy workers to acquire new qualifications.',
          'Cấu trúc Tend/Struggle (+ to V): Many teenagers struggle to manage their screen time effectively.'
        ],
        connectors: ['By + V-ing,', 'Instead of + V-ing,', 'In order to + V,', 'Enable + O + to V', 'Tend to + V']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 6.5 dùng đúng V-ing & to V',
        text: 'Investing in affordable childcare enables parents to return to work without sacrificing family stability. Instead of relying solely on private nurseries, local councils should consider expanding community centers to support working families.'
      }
    },
    {
      id: 'gram-inversion-cleft',
      category: 'grammar',
      badge: 'Ngữ pháp • 15/15',
      title: 'Inversion & Cleft Sentences (Đảo ngữ & Câu chẻ)',
      subtitle: '2 cấu trúc nhấn mạnh vừa tự nhiên vừa ăn điểm Band 6.5–7.0',
      keywords: ['inversion', 'dao ngu', 'cleft', 'cau che', 'not only', 'but also', 'it is that', 'only by', 'grammar', 'ngu phap'],
      core: {
        essence: 'Khi bạn đã chắc nền ngữ pháp cơ bản, thêm 1 câu Đảo ngữ ("Not only does it..., but it also...") hoặc 1 câu Chẻ ("It is [X] that...") trong bài Task 2 sẽ giúp điểm Ngữ pháp (GRA) nổi bật ngay lập tức mà vẫn tự nhiên.',
        traps: [
          'Quên đảo trợ động từ sau "Not only": SAI "Not only it saves time, but..." → ĐÚNG: "Not only DOES it save time, but it also cuts costs."',
          'Lạm dụng đảo ngữ 3–4 lần trong 1 bài → văn phong nặng nề, thiếu tự nhiên. Mỗi bài Task 2 chỉ cần tối đa 1 câu là hoàn hảo!',
          'Dùng sai đại từ trong Câu chẻ: "It is [sự việc/lý do] THAT..." (không dùng which).'
        ],
        checklist: [
          'Not only + trợ động từ (does/do/did/can/is) + S + V, but S + also + V.',
          'Only by + V-ing + trợ động từ (can/will) + S + V.',
          'It is [yếu tố nhấn mạnh] + that + V (Câu chẻ nhấn mạnh nguyên nhân/chủ thể).'
        ]
      },
      templates: [
        {
          part: '3 mẫu Đảo ngữ & Câu chẻ dễ áp dụng nhất cho Task 2',
          text: '• Đảo ngữ kép: Not only does [X] [V1 nguyên mẫu], but it also [V2].\n• Kết bài giải pháp: Only by [V-ing giải pháp] can [chủ thể] [V kết quả].\n• Câu chẻ nhấn mạnh: It is [nguyên nhân chính] that [gây ra vấn đề / thúc đẩy xu hướng].',
          note: 'Chỉ cần thuộc đúng 3 khung này và dùng 1 lần ở Body 2 hoặc Conclusion là đủ ấn tượng!'
        }
      ],
      grammar: {
        tense: 'Mượn trợ động từ đúng thì (does/do cho Hiện tại đơn, did cho Quá khứ đơn, can/will cho khuyết thiếu).',
        structures: [
          'Not only... but also: Not only does remote work save commuting time, but it also reduces office costs.',
          'Only by + V-ing: Only by combining strict laws with public education can cities reduce plastic waste.',
          'Cleft Sentence: It is the lack of affordable housing that forces many young adults to live with parents.'
        ],
        connectors: ['Not only..., but also...', 'Only by + V-ing, can...', 'It is ... that...']
      },
      sample: {
        title: 'Ví dụ chuẩn Band 7.0 dùng Đảo ngữ & Câu chẻ tự nhiên',
        text: 'Not only does expanding public green spaces improve urban air quality, but it also encourages residents to exercise regularly.\n\nUltimately, it is consistent long-term investment that transforms a crowded city into a livable community.'
      }
    }
  ];

  // =========================================================================
  // 3. IDEA & COLLOCATION ASSISTANT (7 Hot Topics × 6 Lenses)
  // =========================================================================
  const IDEA_TOPICS = [
    {
      id: 'education',
      title: 'Education & Online Learning',
      vi: 'Giáo dục & Học trực tuyến',
      lenses: {
        money: 'Giảm chi phí đi lại, thuê trọ và học phí so với lớp học truyền thống; tuy nhiên đòi hỏi chi phí ban đầu mua thiết bị và internet.',
        health: 'Học online quá lâu dễ gây mỏi mắt, đau lưng và thiếu vận động; ngược lại giúp giảm áp lực di chuyển mệt mỏi mỗi ngày.',
        time: 'Linh hoạt thời gian (flexibility), có thể xem lại bài giảng bất cứ lúc nào, đặc biệt phù hợp với người vừa học vừa làm.',
        education: 'Mở rộng cơ hội tiếp cận khóa học quốc tế (accessible education), nhưng đòi hỏi tính tự giác cao (personal discipline) để không sao nhãng.',
        society: 'Thu hẹp khoảng cách giáo dục giữa nông thôn và thành thị; nhưng làm giảm tương tác trực tiếp và kỹ năng giao tiếp xã hội.',
        environment: 'Giảm lượng giấy in tài liệu và khí thải từ việc di chuyển hàng ngày đến trường học.'
      },
      collocations: [
        { en: 'accessible education', vi: 'giáo dục dễ tiếp cận' },
        { en: 'self-paced learning', vi: 'học theo tốc độ cá nhân' },
        { en: 'personal discipline', vi: 'tính kỷ luật cá nhân' },
        { en: 'conventional classrooms', vi: 'lớp học truyền thống' },
        { en: 'financial burden', vi: 'gánh nặng tài chính' },
        { en: 'broaden one’s horizons', vi: 'mở rộng tầm nhìn/kiến thức' },
        { en: 'practical skills', vi: 'kỹ năng thực tế' },
        { en: 'academic performance', vi: 'kết quả học tập' }
      ]
    },
    {
      id: 'tech-ai',
      title: 'Technology & AI',
      vi: 'Công nghệ & Trí tuệ nhân tạo',
      lenses: {
        money: 'Tự động hóa giúp doanh nghiệp cắt giảm chi phí vận hành và tăng lợi nhuận, nhưng có thể khiến lao động phổ thông mất thu nhập.',
        health: 'AI hỗ trợ chẩn đoán bệnh nhanh và chính xác hơn; mặt trái là lệ thuộc màn hình gây rối loạn giấc ngủ và căng thẳng.',
        time: 'Xử lý công việc lặp đi lặp lại trong vài giây, giải phóng thời gian để con người tập trung vào sáng tạo.',
        education: 'Cá nhân hóa lộ trình học tập cho từng học sinh, nhưng lạm dụng AI dễ làm suy giảm tư duy phản biện.',
        society: 'Kết nối toàn cầu nhanh chóng; song đặt ra thách thức lớn về quyền riêng tư dữ liệu và tin giả (misinformation).',
        environment: 'Công nghệ thông minh tối ưu lưới điện sạch; nhưng các trung tâm dữ liệu AI tiêu thụ lượng điện và nước khổng lồ.'
      },
      collocations: [
        { en: 'artificial intelligence', vi: 'trí tuệ nhân tạo' },
        { en: 'heavily reliant on', vi: 'phụ thuộc nặng nề vào' },
        { en: 'routine tasks', vi: 'công việc lặp đi lặp lại' },
        { en: 'data privacy', vi: 'quyền riêng tư dữ liệu' },
        { en: 'boost productivity', vi: 'tăng năng suất làm việc' },
        { en: 'human judgment', vi: 'sự phán đoán của con người' },
        { en: 'critical thinking', vi: 'tư duy phản biện' },
        { en: 'digital divide', vi: 'khoảng cách công nghệ' }
      ]
    },
    {
      id: 'environment',
      title: 'Environment & Climate',
      vi: 'Môi trường & Biến đổi khí hậu',
      lenses: {
        money: 'Đầu tư năng lượng tái tạo tốn kém ban đầu nhưng tiết kiệm chi phí y tế và thiệt hại thiên tai về lâu dài.',
        health: 'Giảm ô nhiễm không khí và nguồn nước giúp hạn chế các bệnh hô hấp và nâng cao chất lượng sống.',
        time: 'Chuyển đổi sang thói quen xanh (phân loại rác, đi xe buýt) cần thời gian thích nghi và thay đổi hành vi.',
        education: 'Đưa giáo dục môi trường vào trường học giúp hình thành ý thức bảo vệ thiên nhiên từ thế hệ trẻ.',
        society: 'Cần sự phối hợp giữa chính phủ (luật thuế, ưu đãi) và ý thức tiêu dùng bền vững của mỗi công dân.',
        environment: 'Cắt giảm khí thải carbon (carbon emissions), bảo vệ đa dạng sinh học và hạn chế rác thải nhựa dùng một lần.'
      },
      collocations: [
        { en: 'carbon emissions', vi: 'khí thải carbon' },
        { en: 'renewable energy', vi: 'năng lượng tái tạo' },
        { en: 'single-use plastics', vi: 'nhựa dùng một lần' },
        { en: 'mitigate climate change', vi: 'giảm nhẹ biến đổi khí hậu' },
        { en: 'tax incentives', vi: 'ưu đãi thuế' },
        { en: 'sustainable lifestyle', vi: 'lối sống bền vững' },
        { en: 'stricter regulations', vi: 'quy định nghiêm ngặt hơn' },
        { en: 'public awareness', vi: 'nhận thức cộng đồng' }
      ]
    },
    {
      id: 'work-remote',
      title: 'Work & Remote Work',
      vi: 'Công việc & Làm việc từ xa',
      lenses: {
        money: 'Nhân viên tiết kiệm tiền xăng xe, ăn trưa; công ty giảm chi phí thuê văn phòng đắt đỏ tại trung tâm.',
        health: 'Giảm stress kẹt xe, có thêm thời gian tập thể dục; nhưng ranh giới công việc - nghỉ ngơi dễ bị xóa nhòa gây kiệt sức (burnout).',
        time: 'Tiết kiệm 1–2 giờ di chuyển mỗi ngày (eliminate daily commute), tăng sự linh hoạt chăm sóc gia đình.',
        education: 'Khuyến khích tự học kỹ năng số, nhưng nhân viên mới khó học hỏi trực tiếp từ đồng nghiệp giàu kinh nghiệm.',
        society: 'Cho phép tuyển dụng nhân tài ở mọi vùng miền; mặt trái là cảm giác cô lập xã hội (social isolation) và giảm gắn kết đội nhóm.',
        environment: 'Ít phương tiện cá nhân ra đường giờ cao điểm giúp giảm rõ rệt kẹt xe và ô nhiễm đô thị.'
      },
      collocations: [
        { en: 'work-life balance', vi: 'cân bằng công việc - cuộc sống' },
        { en: 'daily commute', vi: 'việc đi làm hằng ngày' },
        { en: 'flexible working hours', vi: 'giờ làm việc linh hoạt' },
        { en: 'social isolation', vi: 'sự cô lập xã hội' },
        { en: 'team bonding', vi: 'sự gắn kết đội nhóm' },
        { en: 'job satisfaction', vi: 'sự hài lòng trong công việc' },
        { en: 'career progression', vi: 'sự thăng tiến sự nghiệp' },
        { en: 'office expenses', vi: 'chi phí văn phòng' }
      ]
    },
    {
      id: 'health',
      title: 'Health & Lifestyle',
      vi: 'Sức khỏe & Lối sống',
      lenses: {
        money: 'Phòng bệnh bằng ăn uống lành mạnh và tập luyện rẻ hơn rất nhiều so với chi phí điều trị bệnh mãn tính.',
        health: 'Lối sống ít vận động (sedentary lifestyle) và đồ ăn nhanh làm tăng béo phì, tiểu đường và bệnh tim mạch.',
        time: 'Nhịp sống bận rộn (hectic lifestyle) khiến nhiều người chọn đồ ăn chế biến sẵn thay vì tự nấu ở nhà.',
        education: 'Thiếu kiến thức dinh dưỡng cơ bản khiến giới trẻ dễ bị ảnh hưởng bởi quảng cáo đồ uống có đường.',
        society: 'Hệ thống y tế công bị quá tải khi tỷ lệ bệnh mãn tính tăng; công viên và khu thể thao cộng đồng đóng vai trò thiết yếu.',
        environment: 'Khuyến khích đi bộ, đạp xe và ăn nhiều thực phẩm thực vật vừa tốt cho sức khỏe vừa giảm khí thải.'
      },
      collocations: [
        { en: 'sedentary lifestyle', vi: 'lối sống ít vận động' },
        { en: 'mental well-being', vi: 'sức khỏe tinh thần' },
        { en: 'balanced diet', vi: 'chế độ ăn cân bằng' },
        { en: 'hectic schedule', vi: 'lịch trình bận rộn' },
        { en: 'processed food', vi: 'thực phẩm chế biến sẵn' },
        { en: 'preventive healthcare', vi: 'chăm sóc sức khỏe dự phòng' },
        { en: 'regular physical activity', vi: 'hoạt động thể chất đều đặn' },
        { en: 'detrimental to health', vi: 'có hại cho sức khỏe' }
      ]
    },
    {
      id: 'transport',
      title: 'Transport & Cities',
      vi: 'Giao thông & Đô thị hóa',
      lenses: {
        money: 'Giao thông công cộng giá rẻ (affordable) giúp người lao động tiết kiệm đáng kể so với nuôi xe hơi cá nhân.',
        health: 'Khói bụi và tiếng ồn giao thông gây căng thẳng và bệnh phổi; phố đi bộ khuyến khích người dân vận động.',
        time: 'Tắc nghẽn giao thông (traffic congestion) lãng phí hàng triệu giờ lao động mỗi năm tại các siêu đô thị.',
        education: 'Sinh viên dễ dàng tiếp cận trường học, thư viện khi mạng lưới xe buýt và tàu điện phủ rộng.',
        society: 'Đô thị hóa nhanh tạo nhiều việc làm nhưng gây áp lực lên nhà ở giá rẻ và hạ tầng công cộng.',
        environment: 'Chuyển từ xe cá nhân sang tàu điện/xe buýt điện là giải pháp bền vững nhất để giảm khí thải đô thị.'
      },
      collocations: [
        { en: 'traffic congestion', vi: 'tắc nghẽn giao thông' },
        { en: 'public transport network', vi: 'mạng lưới giao thông công cộng' },
        { en: 'pedestrian zones', vi: 'khu phố đi bộ' },
        { en: 'urban planning', vi: 'quy hoạch đô thị' },
        { en: 'rush hours', vi: 'giờ cao điểm' },
        { en: 'affordable housing', vi: 'nhà ở giá phải chăng' },
        { en: 'private vehicles', vi: 'phương tiện cá nhân' },
        { en: 'sustainable infrastructure', vi: 'hạ tầng bền vững' }
      ]
    },
    {
      id: 'culture',
      title: 'Culture & Society',
      vi: 'Văn hóa & Xã hội',
      lenses: {
        money: 'Bảo tồn di sản văn hóa và lễ hội truyền thống giúp thu hút du lịch, tạo nguồn thu lớn cho kinh tế địa phương.',
        health: 'Tham gia hoạt động nghệ thuật, âm nhạc và lễ hội cộng đồng giúp giảm căng thẳng và tăng cảm giác hạnh phúc.',
        time: 'Nhịp sống hiện đại khiến giới trẻ ít có thời gian tìm hiểu phong tục truyền thống nếu không được đổi mới cách truyền tải.',
        education: 'Học lịch sử và văn hóa địa phương tại trường giúp thế hệ trẻ trân trọng bản sắc dân tộc (cultural identity).',
        society: 'Toàn cầu hóa tăng cường giao lưu đa văn hóa nhưng cũng đe dọa làm mai một ngôn ngữ và nghề thủ công truyền thống.',
        environment: 'Du lịch văn hóa cần được quản lý bền vững để tránh rác thải và hư hại các di tích cổ.'
      },
      collocations: [
        { en: 'cultural identity', vi: 'bản sắc văn hóa' },
        { en: 'preserve traditions', vi: 'bảo tồn truyền thống' },
        { en: 'cultural heritage', vi: 'di sản văn hóa' },
        { en: 'local economy', vi: 'kinh tế địa phương' },
        { en: 'sense of belonging', vi: 'cảm giác thuộc về cộng đồng' },
        { en: 'traditional crafts', vi: 'nghề thủ công truyền thống' },
        { en: 'globalization', vi: 'toàn cầu hóa' },
        { en: 'younger generations', vi: 'các thế hệ trẻ' }
      ]
    },
    {
      id: 'hobbies',
      title: 'Hobbies & Leisure',
      vi: 'Sở thích & Thời gian rảnh',
      lenses: {
        money: 'Nhiều sở thích lành mạnh như chạy bộ, đọc sách, đạp xe không tốn nhiều tiền; một số môn chuyên sâu cần đầu tư dụng cụ nhưng xứng đáng về lâu dài.',
        health: 'Hoạt động ngoài trời có tác dụng kỳ diệu (do wonders for) cho cả thể chất lẫn tinh thần, giúp giải tỏa căng thẳng (release stress) và giảm nguy cơ bệnh tật về lâu dài.',
        time: 'Lịch trình bận rộn (hectic schedule) khiến nhiều người tham công tiếc việc (workaholic) khó dành thời gian rảnh, nên cần tận dụng tối đa (make the most of) buổi tối và cuối tuần.',
        education: 'Theo đuổi một sở thích mới (pursue a hobby) như làm gốm, chơi nhạc cụ hay học ngoại ngữ giúp rèn tính kiên nhẫn và mở rộng kỹ năng sống.',
        society: 'Các hoạt động cộng đồng trong công viên quy tụ người từ mọi tầng lớp xã hội (people from all walks of life), còn dã ngoại cuối tuần giúp củng cố gắn kết gia đình (strengthen family ties).',
        environment: 'Các hoạt động gần gũi thiên nhiên như đi bộ đường dài, đạp xe hay làm vườn vừa thân thiện môi trường vừa nâng cao ý thức bảo vệ không gian xanh.'
      },
      collocations: [
        { en: 'do wonders for', vi: 'có tác dụng kỳ diệu cho' },
        { en: 'recharge my batteries', vi: 'nạp lại năng lượng' },
        { en: 'release stress', vi: 'giải tỏa căng thẳng' },
        { en: 'make the most of', vi: 'tận dụng tối đa' },
        { en: 'people from all walks of life', vi: 'người từ mọi tầng lớp xã hội' },
        { en: 'strengthen family ties', vi: 'củng cố gắn kết gia đình' },
        { en: 'pursue a hobby', vi: 'theo đuổi một sở thích' },
        { en: 'cosy atmosphere', vi: 'bầu không khí ấm cúng' },
        { en: 'keep a healthy work-life balance', vi: 'duy trì cân bằng công việc - cuộc sống' },
        { en: 'unconventional hobby', vi: 'sở thích độc đáo / khác biệt' }
      ]
    },
    {
      id: 'accommodation',
      title: 'Accommodation & Housing',
      vi: 'Nhà ở & Nơi sinh sống',
      lenses: {
        money: 'Giá nhà đất cao (high property prices) ở trung tâm khiến người trẻ chọn chung cư; nhà riêng có giá trị bán lại tốt hơn nhưng chi phí bảo trì (maintenance costs) cao hơn.',
        health: 'Khu dân cư yên tĩnh (tranquil residential area) với nhiều ánh sáng tự nhiên (natural light) giúp phục hồi năng lượng; ngược lại ô nhiễm tiếng ồn và tường chung (shared walls) dễ gây căng thẳng.',
        time: 'Sống gần nơi làm việc (in the vicinity of / within walking distance of) tiết kiệm hàng giờ di chuyển mỗi ngày; chung cư cũng ít tốn công bảo trì (low maintenance).',
        education: 'Không gian học tập yên tĩnh tuyệt đối (total silence) và gần thư viện/trường học là ưu tiên hàng đầu (top priority) của sinh viên.',
        society: 'Chung cư dễ xây dựng cảm giác gắn kết cộng đồng (a sense of community) nhờ tiện ích chung (communal facilities), trong khi nhà riêng mang lại sự riêng tư và tự do sửa chữa (freedom over renovations).',
        environment: 'Xây tòa chung cư cao tầng (high-rise apartment blocks) tiết kiệm quỹ đất đô thị so với nhà mặt đất dàn trải, giữ lại nhiều đất cho công viên và cây xanh.'
      },
      collocations: [
        { en: 'detached / terraced house', vi: 'nhà riêng biệt / nhà phố liền kề' },
        { en: 'high-rise apartment', vi: 'căn hộ chung cư cao tầng' },
        { en: 'modern amenities', vi: 'tiện nghi hiện đại' },
        { en: 'within walking distance of', vi: 'gần đến mức đi bộ được' },
        { en: 'in the vicinity of', vi: 'ở vùng lân cận' },
        { en: 'tranquil residential area', vi: 'khu dân cư yên bình' },
        { en: 'on the outskirts of the city', vi: 'ở vùng ngoại ô thành phố' },
        { en: 'a sense of community', vi: 'cảm giác gắn kết cộng đồng' },
        { en: 'high property prices', vi: 'giá nhà đất cao' },
        { en: 'low maintenance', vi: 'ít tốn công bảo trì' }
      ]
    },
    {
      id: 'government',
      title: 'Government & Public Spending',
      vi: 'Chính phủ & Chi tiêu công',
      lenses: {
        money: 'Ngân sách công có hạn (limited public budgets), nên chính phủ phải ưu tiên thiết yếu (y tế, giáo dục, hạ tầng) trước khi chi cho dự án biểu tượng hay nghệ thuật.',
        health: 'Đầu tư phòng bệnh và bệnh viện công giúp giảm gánh nặng chi phí y tế dài hạn cho toàn xã hội.',
        time: 'Các dự án hạ tầng công cộng (metro, điện sạch) cần nhiều năm để thấy hiệu quả nhưng mang lại lợi ích hàng thập kỷ.',
        education: 'Học bổng công lập và trường miễn phí tạo cơ hội bình đẳng cho học sinh thu nhập thấp phát huy tài năng.',
        society: 'Thuế công bằng và trợ cấp đúng đối tượng (targeted subsidies) giúp thu hẹp bất bình đẳng giàu nghèo và ổn định xã hội.',
        environment: 'Nhà nước có thể dùng thuế carbon và trợ giá năng lượng xanh để thúc đẩy doanh nghiệp chuyển đổi bền vững.'
      },
      collocations: [
        { en: 'allocate public funds', vi: 'phân bổ ngân sách công' },
        { en: 'taxpayers’ money', vi: 'tiền thuế của người dân' },
        { en: 'essential public services', vi: 'dịch vụ công thiết yếu' },
        { en: 'targeted subsidies', vi: 'trợ cấp đúng đối tượng' },
        { en: 'government intervention', vi: 'sự can thiệp của chính phủ' },
        { en: 'long-term investment', vi: 'đầu tư dài hạn' },
        { en: 'enforce strict laws', vi: 'thực thi luật nghiêm ngặt' },
        { en: 'financial priorities', vi: 'ưu tiên tài chính' }
      ]
    },
    {
      id: 'crime',
      title: 'Crime & Law',
      vi: 'Tội phạm & Pháp luật',
      lenses: {
        money: 'Nghèo đói và thất nghiệp là nguyên nhân gốc đẩy nhiều người vào con đường phạm pháp; nuôi tù nhân cũng tiêu tốn ngân sách công lớn.',
        health: 'Lạm dụng chất kích thích và rối loạn tâm lý không được điều trị làm gia tăng nguy cơ bạo lực và tái phạm.',
        time: 'Án tù dài chỉ răn đe ngắn hạn; các chương trình giáo dục & dạy nghề trong trại giam mất thời gian hơn nhưng giảm tỷ lệ tái phạm bền vững.',
        education: 'Đào tạo nghề và phục hồi nhân phẩm (rehabilitation programs) giúp người từng phạm tội tái hòa nhập và kiếm sống lương thiện.',
        society: 'Kết hợp giữa hình phạt đủ sức răn đe (deterrent) cho tội nghiêm trọng và lao động công ích cho tội nhẹ giúp giữ an toàn cộng đồng.',
        environment: 'Chiếu sáng đường phố tốt, không gian công cộng sạch đẹp và camera giám sát giúp giảm rõ rệt tội phạm đường phố.'
      },
      collocations: [
        { en: 'commit a crime', vi: 'phạm tội' },
        { en: 'rehabilitation programs', vi: 'chương trình cải tạo / phục hồi' },
        { en: 'act as a deterrent', vi: 'đóng vai trò răn đe' },
        { en: 'juvenile delinquency', vi: 'tội phạm vị thành niên' },
        { en: 'reoffending rate', vi: 'tỷ lệ tái phạm' },
        { en: 'community service', vi: 'lao động công ích' },
        { en: 'law-abiding citizens', vi: 'công dân tuân thủ pháp luật' },
        { en: 'root causes of crime', vi: 'nguyên nhân gốc rễ của tội phạm' }
      ]
    },
    {
      id: 'economy',
      title: 'Economy & Globalization',
      vi: 'Kinh tế & Toàn cầu hóa',
      lenses: {
        money: 'Thương mại quốc tế mang lại hàng hóa giá rẻ và vốn đầu tư nước ngoài, nhưng tạo áp lực cạnh tranh gay gắt lên doanh nghiệp nhỏ trong nước.',
        health: 'Tăng trưởng kinh tế nâng cao mức sống và khả năng tiếp cận chăm sóc y tế, song áp lực cạnh tranh dễ gây căng thẳng nghề nghiệp.',
        time: 'Chuỗi cung ứng toàn cầu giúp vận chuyển hàng hóa nhanh chóng xuyên biên giới chỉ trong vài ngày.',
        education: 'Toàn cầu hóa mở rộng cơ hội du học, trao đổi học thuật và nâng chuẩn kỹ năng lao động quốc tế.',
        society: 'Tạo hàng triệu việc làm mới nhưng có nguy cơ gia tăng bất bình đẳng thu nhập (income inequality) và làm đồng nhất văn hóa tiêu dùng.',
        environment: 'Vận tải hàng hóa đường dài xuyên lục địa làm tăng mạnh khí thải carbon và khai thác tài nguyên quá mức.'
      },
      collocations: [
        { en: 'economic growth', vi: 'tăng trưởng kinh tế' },
        { en: 'multinational corporations', vi: 'các tập đoàn đa quốc gia' },
        { en: 'income inequality', vi: 'bất bình đẳng thu nhập' },
        { en: 'cost of living', vi: 'chi phí sinh hoạt' },
        { en: 'global supply chains', vi: 'chuỗi cung ứng toàn cầu' },
        { en: 'small local businesses', vi: 'doanh nghiệp nhỏ địa phương' },
        { en: 'living standards', vi: 'mức sống' },
        { en: 'competitive job market', vi: 'thị trường lao động cạnh tranh' }
      ]
    },
    {
      id: 'media',
      title: 'Media & Social Networks',
      vi: 'Truyền thông & Mạng xã hội',
      lenses: {
        money: 'Mạng xã hội giúp doanh nghiệp nhỏ quảng cáo chi phí thấp (cost-effective marketing), nhưng thuật toán quảng cáo dễ kích thích mua sắm bốc đồng.',
        health: 'So sánh ngoại hình và lối sống hào nhoáng trên mạng gây tự ti, lo âu và thiếu ngủ ở giới trẻ.',
        time: 'Cập nhật tin tức tức thời mọi lúc mọi nơi, nhưng lướt video ngắn dễ gây nghiện và ngốn hàng giờ mỗi ngày.',
        education: 'Học hỏi miễn phí từ chuyên gia toàn cầu, nhưng cần kỹ năng kiểm chứng thông tin (media literacy) để tránh tin giả.',
        society: 'Kết nối cộng đồng cùng sở thích và lan tỏa chiến dịch thiện nguyện nhanh chóng; mặt trái là bắt nạt mạng (cyberbullying) và phân cực ý kiến.',
        environment: 'Báo điện tử giảm đáng kể lượng giấy in báo truyền thống hàng ngày.'
      },
      collocations: [
        { en: 'spread of misinformation', vi: 'sự lan truyền tin giả' },
        { en: 'verify reliable sources', vi: 'kiểm chứng nguồn tin đáng tin cậy' },
        { en: 'media literacy', vi: 'kỹ năng đọc hiểu & lọc tin truyền thông' },
        { en: 'social comparison', vi: 'sự so sánh bản thân trên mạng xã hội' },
        { en: 'online privacy', vi: 'quyền riêng tư trực tuyến' },
        { en: 'target audience', vi: 'khán giả / khách hàng mục tiêu' },
        { en: 'viral content', vi: 'nội dung lan truyền mạnh' },
        { en: 'face-to-face communication', vi: 'giao tiếp trực tiếp mặt đối mặt' }
      ]
    },
    {
      id: 'science-health',
      title: 'Science & Public Health',
      vi: 'Khoa học & Y tế cộng đồng',
      lenses: {
        money: 'Nghiên cứu khoa học và vắc-xin tốn chi phí R&D lớn ban đầu nhưng tiết kiệm hàng tỷ đô la chi phí điều trị bệnh về sau.',
        health: 'Tiến bộ y sinh kéo dài tuổi thọ trung bình (life expectancy), kiểm soát dịch bệnh và điều trị sớm nhiều căn bệnh hiểm nghèo.',
        time: 'Chẩn đoán sớm bằng công nghệ và khám bệnh từ xa (telemedicine) rút ngắn thời gian chờ đợi ở bệnh viện.',
        education: 'Truyền thông sức khỏe cộng đồng giúp người dân hiểu về dinh dưỡng cân bằng và phòng ngừa bệnh mãn tính.',
        society: 'Dân số già hóa (ageing population) đặt áp lực lớn lên hệ thống y tế công và quỹ hưu trí quốc gia.',
        environment: 'Nghiên cứu khoa học giúp phát triển vật liệu sinh học phân hủy tự nhiên và công nghệ lọc nước sạch.'
      },
      collocations: [
        { en: 'scientific breakthroughs', vi: 'đột phá khoa học' },
        { en: 'preventive healthcare', vi: 'y tế dự phòng' },
        { en: 'life expectancy', vi: 'tuổi thọ trung bình' },
        { en: 'ageing population', vi: 'dân số già hóa' },
        { en: 'medical funding', vi: 'ngân sách y tế' },
        { en: 'balanced diet', vi: 'chế độ ăn cân bằng' },
        { en: 'chronic illnesses', vi: 'bệnh mãn tính' },
        { en: 'public health campaigns', vi: 'chiến dịch y tế cộng đồng' }
      ]
    },
    {
      id: 'family',
      title: 'Family & Generations',
      vi: 'Gia đình & Thế hệ',
      lenses: {
        money: 'Gia đình đa thế hệ (extended families) chia sẻ tiền nhà và chi phí chăm trẻ; ngược lại gia đình hạt nhân có tự chủ tài chính cao hơn.',
        health: 'Bữa cơm gia đình đều đặn và sự quan tâm từ người thân giúp cải thiện sức khỏe tinh thần cho cả trẻ nhỏ lẫn người cao tuổi.',
        time: 'Áp lực công việc khiến cha mẹ ít thời gian chất lượng (quality time) trò chuyện cùng con cái mỗi tối.',
        education: 'Gia đình là môi trường đầu tiên hình thành nhân cách, thói quen đọc sách và kỹ năng ứng xử cho trẻ.',
        society: 'Khoảng cách thế hệ (generation gap) về quan điểm nghề nghiệp và công nghệ cần được thu hẹp bằng sự lắng nghe tôn trọng từ hai phía.',
        environment: 'Thói quen tiết kiệm điện, hạn chế rác thải và ăn uống lành mạnh được truyền tự nhiên nhất từ cha mẹ sang con cái.'
      },
      collocations: [
        { en: 'generation gap', vi: 'khoảng cách thế hệ' },
        { en: 'nuclear / extended family', vi: 'gia đình hạt nhân / đa thế hệ' },
        { en: 'spend quality time', vi: 'dành thời gian chất lượng bên nhau' },
        { en: 'parental guidance', vi: 'sự định hướng từ cha mẹ' },
        { en: 'upbringing', vi: 'sự nuôi dạy từ nhỏ' },
        { en: 'close-knit family', vi: 'gia đình gắn bó khăng khít' },
        { en: 'bridge the gap', vi: 'thu hẹp khoảng cách' },
        { en: 'mutual respect', vi: 'sự tôn trọng lẫn nhau' }
      ]
    }
  ];

  const LENS_META = [
    { key: 'money', label: 'Tiền bạc & Kinh tế', short: 'Money' },
    { key: 'health', label: 'Sức khỏe', short: 'Health' },
    { key: 'time', label: 'Thời gian & Tiện lợi', short: 'Time' },
    { key: 'education', label: 'Giáo dục & Kỹ năng', short: 'Education' },
    { key: 'society', label: 'Xã hội', short: 'Society' },
    { key: 'environment', label: 'Môi trường', short: 'Environment' }
  ];

  // Common A1-B1 words excluded from heuristic unknown-word detection in Scanner
  const BASIC_WORDS_45 = new Set([
    'about','above','across','after','again','against','almost','alone','along','already','also','always','among','amount','animal','another','answer','anyone','anything','around','arrive','article','artist','because','become','before','begin','behind','believe','below','between','beyond','biggest','billion','bottle','bottom','bought','branch','breakfast','bridge','bright','bring','brother','brought','budget','build','building','business','camera','cannot','capital','career','careful','center','centre','century','certain','chance','change','charge','cheap','check','child','children','choice','choose','church','cinema','circle','citizen','cities','class','clean','clear','clearly','climb','clock','close','clothes','cloud','coffee','collect','college','color','colour','column','coming','common','company','compare','complete','computer','concern','connect','consider','continue','control','corner','correct','cost','could','country','countries','couple','course','cover','create','culture','current','custom','customer','daily','damage','danger','daughter','decide','decision','degree','deliver','demand','depend','describe','design','detail','develop','device','different','difficult','dinner','direct','direction','discover','discuss','disease','distance','doctor','dollar','double','dragon','dream','dress','drink','drive','driver','during','early','earth','easily','eastern','eating','economy','editor','effect','effort','eight','either','electric','element','eleven','email','employ','empty','enable','energy','engine','english','enjoy','enough','enter','entire','equal','escape','especially','essay','europe','evening','event','every','everyone','everything','example','except','excite','excuse','exercise','exist','expect','expense','expert','explain','express','extra','factor','factory','failed','family','famous','farmer','father','faster','feature','feeling','female','fewer','field','fifteen','fifty','fight','figure','final','finally','finance','finding','finger','finish','first','flight','floor','flower','focus','follow','football','force','foreign','forest','forget','formal','former','forty','forward','found','fourteen','fourth','frame','freedom','friend','friendly','front','fruit','fully','funny','future','garden','gather','general','gentle','getting','giant','given','glass','global','going','golden','goods','govern','grade','grand','grass','great','green','ground','group','growth','guard','guess','guest','guide','habit','happen','happy','hardly','having','health','healthy','heard','heart','heavy','height','hello','helpful','herself','higher','himself','history','hobby','holiday','honest','hopefully','horse','hospital','hotel','house','housing','however','human','hundred','hungry','husband','ideas','image','imagine','impact','import','improve','include','income','increase','indeed','indoor','industry','inform','inside','instead','interest','internet','into','invite','island','issue','itself','jacket','joining','journal','journey','judge','juice','junior','keeping','kitchen','knowing','knowledge','label','labour','language','large','largely','larger','largest','later','latest','laugh','launch','lawyer','leader','learn','learning','least','leave','leaving','lecture','legal','leisure','length','lesson','letter','level','library','licence','license','lifestyle','light','likely','limit','linked','listen','little','living','local','locate','location','lonely','longer','looking','lower','lucky','lunch','machine','magazine','mainly','maintain','major','majority','maker','making','manage','manager','manner','manual','market','married','master','match','material','matter','maybe','meaning','measure','media','medical','medium','meeting','member','memory','mental','mention','message','metal','method','middle','might','million','minor','minute','mirror','missing','mistake','mixed','mobile','model','modern','moment','money','monitor','month','monthly','moral','morning','mostly','mother','motor','mountain','mouse','mouth','movement','movie','moving','music','musical','myself','nation','national','native','natural','nature','nearby','nearly','necessary','needed','negative','neither','nervous','network','never','newest','newspaper','night','ninety','nobody','noise','normal','north','northern','nothing','notice','novel','nowhere','number','nurse','object','obtain','obvious','occasion','ocean','offer','office','officer','official','often','older','oldest','online','opening','operate','opinion','option','orange','order','ordinary','organ','organic','original','other','others','ought','outside','overall','owner','package','paint','painting','paper','parent','parking','partly','partner','party','passage','passed','passenger','passing','patient','pattern','paying','payment','peace','people','percent','perfect','perform','perhaps','period','permit','person','personal','phone','photo','phrase','physical','piano','picture','piece','pilot','place','plain','planet','planned','planning','plant','plastic','plate','player','playing','please','plenty','pocket','point','police','policy','polite','popular','portion','position','positive','possible','possibly','postal','potato','pound','power','powerful','practice','prefer','prepare','present','press','pretty','prevent','price','pride','primary','prince','print','prison','private','prize','probably','problem','process','produce','product','profile','profit','program','project','promise','promote','proper','property','protect','proud','prove','provide','public','publish','pupil','purple','purpose','putting','quality','quarter','queen','question','quick','quickly','quiet','quite','radio','railway','raise','range','rapid','rarely','rather','rating','reach','react','reader','reading','ready','reality','realize','really','reason','receive','recent','recently','recipe','record','recover','reduce','refer','reflect','reform','refuse','regard','region','regular','reject','relate','related','relation','relative','relax','release','relevant','relief','religion','remain','remark','remember','remind','remote','remove','repair','repeat','replace','reply','report','request','require','rescue','research','reserve','resident','resist','resolve','resort','resource','respect','respond','response','result','retail','retain','retire','return','reveal','review','reward','rhythm','right','river','robot','rocket','roman','rough','round','route','routine','royal','rural','safety','sailing','salad','salary','sample','sandwich','satisfy','saturday','saving','saying','scale','scene','schedule','scheme','school','science','scientist','score','screen','search','season','second','secret','section','sector','secure','security','seeing','seeking','seems','select','seller','selling','senate','sender','senior','sense','sentence','separate','series','serious','servant','serve','service','session','setting','settle','seven','seventeen','seventy','several','severe','shadow','shake','shall','shape','share','sharp','sheet','shelf','shell','shelter','shift','shine','shirt','shock','shoot','shopping','short','shortly','should','shoulder','shout','showing','shower','sight','signal','silence','silent','silver','similar','simple','simply','since','singer','single','sister','sitting','situation','sixteen','sixty','skill','sleep','slice','slide','slight','slightly','slowly','small','smaller','smart','smell','smile','smoke','smooth','snake','social','society','software','solar','soldier','solid','solve','somebody','somehow','someone','something','sometimes','somewhere','sorry','sound','source','south','southern','space','spare','speak','speaker','special','species','specific','speech','speed','spend','spending','spent','spirit','split','spoken','sport','spread','spring','square','stable','staff','stage','stair','stamp','stand','standard','start','starting','state','station','status','staying','steady','steal','steam','steel','stick','still','stock','stomach','stone','stood','store','storm','story','straight','strange','stranger','strategy','stream','street','strength','stress','stretch','strict','strike','string','strip','strong','strongly','student','studio','study','studying','stuff','stupid','style','subject','submit','success','sudden','suddenly','suffer','sugar','suggest','summer','sunday','super','supply','support','suppose','surely','surface','surgery','surprise','surround','survey','survive','suspect','sweet','swimming','switch','symbol','system','table','tablet','taking','talent','talking','target','taste','taught','taxing','teach','teacher','teaching','teams','technical','teenager','telephone','telling','temple','tennis','tenth','terms','terrible','testing','thanks','theatre','theater','their','theme','themselves','theory','there','therefore','these','thick','thing','think','thinking','third','thirsty','thirteen','thirty','those','though','thought','thousand','threat','three','through','throw','thursday','ticket','tight','times','tired','title','today','together','toilet','tomato','tomorrow','tongue','tonight','topic','total','totally','touch','tough','tourism','tourist','toward','towards','tower','towns','track','trade','traffic','train','trainer','training','transfer','transport','travel','traveller','treat','treatment','treaty','trend','trial','trick','tried','trouble','truck','truly','trust','truth','trying','tuesday','tunnel','turning','twelve','twenty','twice','typical','unable','uncle','under','understand','unhappy','uniform','union','unique','united','units','universe','university','unknown','unless','unlike','unlikely','until','unusual','update','upper','upset','urban','usage','useful','useless','users','using','usual','usually','vacation','valley','valuable','value','variety','various','vegetable','vehicle','version','versus','victim','victory','video','viewer','village','violence','violent','virtual','virus','vision','visit','visitor','visual','vital','voice','volume','volunteer','voter','voting','waiting','waking','walker','walking','wallet','wanted','warming','warning','washing','waste','watch','watching','water','wealth','wealthy','weapon','wearing','weather','website','wedding','wednesday','weekend','weekly','weight','welcome','welfare','western','whatever','wheel','whenever','where','whereas','wherever','whether','which','while','white','whole','whose','widely','wider','widget','widow','width','willing','window','winner','winning','winter','wired','wisdom','within','without','witness','woman','women','wonder','wonderful','wooden','worker','working','world','worried','worry','worse','worst','worth','would','wound','write','writer','writing','written','wrong','yards','years','yellow','yesterday','young','younger','yourself','youth'
  ]);

  return {
    CATEGORIES,
    VOCAB_BANK,
    LESSONS,
    IDEA_TOPICS,
    LENS_META,
    BASIC_WORDS_45
  };
})();
