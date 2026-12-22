/* One Night at Sanctum Bar — shell + Dramance */
const RUN_KEY = "sanctum_bar_run_v3";
const GALLERY_KEY = "sanctum_bar_gallery_v2";

const SEATS = [
  { id: "victor", x: "1%", y: "36%", w: "26%", h: "58%" },
  { id: "kit", x: "24%", y: "40%", w: "16%", h: "50%" },
  { id: "nikolai", x: "40%", y: "38%", w: "15%", h: "46%" },
  { id: "malakai", x: "60%", y: "38%", w: "13%", h: "40%" },
  { id: "thorne", x: "73%", y: "34%", w: "18%", h: "48%" }
];

const NIGHT = 4 * 3600;

const AUTHOR_MATRIX = {
  nikolai: { letterBlood: true, letterInk: "black", quillInk: "red", sealType: "none" },
  malakai: { letterBlood: true, letterInk: "black", quillInk: "red", sealType: "feather" },
  kit: { letterBlood: false, letterInk: "red", quillInk: "red", sealType: "rose" },
  thorne: { letterBlood: false, letterInk: "black", quillInk: "red", sealType: "rose" },
  victor: { letterBlood: false, letterInk: "black", quillInk: "red", sealType: "none" }
};

const LETTER_CODES = {
  nikolai: "714",
  malakai: "309",
  victor: "882",
  kit: "516",
  thorne: "941"
};

const LETTER_ART = {
  nikolai: "assets/ui/invitation.png",
  malakai: "assets/ui/invitation.png",
  kit: "assets/ui/invitation.png",
  thorne: "assets/ui/invitation.png",
  victor: "assets/ui/invitation.png"
};

const LETTER_PARAS = [
  "At 05:00 the doors of Sanctum will close, and the Hour of Lawlessness begins on the streets.",
  "Without a Patron's Mark you will not make it to the corner.",
  "One of the five in this hall wrote this letter — only his mark will spare you as an equal.",
  "Find me before morning and give me the envelope.",
  "Guess right, and I walk you out of the city alive for one favor.",
  "Guess wrong, and the man you choose still takes you from the street… but as property without rights."
];

function gothicFrame(inner, extraClass) {
  return `
    <div class="gframe${extraClass ? " " + extraClass : ""}">
      <i class="gc tl" aria-hidden="true"></i>
      <i class="gc tr" aria-hidden="true"></i>
      <i class="gc bl" aria-hidden="true"></i>
      <i class="gc br" aria-hidden="true"></i>
      <i class="ge top" aria-hidden="true"></i>
      <i class="ge bottom" aria-hidden="true"></i>
      <i class="ge left" aria-hidden="true"></i>
      <i class="ge right" aria-hidden="true"></i>
      <div class="gframe-inner">${inner}</div>
    </div>`;
}

const HERO = {
  victor: {
    id: "victor",
    name: "Victor Reyne",
    dramanceUrl: "https://example.com/dramance/victor"
  },
  nikolai: {
    id: "nikolai",
    name: "Nikolai Ash",
    dramanceUrl: "https://example.com/dramance/nikolai"
  },
  thorne: {
    id: "thorne",
    name: "King Thorne",
    dramanceUrl: "https://example.com/dramance/thorne"
  },
  malakai: {
    id: "malakai",
    name: "Malakai Thorne",
    dramanceUrl: "https://example.com/dramance/malakai"
  },
  kit: {
    id: "kit",
    name: "Kit",
    dramanceUrl: "https://example.com/dramance/kit"
  }
};

const ITEMS = {
  quill: {
    id: "quill",
    owner: "victor",
    name: "Quill",
    place: "the bar counter",
    img: "assets/ui/quill.png"
  },
  tape: {
    id: "tape",
    owner: "nikolai",
    name: "Wrist tape",
    place: "the floor",
    img: "assets/ui/tape.png"
  },
  rose: {
    id: "rose",
    owner: "thorne",
    name: "Thorned rose",
    place: "the sofa",
    img: "assets/ui/rose.png"
  },
  seal: {
    id: "seal",
    owner: "malakai",
    name: "Broken seal",
    place: "the floor by the booth",
    img: "assets/ui/seal.png"
  }
};

