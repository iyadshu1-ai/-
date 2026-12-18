"use strict";

/* =========================================================
   مَرَح — بيانات مستلهمة من فهرس المنهاج الفلسطيني للصف الأول
   العربية: لغتنا الجميلة، الإنجليزية: English for Palestine
   ========================================================= */

const arabicRaw = {
  1: [
    ["ر", "الراء", "راء", [["ريشة", "🪶"], ["رجل", "🧍"], ["رمل", "🏖️"]]],
    ["د", "الدال", "دال", [["دب", "🐻"], ["دار", "🏠"], ["دفتر", "📒"]]],
    ["ب", "الباء", "باء", [["بطة", "🦆"], ["باب", "🚪"], ["برتقال", "🍊"]]],
    ["م", "الميم", "ميم", [["موز", "🍌"], ["مفتاح", "🔑"], ["ماء", "💧"]]],
    ["ن", "النون", "نون", [["نجمة", "⭐"], ["نحلة", "🐝"], ["نافذة", "🪟"]]],
    ["س", "السين", "سين", [["سمكة", "🐟"], ["ساعة", "⌚"], ["سلة", "🧺"]]],
    ["ز", "الزاي", "زاي", [["زرافة", "🦒"], ["زهرة", "🌸"], ["زيتون", "🫒"]]],
    ["ح", "الحاء", "حاء", [["حصان", "🐴"], ["حقيبة", "🎒"], ["حليب", "🥛"]]],
    ["ل", "اللام", "لام", [["ليمون", "🍋"], ["لعبة", "🧸"], ["لسان", "👅"]]],
    ["ت", "التاء", "تاء", [["تفاحة", "🍎"], ["تمساح", "🐊"], ["تاج", "👑"]]],
    ["ج", "الجيم", "جيم", [["جمل", "🐪"], ["جزر", "🥕"], ["جبل", "⛰️"]]],
    ["ف", "الفاء", "فاء", [["فيل", "🐘"], ["فراشة", "🦋"], ["فراولة", "🍓"]]],
    ["ع", "العين", "عين", [["عنب", "🍇"], ["عين", "👁️"], ["عصفور", "🐦"]]],
    ["ش", "الشين", "شين", [["شمس", "☀️"], ["شجرة", "🌳"], ["شاي", "🍵"]]],
    ["ص", "الصاد", "صاد", [["صقر", "🦅"], ["صندوق", "📦"], ["صاروخ", "🚀"]]],
    ["ق", "القاف", "قاف", [["قمر", "🌙"], ["قلم", "✏️"], ["قطة", "🐱"]]],
    ["ث", "الثاء", "ثاء", [["ثعلب", "🦊"], ["ثلج", "❄️"], ["ثمرة", "🍎"]]],
    ["خ", "الخاء", "خاء", [["خروف", "🐑"], ["خبز", "🍞"], ["خيار", "🥒"]]]
  ],
  2: [
    ["ذ", "الذال", "ذال", [["ذئب", "🐺"], ["ذرة", "🌽"], ["ذيل", "🦎"]]],
    ["غ", "الغين", "غين", [["غزال", "🦌"], ["غيمة", "☁️"], ["غوريلا", "🦍"]]],
    ["ط", "الطاء", "طاء", [["طائرة", "✈️"], ["طماطم", "🍅"], ["طبيب", "🧑‍⚕️"]]],
    ["ك", "الكاف", "كاف", [["كتاب", "📖"], ["كرة", "⚽"], ["كعكة", "🍰"]]],
    ["ض", "الضاد", "ضاد", [["ضفدع", "🐸"], ["ضرس", "🦷"], ["ضوء", "💡"]]],
    ["ه", "الهاء", "هاء", [["هدهد", "🐦"], ["هلال", "🌙"], ["هدية", "🎁"]]],
    ["و", "الواو", "واو", [["وردة", "🌹"], ["وجه", "🙂"], ["وطن", "🇵🇸"]]],
    ["أ", "الهمزة", "همزة", [["أسد", "🦁"], ["أرنب", "🐰"], ["أذن", "👂"]]],
    ["ظ", "الظاء", "ظاء", [["ظرف", "✉️"], ["ظبي", "🦌"], ["ظهيرة", "☀️"]]],
    ["ي", "الياء", "ياء", [["يد", "✋"], ["يمامة", "🕊️"], ["ينبوع", "💧"]]]
  ]
};

const arabicLessons = Object.entries(arabicRaw).flatMap(([semester, lessons]) =>
  lessons.map((row, index) => ({
    id: `ar-${semester}-${index + 1}`,
    subject: "arabic",
    semester: Number(semester),
    order: index + 1,
    letter: row[0],
    name: row[1],
    sound: row[2],
    title: `حرف ${row[1]}`,
    words: row[3].map(([text, emoji]) => ({ text, emoji }))
  }))
);

const englishRaw = [
  [1, "Hello", "التحيات", "👋", "Hello! How are you?", [["Hello", "مرحبًا", "👋"], ["Good morning", "صباح الخير", "🌅"], ["Goodbye", "إلى اللقاء", "😊"], ["Thank you", "شكرًا", "🙏"]]],
  [1, "Let’s eat", "هيا نأكل", "🍎", "I like to eat.", [["Bread", "خبز", "🍞"], ["Egg", "بيضة", "🥚"], ["Cheese", "جبن", "🧀"], ["Apple", "تفاحة", "🍎"]]],
  [1, "Animals", "الحيوانات", "🐼", "I like animals.", [["Cat", "قطة", "🐱"], ["Dog", "كلب", "🐶"], ["Bird", "عصفور", "🐦"], ["Fish", "سمكة", "🐟"]]],
  [1, "My Body", "جسمي", "🙂", "This is my body.", [["Head", "رأس", "🗣️"], ["Hand", "يد", "✋"], ["Leg", "رجل", "🦵"], ["Eye", "عين", "👁️"]]],
  [1, "My classroom", "صفّي", "🎒", "This is my classroom.", [["Book", "كتاب", "📖"], ["Pen", "قلم", "🖊️"], ["Bag", "حقيبة", "🎒"], ["Chair", "كرسي", "🪑"]]],
  [1, "My family", "عائلتي", "👨‍👩‍👧", "This is my family.", [["Mother", "أم", "👩"], ["Father", "أب", "👨"], ["Sister", "أخت", "👧"], ["Brother", "أخ", "👦"]]],
  [1, "Let’s drink", "هيا نشرب", "🧃", "I like to drink water.", [["Water", "ماء", "💧"], ["Milk", "حليب", "🥛"], ["Juice", "عصير", "🧃"], ["Tea", "شاي", "🍵"]]],
  [2, "Let’s Play", "هيا نلعب", "🪁", "Let’s play together!", [["Ball", "كرة", "⚽"], ["Doll", "دمية", "🧸"], ["Kite", "طائرة ورقية", "🪁"], ["Jump", "اقفز", "🤸"]]],
  [2, "Transport", "المواصلات", "🚌", "The bus goes.", [["Car", "سيارة", "🚗"], ["Bus", "باص", "🚌"], ["Plane", "طائرة", "✈️"], ["Bicycle", "دراجة", "🚲"]]],
  [2, "Colours", "الألوان", "🎨", "What colour is it?", [["Red", "أحمر", "🔴"], ["Blue", "أزرق", "🔵"], ["Green", "أخضر", "🟢"], ["Yellow", "أصفر", "🟡"]]],
  [2, "My Clothes", "ملابسي", "👕", "I wear a shirt.", [["Shirt", "قميص", "👕"], ["Hat", "قبعة", "🧢"], ["Shoes", "حذاء", "👟"], ["Dress", "فستان", "👗"]]],
  [2, "My Bedroom", "غرفة نومي", "🛏️", "This is my bedroom.", [["Bed", "سرير", "🛏️"], ["Lamp", "مصباح", "💡"], ["Toy", "لعبة", "🧸"], ["Door", "باب", "🚪"]]],
  [2, "In My Country", "في بلدي", "🇵🇸", "I love my country.", [["Palestine", "فلسطين", "🇵🇸"], ["Olive", "زيتون", "🫒"], ["City", "مدينة", "🏙️"], ["Flag", "علم", "🚩"]]],
  [2, "My Friends", "أصدقائي", "🤝", "My friends and I.", [["Friend", "صديق", "🧑‍🤝‍🧑"], ["Play", "يلعب", "🤸"], ["Happy", "سعيد", "😊"], ["Together", "معًا", "🤝"]]]
];

