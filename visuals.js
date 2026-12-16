/* ==========================================================================
   IELTS CORE COMPANION — Visual Anchoring SVG Engine
   8 Crisp, Theme-Aware Academic Diagrams matching exact Sample Essays
   ========================================================================== */

window.IELTS_VISUALS = (function () {
  const VISUALS = {
    // 1. Dynamic Line Graph: Commuters 2000-2020 (Cars 60->45->35, Bus 25->38->48, Cycling 15->17->17)
    'wt1-dynamic': {
      title: 'Biểu đồ minh họa: Tỷ lệ phương tiện đi làm (2000–2020)',
      caption: 'Đối chiếu trực tiếp từng mốc 2000 → 2010 → 2020 với bài mẫu Band 6.5 (Buses vượt Cars trước năm 2020).',
      svg: `
        <svg viewBox="0 0 360 220" role="img" aria-label="Biểu đồ đường tỷ lệ sử dụng ô tô, xe buýt và xe đạp từ 2000 đến 2020" class="ielts-svg">
          <g stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3">
            <line x1="42" y1="30" x2="336" y2="30"/>
            <line x1="42" y1="68" x2="336" y2="68"/>
            <line x1="42" y1="106" x2="336" y2="106"/>
            <line x1="42" y1="144" x2="336" y2="144"/>
          </g>
          <line x1="42" y1="182" x2="336" y2="182" stroke="var(--border-strong)" stroke-width="1.5"/>
          <line x1="42" y1="24" x2="42" y2="182" stroke="var(--border-strong)" stroke-width="1.5"/>
          <!-- Y labels -->
          <g fill="var(--text-muted)" font-size="10" text-anchor="end">
            <text x="36" y="34">60%</text>
            <text x="36" y="72">45%</text>
            <text x="36" y="110">30%</text>
            <text x="36" y="148">15%</text>
            <text x="36" y="185">0%</text>
          </g>
          <!-- X labels -->
          <g fill="var(--text-secondary)" font-size="11" font-weight="600" text-anchor="middle">
            <text x="64" y="198">2000</text>
            <text x="190" y="198">2010</text>
            <text x="316" y="198">2020</text>
          </g>
          <!-- Cars: 60% (y=30) -> 45% (y=68) -> 35% (y=93) -->
          <polyline fill="none" stroke="#BE123C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" points="64,30 190,68 316,93"/>
          <circle cx="64" cy="30" r="4.2" fill="#BE123C"/><circle cx="190" cy="68" r="4.2" fill="#BE123C"/><circle cx="316" cy="93" r="4.2" fill="#BE123C"/>
          <text x="64" y="21" fill="#BE123C" font-size="10" font-weight="700" text-anchor="middle">60%</text>
          <text x="190" y="59" fill="#BE123C" font-size="10" font-weight="700" text-anchor="middle">45%</text>
          <text x="316" y="109" fill="#BE123C" font-size="10" font-weight="700" text-anchor="middle">35%</text>
          <!-- Bus: 25% (y=119) -> 38% (y=86) -> 48% (y=60) -->
          <polyline fill="none" stroke="#2554C7" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" points="64,119 190,86 316,60"/>
          <circle cx="64" cy="119" r="4.2" fill="#2554C7"/><circle cx="190" cy="86" r="4.2" fill="#2554C7"/><circle cx="316" cy="60" r="4.2" fill="#2554C7"/>
          <text x="64" y="111" fill="#2554C7" font-size="10" font-weight="700" text-anchor="middle">25%</text>
          <text x="316" y="51" fill="#2554C7" font-size="10" font-weight="700" text-anchor="middle">48% (Peak)</text>
          <!-- Cycling: 15% (y=144) -> 17% (y=139) -> 17% (y=139) -->
          <polyline fill="none" stroke="#0F766E" stroke-width="2.6" stroke-dasharray="5 3" stroke-linecap="round" points="64,144 190,139 253,143 316,139"/>
          <circle cx="64" cy="144" r="3.8" fill="#0F766E"/><circle cx="190" cy="139" r="3.8" fill="#0F766E"/><circle cx="316" cy="139" r="3.8" fill="#0F766E"/>
          <text x="64" y="159" fill="#0F766E" font-size="10" font-weight="700" text-anchor="middle">15%</text>
          <text x="316" y="155" fill="#0F766E" font-size="10" font-weight="700" text-anchor="middle">17%</text>
          <!-- Legend -->
          <g font-size="10.5" font-weight="600">
            <rect x="62" y="207" width="12" height="4" rx="2" fill="#BE123C"/><text x="78" y="213" fill="var(--text)">Cars</text>
            <rect x="142" y="207" width="12" height="4" rx="2" fill="#2554C7"/><text x="158" y="213" fill="var(--text)">Buses</text>
            <rect x="228" y="207" width="12" height="4" rx="2" fill="#0F766E"/><text x="244" y="213" fill="var(--text)">Cycling</text>
          </g>
        </svg>
      `
    },

    // 2. Static Grouped Bar Chart: Household Budgets Country A vs Country B (2020)
    'wt1-static': {
      title: 'Biểu đồ tĩnh: Chi tiêu hộ gia đình tại Country A & B (2020)',
      caption: 'Chỉ có 1 mốc năm (2020) → Tuyệt đối KHÔNG dùng từ tăng/giảm, chỉ SO SÁNH các cột.',
      svg: `
        <svg viewBox="0 0 360 218" role="img" aria-label="Biểu đồ cột ngang so sánh chi tiêu hộ gia đình giữa Country A và Country B năm 2020" class="ielts-svg">
          <g font-size="11" font-weight="600" fill="var(--text)">
            <text x="8" y="34">Housing</text>
            <text x="8" y="78">Food</text>
            <text x="8" y="122">Healthcare</text>
            <text x="8" y="166">Entertainment</text>
          </g>
          <line x1="94" y1="14" x2="94" y2="184" stroke="var(--border-strong)" stroke-width="1.5"/>
          <!-- Housing: A=38%, B=34% (scale: 1% = 5.6px) -->
          <rect x="94" y="18" width="213" height="14" rx="4" fill="#2554C7"/>
          <text x="312" y="29" font-size="10" font-weight="700" fill="#2554C7">38%</text>
          <rect x="94" y="35" width="190" height="14" rx="4" fill="#D97706"/>
          <text x="289" y="46" font-size="10" font-weight="700" fill="#D97706">34%</text>
          <!-- Food: A=28%, B=20% -->
          <rect x="94" y="62" width="157" height="14" rx="4" fill="#2554C7"/>
          <text x="256" y="73" font-size="10" font-weight="700" fill="#2554C7">28%</text>
          <rect x="94" y="79" width="112" height="14" rx="4" fill="#D97706"/>
          <text x="211" y="90" font-size="10" font-weight="700" fill="#D97706">20%</text>
          <!-- Healthcare: A=20%, B=26% -->
          <rect x="94" y="106" width="112" height="14" rx="4" fill="#2554C7"/>
          <text x="211" y="117" font-size="10" font-weight="700" fill="#2554C7">20%</text>
          <rect x="94" y="123" width="146" height="14" rx="4" fill="#D97706"/>
          <text x="245" y="134" font-size="10" font-weight="700" fill="#D97706">26%</text>
          <!-- Entertainment: A=14%, B=20% -->
          <rect x="94" y="150" width="78" height="14" rx="4" fill="#2554C7"/>
          <text x="177" y="161" font-size="10" font-weight="700" fill="#2554C7">14%</text>
          <rect x="94" y="167" width="112" height="14" rx="4" fill="#D97706"/>
          <text x="211" y="178" font-size="10" font-weight="700" fill="#D97706">20%</text>
          <!-- Legend -->
          <g font-size="11" font-weight="600">
            <rect x="94" y="196" width="12" height="10" rx="3" fill="#2554C7"/><text x="111" y="205" fill="var(--text)">Country A</text>
            <rect x="196" y="196" width="12" height="10" rx="3" fill="#D97706"/><text x="213" y="205" fill="var(--text)">Country B</text>
          </g>
        </svg>
      `
    },

    // 3. Process Diagram: 9 Stages of Plastic Bottle Recycling
    'wt1-process': {
      title: 'Sơ đồ Quy trình: 9 bước Tái chế Chai nhựa',
      caption: 'Body 1 = Giai đoạn 1–5 (Thu gom → Rửa sạch) | Body 2 = Giai đoạn 6–9 (Gia nhiệt → Thành phẩm).',
      svg: `
        <svg viewBox="0 0 360 225" role="img" aria-label="Sơ đồ 9 bước quy trình tái chế chai nhựa" class="ielts-svg">
          <defs>
            <marker id="arrP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary)"/>
            </marker>
          </defs>
          <!-- Phase 1 band -->
          <rect x="6" y="8" width="348" height="102" rx="10" fill="var(--primary-soft)" opacity="0.55"/>
          <text x="16" y="23" font-size="9.5" font-weight="700" fill="var(--primary)">PHASE 1: COLLECTION &amp; CLEANING (Body 1)</text>
          <!-- Row 1: 1 -> 2 -> 3 -->
          <g font-size="9.5" font-weight="600" text-anchor="middle">
            <rect x="14" y="32" width="94" height="30" rx="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.2"/>
            <text x="61" y="50" fill="var(--text)">1. Recycling bins</text>
            <line x1="108" y1="47" x2="128" y2="47" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrP)"/>

            <rect x="132" y="32" width="94" height="30" rx="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.2"/>
            <text x="179" y="50" fill="var(--text)">2. Truck transfer</text>
            <line x1="226" y1="47" x2="246" y2="47" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrP)"/>

            <rect x="250" y="32" width="96" height="30" rx="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.2"/>
            <text x="298" y="50" fill="var(--text)">3. Hand sorting</text>
            <line x1="298" y1="62" x2="298" y2="73" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrP)"/>

            <!-- Row 2: 5 <- 4 -->
            <rect x="190" y="76" width="156" height="28" rx="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.2"/>
            <text x="268" y="94" fill="var(--text)">4. Compressed into blocks</text>
            <line x1="190" y1="90" x2="168" y2="90" stroke="var(--primary)" stroke-width="1.5" marker-end="url(#arrP)"/>

            <rect x="14" y="76" width="150" height="28" rx="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.2"/>
            <text x="89" y="94" fill="var(--text)">5. Crushed &amp; washed</text>
            <line x1="89" y1="104" x2="89" y2="128" stroke="#0F766E" stroke-width="1.8" marker-end="url(#arrP)"/>
          </g>
          <!-- Phase 2 band -->
          <rect x="6" y="120" width="348" height="98" rx="10" fill="var(--tip-bg)"/>
          <text x="16" y="135" font-size="9.5" font-weight="700" fill="var(--tip-accent)">PHASE 2: HEATING &amp; MANUFACTURING (Body 2)</text>
          <g font-size="9.5" font-weight="600" text-anchor="middle">
            <rect x="14" y="143" width="102" height="30" rx="7" fill="var(--surface)" stroke="#0F766E" stroke-width="1.2"/>
            <text x="65" y="161" fill="var(--text)">6. Heated in machine</text>
            <line x1="116" y1="158" x2="134" y2="158" stroke="#0F766E" stroke-width="1.5" marker-end="url(#arrP)"/>

            <rect x="138" y="143" width="96" height="30" rx="7" fill="var(--surface)" stroke="#0F766E" stroke-width="1.2"/>
            <text x="186" y="161" fill="var(--text)">7. Raw pellets</text>
            <line x1="234" y1="158" x2="250" y2="158" stroke="#0F766E" stroke-width="1.5" marker-end="url(#arrP)"/>

            <rect x="254" y="143" width="92" height="30" rx="7" fill="var(--surface)" stroke="#0F766E" stroke-width="1.2"/>
            <text x="300" y="161" fill="var(--text)">8. Re-heated</text>

            <rect x="76" y="182" width="208" height="28" rx="8" fill="#0F766E"/>
            <text x="180" y="200" fill="#FFFFFF" font-weight="700">9. Finished goods (bags &amp; clothing)</text>
          </g>
        </svg>
      `
    },

    // 4. Maps: Coastal Town 1995 vs 2015
    'wt1-maps': {
      title: 'Bản đồ Trước & Sau: Thị trấn ven biển (1995 → 2015)',
      caption: 'Chú ý la bàn N-S-E-W, trục Main Road (remained unchanged) và các khu vực bị phá bỏ / chuyển đổi / mở rộng.',
      svg: `
        <svg viewBox="0 0 360 220" role="img" aria-label="Bản đồ so sánh thị trấn ven biển năm 1995 và 2015" class="ielts-svg">
          <!-- Left Map: 1995 -->
          <rect x="6" y="22" width="166" height="186" rx="10" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.2"/>
          <text x="89" y="15" font-size="11.5" font-weight="800" fill="var(--text)" text-anchor="middle">1995 (Before)</text>
          <!-- Compass -->
          <text x="158" y="36" font-size="9" font-weight="800" fill="var(--primary)" text-anchor="middle">N ↑</text>
          <!-- Main road (center vertical) -->
          <rect x="85" y="24" width="8" height="148" fill="var(--border-strong)"/>
          <!-- North: Farmland -->
          <rect x="16" y="34" width="62" height="44" rx="6" fill="#DCFCE7" stroke="#16A34A"/>
          <text x="47" y="59" font-size="9.5" font-weight="700" fill="#166534" text-anchor="middle">Farmland</text>
          <!-- West: Housing (small) -->
          <rect x="16" y="90" width="60" height="36" rx="6" fill="#DBEAFE" stroke="#2554C7"/>
          <text x="46" y="111" font-size="9.5" font-weight="700" fill="#1E40AF" text-anchor="middle">Housing</text>
          <!-- South: Fish market + Cafe + Hotel -->
          <rect x="16" y="138" width="56" height="28" rx="5" fill="#FEF3C7" stroke="#D97706"/>
          <text x="44" y="155" font-size="8.5" font-weight="700" fill="#92400E" text-anchor="middle">Fish Market</text>
          <rect x="100" y="96" width="50" height="24" rx="5" fill="#FCE7F3" stroke="#BE123C"/>
          <text x="125" y="111" font-size="9" font-weight="700" fill="#9F1239" text-anchor="middle">Cafe</text>
          <rect x="108" y="138" width="54" height="28" rx="5" fill="#EDE9FE" stroke="#6D28D9"/>
          <text x="135" y="155" font-size="9" font-weight="700" fill="#5B21B6" text-anchor="middle">Hotel</text>
          <!-- Sea/Beach -->
          <rect x="8" y="174" width="162" height="32" rx="6" fill="#BAE6FD"/>
          <text x="89" y="194" font-size="10" font-weight="700" fill="#0369A1" text-anchor="middle">Beach &amp; Sea (South)</text>

          <!-- Right Map: 2015 -->
          <rect x="188" y="22" width="166" height="186" rx="10" fill="var(--surface-subtle)" stroke="var(--primary)" stroke-width="1.4"/>
          <text x="271" y="15" font-size="11.5" font-weight="800" fill="var(--primary)" text-anchor="middle">2015 (After)</text>
          <text x="340" y="36" font-size="9" font-weight="800" fill="var(--primary)" text-anchor="middle">N ↑</text>
          <!-- Main road unchanged -->
          <rect x="267" y="24" width="8" height="148" fill="var(--border-strong)"/>
          <!-- North: Golf & Tennis -->
          <rect x="196" y="34" width="66" height="44" rx="6" fill="#BBF7D0" stroke="#0F766E" stroke-width="1.3"/>
          <text x="229" y="53" font-size="8.5" font-weight="700" fill="#115E59" text-anchor="middle">Golf &amp;</text>
          <text x="229" y="65" font-size="8.5" font-weight="700" fill="#115E59" text-anchor="middle">Tennis</text>
          <!-- West: Housing EXPANDED -->
          <rect x="196" y="84" width="66" height="48" rx="6" fill="#93C5FD" stroke="#2554C7" stroke-width="1.4"/>
          <text x="229" y="106" font-size="9" font-weight="700" fill="#1E3A8A" text-anchor="middle">Housing</text>
          <text x="229" y="118" font-size="8" font-weight="600" fill="#1E3A8A" text-anchor="middle">(Expanded)</text>
          <!-- South: Apartments + Hotel + Car Park + Relocated Cafe -->
          <rect x="196" y="138" width="66" height="28" rx="5" fill="#FDE68A" stroke="#B45309" stroke-width="1.3"/>
          <text x="229" y="155" font-size="8.5" font-weight="700" fill="#78350F" text-anchor="middle">Apartments</text>
          <rect x="282" y="138" width="42" height="28" rx="5" fill="#EDE9FE" stroke="#6D28D9"/>
          <text x="303" y="155" font-size="8.5" font-weight="700" fill="#5B21B6" text-anchor="middle">Hotel</text>
          <rect x="327" y="138" width="24" height="28" rx="4" fill="#E5E7EB" stroke="#4B5563"/>
          <text x="339" y="155" font-size="7.5" font-weight="700" fill="#1F2937" text-anchor="middle">P</text>
          <!-- Beach + Relocated Cafe east of beach -->
          <rect x="190" y="174" width="118" height="32" rx="6" fill="#BAE6FD"/>
          <text x="249" y="194" font-size="9.5" font-weight="700" fill="#0369A1" text-anchor="middle">Beach &amp; Sea</text>
          <rect x="311" y="176" width="40" height="28" rx="5" fill="#FCE7F3" stroke="#BE123C" stroke-width="1.3"/>
          <text x="331" y="193" font-size="8.5" font-weight="700" fill="#9F1239" text-anchor="middle">Cafe</text>
        </svg>
      `
    },

    // 5. Mixed Charts: Pie (Air Pollution) + Table (Annual Cost)
    'wt1-mixed': {
      title: 'Biểu đồ Kép: Nguồn ô nhiễm không khí & Chi phí xử lý (2020)',
      caption: 'Body 1 viết trọn biểu đồ tròn (%), Body 2 viết trọn bảng chi phí ($M/năm).',
      svg: `
        <svg viewBox="0 0 360 190" role="img" aria-label="Biểu đồ tròn nguồn ô nhiễm không khí kết hợp bảng chi phí xử lý" class="ielts-svg">
          <!-- Left: Donut chart (r=46, C=289) -->
          <text x="84" y="18" font-size="10.5" font-weight="700" fill="var(--text)" text-anchor="middle">Pollution Sources (%)</text>
          <g transform="translate(84,92) rotate(-90)">
            <circle r="46" cx="0" cy="0" fill="none" stroke="#2554C7" stroke-width="22" stroke-dasharray="130 289" stroke-dashoffset="0"/>
            <circle r="46" cx="0" cy="0" fill="none" stroke="#BE123C" stroke-width="22" stroke-dasharray="87 289" stroke-dashoffset="-130"/>
            <circle r="46" cx="0" cy="0" fill="none" stroke="#D97706" stroke-width="22" stroke-dasharray="43 289" stroke-dashoffset="-217"/>
            <circle r="46" cx="0" cy="0" fill="none" stroke="#0F766E" stroke-width="22" stroke-dasharray="29 289" stroke-dashoffset="-260"/>
          </g>
          <text x="84" y="96" font-size="11" font-weight="800" fill="var(--text)" text-anchor="middle">100%</text>
          <g font-size="9.5" font-weight="600" fill="var(--text-secondary)">
            <rect x="14" y="154" width="9" height="9" rx="2" fill="#2554C7"/><text x="27" y="162">Transport 45%</text>
            <rect x="102" y="154" width="9" height="9" rx="2" fill="#BE123C"/><text x="115" y="162">Factories 30%</text>
            <rect x="14" y="170" width="9" height="9" rx="2" fill="#D97706"/><text x="27" y="178">Heating 15%</text>
            <rect x="102" y="170" width="9" height="9" rx="2" fill="#0F766E"/><text x="115" y="178">Farming 10%</text>
          </g>
          <!-- Right: Mini Table -->
          <text x="264" y="18" font-size="10.5" font-weight="700" fill="var(--text)" text-anchor="middle">Annual Cost ($M)</text>
          <rect x="180" y="28" width="170" height="142" rx="8" fill="var(--surface-subtle)" stroke="var(--border-strong)"/>
          <rect x="180" y="28" width="170" height="26" rx="8" fill="var(--primary)"/>
          <text x="190" y="45" font-size="10" font-weight="700" fill="#FFFFFF">Source</text>
          <text x="340" y="45" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="end">Cost</text>
          <g font-size="10.5" fill="var(--text)">
            <text x="190" y="75">Factories</text><text x="340" y="75" font-weight="700" fill="#BE123C" text-anchor="end">$50M</text>
            <line x1="186" y1="84" x2="344" y2="84" stroke="var(--border)"/>
            <text x="190" y="103">Road transport</text><text x="340" y="103" font-weight="700" fill="#2554C7" text-anchor="end">$35M</text>
            <line x1="186" y1="112" x2="344" y2="112" stroke="var(--border)"/>
            <text x="190" y="131">Household heating</text><text x="340" y="131" font-weight="700" text-anchor="end">$12M</text>
            <line x1="186" y1="140" x2="344" y2="140" stroke="var(--border)"/>
            <text x="190" y="159">Agriculture</text><text x="340" y="159" font-weight="700" fill="#0F766E" text-anchor="end">$8M</text>
          </g>
        </svg>
      `
    },

    // 6. Future Projections: Coal vs Solar (2010-2020 solid, 2020-2040 dashed)
    'wt1-future': {
      title: 'Biểu đồ Dự báo: Điện Than vs Điện Mặt trời (2010–2040)',
      caption: 'Nét liền (2010–2020) dùng Quá khứ đơn | Nét đứt (2020–2040) dùng "is projected / forecast / predicted to".',
      svg: `
        <svg viewBox="0 0 360 216" role="img" aria-label="Biểu đồ dự báo tỷ lệ điện than và điện mặt trời từ 2010 đến 2040" class="ielts-svg">
          <!-- Future shaded zone -->
          <rect x="190" y="24" width="146" height="156" fill="var(--primary-soft)" opacity="0.5"/>
          <text x="263" y="38" font-size="9.5" font-weight="700" fill="var(--primary)" text-anchor="middle">PROJECTIONS (Future)</text>
          <line x1="190" y1="24" x2="190" y2="180" stroke="var(--primary)" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="40" y1="180" x2="336" y2="180" stroke="var(--border-strong)" stroke-width="1.5"/>
          <line x1="40" y1="24" x2="40" y2="180" stroke="var(--border-strong)" stroke-width="1.5"/>
          <g fill="var(--text-muted)" font-size="10" text-anchor="end">
            <text x="34" y="38">60%</text><text x="34" y="85">40%</text><text x="34" y="132">20%</text><text x="34" y="183">0%</text>
          </g>
          <g fill="var(--text-secondary)" font-size="11" font-weight="600" text-anchor="middle">
            <text x="64" y="196">2010</text><text x="190" y="196">2020</text><text x="316" y="196">2040</text>
          </g>
          <!-- Coal: 55% (48) -> 40% (84) -> 18% (137) -->
          <line x1="64" y1="48" x2="190" y2="84" stroke="#64748B" stroke-width="2.8"/>
          <line x1="190" y1="84" x2="316" y2="137" stroke="#64748B" stroke-width="2.8" stroke-dasharray="6 4"/>
          <circle cx="64" cy="48" r="4" fill="#64748B"/><circle cx="190" cy="84" r="4" fill="#64748B"/><circle cx="316" cy="137" r="4" fill="#64748B"/>
          <text x="64" y="40" font-size="10" font-weight="700" fill="#64748B" text-anchor="middle">55%</text>
          <text x="180" y="76" font-size="10" font-weight="700" fill="#64748B" text-anchor="end">40%</text>
          <text x="316" y="152" font-size="10" font-weight="700" fill="#64748B" text-anchor="middle">18%</text>
          <!-- Solar: 5% (168) -> 15% (144) -> 42% (79) -->
          <line x1="64" y1="168" x2="190" y2="144" stroke="#D97706" stroke-width="2.8"/>
          <line x1="190" y1="144" x2="316" y2="79" stroke="#D97706" stroke-width="2.8" stroke-dasharray="6 4"/>
          <circle cx="64" cy="168" r="4" fill="#D97706"/><circle cx="190" cy="144" r="4" fill="#D97706"/><circle cx="316" cy="79" r="4" fill="#D97706"/>
          <text x="64" y="160" font-size="10" font-weight="700" fill="#D97706" text-anchor="middle">5%</text>
          <text x="190" y="160" font-size="10" font-weight="700" fill="#D97706" text-anchor="middle">15%</text>
          <text x="316" y="70" font-size="10" font-weight="700" fill="#D97706" text-anchor="middle">42%</text>
          <g font-size="10.5" font-weight="600">
            <rect x="86" y="205" width="12" height="4" rx="2" fill="#64748B"/><text x="103" y="211" fill="var(--text)">Coal</text>
            <rect x="182" y="205" width="12" height="4" rx="2" fill="#D97706"/><text x="199" y="211" fill="var(--text)">Solar Power</text>
          </g>
        </svg>
      `
    },

    // 7. Pie Chart: Student Online Activities (2022)
    'wt1-table-pie': {
      title: 'Biểu đồ tròn: Phân bổ thời gian Internet của Sinh viên (2022)',
      caption: 'Nhóm mục lớn (Social Media 35% + Streaming 28% + Research 19%) vào Body 1; nhóm nhỏ (Gaming 12% + Shopping 6%) vào Body 2.',
      svg: `
        <svg viewBox="0 0 360 185" role="img" aria-label="Biểu đồ tròn phân bổ thời gian trực tuyến của sinh viên năm 2022" class="ielts-svg">
          <!-- r=54, C=339.3 -->
          <g transform="translate(96,92) rotate(-90)">
            <circle r="54" cx="0" cy="0" fill="none" stroke="#2554C7" stroke-width="26" stroke-dasharray="119 340" stroke-dashoffset="0"/>
            <circle r="54" cx="0" cy="0" fill="none" stroke="#6D28D9" stroke-width="26" stroke-dasharray="95 340" stroke-dashoffset="-119"/>
            <circle r="54" cx="0" cy="0" fill="none" stroke="#0F766E" stroke-width="26" stroke-dasharray="64.5 340" stroke-dashoffset="-214"/>
            <circle r="54" cx="0" cy="0" fill="none" stroke="#D97706" stroke-width="26" stroke-dasharray="40.7 340" stroke-dashoffset="-278.5"/>
            <circle r="54" cx="0" cy="0" fill="none" stroke="#BE123C" stroke-width="26" stroke-dasharray="20.4 340" stroke-dashoffset="-319.2"/>
          </g>
          <text x="96" y="96" font-size="12" font-weight="800" fill="var(--text)" text-anchor="middle">2022</text>
          <g font-size="11" font-weight="600" fill="var(--text)">
            <rect x="184" y="34" width="12" height="12" rx="3" fill="#2554C7"/><text x="202" y="44">Social media — 35%</text>
            <rect x="184" y="60" width="12" height="12" rx="3" fill="#6D28D9"/><text x="202" y="70">Video streaming — 28%</text>
            <rect x="184" y="86" width="12" height="12" rx="3" fill="#0F766E"/><text x="202" y="96">Research — 19%</text>
            <rect x="184" y="112" width="12" height="12" rx="3" fill="#D97706"/><text x="202" y="122">Online gaming — 12%</text>
            <rect x="184" y="138" width="12" height="12" rx="3" fill="#BE123C"/><text x="202" y="148">Shopping — 6%</text>
          </g>
        </svg>
      `
    },

    // 8. Listening Part 2 Map: Greenfield Eco Park
    'list-part2': {
      title: 'Bản đồ luyện nghe Part 2: Greenfield Eco Park',
      caption: 'Bấm Nghe 1.0x / 0.85x ở tab Bài mẫu rồi dùng ngón tay đi từ South Gate theo lời hướng dẫn viên!',
      svg: `
        <svg viewBox="0 0 360 215" role="img" aria-label="Bản đồ công viên sinh thái Greenfield Eco Park dùng cho bài luyện nghe Part 2" class="ielts-svg">
          <rect x="10" y="10" width="340" height="195" rx="12" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.4"/>
          <!-- Compass -->
          <g font-size="9.5" font-weight="800" fill="var(--primary)" text-anchor="middle">
            <text x="330" y="28">N</text><text x="330" y="39">↑</text>
          </g>
          <!-- Paths -->
          <line x1="180" y1="196" x2="180" y2="88" stroke="var(--border-strong)" stroke-width="7" stroke-linecap="round"/>
          <line x1="64" y1="88" x2="292" y2="88" stroke="var(--border-strong)" stroke-width="7" stroke-linecap="round"/>
          <!-- Butterfly Garden (NW corner) -->
          <rect x="22" y="22" width="112" height="44" rx="8" fill="#FCE7F3" stroke="#BE123C" stroke-width="1.3"/>
          <text x="78" y="41" font-size="9.5" font-weight="700" fill="#9F1239" text-anchor="middle">Butterfly Garden</text>
          <text x="78" y="54" font-size="8" fill="#9F1239" text-anchor="middle">(NW • Opposite bridge)</text>
          <!-- Wooden Bridge (opposite butterfly garden) -->
          <rect x="44" y="104" width="76" height="28" rx="6" fill="#FEF3C7" stroke="#B45309"/>
          <text x="82" y="121" font-size="9" font-weight="700" fill="#78350F" text-anchor="middle">Wooden Bridge</text>
          <!-- Fountain (center junction) -->
          <circle cx="180" cy="88" r="18" fill="#DBEAFE" stroke="#2554C7" stroke-width="1.5"/>
          <text x="180" y="91" font-size="8.5" font-weight="700" fill="#1E40AF" text-anchor="middle">Fountain</text>
          <!-- Picnic Area (east, adjacent to duck pond) -->
          <rect x="218" y="30" width="84" height="38" rx="8" fill="#DCFCE7" stroke="#0F766E" stroke-width="1.3"/>
          <text x="260" y="47" font-size="9.5" font-weight="700" fill="#115E59" text-anchor="middle">Picnic Area</text>
          <text x="260" y="59" font-size="8" fill="#115E59" text-anchor="middle">(Adjacent to pond)</text>
          <!-- Duck Pond -->
          <ellipse cx="268" cy="132" rx="46" ry="24" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.3"/>
          <text x="268" y="135" font-size="9.5" font-weight="700" fill="#0369A1" text-anchor="middle">Duck Pond</text>
          <!-- Visitor Center -->
          <rect x="132" y="128" width="96" height="30" rx="7" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.4"/>
          <text x="180" y="146" font-size="9.5" font-weight="700" fill="var(--text)" text-anchor="middle">Visitor Center</text>
          <!-- South Gate -->
          <rect x="130" y="184" width="100" height="20" rx="6" fill="var(--primary)"/>
          <text x="180" y="198" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Main South Gate ▲</text>
        </svg>
      `
    }
  };

  return { VISUALS };
})();