const INSPECT = {
  nikolai: {
    quill: "The nib is still wet with dark red ink. The letter was written in black — this quill wasn't used for it.",
    tape: "Fresh chalk and a sharp tang of blood on the cotton wrap. Someone stepped straight out of a fight tonight.",
    rose: "Lying discarded on the velvet sofa, a dark smear of blood catches on one of the thorns. Anyone in the hall could have left it there.",
    seal: "A single heavy wax seal lies untouched on the floorboards… But whoever sealed the envelope didn't bother with an emblem."
  },
  malakai: {
    quill: "Fresh red ink glistens on the split nib. Whatever wrote the black-inked summons, it wasn't this pen.",
    tape: "Damp with sweat and gym chalk. Purely a brawler's wrap.",
    rose: "A cold, dark petal resting on the sofa cushions, stained near the stem. Hard to tell if it fell from someone's lapel or was left behind on purpose.",
    seal: "Shattered pieces of dark wax lie near the doorway, one shard still showing the sharp edge of a pressed feather emblem."
  },
  kit: {
    quill: "The nib is wet with vivid crimson ink — the same shade of red as the handwriting on the letter.",
    tape: "Worn athletic tape with an old, dried fleck of blood. Left right in plain sight, pointing straight toward the pit fighter.",
    rose: "A black rose with a single nicked thorn, resting neatly on the sofa, almost like a stage prop meant to draw attention to the King.",
    seal: "Cracked dark wax scattered on the floor, a clean rose imprint still visible on the largest piece — pressed carelessly and left behind."
  },
  thorne: {
    quill: "Red ink clings to the tip, drying slowly in the warm air. Not the black ink used on the card.",
    tape: "Discarded boxer's wrap, stiff with sweat and old blood. Messy and out of place here.",
    rose: "Tossed onto the sofa cushions, a thorn-nicked petal carries a dark, drying stain along the edge.",
    seal: "Broken shards of heavy black wax on the floorboards, stamped with the crisp outline of a rose crest."
  },
  victor: {
    quill: "Red ink waits on the tip, untouched by black. Whoever drafted the summons used a different instrument.",
    tape: "A fighter's hand wrap, torn off and dropped near the entrance. Sloppy and impulsive — nothing like the clean, calculated handwriting on the envelope.",
    rose: "Left on the sofa with a drop of blood drying on the thorn, yet the letter itself is completely spotless.",
    seal: "Splintered bits of plain black wax on the floor, completely devoid of any crest or ornament."
  }
};

const ITEM_POS = {
  victor: { x: "27%", y: "61%" },
  nikolai: { x: "56%", y: "80%" },
  malakai: { x: "71%", y: "81%" },
  thorne: { x: "92%", y: "84%" }
};

const SoundFX = (() => {
  let ctx = null;
  let muted = false;
  let volume = 0.7;
  function ac() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, gainV, delay) {
    if (muted || volume <= 0) return;
    const c = ac();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    const t = c.currentTime + (delay || 0);
    const level = Math.max(0.0001, gainV * volume);
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }
  return {
    click: () => tone(520, 0.07, "triangle", 0.04),
    paper: () => tone(720, 0.09, "sine", 0.035),
    pickup: () => { tone(330, 0.08, "sine", 0.045); tone(520, 0.1, "sine", 0.03, 0.06); },
    dawn: () => { tone(392, 0.35, "sine", 0.04); tone(523, 0.45, "sine", 0.03, 0.16); },
    toggle() {
      muted = !muted;
      return muted;
    },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0));
      if (volume > 0) muted = false;
    },
    get muted() { return muted; },
    get volume() { return volume; },
    get effective() { return muted ? 0 : volume; }
  };
})();

let state = null;
let toastTimer = null;
let ptr = null;
let clockTimer = null;

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  }[c]));
}

function letterVars() {
  return AUTHOR_MATRIX[state.authorId];
}

function crestLabel(type) {
  if (type === "feather") return "feather";
  if (type === "rose") return "rose";
  return "none";
}

function loadGallery() {
  try {
    const raw = localStorage.getItem(GALLERY_KEY);
    if (!raw) return { opened: {} };
    const data = JSON.parse(raw);
    return { opened: data.opened || {} };
  } catch (e) {
    return { opened: {} };
  }
}

function saveGallery() {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(state.gallery));
}

