/* Build Your Child — a speculative shopping site for designer babies.
   Every screen is laid out on the 1728px Figma frame and scaled to the window. */

const A = "assets/";
const MOTHERS = [1, 2, 3, 4, 5];
const MOTHER_SCRIBBLE = { 1: "p25", 2: "p5", 3: "p4", 4: "p27", 5: "p12" };

const GENETIC = [
  { key: "eye", label: "Eye Colour", page: "p13", options: ["blue", "aqua", "amber", "brown"] },
  { key: "nose", label: "Nose", page: "p14", options: ["straight", "hump", "upturned", "flat"] },
  { key: "mouth", label: "Mouth", page: "p15", options: ["regular", "thick", "thin", "full"] },
  { key: "ear", label: "Ears", page: "p16", options: ["long", "round", "lobe", "nolobe"] },
];
const OPTION_NAME = { lobe: "Ear lobe", nolobe: "No ear lobe", full: "Thick #2" };

const COLORS = [
  ["red", "Red", "#ff002b"], ["orange", "ORANGE", "#ff5900"], ["yellow", "Yellow", "#ffcc00"],
  ["pink", "Pink", "#ff3198"], ["purple", "Purple", "#8136e2"], ["blue", "Blue", "#0059ff"],
  ["green", "Green", "#08a825"], ["black", "Black", "#000"],
];

const PACKAGE = [
  "Cystic Fibrosis (CF)", "Tay-Sachs Disease", "Beta Thalassemia", "Severe Combined Immunodeficiency (SCID)",
  "Huntington’s Disease", "Familial Adenomatous Polyposis (FAP)", "Duchenne Muscular Dystrophy (DMD)", "Sickle Cell Disease",
];
const ADVANCED = [
  { name: "Type 1 & Type 2 Diabetes", price: 19000, info: ["Multiple genes implicated (e.g., HLA region in Type 1).", "Environmental factors (diet, exercise, autoimmune components in Type 1, etc.) significantly contribute."] },
  { name: "Heart Disease", price: 29000, info: ["Includes familial hypercholesterolemia (caused by mutations in the LDLR, APOB, or PCSK9 genes).", "Most heart disease, however, involves many genetic risk factors plus lifestyle (diet, smoking, exercise, etc.)."] },
  { name: "Certain Cancers (Hereditary)", price: 39000, info: ["BRCA1/BRCA2 genes for hereditary breast and ovarian cancer are prime examples where a single gene can dramatically increase risk.", "Many other cancers (e.g., colon cancer, prostate cancer) have more complex, multifactorial components."] },
  { name: "Neurodegenerative Disorders (Some forms)", price: 39000, info: ["Alzheimer’s disease can have genetic components (APOE gene variants), but also strong environmental influences.", "Parkinson’s disease also has certain hereditary forms (e.g., mutations in LRRK2), but many cases are sporadic."] },
];
const PRO_PRICE = 20000;
const HEIGHT_TICKS = ["Lower", "140 CM", "145 CM", "150 CM", "155 CM", "160 CM", "165 CM", "170 CM", "175 CM", "180 CM", "185 CM", "190 CM", "Higher"];

/* ---------- state ---------- */
const fresh = () => ({ mother: 1, eye: null, nose: null, mouth: null, ear: null, height: 4, pro: false, gender: null, personality: {}, advanced: [] });
let S = Object.assign(fresh(), JSON.parse(sessionStorage.getItem("byc") || "{}"));
const save = () => sessionStorage.setItem("byc", JSON.stringify(S));

/* ---------- little helpers ---------- */
const app = document.getElementById("app");
const stage = document.getElementById("stage");
const go = (h) => { location.hash = h; };
const px = (o) => Object.entries(o).map(([k, v]) => `${k}:${typeof v === "number" ? v + "px" : v}`).join(";");
const at = (o) => `class="abs" style="${px(o)}"`;
const money = (n) => "$" + n.toLocaleString("en-US");