const englishUnitNumbers = [1, 2, 3, 4, 6, 7, 8, 10, 11, 12, 13, 15, 16, 17];
const englishLessons = englishRaw.map((row, index) => {
  const semester = row[0];
  const order = englishRaw.slice(0, index + 1).filter(item => item[0] === semester).length;
  return {
    id: `en-${semester}-${order}`,
    subject: "english",
    semester,
    order,
    unit: englishUnitNumbers[index],
    title: row[1],
    arabicTitle: row[2],
    icon: row[3],
    phrase: row[4],
    words: row[5].map(([text, translation, emoji]) => ({ text, translation, emoji }))
  };
});

const allLessons = [...arabicLessons, ...englishLessons];
const lessonMap = new Map(allLessons.map(lesson => [lesson.id, lesson]));
const STORAGE_KEY = "marah-learning-v1";
const avatars = ["🦊", "🐼", "🐨", "🦁", "🐸", "🐰"];
const badges = [
  { threshold: 1, icon: "🌱", title: "البداية الجميلة", text: "أكمل درسًا واحدًا" },
  { threshold: 5, icon: "🚀", title: "مستكشف سريع", text: "أكمل ٥ دروس" },
  { threshold: 10, icon: "🏅", title: "بطل الحروف", text: "أكمل ١٠ دروس" },
  { threshold: 20, icon: "👑", title: "نجم اللغات", text: "أكمل ٢٠ درسًا" },
  { threshold: 35, icon: "🏆", title: "البطل الكبير", text: "أكمل ٣٥ درسًا" }
];
const stickerRewards = [
  [1, "🌈"], [3, "🦋"], [6, "🚀"], [10, "🦄"],
  [15, "🐳"], [21, "🎨"], [28, "👑"], [42, "🏆"]
];

function freshToday() {
  return { date: localDate(), wordKeys: [], stars: 0, games: 0 };
}

function defaultState() {
  return {
    name: "",
    avatar: "🦊",
    stars: 0,
    sound: true,
    motion: true,
    lessons: {},
    exploredWords: {},
    today: freshToday()
  };
}

function localDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function loadState() {
  const base = defaultState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return base;
    return {
      ...base,
      ...saved,
      lessons: saved.lessons && typeof saved.lessons === "object" ? saved.lessons : {},
      exploredWords: saved.exploredWords && typeof saved.exploredWords === "object" ? saved.exploredWords : {},
      today: { ...freshToday(), ...(saved.today || {}) }
    };
  } catch (_) {
    return base;
  }
}

let state = loadState();
if (state.today.date !== localDate()) state.today = freshToday();
if (!Array.isArray(state.today.wordKeys)) state.today.wordKeys = [];

const ui = {
  view: "home",
  subject: "arabic",
  semester: { arabic: 1, english: 1 },
  lessonId: null,
  stage: "learn",
  traceWord: null
};
let game = null;
let modal = null;
let modalDraftAvatar = state.avatar;
let toastTimer = null;
let audioContext = null;

const app = document.getElementById("app");
const bottomNav = document.getElementById("bottom-nav");
const modalRoot = document.getElementById("modal-root");
const toast = document.getElementById("toast");