function blankNight(gallery) {
  const ids = Object.keys(HERO);
  const authorId = ids[Math.floor(Math.random() * ids.length)];
  const vars = AUTHOR_MATRIX[authorId];
  return {
    v: 3,
    screen: "street",
    authorId,
    letterBlood: vars.letterBlood,
    letterInk: vars.letterInk,
    quillInk: vars.quillInk,
    sealType: vars.sealType,
    letterCipher: LETTER_CODES[authorId],
    bag: [],
    clues: [],
    inspected: {},
    letterLogged: false,
    letterStudied: false,
    openedStories: [],
    pending: null,
    handedTo: null,
    modal: null,
    dramanceHeroId: null,
    noteRead: false,
    letterPocketed: false,
    hint: true,
    gameSeconds: 0,
    bagOpen: false,
    notebookFlash: false,
    toast: "",
    gallery: gallery || loadGallery()
  };
}

function loadRun() {
  try {
    const raw = sessionStorage.getItem(RUN_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.v !== 3 || !data.authorId || !HERO[data.authorId]) return null;
    data.gallery = data.gallery || loadGallery();
    data.toast = "";
    data.notebookFlash = false;
    data.dramanceHeroId = null;
    if (data.modal === "dramance") data.modal = null;
    if (typeof data.gameSeconds !== "number") data.gameSeconds = 0;
    data.bag = (data.bag || []).filter((id) => id === "letter" || ITEMS[id]);
    return data;
  } catch (e) {
    return null;
  }
}

function persist() {
  const copy = Object.assign({}, state, {
    toast: "",
    notebookFlash: false,
    dramanceHeroId: null,
    modal: state.modal === "dramance" ? null : state.modal
  });
  sessionStorage.setItem(RUN_KEY, JSON.stringify(copy));
}

function ensureClock() {
  if (clockTimer) return;
  clockTimer = setInterval(tickClock, 200);
}

function tickClock() {
  if (!state || state.modal) return;
  if (state.screen !== "bar") return;
  state.gameSeconds += 3;
  if (state.gameSeconds >= NIGHT) {
    state.gameSeconds = NIGHT;
    state.screen = "dawn";
    state.bagOpen = false;
    SoundFX.dawn();
    render();
    return;
  }
  paintClock();
  if (state.gameSeconds % 60 < 3) persist();
}

function paintClock() {
  if (!state || !document.getElementById("hand-hour")) return;
  if (state.screen === "street") {
    const label = document.getElementById("clock-left");
    if (label) label.textContent = "4h 15m to dawn";
    setHands(0, 45, 0);
    return;
  }
  const left = Math.max(0, NIGHT - (state.gameSeconds || 0));
  const label = document.getElementById("clock-left");
  if (label) {
    if (state.screen === "dawn" || state.handedTo || left === 0) label.textContent = "Dawn";
    else {
      const h = Math.floor(left / 3600);
      const m = Math.floor((left % 3600) / 60);
      label.textContent = (h > 0 ? h + "h " : "") + String(m).padStart(2, "0") + "m to dawn";
    }
  }
  const total = 3600 + Math.min(NIGHT, state.gameSeconds || 0);
  setHands(Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60);
}

function setHands(h, m, s) {
  const hour = document.getElementById("hand-hour");
  const min = document.getElementById("hand-min");
  const sec = document.getElementById("hand-sec");
  if (hour) hour.style.transform = "rotate(" + (((h % 12) + m / 60) * 30) + "deg)";
  if (min) min.style.transform = "rotate(" + (m * 6) + "deg)";
  if (sec) sec.style.transform = "rotate(" + (s * 6) + "deg)";
}

function flashBook() {
  state.notebookFlash = true;
  setTimeout(() => {
    state.notebookFlash = false;
    const el = document.querySelector(".book-btn");
    if (el) el.classList.remove("flash");
  }, 1100);
}

function dismissToast() {
  state.toast = "";
  state.toastAt = null;
  clearTimeout(toastTimer);
  render();
}

function toast(msg, at) {
  state.toast = msg;
  state.toastAt = at || null;
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    if (state.toast === msg) dismissToast();
  }, 14000);
}

function note(title, text) {
  const existing = state.clues.find((c) => c.title === title);
  if (existing) existing.text = text;
  else state.clues.push({ title, text });
  flashBook();
}

function logLetterClues() {
  if (state.letterLogged) return;
  const v = letterVars();
  note("Letter ink", "The note is written in " + v.letterInk + " ink.");
  note("Blood on the page", v.letterBlood ? "There is a blood stain on the letter." : "The letter page is clean of blood.");
  note(
    "Seal crest",
    v.sealType === "none"
      ? "No crest on the wax — only plain sealing wax, if any."
      : "The wax carries a " + crestLabel(v.sealType) + " crest."
  );
  note("Envelope mark", "Marked on the envelope: " + state.letterCipher + ".");
  state.letterLogged = true;
}

