/* ============================================================
   Uttaradit travel guide — content + interactions
   Image credits come from images/credits.js (window.CREDITS),
   generated from Wikimedia Commons metadata by tools/build_credits.py
   ============================================================ */

const CREDITS = window.CREDITS || {};
const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/* ---------- Content ---------- */
const PLACES = [
  {
    img: "phalueat", cat: "nature", tag: "ธรรมชาติ", feature: true,
    name: "เขื่อนสิริกิติ์", loc: "อ.ท่าปลา",
    desc: "เขื่อนดินที่ใหญ่ที่สุดในประเทศไทย กั้นแม่น้ำน่านจนเกิดอ่างเก็บน้ำกว้างสุดตา ขับรถชมสันเขื่อน เดินเล่นสวนสาธารณะ ล่องเรือ และชมพระอาทิตย์ตกเหนือผืนน้ำ",
    meta: ["ชมวิว", "ล่องเรือ", "ครอบครัว"], map: "เขื่อนสิริกิติ์ อุตรดิตถ์",
  },
  {
    img: "phusoidao", cat: "nature", tag: "ธรรมชาติ",
    name: "อุทยานแห่งชาติภูสอยดาว", loc: "อ.น้ำปาด",
    desc: "เดินป่าราว 6 กม. ผ่านน้ำตกและป่าดิบเขา สู่ลานสนสามใบบนความสูงกว่า 1,600 เมตร ช่วงปลายฝนต้นหนาวมีดอกหงอนนาคบานเต็มทุ่ง",
    meta: ["เดินป่า", "กางเต็นท์", "ส.ค. – ม.ค."], map: "อุทยานแห่งชาติภูสอยดาว",
  },
  {
    img: "phrathaen2", cat: "temple", tag: "วัด & ประวัติศาสตร์",
    name: "วัดพระแท่นศิลาอาสน์", loc: "อ.ลับแล",
    desc: "ประดิษฐานพระแท่นศิลาอาสน์ ที่เชื่อกันว่าเป็นที่ประทับของพระพุทธเจ้า วิหารศิลปะล้านนา–สุโขทัยงดงาม มีงานนมัสการประจำปีราวเดือนกุมภาพันธ์",
    meta: ["ไหว้พระ", "สถาปัตยกรรม"], map: "วัดพระแท่นศิลาอาสน์ อุตรดิตถ์",
  },
  {
    img: "phrayuen", cat: "temple", tag: "วัด & ประวัติศาสตร์",
    name: "วัดพระยืนพุทธบาทยุคล", loc: "อ.ลับแล",
    desc: "วัดเก่าแก่ใกล้วัดพระแท่นฯ มีรอยพระพุทธบาทคู่และซากเจดีย์ศิลาแลงโบราณ บรรยากาศสงบร่มรื่น",
    meta: ["โบราณสถาน", "เดินทางต่อกันได้"], map: "วัดพระยืนพุทธบาทยุคล",
  },
  {
    img: "phrafang", cat: "temple", tag: "วัด & ประวัติศาสตร์",
    name: "วัดพระฝาง", loc: "อ.เมือง · เมืองสวางคบุรีเก่า",
    desc: "วัดสำคัญแห่งเมืองสวางคบุรี บานประตูไม้แกะสลักลวดลายวิจิตร พระพุทธรูป “พระฝาง” องค์เดิมปัจจุบันประดิษฐานที่วัดเบญจมบพิตรฯ กรุงเทพฯ",
    meta: ["ไม้แกะสลัก", "ประวัติศาสตร์"], map: "วัดพระฝาง อุตรดิตถ์",
  },
  {
    img: "phraya", cat: "city", tag: "ในเมือง",
    name: "อนุสาวรีย์พระยาพิชัยดาบหัก", loc: "หน้าศาลากลางจังหวัด",
    desc: "รำลึกวีรบุรุษสมัยกรุงธนบุรีผู้สู้ศึกจนดาบหัก สัญลักษณ์ของความกล้าหาญประจำจังหวัด ช่วงต้นปีมีงานฉลองใหญ่ประจำปี",
    meta: ["สักการะ", "ใจกลางเมือง"], map: "อนุสาวรีย์พระยาพิชัยดาบหัก",
  },
  {
    img: "bolek", cat: "temple", tag: "วัด & ประวัติศาสตร์",
    name: "บ่อเหล็กน้ำพี้", loc: "อ.ทองแสนขัน",
    desc: "แหล่งแร่เหล็กคุณภาพดีที่ใช้ตีดาบอาญาสิทธิ์มาแต่โบราณ มีบ่อพระแสงและบ่อพระขรรค์ พร้อมชมการสาธิตตีมีดเหล็กน้ำพี้",
    meta: ["ประวัติศาสตร์", "ของที่ระลึก"], map: "บ่อเหล็กน้ำพี้",
  },
  {
    img: "phutthamonthon", cat: "temple", tag: "วัด & ประวัติศาสตร์",
    name: "พุทธมณฑลอุตรดิตถ์", loc: "อ.เมือง",
    desc: "พุทธอุทยานประจำจังหวัด กลางพื้นที่สีเขียวกว้างขวาง ประดิษฐานพระพุทธรูปองค์ใหญ่ เหมาะกับการไหว้พระและเดินเล่นยามเย็น",
    meta: ["ไหว้พระ", "สวนสาธารณะ"], map: "พุทธมณฑลอุตรดิตถ์",
  },
  {
    img: "nanriver", cat: "city", tag: "ในเมือง",
    name: "ริมแม่น้ำน่าน", loc: "ตัวเมืองอุตรดิตถ์",
    desc: "สายน้ำหลักที่ไหลผ่านใจกลางเมือง ทางเดินริมน้ำเหมาะกับการปั่นจักรยานหรือเดินเล่นยามเช้า แวะตลาดและร้านอาหารใกล้ ๆ ได้สะดวก",
    meta: ["เดินเล่น", "ถ่ายรูป"], map: "ริมแม่น้ำน่าน อุตรดิตถ์",
  },
];