/* -------------------- أدوات مساعدة -------------------- */
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function icon(name, extra = "") {
  return `<svg class="icon ${extra}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function mascot() {
  return `<svg class="mascot" viewBox="0 0 240 230" role="img" aria-label="نجمة مَرَح المبتسمة"><use href="#mascot"></use></svg>`;
}

function formatNumber(number) {
  try { return Number(number).toLocaleString("ar-PS"); }
  catch (_) { return String(number); }
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (_) { /* يبقى التطبيق يعمل حتى إذا منع المتصفح التخزين */ }
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: state.motion ? "smooth" : "auto" });
}

function ensureProgress(id) {
  if (!state.lessons[id]) state.lessons[id] = { completed: false, stars: 0, traced: false };
  return state.lessons[id];
}

function completedCount(subject = null) {
  return allLessons.filter(lesson =>
    (!subject || lesson.subject === subject) && state.lessons[lesson.id]?.completed
  ).length;
}

function subjectStats(subject) {
  const total = allLessons.filter(lesson => lesson.subject === subject).length;
  const done = completedCount(subject);
  return { total, done, percent: total ? Math.round(done / total * 100) : 0 };
}

function awardStars(amount) {
  if (amount <= 0) return;
  state.stars += amount;
  state.today.stars += amount;
}

function updateStarDisplays() {
  document.querySelectorAll("[data-star-count]").forEach(element => {
    element.textContent = formatNumber(state.stars);
  });
}

/* -------------------- الصوت والمؤثرات -------------------- */
function speak(text, lang = "ar-SA") {
  if (!state.sound) {
    showToast("الصوت مغلق. يمكنك تشغيله من زر السماعة ↑");
    return;
  }
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    showToast("النطق غير متاح في هذا المتصفح، لكن يمكنك متابعة اللعب والقراءة.");
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(String(text));
    utterance.lang = lang;
    utterance.rate = lang.startsWith("ar") ? 0.78 : 0.82;
    utterance.pitch = 1.06;
    const voices = window.speechSynthesis.getVoices();
    const exact = voices.find(voice => voice.lang === lang);
    const nearby = voices.find(voice => voice.lang?.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (exact || nearby) utterance.voice = exact || nearby;
    window.speechSynthesis.speak(utterance);
  } catch (_) {
    showToast("تعذّر تشغيل الصوت على هذا الجهاز.");
  }
}

function tone(frequency, duration = 0.12, delay = 0, type = "sine", volume = 0.035) {
  if (!state.sound) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioContext) audioContext = new AudioCtx();
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    const start = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  } catch (_) { /* المؤثرات إضافية وليست ضرورية للتعلم */ }
}

function playCorrect() {
  tone(523.25, 0.13, 0);
  tone(659.25, 0.13, 0.11);
  tone(783.99, 0.22, 0.22);
}

function playWrong() {
  tone(240, 0.16, 0, "triangle", 0.025);
  tone(190, 0.2, 0.13, "triangle", 0.02);
}

function playClick() { tone(440, 0.07, 0, "sine", 0.018); }

/* -------------------- القصاصات الاحتفالية -------------------- */
function launchConfetti(count = 70) {
  if (!state.motion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  ctx.scale(ratio, ratio);
  const colors = ["#6c4cf1", "#ffd45e", "#f45d8c", "#16ad9c", "#3988f5", "#ff8b5e"];
  const particles = Array.from({ length: count }, () => ({
    x: window.innerWidth * (0.35 + Math.random() * 0.3),
    y: window.innerHeight * 0.28,
    vx: (Math.random() - 0.5) * 12,
    vy: -4 - Math.random() * 8,
    gravity: 0.18 + Math.random() * 0.08,
    size: 5 + Math.random() * 7,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.25,
    life: 105 + Math.random() * 35
  }));
  function frame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = false;
    particles.forEach(particle => {
      if (particle.life <= 0) return;
      alive = true;
      particle.life--;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.vx *= 0.992;
      particle.rotation += particle.spin;
      ctx.save();
      ctx.globalAlpha = Math.min(1, particle.life / 25);
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.fillStyle = particle.color;
      ctx.fillRect(-particle.size / 2, -particle.size / 3, particle.size, particle.size * 0.66);
      ctx.restore();
    });
    if (alive) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  requestAnimationFrame(frame);
}

/* -------------------- الهيكل والتنقل -------------------- */
function renderHeader() {
  const homeActive = ui.view === "home" ? "active" : "";
  const rewardsActive = ui.view === "rewards" ? "active" : "";
  return `
    <header class="app-header">
      <div class="header-inner">
        <button class="brand" data-action="nav" data-view="home" aria-label="مَرَح — الصفحة الرئيسية">
          <span class="brand-mark">${icon("star")}</span>
          <span><span class="brand-name">مَرَح</span><span class="brand-tag">نتعلّم • نلعب • نلمع</span></span>
        </button>
        <nav class="desktop-nav" aria-label="التنقل الرئيسي">
          <button class="nav-button ${homeActive}" data-action="nav" data-view="home">${icon("home")} الرئيسية</button>
          <button class="nav-button" data-action="open-subject" data-subject="arabic">${icon("book")} عربي</button>
          <button class="nav-button" data-action="open-subject" data-subject="english">${icon("globe")} English</button>
          <button class="nav-button ${rewardsActive}" data-action="nav" data-view="rewards">${icon("trophy")} جوائزي</button>
        </nav>
        <div class="header-actions">
          <div class="star-pill" title="مجموع نجومك">${icon("star")}<span data-star-count>${formatNumber(state.stars)}</span></div>
          <button class="icon-button sound-header" data-action="toggle-sound" aria-label="${state.sound ? "إغلاق الصوت" : "تشغيل الصوت"}" title="${state.sound ? "إغلاق الصوت" : "تشغيل الصوت"}">${icon(state.sound ? "volume" : "muted")}</button>
          <button class="icon-button avatar-button" data-action="open-parents" aria-label="الملف والإعدادات" title="الملف والإعدادات">${escapeHtml(state.avatar)}</button>
        </div>
      </div>
    </header>`;
}

function renderBottomNav() {
  const items = [
    { action: "nav", view: "home", icon: "home", label: "الرئيسية", active: ui.view === "home" },
    { action: "open-subject", subject: "arabic", icon: "book", label: "عربي", active: ui.view === "subject" && ui.subject === "arabic" || ui.view === "lesson" && lessonMap.get(ui.lessonId)?.subject === "arabic" },
    { action: "open-subject", subject: "english", icon: "globe", label: "English", active: ui.view === "subject" && ui.subject === "english" || ui.view === "lesson" && lessonMap.get(ui.lessonId)?.subject === "english" },
    { action: "nav", view: "rewards", icon: "trophy", label: "جوائزي", active: ui.view === "rewards" }
  ];
  bottomNav.innerHTML = items.map(item => `
    <button class="bottom-nav-button ${item.active ? "active" : ""}" data-action="${item.action}" ${item.view ? `data-view="${item.view}"` : ""} ${item.subject ? `data-subject="${item.subject}"` : ""}>
      ${icon(item.icon)}<span>${item.label}</span>
    </button>`).join("");
}

function render() {
  document.body.classList.toggle("reduce-motion", !state.motion);
  let content = "";
  if (ui.view === "home") content = homeView();
  else if (ui.view === "subject") content = subjectView();
  else if (ui.view === "lesson") content = lessonView();
  else if (ui.view === "rewards") content = rewardsView();
  else content = homeView();
  app.innerHTML = renderHeader() + `<main id="main-content" class="main-content">${content}</main>`;
  renderBottomNav();
  renderModal();
  if (ui.view === "lesson" && ui.stage === "write") {
    requestAnimationFrame(initTraceCanvas);
  }
}

/* -------------------- الصفحة الرئيسية -------------------- */
function homeView() {
  const arabic = subjectStats("arabic");
  const english = subjectStats("english");
  const wordsToday = state.today.wordKeys.length;
  const missionDone = wordsToday >= 3 && state.today.games >= 1;
  const missionPercent = Math.min(100, Math.round(wordsToday / 3 * 100));
  let dateText = "يوم جميل للتعلّم";
  try {
    dateText = new Intl.DateTimeFormat("ar-PS", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  } catch (_) { /* استخدم النص الافتراضي */ }
  const greeting = state.name ? `أهلًا ${escapeHtml(state.name)}!` : "أهلًا يا بطل!";

  return `
    <section class="home-view">
      <div class="welcome-row">
        <div><h1>${greeting} <span aria-hidden="true">👋</span></h1><p>مغامرة لغوية جديدة بانتظارك اليوم.</p></div>
        <div class="today-chip">${icon("sparkles")} ${escapeHtml(dateText)}</div>
      </div>

      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-dots" aria-hidden="true"></div>
        <div class="hero-copy">
          <span class="eyebrow">${icon("sparkles")} الصف الأول • مستلهم من المنهاج الفلسطيني</span>
          <h2 id="hero-title">هيّا نلعب<br>ونتعلّم ونلمع!</h2>
          <p>حروف وكلمات إنجليزية، أصوات ممتعة وألعاب صغيرة. كل نجمة تجمعها تقرّبك من جائزة جديدة.</p>
          <div class="hero-actions">
            <button class="btn yellow" data-action="continue">${icon("play")} ابدأ المغامرة</button>
            <button class="btn white" data-action="random-game">${icon("game")} لعبة سريعة</button>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <span class="floating-letter float-a">أ</span>
          <span class="floating-letter float-b">B</span>
          <span class="floating-letter float-star">${icon("star")}</span>
          ${mascot()}
        </div>
      </section>

      <div class="section-heading"><div><h2>ماذا نتعلّم اليوم؟</h2><p>اختر لغتك المفضلة وابدأ من أي درس.</p></div></div>
      <div class="subject-grid">
        ${subjectCard("arabic", arabic)}
        ${subjectCard("english", english)}
      </div>

      <div class="home-lower">
        <section class="mission-card card">
          <div class="mission-icon" aria-hidden="true">${missionDone ? "🎉" : "🎯"}</div>
          <div class="mission-content">
            <h3>${missionDone ? "أنجزت مهمة اليوم!" : "مهمة اليوم الصغيرة"}</h3>
            <p>${missionDone ? "عمل رائع! عُد غدًا لمغامرة جديدة." : "استكشف ٣ كلمات وأكمل لعبة واحدة."}</p>
            <div class="progress-track" aria-label="تقدم مهمة اليوم"><div class="progress-fill" style="width:${missionPercent}%"></div></div>
            <div class="mission-meta"><span>${formatNumber(Math.min(wordsToday, 3))} من ٣ كلمات</span><span>${state.today.games >= 1 ? "✓ اللعبة أنجزت" : "لعبة واحدة"}</span></div>
          </div>
        </section>
        <section class="quick-card card">
          <div class="quick-icon" aria-hidden="true">🎲</div>
          <div class="quick-content"><h3>مفاجأة مَرَح!</h3><p>لعبة عشوائية من أي درس.</p><button class="btn secondary small" data-action="random-game">${icon("game")} فاجئني</button></div>
        </section>
      </div>
    </section>`;
}

function subjectCard(subject, stats) {
  const arabic = subject === "arabic";
  return `
    <button class="subject-card ${subject}" data-action="open-subject" data-subject="${subject}" aria-label="افتح ${arabic ? "اللغة العربية" : "اللغة الإنجليزية"}">
      <div>
        <span class="subject-kicker">${arabic ? "لغتنا الجميلة" : "ENGLISH FOR PALESTINE"}</span>
        <h3>${arabic ? "لغتي العربية" : "My English"}</h3>
        <p>${arabic ? "٢٨ حرفًا، كلمات مسموعة وتتبّع ممتع." : "١٤ وحدة، كلمات وتحيات وألعاب استماع."}</p>
        <span class="btn ${arabic ? "secondary" : ""} small">${arabic ? "هيّا نقرأ" : "Let’s go"} ${icon("arrow")}</span>
      </div>
      <div class="subject-art" aria-hidden="true">
        <span class="big-emoji">${arabic ? "📚" : "🚀"}</span>
        <span class="mini-letter">${arabic ? "أ" : "ABC"}</span>
      </div>
      <div class="subject-progress">
        <div class="progress-track"><div class="progress-fill" style="width:${stats.percent}%"></div></div>
        <span>${formatNumber(stats.done)} / ${formatNumber(stats.total)} درسًا</span>
      </div>
    </button>`;
}

/* -------------------- خريطة الدروس -------------------- */
function openSubject(subject) {
  if (subject !== "arabic" && subject !== "english") return;
  ui.view = "subject";
  ui.subject = subject;
  ui.lessonId = null;
  game = null;
  render();
  scrollTop();
}

function subjectView() {
  const subject = ui.subject;
  const arabic = subject === "arabic";
  const semester = ui.semester[subject];
  const lessons = allLessons.filter(lesson => lesson.subject === subject && lesson.semester === semester);
  const stats = subjectStats(subject);
  const doneThisSemester = lessons.filter(lesson => state.lessons[lesson.id]?.completed).length;
  return `
    <section>
      <div class="view-top">
        <button class="back-button" data-action="nav" data-view="home" aria-label="العودة للرئيسية">${icon("arrow")}</button>
        <div><h1>خريطة المغامرة</h1><p>اختر درسًا—كل الدروس مفتوحة لتتعلّم بالترتيب الذي يناسبك.</p></div>
      </div>
      <section class="subject-banner card ${subject}">
        <div><span class="eyebrow">${arabic ? "لغتنا الجميلة" : "English for Palestine"} • الصف الأول</span><h2>${arabic ? "رحلة الحروف والكلمات" : "Let’s learn English!"}</h2><p>${arabic ? "استمع للحرف، اكتشف كلماته، العب ثم تتبّعه بإصبعك." : "Tap, listen, repeat and play with every unit."} </p></div>
        <div class="banner-emoji" aria-hidden="true">${arabic ? "🦉" : "🚀"}</div>
      </section>
      <div class="curriculum-controls">
        <div class="semester-tabs" role="group" aria-label="اختر الفصل الدراسي">
          <button class="semester-tab ${semester === 1 ? "active" : ""}" data-action="set-semester" data-semester="1" aria-pressed="${semester === 1}">الفصل الأول</button>
          <button class="semester-tab ${semester === 2 ? "active" : ""}" data-action="set-semester" data-semester="2" aria-pressed="${semester === 2}">الفصل الثاني</button>
        </div>
        <div class="lesson-count">${formatNumber(doneThisSemester)} من ${formatNumber(lessons.length)} دروس مكتملة • التقدم الكلي ${stats.percent}٪</div>
      </div>
      <div class="lessons-grid">${lessons.map(lessonCard).join("")}</div>
    </section>`;
}

function lessonCard(lesson) {
  const progress = state.lessons[lesson.id] || {};
  const arabic = lesson.subject === "arabic";
  return `
    <button class="lesson-card ${progress.completed ? "completed" : ""}" data-action="open-lesson" data-id="${lesson.id}" aria-label="افتح ${escapeHtml(arabic ? lesson.title : lesson.title + " — " + lesson.arabicTitle)}">
      <span class="lesson-number">${arabic ? `الدرس ${formatNumber(lesson.order)}` : `الوحدة ${formatNumber(lesson.unit)}`}</span>
      <span class="lesson-status">${icon(progress.completed ? "check" : "play")}</span>
      <div class="lesson-visual">${arabic ? `<span class="arabic-letter">${lesson.letter}</span>` : `<span class="lesson-emoji">${lesson.icon}</span>`}</div>
      <h3>${escapeHtml(arabic ? lesson.title : lesson.title)}</h3>
      <p>${escapeHtml(arabic ? "استمع • اقرأ • العب • اكتب" : lesson.arabicTitle)}</p>
      <div class="word-preview" aria-hidden="true">${lesson.words.slice(0, 3).map(word => `<span>${word.emoji}</span>`).join("")}</div>
      ${progress.stars ? `<span class="lesson-stars" aria-label="${formatNumber(progress.stars)} نجوم">${"★".repeat(progress.stars)}</span>` : ""}
    </button>`;
}

/* -------------------- صفحة الدرس -------------------- */
function openLesson(id) {
  const lesson = lessonMap.get(id);
  if (!lesson) return;
  ui.view = "lesson";
  ui.lessonId = id;
  ui.subject = lesson.subject;
  ui.semester[lesson.subject] = lesson.semester;
  ui.stage = "learn";
  ui.traceWord = lesson.subject === "english" ? lesson.words[0].text : null;
  game = null;
  render();
  scrollTop();
}

function lessonView() {
  const lesson = lessonMap.get(ui.lessonId);
  if (!lesson) return homeView();
  const arabic = lesson.subject === "arabic";
  const stage = ui.stage === "complete" ? "game" : ui.stage;
  let panel = "";
  if (ui.stage === "learn") panel = learnContent(lesson);
  else if (ui.stage === "game") panel = gameContent(lesson);
  else if (ui.stage === "write") panel = writeContent(lesson);
  else if (ui.stage === "complete") panel = completeContent(lesson);
  return `
    <section class="lesson-shell">
      <div class="lesson-header">
        <button class="back-button" data-action="back-to-subject" aria-label="العودة إلى الدروس">${icon("arrow")}</button>
        <div class="lesson-header-copy"><h1>${escapeHtml(lesson.title)}</h1><p>${arabic ? "لغتنا الجميلة" : escapeHtml(lesson.arabicTitle)} • الفصل ${lesson.semester === 1 ? "الأول" : "الثاني"} • ${arabic ? `الدرس ${formatNumber(lesson.order)}` : `الوحدة ${formatNumber(lesson.unit)}`}</p></div>
        <div class="star-pill">${icon("star")}<span data-star-count>${formatNumber(state.stars)}</span></div>
      </div>
      <div class="stage-tabs" role="group" aria-label="مراحل الدرس">
        <button class="stage-tab ${stage === "learn" ? "active" : ""}" data-action="lesson-stage" data-stage="learn">${icon("book")}<span class="step-number">1</span> تعلّم</button>
        <button class="stage-tab ${stage === "game" ? "active" : ""}" data-action="lesson-stage" data-stage="game">${icon("game")}<span class="step-number">2</span> العب</button>
        <button class="stage-tab ${stage === "write" ? "active" : ""}" data-action="lesson-stage" data-stage="write">${icon("pen")}<span class="step-number">3</span> ${arabic ? "اكتب" : "تتبّع"}</button>
      </div>
      ${panel}
    </section>`;
}

function wordKey(lessonId, index) { return `${lessonId}:${index}`; }

function learnContent(lesson) {
  const arabic = lesson.subject === "arabic";
  const explored = lesson.words.filter((_, index) => state.exploredWords[wordKey(lesson.id, index)]).length;
  const showcase = arabic ? `
    <span class="showcase-label">حرف اليوم</span>
    <button class="giant-letter" data-action="speak" data-text="${escapeHtml(lesson.sound)}" data-lang="ar-SA" aria-label="اسمع حرف ${escapeHtml(lesson.name)}">${lesson.letter}</button>
    <button class="btn secondary speak-main" data-action="speak" data-text="${escapeHtml(lesson.sound)}" data-lang="ar-SA">${icon("volume")} اسمع حرف ${escapeHtml(lesson.name)}</button>
    <p class="showcase-hint">اضغط على الحرف الكبير واسمعه، ثم كرّره بصوتك.</p>` : `
    <span class="showcase-label">Unit ${formatNumber(lesson.unit)}</span>
    <div class="showcase-emoji" aria-hidden="true">${lesson.icon}</div>
    <button class="btn white speak-main" data-action="speak" data-text="${escapeHtml(lesson.phrase)}" data-lang="en-US">${icon("volume")} <span dir="ltr">${escapeHtml(lesson.phrase)}</span></button>
    <p class="showcase-hint">اضغط لسماع الجملة، ثم كرّرها بصوتك.</p>`;

  return `
    <section class="lesson-panel card">
      <div class="learn-layout">
        <div class="letter-showcase">${showcase}</div>
        <div class="words-panel">
          <h2>${arabic ? `كلمات تبدأ بحرف ${lesson.letter}` : "Listen, tap and repeat!"}</h2>
          <p>${arabic ? "اضغط كل بطاقة لتسمع الكلمة. البطاقة الخضراء تعني أنك استكشفتها." : "اضغط البطاقة واسمع الكلمة بالإنجليزية، ثم كرّرها بصوتك."}</p>
          <div class="word-grid">${lesson.words.map((word, index) => wordCard(lesson, word, index)).join("")}</div>
        </div>
      </div>
      <div class="lesson-actions">
        <span class="explored-count" id="explore-count">استكشفت ${formatNumber(explored)} من ${formatNumber(lesson.words.length)} كلمات</span>
        <div class="action-group">
          <button class="btn secondary" data-action="lesson-stage" data-stage="write">${icon("pen")} ${arabic ? "تتبّع الحرف" : "تتبّع كلمة"}</button>
          <button class="btn" data-action="start-game">${icon("game")} يلا نلعب!</button>
        </div>
      </div>
    </section>`;
}

function wordCard(lesson, word, index) {
  const arabic = lesson.subject === "arabic";
  const explored = Boolean(state.exploredWords[wordKey(lesson.id, index)]);
  const spoken = arabic ? word.text : word.text;
  return `
    <button class="word-card ${explored ? "explored" : ""}" data-action="explore-word" data-id="${lesson.id}" data-index="${index}" aria-label="اسمع ${escapeHtml(spoken)}">
      <span class="explored-check">${icon("check")}</span>
      <span class="word-emoji" aria-hidden="true">${word.emoji}</span>
      <span class="word-text ${arabic ? "" : "english-text"}">${escapeHtml(word.text)}</span>
      ${arabic ? "" : `<span class="word-translation">${escapeHtml(word.translation)}</span>`}
      <span class="word-sound">${icon("volume")} اضغط واسمع</span>
    </button>`;
}

/* -------------------- إنشاء الألعاب -------------------- */
function createGame(lesson) {
  if (lesson.subject === "arabic") {
    const otherWords = arabicLessons.filter(item => item.id !== lesson.id).flatMap(item =>
      item.words.map(word => ({ ...word, sourceLetter: item.letter }))
    );
    const questions = shuffle(lesson.words).slice(0, 3).map(target => {
      const usedText = new Set([target.text]);
      const usedEmoji = new Set([target.emoji]);
      const distractors = [];
      for (const candidate of shuffle(otherWords)) {
        if (usedText.has(candidate.text) || usedEmoji.has(candidate.emoji)) continue;
        distractors.push({ ...candidate, isCorrect: false });
        usedText.add(candidate.text);
        usedEmoji.add(candidate.emoji);
        if (distractors.length === 2) break;
      }
      return {
        target,
        prompt: `أي صورة تبدأ بحرف ${lesson.letter}؟`,
        spokenPrompt: `أي صورة تبدأ بحرف ${lesson.sound}؟`,
        options: shuffle([{ ...target, isCorrect: true }, ...distractors])
      };
    });
    return { lessonId: lesson.id, questions, round: 0, mistakes: 0, correct: 0, answered: false, wrongPicks: [], lastEarned: 0 };
  }

  const questions = shuffle(lesson.words).slice(0, 3).map(target => {
    const distractors = shuffle(lesson.words.filter(word => word.text !== target.text)).slice(0, 2)
      .map(word => ({ ...word, isCorrect: false }));
    return {
      target,
      prompt: `Find: ${target.text}`,
      spokenPrompt: target.text,
      options: shuffle([{ ...target, isCorrect: true }, ...distractors])
    };
  });
  return { lessonId: lesson.id, questions, round: 0, mistakes: 0, correct: 0, answered: false, wrongPicks: [], lastEarned: 0 };
}

function startGame() {
  const lesson = lessonMap.get(ui.lessonId);
  if (!lesson) return;
  game = createGame(lesson);
  ui.stage = "game";
  playClick();
  render();
  scrollTop();
  setTimeout(speakCurrentPrompt, 280);
}

function speakCurrentPrompt() {
  if (!game || ui.stage !== "game") return;
  const lesson = lessonMap.get(game.lessonId);
  const question = game.questions[game.round];
  if (!lesson || !question) return;
  speak(question.spokenPrompt, lesson.subject === "arabic" ? "ar-SA" : "en-US");
}

function gameContent(lesson) {
  if (!game || game.lessonId !== lesson.id) {
    return `<section class="game-panel card"><div class="mission-icon" style="margin:auto">🎲</div><h2 class="game-question">هل أنت مستعد للتحدي؟</h2><button class="btn" data-action="start-game">${icon("play")} ابدأ اللعبة</button></section>`;
  }
  const arabic = lesson.subject === "arabic";
  const question = game.questions[game.round];
  const hasWrong = game.wrongPicks.length > 0 && !game.answered;
  return `
    <section class="game-panel card">
      <div class="game-progress" aria-label="السؤال ${game.round + 1} من ${game.questions.length}">
        ${game.questions.map((_, index) => `<span class="game-dot ${index < game.round ? "done" : index === game.round ? "current" : ""}"></span>`).join("")}
      </div>
      <h2 class="game-question" ${arabic ? "" : 'dir="ltr"'}>${escapeHtml(question.prompt)}</h2>
      <p class="game-subtitle">${arabic ? "استمع جيدًا ثم اختر الصورة الصحيحة." : "Listen, then tap the correct picture."}</p>
      <button class="btn secondary small listen-question" data-action="speak-prompt">${icon("volume")} ${arabic ? "اسمع السؤال مرة أخرى" : "Listen again"}</button>
      <div class="game-options">
        ${question.options.map((option, index) => {
          const correct = game.answered && option.isCorrect;
          const wrong = game.wrongPicks.includes(index);
          return `<button class="game-option ${correct ? "correct" : ""} ${wrong ? "wrong" : ""}" data-action="answer" data-index="${index}" ${game.answered || wrong ? "disabled" : ""}>
            ${(correct || wrong) ? `<span class="answer-mark">${icon(correct ? "check" : "close")}</span>` : ""}
            <span class="option-emoji" aria-hidden="true">${option.emoji}</span>
            <span class="option-label ${arabic ? "" : "ltr"}">${escapeHtml(option.text)}</span>
          </button>`;
        }).join("")}
      </div>
      <div class="game-feedback" aria-live="polite">
        ${game.answered ? `<p class="feedback-text good">${arabic ? "إجابة رائعة! 🌟" : "Great job! 🌟"}</p><button class="btn" data-action="next-question">${game.round === game.questions.length - 1 ? "شاهد النتيجة" : arabic ? "السؤال التالي" : "Next question"} ${icon("arrow")}</button>` : hasWrong ? `<p class="feedback-text try">ليست هذه—جرّب صورة أخرى! 💪</p>` : `<p class="muted">اختر صورة واحدة</p>`}
      </div>
    </section>`;
}

function answerQuestion(index) {
  if (!game || game.answered) return;
  const lesson = lessonMap.get(game.lessonId);
  const question = game.questions[game.round];
  const selected = question.options[index];
  if (!selected || game.wrongPicks.includes(index)) return;
  if (selected.isCorrect) {
    game.answered = true;
    game.correct++;
    playCorrect();
    launchConfetti(24);
    render();
    speak(lesson.subject === "arabic" ? "أحسنت! إجابة رائعة" : "Great job!", lesson.subject === "arabic" ? "ar-SA" : "en-US");
  } else {
    game.mistakes++;
    game.wrongPicks.push(index);
    playWrong();
    render();
    speak(lesson.subject === "arabic" ? "حاول مرة أخرى" : "Try again", lesson.subject === "arabic" ? "ar-SA" : "en-US");
  }
}

function nextQuestion() {
  if (!game || !game.answered) return;
  if (game.round >= game.questions.length - 1) {
    finishLesson();
    return;
  }
  game.round++;
  game.answered = false;
  game.wrongPicks = [];
  render();
  scrollTop();
  setTimeout(speakCurrentPrompt, 220);
}

function finishLesson() {
  const lesson = lessonMap.get(game.lessonId);
  if (!lesson) return;
  const earned = game.mistakes === 0 ? 3 : game.mistakes <= 2 ? 2 : 1;
  const progress = ensureProgress(lesson.id);
  const previousBest = progress.stars || 0;
  const best = Math.max(previousBest, earned);
  awardStars(best - previousBest);
  progress.stars = best;
  progress.completed = true;
  state.today.games++;
  game.lastEarned = earned;
  saveState();
  ui.stage = "complete";
  render();
  scrollTop();
  launchConfetti(100);
  playCorrect();
  setTimeout(() => speak(lesson.subject === "arabic" ? "ما شاء الله! أكملت الدرس وجمعت نجومًا" : "Wonderful! You completed the unit!", lesson.subject === "arabic" ? "ar-SA" : "en-US"), 350);
}

function completeContent(lesson) {
  const arabic = lesson.subject === "arabic";
  const earned = game?.lastEarned || 0;
  const progress = state.lessons[lesson.id] || {};
  return `
    <section class="complete-panel card">
      ${mascot()}
      <span class="eyebrow" style="color:var(--primary-dark);background:var(--primary-soft)">اكتمل الدرس</span>
      <h2>${state.name ? `رائع يا ${escapeHtml(state.name)}!` : "رائع جدًا يا بطل!"}</h2>
      <p>${arabic ? `تعلّمت حرف ${escapeHtml(lesson.name)} ولعبت مع كلماته.` : `You finished <span dir="ltr">${escapeHtml(lesson.title)}</span>!`}<br>أفضل نتيجة محفوظة: ${formatNumber(progress.stars || 0)} من ٣ نجوم.</p>
      <div class="earned-stars" aria-label="نجوم هذه الجولة ${formatNumber(earned)}">${"★".repeat(earned)}${"☆".repeat(3 - earned)}</div>
      <div class="complete-actions">
        <button class="btn yellow" data-action="next-lesson">${icon("play")} الدرس التالي</button>
        <button class="btn secondary" data-action="retry-game">${icon("refresh")} العب مرة أخرى</button>
        <button class="btn white" data-action="lesson-stage" data-stage="write">${icon("pen")} ${arabic ? "تتبّع الحرف" : "تتبّع كلمة"}</button>
        <button class="btn white" data-action="back-to-subject">${icon("book")} خريطة الدروس</button>
      </div>
    </section>`;
}

/* -------------------- التتبع باللمس -------------------- */
function writeContent(lesson) {
  const arabic = lesson.subject === "arabic";
  const traced = Boolean(state.lessons[lesson.id]?.traced);
  const guide = arabic ? lesson.letter : (ui.traceWord || lesson.words[0].text);
  return `
    <section class="trace-panel card">
      <h2>${arabic ? `تتبّع حرف ${lesson.letter}` : "Trace the word"}</h2>
      <p>${arabic ? "مرّر إصبعك أو القلم فوق الحرف الرمادي. لا يهم إن خرجت قليلًا عن الخط!" : "Follow the grey letters with your finger or a stylus."}</p>
      ${arabic ? "" : `<div class="trace-word-tabs">${lesson.words.map(word => `<button class="trace-word-tab ${guide === word.text ? "active" : ""}" data-action="trace-word" data-word="${escapeHtml(word.text)}">${escapeHtml(word.text)}</button>`).join("")}</div>`}
      <div class="trace-wrap"><canvas id="trace-canvas" tabindex="0" aria-label="لوحة تتبع ${escapeHtml(guide)}"></canvas></div>
      <div class="trace-tools">
        <button class="btn secondary" data-action="clear-trace">${icon("refresh")} امسح وابدأ</button>
        <button class="btn yellow" data-action="finish-tracing" ${traced ? "disabled" : ""}>${icon("star")} ${traced ? "تم حفظ محاولتك ✓" : "أنهيت التتبع — اجمع نجمتين"}</button>
      </div>
      <p class="trace-tip">💡 نصيحة: ابدأ من أعلى الحرف وتحرك ببطء. هذه اللوحة للتدريب الممتع وليست تقييمًا لخطّك.</p>
    </section>`;
}

let traceDrawing = false;
function initTraceCanvas() {
  const canvas = document.getElementById("trace-canvas");
  const lesson = lessonMap.get(ui.lessonId);
  if (!canvas || !lesson) return;
  const rect = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(280, rect.width);
  const height = Math.max(260, rect.height);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, width, height);
  const arabic = lesson.subject === "arabic";
  const guide = arabic ? lesson.letter : (ui.traceWord || lesson.words[0].text);
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = arabic ? "rtl" : "ltr";
  ctx.font = arabic ? `900 ${Math.min(210, height * 0.68)}px Tahoma, Arial` : `800 ${Math.min(92, 620 / Math.max(guide.length, 4))}px "Segoe UI", Arial`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = "#cfc8e2";
  ctx.strokeText(guide, width / 2, height / 2, width * 0.88);
  ctx.restore();

  function point(event) {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }
  canvas.onpointerdown = event => {
    event.preventDefault();
    traceDrawing = true;
    canvas.setPointerCapture(event.pointerId);
    const p = point(event);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };
  canvas.onpointermove = event => {
    if (!traceDrawing) return;
    event.preventDefault();
    const p = point(event);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = lesson.subject === "arabic" ? "#6c4cf1" : "#3988f5";
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.setLineDash([]);
    ctx.stroke();
  };
  const stop = () => { traceDrawing = false; };
  canvas.onpointerup = stop;
  canvas.onpointercancel = stop;
  canvas.onpointerleave = event => { if (event.buttons === 0) traceDrawing = false; };
}

function finishTracing() {
  const lesson = lessonMap.get(ui.lessonId);
  if (!lesson) return;
  const progress = ensureProgress(lesson.id);
  if (progress.traced) {
    showToast("محاولتك محفوظ بالفعل—يمكنك إعادة الرسم للمتعة!");
    return;
  }
  progress.traced = true;
  awardStars(2);
  saveState();
  playCorrect();
  launchConfetti(45);
  updateStarDisplays();
  const button = document.querySelector('[data-action="finish-tracing"]');
  if (button) {
    button.disabled = true;
    button.innerHTML = `${icon("star")} تم حفظ محاولتك ✓`;
  }
  showToast("أحسنت! أضفنا نجمتين إلى مجموعتك ⭐⭐");
}

/* -------------------- الجوائز -------------------- */
function rewardsView() {
  const done = completedCount();
  const traced = allLessons.filter(lesson => state.lessons[lesson.id]?.traced).length;
  return `
    <section>
      <div class="view-top"><button class="back-button" data-action="nav" data-view="home" aria-label="العودة للرئيسية">${icon("arrow")}</button><div><h1>كنز نجومي</h1><p>كل جهد صغير يستحق الاحتفال.</p></div></div>
      <section class="rewards-hero card">
        <div class="rewards-trophy">${icon("trophy")}</div>
        <div><h2>مجموعة ${escapeHtml(state.name || "البطل")} تلمع!</h2><p>اجمع النجوم بإكمال الألعاب وتتبّع الحروف والكلمات.<br>تُحفظ جوائزك على هذا الجهاز تلقائيًا.</p></div>
        <div class="reward-numbers">
          <div class="reward-number"><strong>${formatNumber(state.stars)}</strong><span>نجمة</span></div>
          <div class="reward-number"><strong>${formatNumber(done)}</strong><span>درسًا مكتملًا</span></div>
          <div class="reward-number"><strong>${formatNumber(traced)}</strong><span>محاولة تتبع</span></div>
        </div>
      </section>
      <div class="section-heading"><div><h2>شاراتي</h2><p>تُفتح الشارات تلقائيًا كلما تقدّمت.</p></div></div>
      <div class="badges-grid">${badges.map(badge => {
        const unlocked = done >= badge.threshold;
        return `<article class="badge-card ${unlocked ? "" : "locked"}"><div class="badge-icon">${unlocked ? badge.icon : "🔒"}</div><h3>${badge.title}</h3><p>${unlocked ? "مفتوحة—أحسنت!" : badge.text}</p></article>`;
      }).join("")}</div>
      <div class="section-heading"><div><h2>دفتر الملصقات</h2><p>ملصق جديد في محطات مختلفة من الرحلة.</p></div></div>
      <section class="sticker-shelf card"><h3>ملصقات مَرَح</h3><div class="stickers">${stickerRewards.map(([threshold, emoji]) => {
        const unlocked = done >= threshold;
        return `<div class="sticker ${unlocked ? "unlocked" : "locked"}" title="${unlocked ? "ملصق مفتوح" : `يُفتح بعد ${formatNumber(threshold)} دروس`}">${unlocked ? emoji : "?"}</div>`;
      }).join("")}</div></section>
    </section>`;
}

/* -------------------- الإعدادات وولي الأمر -------------------- */
function openParents() {
  modal = { type: "parents" };
  modalDraftAvatar = state.avatar;
  renderModal();
}

function closeModal() {
  modal = null;
  renderModal();
}

function renderModal() {
  if (!modal) {
    modalRoot.innerHTML = "";
    return;
  }
  if (modal.type === "confirm-reset") {
    modalRoot.innerHTML = `
      <div class="modal-backdrop">
        <section class="modal" role="dialog" aria-modal="true" aria-labelledby="reset-title">
          <div class="modal-header"><h2 id="reset-title">هل نبدأ من جديد؟</h2><button class="icon-button" data-action="close-modal" aria-label="إغلاق">${icon("close")}</button></div>
          <p class="reset-warning">سيتم مسح النجوم والدروس المكتملة والملصقات من هذا الجهاز. سيبقى اسم الطفل واختيار الشخصية وإعدادات الصوت كما هي.<br><strong>لا يمكن التراجع عن هذه الخطوة.</strong></p>
          <div class="modal-actions"><button class="btn secondary" data-action="open-parents">لا، احتفظ بتقدمي</button><button class="btn danger" data-action="confirm-reset">نعم، امسح التقدم</button></div>
        </section>
      </div>`;
    return;
  }
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="parents-title">
        <div class="modal-header"><h2 id="parents-title">${icon("settings")} ملفي والإعدادات</h2><button class="icon-button" data-action="close-modal" aria-label="إغلاق">${icon("close")}</button></div>
        <p class="modal-intro">مساحة لولي الأمر: خصّص تجربة الطفل وتعرّف على خصوصية التطبيق ومصادر المحتوى.</p>
        <div class="settings-group">
          <label class="label" for="child-name">اسم الطفل (اختياري)</label>
          <input class="text-input" id="child-name" maxlength="20" value="${escapeHtml(state.name)}" placeholder="مثال: سارة" autocomplete="off">
          <div style="height:14px"></div>
          <span class="label">اختر الشخصية</span>
          <div class="avatar-options">${avatars.map(avatar => `<button class="avatar-option ${modalDraftAvatar === avatar ? "selected" : ""}" data-action="select-avatar" data-avatar="${avatar}" aria-label="اختر ${avatar}" aria-pressed="${modalDraftAvatar === avatar}">${avatar}</button>`).join("")}</div>
          <div class="toggle-row"><label for="sound-setting">تشغيل النطق والمؤثرات</label><input id="sound-setting" type="checkbox" ${state.sound ? "checked" : ""}></div>
          <div class="toggle-row"><label for="motion-setting">الحركات والاحتفالات</label><input id="motion-setting" type="checkbox" ${state.motion ? "checked" : ""}></div>
        </div>
        <div class="parent-note"><strong>الخصوصية أولًا:</strong> لا حسابات، لا إعلانات، ولا نجمع أي بيانات. يُحفظ الاسم والتقدم محليًا على هذا الجهاز فقط. يمكن فتح التطبيق دون إنترنت بعد أول زيارة عندما يسمح المتصفح بذلك. يعتمد النطق على أصوات الجهاز وقد يختلف من جهاز لآخر.</div>
        <p class="modal-intro"><strong>عن المحتوى:</strong> تطبيق تعليمي مستقل غير رسمي، مستلهم من فهرس «لغتنا الجميلة» و«English for Palestine» للصف الأول، وليس بديلًا عن الكتاب أو المعلم.</p>
        <div class="source-links">
          <a href="https://elearn.edu.ps/c1/" target="_blank" rel="noreferrer">البوابة التعليمية الفلسطينية ↗</a>
          <a href="https://www.britishcouncil.ps/sites/default/files/1st_grade.pdf" target="_blank" rel="noreferrer">دليل English for Palestine ↗</a>
        </div>
        <div class="modal-actions">
          <button class="btn danger small" data-action="reset-progress">${icon("refresh")} مسح التقدم</button>
          <button class="btn" data-action="save-settings">${icon("check")} حفظ الإعدادات</button>
        </div>
      </section>
    </div>`;
}