function newNight() {
  const gallery = state ? state.gallery : loadGallery();
  state = blankNight(gallery);
  SoundFX.dawn();
  render();
}

function enterBar() {
  if (!state.letterPocketed) pocketLetter();
  state.screen = "bar";
  state.modal = null;
  state.noteRead = true;
  SoundFX.click();
  render();
}

function pocketLetter() {
  state.letterPocketed = true;
  state.noteRead = true;
  if (state.letterStudied) logLetterClues();
  else note("Envelope mark", "Marked on the envelope: " + state.letterCipher + ".");
  SoundFX.pickup();
}

function openLetter() {
  state.modal = "letter";
  SoundFX.paper();
  render();
}

function openDramance(heroId) {
  state.dramanceHeroId = heroId;
  state.modal = "dramance";
  state.bagOpen = false;
  if (!state.openedStories.includes(heroId)) state.openedStories.push(heroId);
  state.gallery.opened[heroId] = true;
  saveGallery();
  state.hint = false;
  SoundFX.click();
  render();
}

function talk(heroId) {
  if (state.screen === "dawn") {
    state.pending = heroId;
    SoundFX.click();
    render();
    return;
  }
  if (state.screen !== "bar") return;
  openDramance(heroId);
}

function handEnvelope(heroId) {
  state.handedTo = heroId;
  state.pending = null;
  state.screen = "dawn";
  SoundFX.dawn();
  openDramance(heroId);
}

function evidenceBag() {
  return state.bag.filter((id) => id !== "letter");
}

function pocket(itemId) {
  if (itemId === "letter") return true;
  if (state.bag.includes(itemId)) return true;
  if (evidenceBag().length >= 3) {
    toast("The bag only holds three objects besides the letter. Put one back.");
    return false;
  }
  state.bag.push(itemId);
  state.hint = false;
  SoundFX.pickup();
  return true;
}

function returnItem(itemId) {
  if (itemId === "letter") {
    toast("The letter stays with you until dawn.");
    return;
  }
  state.bag = state.bag.filter((id) => id !== itemId);
  render();
}

function inspectText(itemId) {
  const byAuthor = INSPECT[state.authorId] || INSPECT.victor;
  return byAuthor[itemId] || "Nothing useful.";
}

function inspectItem(itemId) {
  if (itemId === "letter") {
    openLetter();
    return;
  }
  const item = ITEMS[itemId];
  if (!item) return;
  const inBag = state.bag.includes(itemId);
  const detail = inspectText(itemId);
  const pos = ITEM_POS[item.owner];
  toast(detail, inBag ? { bag: true } : { x: pos.x, y: pos.y });
  if (!state.inspected[itemId]) {
    state.inspected[itemId] = true;
    note(item.name + " · " + item.place, detail);
  }
}

function handleDrop(itemId, zone) {
  if (!zone) return;
  if (itemId === "letter") {
    toast("The letter stays with you until dawn.");
    return;
  }
  const kind = zone.dataset.drop;
  if (kind === "world") {
    if (state.bag.includes(itemId)) returnItem(itemId);
    return;
  }
  if (kind === "bag" || kind === "slot") {
    if (pocket(itemId)) {
      state.bagOpen = true;
      render();
    }
  }
}

function doAct(el) {
  const act = el.dataset.act;
  if (act === "talk") talk(el.dataset.hero);
  else if (act === "enter") enterBar();
  else if (act === "letter") openLetter();
  else if (act === "pocket-letter") {
    pocketLetter();
    state.modal = null;
    render();
  }
  else if (act === "study-letter") {
    state.letterStudied = true;
    logLetterClues();
    SoundFX.paper();
    render();
  }
  else if (act === "bag") { state.bagOpen = !state.bagOpen; SoundFX.click(); render(); }
  else if (act === "notebook") { state.modal = "notebook"; state.bagOpen = false; SoundFX.paper(); render(); }
  else if (act === "gallery") { state.modal = "gallery"; SoundFX.paper(); render(); }
  else if (act === "close") {
    state.modal = null;
    state.dramanceHeroId = null;
    SoundFX.click();
    render();
  }
  else if (act === "hint") { state.hint = false; render(); }
  else if (act === "confirm") handEnvelope(state.pending);
  else if (act === "cancel-guess") { state.pending = null; render(); }
  else if (act === "again") newNight();
  else if (act === "mute") { SoundFX.toggle(); render(); }
  else if (act === "dismiss-toast") dismissToast();
}