const ICON = {
  back: `<svg viewBox="0 0 174 56"><line x1="2" y1="22" x2="173" y2="22" stroke="#000" stroke-width="1.2"/><polyline points="33,1 2,22 33,55" fill="none" stroke="#000" stroke-width="1.2"/></svg>`,
  next: `<svg viewBox="0 0 44 74"><polyline points="3,2 40,37 3,72" fill="none" stroke="#000" stroke-width="3"/></svg>`,
  chevron: `<svg viewBox="0 0 39 22"><polyline points="2,2 19.5,19 37,2" fill="none" stroke="#000" stroke-width="3"/></svg>`,
  check: `<svg class="check" viewBox="0 0 36 36"><rect x="1" y="6" width="28" height="28" fill="none" stroke="#000" stroke-width="1.5"/><polyline points="6,19 13,29 34,3" fill="none" stroke="#000" stroke-width="2"/></svg>`,
  cross: `<svg class="check" viewBox="0 0 36 36"><rect x="1" y="6" width="28" height="28" fill="none" stroke="#000" stroke-width="1.5"/><path d="M5 10 L25 30 M25 10 L5 30" stroke="#000" stroke-width="1.5"/></svg>`,
  tick: `<svg viewBox="0 0 36 36"><polyline points="4,17 12,28 34,2" fill="none" stroke="#000" stroke-width="2.4"/></svg>`,
};

const back = (to) => `<button class="back" aria-label="Back" data-go="${to}">${ICON.back}</button>`;
const scribble = (p, extra = "") => `<img class="scribble ${extra}" src="${A}scribbles/${p}.svg" alt="" aria-hidden="true">`;
const heading = (name, left, top, h = 27) => `<div class="heading" style="${px({ left, top, height: h })}"><img src="${A}type/${name}.svg" alt="${name}"></div>`;

/* ---------- screens ---------- */
function home() {
  const spots = { 3: [60, 95, 250, 210], 2: [300, 500, 290, 300], 5: [860, 455, 190, 160], 1: [1255, 135, 290, 275], 4: [1300, 635, 235, 180] };
  const collages = MOTHERS.map((m) => {
    const [l, t, w, h] = spots[m];
    return `<button class="home-collage" style="${px({ left: l, top: t + 250, width: w, height: h })}" data-go="#/mother/${m}" aria-label="Top Choice #${m}"><img src="${A}mothers/collage${m}.png" alt=""><span>Top Choice #${m}</span></button>`;
  }).join("");
  return {
    h: 1367,
    html: `
      <nav class="nav">
        <a href="#/mother/1"><span>View Perfect<br>Mothers</span></a>
        <a href="#/genetic/eye"><span>Modify Your<br>Baby’s Genetics</span></a>
        <a href="#/mother/1" data-reset><span>START<br>NOW</span></a>
      </nav>
      <div style="position:absolute;left:0;top:250px;width:1728px;height:1117px">${scribble("p11")}</div>
      ${collages}
      <div class="rule" style="top:${1084 + 250}px"></div>`,
  };
}

function mother(n) {
  n = Math.min(5, Math.max(1, +n || 1));
  const imgs = [1, 2, 3, 4, 5, 6, 7].map((i) => `${A}mothers/m${n}-${i}.jpg`);
  return {
    h: 1117,
    html: `
      ${scribble(MOTHER_SCRIBBLE[n])}
      ${back("#/")}
      <div class="thumbs">${imgs.map((src, i) => `<button data-thumb="${i}" class="${i === 0 ? "on" : ""}"><img src="${src}" alt=""></button>`).join("")}</div>
      <button class="arrow-next" data-go="#/mother/${(n % 5) + 1}" aria-label="Next mother">${ICON.next}</button>
      ${heading("top" + n, 123, 300, 28)}
      <div class="hero"><img src="${imgs[0]}" alt="Top Choice #${n}"><button class="tbtn pick" data-pick="${n}">Pick This</button></div>
      <div class="rule" style="top:1084px"></div>`,
    after(root) {
      root.querySelectorAll(".thumbs button").forEach((b) => {
        const img = b.querySelector("img");
        const size = () => { b.style.width = Math.max(126, Math.min(271, (img.naturalWidth / img.naturalHeight) * 150)) + "px"; };
        img.complete ? size() : img.addEventListener("load", size);
        b.onclick = () => {
          root.querySelectorAll(".thumbs button").forEach((x) => x.classList.remove("on"));
          b.classList.add("on");
          root.querySelector(".hero img").replaceWith(Object.assign(document.createElement("img"), { src: img.src, alt: "" }));
        };
      });
      root.querySelector("[data-pick]").onclick = () => { S.mother = n; save(); go("#/genetic/eye"); };
    },
  };
}