function saveSettings() {
  const nameInput = document.getElementById("child-name");
  const soundInput = document.getElementById("sound-setting");
  const motionInput = document.getElementById("motion-setting");
  state.name = nameInput ? nameInput.value.trim().slice(0, 20) : state.name;
  state.avatar = modalDraftAvatar;
  state.sound = soundInput ? soundInput.checked : state.sound;
  state.motion = motionInput ? motionInput.checked : state.motion;
  if (!state.sound && "speechSynthesis" in window) window.speechSynthesis.cancel();
  saveState();
  closeModal();
  render();
  showToast("تم حفظ الإعدادات بنجاح ✓");
}

function confirmReset() {
  const settings = { name: state.name, avatar: state.avatar, sound: state.sound, motion: state.motion };
  state = { ...defaultState(), ...settings, today: freshToday() };
  saveState();
  game = null;
  modal = null;
  ui.view = "home";
  ui.lessonId = null;
  ui.stage = "learn";
  render();
  showToast("بدأنا صفحة جديدة. بالتوفيق! 🌱");
}

/* -------------------- إجراءات عامة -------------------- */
function continueLearning() {
  const next = allLessons.find(lesson => !state.lessons[lesson.id]?.completed);
  if (next) openLesson(next.id);
  else {
    ui.view = "rewards";
    render();
    scrollTop();
    showToast("اكتملت كل الدروس—أنت بطل مَرَح! 🏆");
  }
}