function render() {
  persist();
  const app = document.getElementById("app");
  const toastRoot = document.getElementById("toast-root");
  if (state.screen === "street") app.innerHTML = renderStreet() + renderModal();
  else app.innerHTML = renderStage() + renderDock() + renderHud() + renderModal();
  if (toastRoot) toastRoot.innerHTML = renderToast();
  paintClock();
  paintItemToast();
}

function rose(inner, attrs) {
  const tag = attrs ? "button" : "div";
  return `<${tag} class="frame rose" ${attrs || ""}><img src="assets/ui/frame-roses.png" alt=""><div class="copy">${inner}</div></${tag}>`;
}

function cloud(inner, light) {
  const src = light ? "assets/ui/thought-light.png?v=4" : "assets/ui/thought-dark.png?v=4";
  return `<div class="frame cloud${light ? " light" : ""}"><img src="${src}" alt=""><div class="copy">${inner}</div></div>`;
}

function renderToast() {
  if (!state.toast) return "";
  const at = state.toastAt;
  const bagClass = at && at.bag ? " near-bag" : "";
  const nearClass = at && at.x != null ? " near-item" : "";
  return `<div class="float-note${nearClass}${bagClass}" data-act="dismiss-toast" title="Click to dismiss">${cloud(`<p>${esc(state.toast)}</p>`, true)}</div>`;
}

function paintItemToast() {
  const el = document.querySelector("#toast-root .float-note.near-item");
  const scene = document.querySelector(".scene");
  if (!el || !scene || !state.toastAt || state.toastAt.x == null) return;
  const r = scene.getBoundingClientRect();
  const anchorX = r.left + (parseFloat(state.toastAt.x) / 100) * r.width;
  const anchorY = r.top + (parseFloat(state.toastAt.y) / 100) * r.height;
  const place = () => {
    if (!el.isConnected || el.offsetHeight < 8) return false;
    const pad = 10;
    const dockEl = document.querySelector(".dock .frame.rose") || document.querySelector(".dock");
    const dockTop = dockEl ? dockEl.getBoundingClientRect().top : window.innerHeight;
    const maxBottom = Math.min(window.innerHeight - pad, dockTop - 10);
    let left = anchorX - el.offsetWidth / 2;
    let top = anchorY - el.offsetHeight - 12;
    left = Math.min(Math.max(left, pad), window.innerWidth - el.offsetWidth - pad);
    top = Math.min(Math.max(top, pad), maxBottom - el.offsetHeight);
    el.style.left = Math.round(left) + "px";
    el.style.top = Math.round(top) + "px";
    return true;
  };
  if (place()) return;
  const img = el.querySelector("img");
  if (img && !img.complete) img.addEventListener("load", place, { once: true });
  requestAnimationFrame(() => {
    if (!place()) requestAnimationFrame(place);
  });
}

function speakerIcon() {
  const off = SoundFX.effective <= 0;
  if (off) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm11.59 3L17 14.41 15.59 15.82 13.18 13.41 10.77 15.82 9.36 14.41 11.77 12 9.36 9.59 10.77 8.18 13.18 10.59 15.59 8.18 17 9.59 14.59 12z"/></svg>`;
  }
  if (SoundFX.volume < 0.45) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;
}

function renderWatch() {
  const vol = SoundFX.effective;
  return `
    <div class="watch" id="clock-face">
      <div class="face">
        <img src="assets/ui/watch.png" alt="">
        <div class="dial">
          <i id="hand-hour" class="hand hour"></i>
          <i id="hand-min" class="hand min"></i>
          <i id="hand-sec" class="hand sec"></i>
          <b class="pin"></b>
        </div>
      </div>
      <div class="clock-left" id="clock-left"></div>
      <div class="volume-row">
        <button class="speaker-btn${vol <= 0 ? " off" : ""}" data-act="mute" type="button" aria-label="Mute">
          ${speakerIcon()}
        </button>
        <input class="volume-slider" type="range" min="0" max="1" step="0.01" value="${SoundFX.volume}" aria-label="Volume">
      </div>
    </div>`;
}

function renderHud() {
  const showTools = state.screen !== "street" || state.letterPocketed || state.noteRead;
  const tools = !showTools ? "" : `
    <div class="bag-wrap">
      <button class="icon-btn bag-btn" data-act="bag" data-drop="bag" aria-label="Bag">
        <img src="assets/ui/bag-closed.png" alt="Bag">
      </button>
      ${state.bagOpen ? renderBag() : ""}
    </div>
    <button class="icon-btn book-btn ${state.notebookFlash ? "flash" : ""}" data-act="notebook" aria-label="Notebook">
      <img src="assets/ui/notebook.png" alt="Notebook">
    </button>`;
  return `
    <div class="hud left">${renderWatch()}</div>
    <div class="hud right">${tools}</div>`;
}