/* Left column + mother collage, shared by the four feature pages and height */
function maternal(H, backTo) {
  const m = S.mother;
  return `
    ${back(backTo)}
    <div class="label abs" style="left:82px;top:192px">Maternal Body</div>
    <div class="label abs" style="left:82px;top:680px">Genetic Selection</div>
    <div class="vline" style="top:213px;height:${H - 213}px"></div>
    ${heading("top" + m, 455, 201, 28)}
    <div class="collage"><img src="${A}mothers/collage${m}.png" alt="Top Choice #${m}"></div>
    <div class="change">
      <button data-toggle>${ICON.chevron}<span>Change Mother</span></button>
      <ul>${MOTHERS.map((k) => `<li><button data-mother="${k}" class="${k === m ? "on" : ""}">Top Choice ${k}</button></li>`).join("")}</ul>
    </div>
    <div class="rule" style="top:${H - 80}px"></div>`;
}
function wireMaternal(root) {
  const box = root.querySelector(".change");
  box.querySelector("[data-toggle]").onclick = () => box.classList.toggle("open");
  box.querySelectorAll("[data-mother]").forEach((b) => (b.onclick = () => { S.mother = +b.dataset.mother; save(); render(); }));
}

function genetic(key) {
  if (key === "height") return height();
  const i = Math.max(0, GENETIC.findIndex((g) => g.key === key));
  const g = GENETIC[i];
  const next = i < GENETIC.length - 1 ? "#/genetic/" + GENETIC[i + 1].key : "#/genetic/height";
  const H = 1402;
  return {
    h: H,
    html: `
      ${scribble(g.page)}
      ${maternal(H, i ? "#/genetic/" + GENETIC[i - 1].key : "#/mother/" + S.mother)}
      ${heading(g.key, 455, 686)}
      <div class="cards" style="top:760px">${g.options.map((o) => `
        <button class="card ${S[g.key] === o ? "on" : ""}" data-opt="${o}" aria-label="${OPTION_NAME[o] || o}">
          <img src="${A}cards/${g.key}-${o}.jpg" alt=""><span>${OPTION_NAME[o] || o}</span></button>`).join("")}</div>
      <button class="tbtn abs" style="left:1537px;top:945px" data-go="${next}" ${S[g.key] ? "" : "disabled"}>Next</button>`,
    after(root) {
      wireMaternal(root);
      root.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => { S[g.key] = b.dataset.opt; save(); render(); }));
    },
  };
}

function slider(el, steps, value, onChange) {
  const fill = el.querySelector(".fill"), thumb = el.querySelector(".thumb");
  const paint = (p) => { thumb.style.left = `calc((100% - 48px) * ${p / 100})`; fill.style.width = `calc((100% - 48px) * ${p / 100} + 24px)`; };
  const set = (v) => {
    v = Math.max(0, Math.min(steps, v));
    const p = (v / steps) * 100;
    paint(p);
    if (v !== value) { value = v; onChange(v); }
  };
  const fromEvent = (e) => { const r = el.getBoundingClientRect(); set(Math.round(((e.clientX - r.left) / r.width) * steps)); };
  el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); fromEvent(e); });
  el.addEventListener("pointermove", (e) => { if (el.hasPointerCapture(e.pointerId)) fromEvent(e); });
  paint((value / steps) * 100);
}
const sliderHTML = (style) => `<div class="slider" style="${style}" role="slider"><div class="track"></div><div class="fill"></div><div class="thumb"></div></div>`;