function randomGame() {
  const lesson = allLessons[Math.floor(Math.random() * allLessons.length)];
  openLesson(lesson.id);
  startGame();
}

function nextLesson() {
  const index = allLessons.findIndex(lesson => lesson.id === ui.lessonId);
  const next = allLessons[index + 1];
  if (next) openLesson(next.id);
  else {
    ui.view = "rewards";
    ui.lessonId = null;
    game = null;
    render();
    scrollTop();
    showToast("وصلت إلى نهاية الرحلة—شاهد جوائزك! 🏆");
  }
}

function exploreWord(lessonId, index) {
  const lesson = lessonMap.get(lessonId);
  if (!lesson || !lesson.words[index]) return;
  const key = wordKey(lessonId, index);
  const firstExplore = !state.exploredWords[key];
  state.exploredWords[key] = true;
  if (!state.today.wordKeys.includes(key)) state.today.wordKeys.push(key);
  if (lesson.subject === "english") ui.traceWord = lesson.words[index].text;
  saveState();
  const card = document.querySelector(`[data-action="explore-word"][data-id="${lessonId}"][data-index="${index}"]`);
  if (card) {
    card.classList.add("explored", "pop");
    setTimeout(() => card.classList.remove("pop"), 450);
  }
  const explored = lesson.words.filter((_, i) => state.exploredWords[wordKey(lesson.id, i)]).length;
  const count = document.getElementById("explore-count");
  if (count) count.textContent = `استكشفت ${formatNumber(explored)} من ${formatNumber(lesson.words.length)} كلمات`;
  speak(lesson.words[index].text, lesson.subject === "arabic" ? "ar-SA" : "en-US");
  if (firstExplore && state.today.wordKeys.length === 3) showToast("أكملت كلمات مهمة اليوم—بقيت اللعبة! 🎯");
}