function renderBag() {
  const evidence = evidenceBag();
  const slots = [0, 1, 2].map((i) => {
    const id = evidence[i];
    if (!id) return `<div class="slot" data-drop="slot"></div>`;
    const item = ITEMS[id];
    return `<div class="slot" data-drop="slot"><img class="token slot-token" data-item="${id}" src="${item.img}" alt="${esc(item.name)}" draggable="false"></div>`;
  }).join("");
  const letterBtn = state.letterPocketed
    ? `<button class="letter-pocket" data-act="letter" type="button">
        <img src="${LETTER_ART[state.authorId]}" alt="Letter">
        <span>Open letter</span>
      </button>`
    : "";
  return `
    <div class="bag-pop">
      <div class="bag-body" data-drop="bag">
        <div class="slots">${slots}</div>
      </div>
      ${letterBtn}
    </div>`;
}

function renderStage() {
  const dawn = state.screen === "dawn" ? " dawn" : "";
  const seats = SEATS.map((seat) => {
    const hero = HERO[seat.id];
    let approach = `<button class="btn gold" data-act="talk" data-hero="${seat.id}">Approach</button>`;
    if (state.screen === "dawn") {
      approach = state.handedTo
        ? `<button class="btn locked" disabled>${state.handedTo === seat.id ? "Chosen" : "—"}</button>`
        : `<button class="btn gold" data-act="talk" data-hero="${seat.id}">Name him</button>`;
    }
    return `
      <div class="seat ${seat.id}" style="left:${seat.x};top:${seat.y};width:${seat.w};height:${seat.h}">
        <div class="glance">
          ${approach}
        </div>
      </div>`;
  }).join("");
  const tokens = Object.values(ITEMS).filter((item) => !state.bag.includes(item.id)).map((item) => {
    const pos = ITEM_POS[item.owner];
    return `<img class="token world" data-item="${item.id}" src="${item.img}" alt="${esc(item.name)}" style="left:${pos.x};top:${pos.y}" draggable="false">`;
  }).join("");
  return `
    <div class="stage${dawn}">
      <div class="scene" data-drop="world">
        <img class="bg" src="assets/bg/bar.jpg" alt="">
        ${seats}
        ${tokens}
      </div>
      <div class="vignette"></div>
    </div>`;
}

function renderDock() {
  if (state.screen === "bar") {
    return `<div class="dock">${rose("<p>Inspect the letter and the objects in the hall. Speak with the guests — each opens his own story. Before dawn, give the envelope to the man you think wrote it.</p>")}</div>`;
  }
  if (state.screen === "dawn") return `<div class="dock">${renderDawn()}</div>`;
  return "";
}

function renderDawn() {
  if (state.handedTo) {
    const hero = HERO[state.handedTo];
    return `
      ${rose(`<p><b>Dawn</b></p><p>You gave the envelope to ${esc(hero.name)}. His story continues beyond the door.</p>`)}
      <div class="choices">
        <button class="btn" data-act="talk" data-hero="${hero.id}">Open his story again</button>
        <button class="btn gold" data-act="again">Another night</button>
      </div>`;
  }
  if (state.pending) {
    const hero = HERO[state.pending];
    return `
      ${rose(`<p><b>Dawn</b></p><p>Give the envelope to ${esc(hero.name)}?</p>`)}
      <div class="choices">
        <button class="btn gold" data-act="confirm">Yes. Him.</button>
        <button class="btn" data-act="cancel-guess">Not yet.</button>
      </div>`;
  }
  return rose("<p><b>Dawn</b></p><p>The stained glass is going grey. Check the notebook or the letter, then give the envelope to the man who summoned you.</p>");
}