function height() {
  const H = 1376;
  const L = 548, W = 870;
  return {
    h: H,
    html: `
      ${scribble("p17")}
      ${maternal(H, "#/genetic/ear")}
      ${heading("height", 455, 686)}
      <div class="label abs" style="left:455px;top:814px;font-size:40px">Short</div>
      ${sliderHTML(px({ left: L, top: 810, width: W }))}
      <div class="label abs" style="left:1450px;top:814px;font-size:40px">High</div>
      <div class="ticks" style="${px({ left: L, top: 890, width: W, height: 30 })}"><span class="base"></span>
        ${HEIGHT_TICKS.map((t, i) => `<div style="left:${(i / (HEIGHT_TICKS.length - 1)) * 100}%;top:${i % 2 ? -8 : 0}px">${t}</div>`).join("")}</div>
      <div class="small abs" style="left:552px;top:945px">We can only guarantee an approximate height. The height will be within a 5 cm difference range.</div>
      <button class="tbtn abs" style="left:1537px;top:1000px" data-go="#/pro">Next</button>`,
    after(root) {
      wireMaternal(root);
      slider(root.querySelector(".slider"), HEIGHT_TICKS.length - 1, S.height, (v) => { S.height = v; save(); });
    },
  };
}

const proTitle = (text = "Would you like your BB that truly stands out?") => `
  <div class="title">${text}</div>
  <button class="tbtn abs" style="left:1451px;top:222px" data-skip>Skip</button>`;
const proLeft = (H) => `
  <div class="label abs" style="left:82px;top:464px">Pro Selection</div>
  <div class="vline" style="top:328px;height:${H - 328}px"></div>
  <div class="rule" style="top:${H - 80}px"></div>`;
function wireSkip(root) { const s = root.querySelector("[data-skip]"); if (s) s.onclick = () => { S.pro = false; save(); go("#/cart"); }; }

function pro() {
  const H = 1376;
  return {
    h: H,
    html: `
      ${scribble("p18")}
      ${back("#/genetic/height")}
      ${proTitle()}
      <div class="price-circle"><span class="only">Only</span><span class="amt">${money(PRO_PRICE).replace(",", "")}</span></div>
      <div class="vline" style="top:621px;height:${H - 621}px"></div>
      <ul class="bullets">
        <li>Select the gender: Gender selection is purely for aesthetic and personal preference.</li>
        <li>Choose the personality: Personalize bb with these exciting options; influencing future behaviour and interactions.</li>
        <li>Remove Genetic diseases: This advanced procedure removes any potential genetic diseases that may affect your droid’s health and lifespan.</li>
      </ul>
      <button class="tbtn abs" style="left:1307px;top:912px" data-yes>Of Course, I Will</button>
      <div class="rule" style="top:${H - 80}px"></div>`,
    after(root) {
      wireSkip(root);
      root.querySelector("[data-yes]").onclick = () => { S.pro = true; save(); go("#/gender"); };
    },
  };
}

function gender() {
  const H = 1376;
  return {
    h: H,
    html: `
      ${scribble("p19")}
      ${back("#/pro")}
      ${proTitle()}
      ${proLeft(H)}
      ${heading("gender", 455, 467)}
      <div class="cards" style="top:573px;gap:128px">${["boy", "girl"].map((o) => `
        <button class="card ${S.gender === o ? "on" : ""}" data-opt="${o}" aria-label="${o}"><img src="${A}cards/gender-${o}.jpg" alt=""><span>${o}</span></button>`).join("")}</div>
      <div class="small abs" style="left:455px;top:862px;width:990px">This selection refers to the biological characteristics such as its physical appearance and voice, it will not determine or influence the gender identity.</div>
      <button class="tbtn abs" style="left:1537px;top:996px" data-go="#/personality" ${S.gender ? "" : "disabled"}>Next</button>`,
    after(root) {
      wireSkip(root);
      root.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => { S.gender = b.dataset.opt; S.pro = true; save(); render(); }));
    },
  };
}