const DISHES = [
  { img: "khaophan", name: "ข้าวพันผัก", desc: "แป้งข้าวเจ้านึ่งบนผ้าขาวบาง ห่อผักสด วุ้นเส้น ราดน้ำมันกระเทียมเจียว จิ้มน้ำพริกรสจัด อาหารประจำถิ่นลับแล" },
  { img: "khaophankhai", name: "ข้าวพันไข่", desc: "ข้าวพันใส่ไข่ม้วนนุ่ม หอมกระเทียม เมนูยอดฮิตของเด็ก ๆ และคนที่ไม่ทานเผ็ด" },
  { img: "ai-meephan", ai: true, name: "หมี่พัน & ข้าวแคบ", desc: "ข้าวแคบแผ่นบางใส ห่อเส้นหมี่ผัดเครื่อง กินคู่น้ำพริก เป็นของฝากยอดนิยมจากลับแล" },
  { img: "ai-durian", ai: true, name: "ทุเรียนหลง-หลินลับแล", desc: "ทุเรียนพันธุ์พื้นเมืองขึ้นชื่อ เนื้อละเอียด หวานมัน เมล็ดลีบ ปลูกบนเนินเขาลับแล" },
  { img: "ai-langsat", ai: true, name: "ลางสาดลับแล", desc: "ผลไม้ประจำถิ่น รสหวานอมเปรี้ยว เปลือกบาง ไม่มียางมาก ออกผลช่วงปลายฝน" },
  { img: "market", name: "ตลาดสดในเมือง", desc: "แหล่งรวมของกินพื้นบ้าน ผักพื้นเมือง ขนม และวัตถุดิบท้องถิ่น ไปช่วงเช้าจะได้ของสดที่สุด" },
];

const EATS = [
  { name: "พบลับแล ข้าวพันผัก", desc: "ร้านพื้นเมืองก่อนถึงซุ้มประตูเมืองลับแล เมนูหลากหลาย ราคาย่อมเยา จอดรถง่าย", map: "พบลับแล ข้าวพันผัก" },
  { name: "ข้าวพันผักร้านกินจุ๊บจิ๊บ", desc: "ร้านเล็กบรรยากาศบ้าน ๆ ย่านผามูบ ลับแล", map: "ข้าวพันผัก กินจุ๊บจิ๊บ ลับแล" },
  { name: "ตลาดลับแล & ร้านของฝาก", desc: "ข้าวแคบ หมี่พัน ทุเรียนกวน และผลไม้ตามฤดูกาล", map: "ตลาดลับแล อุตรดิตถ์" },
  { name: "ร้านอาหารริมเขื่อนสิริกิติ์", desc: "เมนูปลาน้ำจืดจากอ่างเก็บน้ำ วิวทะเลสาบยามเย็น", map: "ร้านอาหาร เขื่อนสิริกิติ์" },
];