function renderStreet() {
  const enter = state.letterPocketed && state.modal !== "letter"
    ? `<div class="enter-wrap"><button class="btn gold" data-act="enter">Enter Sanctum Bar</button></div>`
    : "";
  const envelope = state.letterPocketed
    ? ""
    : `<button class="envelope" data-act="letter" aria-label="Black envelope"><img src="assets/ui/envelope.png" alt=""></button>`;
  const plaque = state.letterPocketed
    ? rose("<p><b>01:00</b></p><p>The letter is in your bag. Remember the mark on the envelope — then step through the open door.</p>")
    : rose("<p><b>01:00</b></p><p>The door is already open. A black envelope was waiting where you would have to see it.</p>");
  return `
    <div class="stage street">
      <div class="scene">
        <img class="bg" src="assets/bg/street.jpg" alt="">
        ${envelope}
      </div>
      <div class="vignette"></div>
      <div class="dock">${plaque}</div>
      ${enter}
      ${renderHud()}
    </div>`;
}

function renderLetterPanel() {
  const v = letterVars();
  const crest = v.sealType === "none"
    ? "No crest on the wax."
    : "Wax crest: " + crestLabel(v.sealType) + ".";
  const blood = v.letterBlood ? "A blood stain marks the page." : "The page shows no blood.";
  const paras = LETTER_PARAS.map((p) => `<p>${esc(p)}</p>`).join("");
  const facts = state.letterStudied
    ? `<p class="letter-facts">${esc(blood)} Written in ${esc(v.letterInk)} ink. ${esc(crest)}</p>`
    : "";
  const study = !state.letterStudied
    ? `<button class="btn" data-act="study-letter">Study the page</button>`
    : "";
  const actions = state.screen === "street" && !state.letterPocketed
    ? `<button class="btn gold" data-act="pocket-letter">Put the letter in the bag</button>`
    : `<button class="btn" data-act="close">Close</button>`;
  const enter = "";
  const body = `
    <p class="letter-mark">Marked on the envelope: ${esc(state.letterCipher)}</p>
    ${paras}
    ${facts}
    <div class="choices">${study}${actions}${enter}</div>`;
  return `
    <div class="shade" data-act="close">
      <div class="letter-view" data-act="stop">
        <img class="letter-art" src="${LETTER_ART[state.authorId]}" alt="Letter">
        ${gothicFrame(body)}
      </div>
    </div>`;
}

function renderDramance() {
  const hero = HERO[state.dramanceHeroId];
  if (!hero) return "";
  const body = `
    <div class="dramance-bar">
      <span>${esc(hero.name)}</span>
      <button class="btn" data-act="close">Back to the bar</button>
    </div>
    <iframe class="dramance-frame" src="${esc(hero.dramanceUrl)}" title="${esc(hero.name)}"></iframe>`;
  return `
    <div class="shade dramance-shade">
      <div class="dramance-wrap" data-act="stop">
        ${gothicFrame(body, "dramance")}
      </div>
    </div>`;
}

function renderModal() {
  if (state.modal === "letter") return renderLetterPanel();
  if (state.modal === "dramance") return renderDramance();
  if (state.modal === "notebook" || state.modal === "gallery") return renderBook();
  return "";
}

function renderBook() {
  const gallery = state.modal === "gallery";
  const left = gallery ? renderGalleryLeft() : renderCluesPage();
  const right = gallery ? renderGalleryRight() : renderOpenedPage();
  return `
    <div class="shade" data-act="close">
      <div class="book" data-act="stop">
        <button class="book-x" data-act="close" aria-label="Close">×</button>
        <img src="assets/ui/notebook.png" alt="">
        <div class="pages">
          <div class="page">${left}</div>
          <div class="page">${right}</div>
        </div>
        <button class="ribbon" data-act="${gallery ? "notebook" : "gallery"}">${gallery ? "Tonight" : "Kept"}</button>
      </div>
    </div>`;
}

function renderCluesPage() {
  if (!state.clues.length) {
    return `<h3>Tonight</h3><p class="empty">The page is blank. Inspect the letter or an object in the hall.</p>`;
  }
  return `<h3>Tonight</h3>` + state.clues.map((c) => `<article><b>${esc(c.title)}</b><p>${esc(c.text)}</p></article>`).join("");
}

function renderOpenedPage() {
  if (!state.openedStories.length) {
    return `<h3>Stories</h3><p class="empty">You have not spoken with anyone yet.</p>`;
  }
  return `<h3>Stories</h3>` + state.openedStories.map((id) => {
    const hero = HERO[id];
    return `<article><b>${esc(hero.name)}</b><p>Opened tonight.</p></article>`;
  }).join("");
}

function renderGalleryLeft() {
  return `<h3>Kept</h3>` + ["victor", "nikolai", "thorne"].map(renderKept).join("");
}

function renderGalleryRight() {
  const n = Object.keys(state.gallery.opened || {}).length;
  return `<h3>${n}/5 stories opened</h3>` + ["malakai", "kit"].map(renderKept).join("");
}