function personality() {
  const H = 1875;
  const tops = [558, 667, 764, 863, 970, 1073, 1176, 1279];
  return {
    h: H,
    html: `
      ${scribble("p21")}
      ${back("#/gender")}
      ${proTitle()}
      ${proLeft(H)}
      ${heading("personality", 455, 467)}
      ${COLORS.map(([k, name, c], i) => `
        <div class="prow" style="top:${tops[i]}px" data-color="${k}">
          <span class="cname" style="color:${c}">${name}</span>
          <span class="lo">Low</span>
          ${sliderHTML("")}
          <span class="hi">High</span>
        </div>`).join("")}
      <div class="pcard"><img alt=""></div>
      <button class="tbtn abs" style="left:1537px;top:1371px" data-go="#/diseases">Next</button>`,
    after(root) {
      wireSkip(root);
      const card = root.querySelector(".pcard"), img = card.querySelector("img");
      root.querySelectorAll(".prow").forEach((row) => {
        const k = row.dataset.color;
        slider(row.querySelector(".slider"), 100, S.personality[k] || 0, (v) => { S.personality[k] = v; S.pro = true; save(); });
        const show = () => {
          img.src = `${A}personality/${k}.jpg`;
          card.style.left = "50px"; card.style.top = Math.max(520, row.offsetTop - 100) + "px";
          card.classList.add("show");
        };
        row.querySelector(".cname").addEventListener("mouseenter", show);
        row.addEventListener("pointerdown", show);
        row.addEventListener("mouseleave", () => card.classList.remove("show"));
      });
    },
  };
}

function diseases() {
  return {
    h: 2300,
    html: `
      ${scribble("p22")}
      ${back("#/personality")}
      ${proTitle("Would you like a baby that truly stands out?")}
      ${proLeft(2300)}
      ${heading("remove", 455, 468)}
      <div class="dbox">
        <ul>${PACKAGE.map((d) => `<li>${ICON.check}<span>${d}</span></li>`).join("")}</ul>
        <div class="note">The package includes single-gene (monogenic) disorders removal</div>
      </div>
      <div class="adv-title">Advanced Removal</div>
      <div class="adv-sub">We can remove Polygenic or Multifactorial Conditions</div>
      <div class="adv">
        ${ADVANCED.map((a, i) => `
          <div class="adv-row ${S.advanced.includes(i) ? "on" : ""}" data-i="${i}">
            <div class="line">
              <button class="box" data-buy aria-label="Add ${a.name}">${ICON.tick}</button>
              <button class="name" data-open>${ICON.chevron}<span>${a.name}</span></button>
              <span class="price">${money(a.price).replace(",", "")}</span>
            </div>
            <ul class="info">${a.info.map((t) => `<li>${t}</li>`).join("")}</ul>
          </div>`).join("")}
        <div style="display:flex;justify-content:flex-end;margin:70px -58px 0 0"><button class="tbtn" data-go="#/cart">Next</button></div>
      </div>`,
    after(root, fit) {
      wireSkip(root);
      root.querySelectorAll(".adv-row").forEach((row) => {
        const i = +row.dataset.i;
        row.querySelector("[data-buy]").onclick = () => {
          S.advanced = S.advanced.includes(i) ? S.advanced.filter((x) => x !== i) : [...S.advanced, i];
          S.pro = true; save(); row.classList.toggle("on");
        };
        row.querySelector("[data-open]").onclick = () => { row.classList.toggle("open"); fit(); };
      });
      fit();
    },
    fit(root) {
      const adv = root.querySelector(".adv");
      const h = Math.max(2100, adv.offsetTop + adv.offsetHeight + 160);
      root.querySelector(".vline").style.height = h - 328 + "px";
      root.querySelector(".rule").style.top = h - 80 + "px";
      return h;
    },
  };
}