const ZONES = [
  {
    img: "cityhall", name: "ในตัวเมืองอุตรดิตถ์",
    desc: "สะดวกที่สุด ใกล้ร้านอาหาร ตลาด และสถานีรถไฟ เดินทางต่อไปลับแลได้ในราว 15–20 นาที",
    stays: [
      { name: "โรงแรมสีหราช (Seeharaj)", note: "ซ.บรมอาสน์ 4 ต.ท่าอิฐ" },
      { name: "อารีน่า รีสอร์ท แอนด์ โฮเทล", note: "ถ.สำราญรื่น ใจกลางเมือง" },
      { name: "Hobby Hotel", note: "ต.ท่าอิฐ" },
      { name: "B-Cozy Hotel", note: "ถ.บรมอาสน์ ซ.8" },
      { name: "K2 Living Uttaradit", note: "ถ.แยกศิลาอาสน์" },
      { name: "ARAYA Hotel", note: "ถ.พิษณุโลก–เด่นชัย ต.คุ้งตะเภา" },
    ],
  },
  {
    img: "nanriver", name: "ริมน้ำน่าน & ชานเมือง",
    desc: "บรรยากาศเงียบสงบ ติดทุ่งนาหรือริมน้ำ เหมาะกับคนขับรถมาเองและครอบครัว",
    stays: [
      { name: "Uttaradit Riversides Resort", note: "ริมน้ำ ถ.สำราญรื่น ต.ท่าเสา" },
      { name: "บ้านสวนปาล์มรีสอร์ท", note: "ต.บ้านเกาะ วิวทุ่งนา" },
      { name: "ต้นทอง รีสอร์ท โฮเทล", note: "ถ.ศรีชาววัง ต.บ้านเกาะ" },
      { name: "ไทยมิตรรีสอร์ท", note: "ถ.อินใจมี ทางเข้าเมืองลับแล" },
    ],
  },
  {
    img: "sirikit", name: "เขื่อนสิริกิติ์",
    desc: "บ้านพักและลานกางเต็นท์ในพื้นที่เขื่อน ตื่นมารับลมเย็นริมอ่างเก็บน้ำ",
    stays: [
      { name: "บ้านพักรับรอง กฟผ. เขื่อนสิริกิติ์", note: "จองผ่าน กฟผ. เขื่อนสิริกิติ์" },
      { name: "ลานกางเต็นท์ริมอ่างเก็บน้ำ", note: "สอบถามจุดกางเต็นท์กับเขื่อน" },
    ],
  },
  {
    img: "camping", name: "ภูสอยดาว (สายแคมป์ปิ้ง)",
    desc: "นอนเต็นท์กลางลานสนสามใบ ชมดาวเต็มฟ้า อากาศหนาวจัดในฤดูหนาว เตรียมถุงนอนและเสื้อกันหนาวให้พร้อม",
    stays: [
      { name: "ลานกางเต็นท์บนลานสน", note: "จองผ่านระบบกรมอุทยานแห่งชาติฯ" },
      { name: "บ้านพัก / ลานกางเต็นท์ด้านล่าง", note: "ที่ทำการอุทยานฯ ภูสอยดาว" },
    ],
  },
];