function renderKept(id) {
  const hero = HERO[id];
  const opened = !!state.gallery.opened[id];
  return `<article><b>${esc(hero.name)}</b><p>${opened ? "Story opened." : "Not opened yet."}</p></article>`;
}

function paintSpeaker() {
  const btn = document.querySelector(".speaker-btn");
  const slider = document.querySelector(".volume-slider");
  if (!btn) return;
  btn.classList.toggle("off", SoundFX.effective <= 0);
  btn.innerHTML = speakerIcon();
  if (slider && document.activeElement !== slider) slider.value = String(SoundFX.volume);
}

function boot() {
  state = loadRun() || blankNight();
  ensureClock();
  const app = document.getElementById("app");
  const toastRoot = document.getElementById("toast-root");
  app.addEventListener("pointerdown", onDown);
  if (toastRoot) toastRoot.addEventListener("pointerdown", onDown);
  document.addEventListener("pointermove", onMove);
  document.addEventListener("pointerup", onUp);
  app.addEventListener("input", (e) => {
    if (!e.target.classList.contains("volume-slider")) return;
    SoundFX.setVolume(e.target.value);
    paintSpeaker();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modal) {
      state.modal = null;
      state.dramanceHeroId = null;
      render();
    }
  });
  render();
}

function onDown(e) {
  if (e.button != null && e.button !== 0) return;
  if (e.target.closest(".volume-slider")) return;
  if (e.target.closest("iframe")) return;
  const item = e.target.closest("[data-item]");
  if (item && !state.modal) {
    e.preventDefault();
    ptr = { type: "item", id: item.dataset.item, x: e.clientX, y: e.clientY, moved: false };
    return;
  }
  ptr = { type: "click", x: e.clientX, y: e.clientY, moved: false };
}

function onMove(e) {
  if (!ptr) return;
  if (Math.hypot(e.clientX - ptr.x, e.clientY - ptr.y) > 8) ptr.moved = true;
  if (ptr.type === "item" && ptr.id === "letter") return;
  if (ptr.type === "item" && ptr.moved) {
    if (!ptr.ghost) {
      const ghost = document.createElement("img");
      ghost.src = ITEMS[ptr.id].img;
      ghost.className = "drag-ghost";
      ghost.alt = "";
      document.body.appendChild(ghost);
      document.body.classList.add("dragging");
      ptr.ghost = ghost;
    }
    ptr.ghost.style.left = e.clientX + "px";
    ptr.ghost.style.top = e.clientY + "px";
    paintDrop(e.clientX, e.clientY);
  }
}

function paintDrop(x, y) {
  let mark = document.getElementById("drop-mark");
  if (!mark) {
    mark = document.createElement("div");
    mark.id = "drop-mark";
    document.body.appendChild(mark);
  }
  const ghost = ptr && ptr.ghost;
  if (ghost) ghost.style.visibility = "hidden";
  const under = document.elementFromPoint(x, y);
  if (ghost) ghost.style.visibility = "";
  const zone = under && under.closest("[data-drop]");
  const kind = zone && zone.dataset.drop;
  if (!kind || kind === "world") {
    mark.hidden = true;
    return;
  }
  mark.hidden = false;
  mark.textContent = "Put";
  mark.style.left = x + "px";
  mark.style.top = (y - 78) + "px";
}

function clearDropMark() {
  const mark = document.getElementById("drop-mark");
  if (mark) mark.remove();
}

function onUp(e) {
  if (!ptr) return;
  const current = ptr;
  ptr = null;
  clearDropMark();
  if (current.type === "item" && current.moved && current.ghost) {
    current.ghost.remove();
    document.body.classList.remove("dragging");
    const under = document.elementFromPoint(e.clientX, e.clientY);
    const zone = under && under.closest("[data-drop]");
    handleDrop(current.id, zone);
    return;
  }
  if (current.ghost) {
    current.ghost.remove();
    document.body.classList.remove("dragging");
  }
  if (current.type === "item" && !current.moved) {
    inspectItem(current.id);
    return;
  }
  if (current.type === "click" && !current.moved) {
    const shade = e.target.classList && e.target.classList.contains("shade");
    const actEl = shade ? e.target : e.target.closest("[data-act]");
    if (actEl && actEl.dataset.act && actEl.dataset.act !== "stop") doAct(actEl);
  }
}

document.addEventListener("DOMContentLoaded", boot);