function cart() {
  const g = (k) => (S[k] ? ICON.check : ICON.cross);
  const hasP = Object.values(S.personality).some((v) => v > 0);
  const total = (S.pro ? PRO_PRICE : 0) + S.advanced.reduce((t, i) => t + ADVANCED[i].price, 0);
  const item = (ok, label, sub = "") => `<li>${ok ? ICON.check : ICON.cross}<span class="${ok ? "" : "x"}">${label}</span>${sub}</li>`;
  const field = (label, value, w, req = true) => `<div class="f"><label>${label}${req ? " <i>*</i>" : ""}</label><input value="${value}" style="width:${w}px" spellcheck="false"></div>`;
  return {
    h: 3000,
    html: `
      ${scribble("p23")}
      ${back(S.pro ? "#/diseases" : "#/pro")}
      <div class="cart">
        <h1>Cart</h1>
        <h3>What You Have:</h3>
        <ul class="tree">
          ${item(GENETIC.every((x) => S[x.key]), "Genetic Selection", `<ul>${GENETIC.map((x) => `<li>${g(x.key)}<span>${x.label}${S[x.key] ? ` — ${OPTION_NAME[S[x.key]] || S[x.key]}` : ""}</span></li>`).join("")}
            <li>${ICON.check}<span>Height — ${HEIGHT_TICKS[S.height]}</span></li></ul>`)}
          ${item(S.pro, "Pro Selection", `<ul>
            ${item(S.pro && S.gender, "Gender" + (S.gender ? ` — ${S.gender}` : ""))}
            ${item(S.pro && hasP, "Personality")}
            ${item(S.pro, "Genetic Diseases", `<ul>${item(S.pro && S.advanced.length, "Advanced Removal" + (S.advanced.length ? ` — ${S.advanced.length} condition${S.advanced.length > 1 ? "s" : ""}` : ""))}</ul>`)}
          </ul>`)}
        </ul>
        <div class="total">Total: ${money(total)}</div>
        <form onsubmit="return false" autocomplete="off">
          <fieldset><legend>Address</legend><h2>Address</h2>
            ${field("Street Name", "Huning St", 690)}${field("Apartment/Condo/Office Number", "#2230", 530, false)}
            ${field("Country", "CHINA", 350)}${field("Province/ State", "SHANDONG", 350)}${field("City", "QINGDAO", 350)}
            ${field("Postal Code (If Applicable)", "264947", 250, false)}${field("Phone Number", "+86 138 0000 0000", 310)}
          </fieldset>
          <fieldset><legend>Payment Information</legend><h2>Payment Information</h2>
            ${field("Name", "JANE", 350, false)}${field("Expiration Date", "04 / 34", 350, false)}${field("CVV", "000", 350, false)}
            ${field("Card Number", "0000 0000 0000 0000", 690, false)}
            ${field("Street Name", "Huning St", 690)}${field("Apartment/Condo/Office Number", "#2230", 530, false)}
            ${field("Country", "CHINA", 350)}${field("Province/ State", "SHANDONG", 350)}${field("City", "QINGDAO", 350)}
            ${field("Postal Code (If Applicable)", "264947", 250, false)}${field("Email", "jane@example.com", 350)}
          </fieldset>
        </form>
        <div style="display:flex;justify-content:flex-end"><button class="tbtn" style="font-size:40px" data-go="#/thanks">Confirm</button></div>
      </div>`,
    after(root, fit) { fit(); },
    fit(root) { const c = root.querySelector(".cart"); return Math.max(2400, c.offsetTop + c.offsetHeight + 200); },
  };
}

function thanks() {
  return {
    h: 1117,
    html: `
      ${scribble("p24")}
      ${back("#/cart")}
      <div class="thanks" style="top:470px"><h1>Thank You for Ordering</h1><p>Please Patiently Wait for Your Baby to Arrive</p></div>
      <button class="tbtn abs" style="left:1450px;top:1010px;font-size:26px" data-restart>Order another</button>`,
    after(root) { root.querySelector("[data-restart]").onclick = () => { S = fresh(); save(); go("#/"); }; },
  };
}

/* ---------- router + scaling ---------- */
const ROUTES = { "": home, mother, genetic, pro, gender, personality, diseases, cart, thanks };
let current = null;

function render() {
  const [, name = "", arg] = (location.hash || "#/").replace(/^#/, "").split("/");
  const screen = (ROUTES[name] || home)(arg);
  const board = document.createElement("div");
  board.className = "board";
  board.style.height = screen.h + "px";
  board.innerHTML = screen.html;
  app.replaceChildren(board);
  current = { screen, board };
  const fit = () => { if (screen.fit) board.style.height = screen.fit(board) + "px"; scale(); };
  board.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  board.querySelectorAll("[data-reset]").forEach((b) => b.addEventListener("click", () => { S = fresh(); save(); }));
  screen.after && screen.after(board, fit);
  scale();
}

function scale() {
  const k = document.documentElement.clientWidth / 1728;
  app.style.transform = `scale(${k})`;
  if (current) stage.style.height = current.board.offsetHeight * k + "px";
}

window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
window.addEventListener("resize", scale);
document.fonts && document.fonts.ready.then(() => current && current.screen.fit && render());
render();