/* -------------------- ربط الأحداث -------------------- */
document.addEventListener("click", event => {
  const target = event.target.closest("[data-action]");
  if (!target) {
    if (event.target.classList.contains("modal-backdrop")) closeModal();
    return;
  }
  const action = target.dataset.action;
  if (action === "nav") {
    ui.view = target.dataset.view === "rewards" ? "rewards" : "home";
    ui.lessonId = null;
    game = null;
    render();
    scrollTop();
  } else if (action === "open-subject") {
    openSubject(target.dataset.subject);
  } else if (action === "set-semester") {
    ui.semester[ui.subject] = Number(target.dataset.semester) === 2 ? 2 : 1;
    render();
  } else if (action === "open-lesson") {
    openLesson(target.dataset.id);
  } else if (action === "back-to-subject") {
    const lesson = lessonMap.get(ui.lessonId);
    if (lesson) ui.subject = lesson.subject;
    ui.view = "subject";
    game = null;
    render();
    scrollTop();
  } else if (action === "lesson-stage") {
    if (target.dataset.stage === "game") startGame();
    else {
      ui.stage = target.dataset.stage === "write" ? "write" : "learn";
      render();
      scrollTop();
    }
  } else if (action === "start-game" || action === "retry-game") {
    startGame();
  } else if (action === "answer") {
    answerQuestion(Number(target.dataset.index));
  } else if (action === "next-question") {
    nextQuestion();
  } else if (action === "next-lesson") {
    nextLesson();
  } else if (action === "speak") {
    speak(target.dataset.text, target.dataset.lang || "ar-SA");
  } else if (action === "speak-prompt") {
    speakCurrentPrompt();
  } else if (action === "explore-word") {
    exploreWord(target.dataset.id, Number(target.dataset.index));
  } else if (action === "clear-trace") {
    initTraceCanvas();
    playClick();
  } else if (action === "trace-word") {
    ui.traceWord = target.dataset.word;
    render();
  } else if (action === "finish-tracing") {
    finishTracing();
  } else if (action === "continue") {
    continueLearning();
  } else if (action === "random-game") {
    randomGame();
  } else if (action === "toggle-sound") {
    state.sound = !state.sound;
    if (!state.sound && "speechSynthesis" in window) window.speechSynthesis.cancel();
    saveState();
    render();
    if (state.sound) { playCorrect(); showToast("الصوت يعمل الآن 🔊"); }
    else showToast("تم إغلاق الصوت 🔇");
  } else if (action === "open-parents") {
    openParents();
  } else if (action === "close-modal") {
    closeModal();
  } else if (action === "select-avatar") {
    modalDraftAvatar = target.dataset.avatar;
    document.querySelectorAll(".avatar-option").forEach(button => {
      const selected = button.dataset.avatar === modalDraftAvatar;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  } else if (action === "save-settings") {
    saveSettings();
  } else if (action === "reset-progress") {
    modal = { type: "confirm-reset" };
    renderModal();
  } else if (action === "confirm-reset") {
    confirmReset();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal) closeModal();
});

/* البداية */
saveState();
render();

if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      /* يكمل التطبيق عمله طبيعيًا إذا منع المتصفح Service Worker */
    });
  });
}