/* ---------- Helpers ---------- */
const AI_CREDIT = { ai: true };
function creditOf(key) {
  if (key.startsWith("ai-")) return AI_CREDIT;
  return CREDITS[key] || null;
}
function shortArtist(a = "") {
  // Commons author strings can be long — keep the first meaningful line
  let s = a.split("\n")[0].replace(/^ผู้สร้างสรรค์ผลงาน\/ส่งข้อมูลเก็บในคลังข้อมูลเสรีวิกิมีเดียคอมมอนส์ - /, "");
  s = s.replace(/^This Photo was taken by /i, "").replace(/\.$/, "");
  if (/No machine-readable author/i.test(s)) s = "Oatz";
  if (/original author unknown/i.test(s)) s = "ไม่ทราบผู้ถ่าย (สาธารณสมบัติ)";
  return s.length > 40 ? s.slice(0, 38) + "…" : s;
}
function creditHTML(key) {
  const c = creditOf(key);
  if (!c) return "";
  if (c.ai) return "ภาพประกอบสร้างด้วย AI";
  return `📷 <a href="${c.page}" target="_blank" rel="noopener">${shortArtist(c.artist)}</a> · ${c.license}`;
}
const src = (key) => `images/Image/${key}.jpg`;`;

/* ---------- Renderers ---------- */
function placeCard(p, i) {
  return `
  <article class="card reveal ${p.feature ? "card--feature" : ""}" data-cat="${p.cat}" id="place-${i}">
    <div class="card__media" data-zoom="${p.img}" data-title="${p.name}">
      <img src="${src(p.img)}" alt="${p.name} ${p.loc}" loading="lazy" />
      <span class="tag">${p.tag}</span>
    </div>
    <div class="card__body">
      <span class="card__loc">📍 ${p.loc}</span>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="card__meta">${p.meta.map((m) => `<span class="pill">${m}</span>`).join("")}</div>
      <div class="card__foot">
        <span class="credit">${creditHTML(p.img)}</span>
        <a class="maplink" href="${mapUrl(p.map)}" target="_blank" rel="noopener" id="map-place-${i}">แผนที่ ↗</a>
      </div>
    </div>
  </article>`;
}

function dishCard(d, i) {
  return `
  <article class="card reveal" id="dish-${i}">
    <div class="card__media" data-zoom="${d.img}" data-title="${d.name}">
      <img src="${src(d.img)}" alt="${d.name}" loading="lazy" />
      ${d.ai ? '<span class="tag tag--ai">ภาพประกอบ AI</span>' : '<span class="tag">ภาพจริง</span>'}
    </div>
    <div class="card__body">
      <h3>${d.name}</h3>
      <p>${d.desc}</p>
      <div class="card__foot"><span class="credit">${creditHTML(d.img)}</span></div>
    </div>
  </article>`;
}

function eatItem(e, i) {
  return `
  <div class="eat-item">
    <span class="eat-item__n">${String(i + 1).padStart(2, "0")}</span>
    <div>
      <h4>${e.name}</h4>
      <p>${e.desc}</p>
      <a href="${mapUrl(e.map)}" target="_blank" rel="noopener" id="map-eat-${i}">ดูบนแผนที่ ↗</a>
    </div>
  </div>`;
}

function zoneBlock(z, i) {
  return `
  <article class="zone reveal" id="zone-${i}">
    <figure class="zone__media" data-zoom="${z.img}" data-title="${z.name}" style="margin:0">
      <img src="${src(z.img)}" alt="บรรยากาศย่าน ${z.name}" loading="lazy" />
      <figcaption>${creditHTML(z.img)}</figcaption>
    </figure>
    <div class="zone__body">
      <h3>${z.name}</h3>
      <p>${z.desc}</p>
      <ul class="stay-list">
        ${z.stays.map((s, j) => `
          <li>
            <div><strong>${s.name}</strong><small>${s.note}</small></div>
            <a class="maplink" href="${mapUrl(s.name + " อุตรดิตถ์")}" target="_blank" rel="noopener" id="map-stay-${i}-${j}">แผนที่ ↗</a>
          </li>`).join("")}
      </ul>
    </div>
  </article>`;
}

function renderRefs() {
  const used = new Set([
    "ferry", ...PLACES.map((p) => p.img), ...DISHES.map((d) => d.img), ...ZONES.map((z) => z.img),
  ]);
  const items = [...used].map((k) => {
    const c = creditOf(k);
    if (!c) return "";
    if (c.ai) return `<li><strong>${k}.jpg</strong> — ภาพประกอบสร้างด้วย AI (ไม่ใช่ภาพถ่ายจริง)</li>`;
    return `<li><a href="${c.page}" target="_blank" rel="noopener">${c.file}</a><br/>โดย ${shortArtist(c.artist)} · ${c.license}</li>`;
  });
  document.getElementById("refList").innerHTML = items.join("");
}

/* ---------- Interactions ---------- */
function setupFilters() {
  const chips = document.querySelectorAll("#placeFilters .chip");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      const f = chip.dataset.filter;
      document.querySelectorAll("#placeGrid .card").forEach((card) => {
        const show = f === "all" || card.dataset.cat === f;
        card.classList.toggle("is-hidden", !show);
        // the featured layout only makes sense when showing everything
        card.classList.toggle("card--feature", show && f === "all" && card.id === "place-0");
      });
    })
  );
}

function setupLightbox() {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCap");
  const close = () => box.classList.remove("is-open");
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-zoom]");
    if (!t || e.target.closest("a")) return;
    const key = t.dataset.zoom;
    img.src = src(key);
    img.alt = t.dataset.title;
    cap.innerHTML = `<strong>${t.dataset.title}</strong> — ${creditHTML(key)}`;
    box.classList.add("is-open");
  });
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.getElementById("lightboxClose").addEventListener("click", close);
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
}

function setupNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("#navLinks a").forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("is-open"))
  );
  // highlight current section
  const links = [...document.querySelectorAll("#navLinks a")];
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.hash === "#" + en.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  links.forEach((l) => { const s = document.querySelector(l.hash); if (s) spy.observe(s); });
}

function setupReveal() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Init ---------- */
document.getElementById("placeGrid").innerHTML = PLACES.map(placeCard).join("");
document.getElementById("dishGrid").innerHTML = DISHES.map(dishCard).join("");
document.getElementById("eatList").innerHTML = EATS.map(eatItem).join("");
document.getElementById("zoneList").innerHTML = ZONES.map(zoneBlock).join("");
document.getElementById("heroCredit").innerHTML = creditHTML("ferry");
renderRefs();
setupFilters();
setupLightbox();
setupNav();
setupReveal();
