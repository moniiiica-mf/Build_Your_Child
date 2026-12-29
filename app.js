/* Build Your Child — a speculative shopping site for designer babies. */

const A = "assets/";
const MOTHERS = [1, 2, 3, 4, 5];
const MOTHER_BG = { 1: "p25", 2: "p5", 3: "p4", 4: "p27", 5: "p12" };
const MOTHER_FEE = { 1: 12000, 2: 15000, 3: 9000, 4: 11000, 5: 18000 };

const GENETIC = [
  { key: "eye", label: "Eye colour", bg: "p13", options: ["blue", "aqua", "amber", "brown"] },
  { key: "nose", label: "Nose", bg: "p14", options: ["straight", "hump", "upturned", "flat"] },
  { key: "mouth", label: "Mouth", bg: "p15", options: ["regular", "thick", "thin", "full"] },
  { key: "ear", label: "Ears", bg: "p16", options: ["long", "round", "lobe", "nolobe"] },
];
const NAME = { lobe: "Ear lobe", nolobe: "No ear lobe", full: "Full", boy: "Boy", girl: "Girl" };
const nm = (o) => NAME[o] || o.charAt(0).toUpperCase() + o.slice(1);

const COLORS = [
  ["red", "Red", "#ff002b", "Confidence, ambition, passionate"],
  ["orange", "Orange", "#ff5900", "Freedom, warmth, motivation"],
  ["yellow", "Yellow", "#f0b800", "Optimism, energetic, fun"],
  ["pink", "Pink", "#ff3198", "Sensitive, love, care"],
  ["purple", "Purple", "#8136e2", "Creativity, fantasy, deep"],
  ["blue", "Blue", "#0059ff", "Responsible, trust, peace"],
  ["green", "Green", "#08a825", "Equilibrium, stable, nature"],
  ["black", "Black", "#0b0b0b", "Professional, power, accuracy"],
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
const HEIGHTS = [140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190];

/* ---------- state ---------- */
const fresh = () => ({ mother: null, eye: null, nose: null, mouth: null, ear: null, height: 165, pro: false, gender: null, personality: {}, advanced: [] });
let S = Object.assign(fresh(), JSON.parse(sessionStorage.getItem("byc2") || "{}"));
const save = () => { sessionStorage.setItem("byc2", JSON.stringify(S)); updateTotal(); };
const total = () => (S.mother ? MOTHER_FEE[S.mother] : 0) + (S.pro ? PRO_PRICE : 0) + S.advanced.reduce((t, i) => t + ADVANCED[i].price, 0);
const money = (n) => "$" + n.toLocaleString("en-US");

/* ---------- shell ---------- */
const STEPS = [
  ["mother", "Mother"], ["eye", "Eyes"], ["nose", "Nose"], ["mouth", "Mouth"], ["ear", "Ears"],
  ["height", "Height"], ["pro", "Pro"], ["cart", "Checkout"],
];
const STEP_OF = { mother: 0, eye: 1, nose: 2, mouth: 3, ear: 4, height: 5, pro: 6, gender: 6, personality: 6, diseases: 6, cart: 7 };

document.body.innerHTML = `
  <div class="bg" aria-hidden="true"></div>
  <div class="page">
    <header class="bar">
      <a class="brand" href="#/">Build Your Child</a>
      <ol class="steps">${STEPS.map(([k, l]) => `<li data-step="${k}">${l}</li>`).join("")}</ol>
      <span class="steps-short"></span>
      <a class="total-pill" href="#/cart" aria-label="Cart total">${money(0)}</a>
    </header>
    <main id="app"></main>
  </div>`;
const app = document.getElementById("app");
const bg = document.querySelector(".bg");
const pill = document.querySelector(".total-pill");
let shown = null;
function updateTotal() {
  const t = total();
  pill.textContent = money(t);
  if (shown !== null && t !== shown) { pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump"); }
  shown = t;
}
function setStep(key) {
  const n = STEP_OF[key];
  document.querySelectorAll(".steps li").forEach((li, i) => {
    li.className = n === undefined ? "" : i < n ? "done" : i === n ? "now" : "";
  });
  document.querySelector(".steps-short").textContent = n === undefined ? "" : `Step ${n + 1} / ${STEPS.length} · ${STEPS[n][1]}`;
}

/* ---------- helpers ---------- */
const go = (h) => (location.hash = h);
const type = (name, cls = "", alt = name) => `<img class="type ${cls}" src="${A}type/${name}.svg" alt="${alt}">`;
const back = (to, label = "Back") => `<a class="back" href="${to}"><svg viewBox="0 0 46 16"><path d="M45 8H2M9 1 2 8l7 7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>${label}</a>`;
const next = (to, label = "Next", ok = true) => `<a class="btn" href="${to}" ${ok ? "" : "disabled aria-disabled=true"}>${label} <span class="arr">→</span></a>`;
const chev = `<svg viewBox="0 0 22 14"><path d="M1 2l10 10L21 2" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

function range({ min, max, step = 1, value, label }) {
  return `<div class="range"><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${label}"></div>`;
}
function wireRange(input, onInput) {
  const paint = () => input.style.setProperty("--fill", ((input.value - input.min) / (input.max - input.min)) * 100 + "%");
  input.addEventListener("input", () => { paint(); onInput(+input.value); });
  paint();
}

/* Summary card for the builder steps */
function summary() {
  const m = S.mother || 1;
  return `
    <aside class="summary">
      <p class="kicker">Your mother</p>
      ${type("top" + m, "", "Top Choice #" + m)}
      <img class="collage" src="${A}mothers/collage${m}.png" alt="">
      <dl>${GENETIC.map((g) => `<dt>${g.label}</dt><dd>${S[g.key] ? nm(S[g.key]) : "—"}</dd>`).join("")}
        <dt>Height</dt><dd>${S.height} cm</dd></dl>
      <label>Change mother<select>${MOTHERS.map((k) => `<option value="${k}" ${k === m ? "selected" : ""}>Top Choice #${k}</option>`).join("")}</select></label>
    </aside>`;
}
function wireSummary(root) {
  const sel = root.querySelector(".summary select");
  if (sel) sel.onchange = () => { S.mother = +sel.value; save(); render(); };
}

/* ---------- screens ---------- */
function home() {
  return {
    bg: "p11",
    html: `
      <section class="hero">
        <h1 class="display"><span>Would you like</span><span>to have me as</span><span>your child?</span></h1>
        <p class="lede">Choose from our five Top Choice mothers. Design your baby’s eyes, nose, mouth, ears and height. Upgrade to Pro for gender, personality and disease removal. Delivered to your door.</p>
        <div class="actions" style="margin-top:0">${next("#/mother/1", "Build me today")}<a class="link" href="#/genetic/eye">Skip to genetics</a></div>
      </section>
      <p class="kicker">View perfect mothers</p>
      <div class="mothers">${MOTHERS.map((m) => `
        <a class="mcard" href="#/mother/${m}" style="text-decoration:none">
          <div class="art"><img src="${A}mothers/collage${m}.png" alt=""></div>
          ${type("top" + m, "", "Top Choice #" + m)}
          <small>From ${money(MOTHER_FEE[m])}</small>
        </a>`).join("")}</div>`,
  };
}

function mother(n) {
  n = Math.min(5, Math.max(1, +n || 1));
  const imgs = [1, 2, 3, 4, 5, 6, 7].map((i) => `${A}mothers/m${n}-${i}.jpg`);
  const prev = n === 1 ? 5 : n - 1, nxt = n === 5 ? 1 : n + 1;
  return {
    step: "mother",
    bg: MOTHER_BG[n],
    html: `
      ${back("#/", "All mothers")}
      <div class="mother">
        <div>
          <div class="stage"><img src="${imgs[0]}" alt="Top Choice #${n}"></div>
          <div class="strip">${imgs.map((src, i) => `<button class="${i ? "" : "on"}" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${src}" alt=""></button>`).join("")}</div>
        </div>
        <aside class="mside">
          ${type("top" + n, "big", "Top Choice #" + n)}
          <div class="collage"><img src="${A}mothers/collage${n}.png" alt=""></div>
          <p class="kicker">Maternal body fee</p>
          <p class="h1">${money(MOTHER_FEE[n])}</p>
          <button class="btn" data-pick style="width:100%">Pick this mother <span class="arr">→</span></button>
          <div class="pager"><a href="#/mother/${prev}">← Top Choice #${prev}</a><a href="#/mother/${nxt}">Top Choice #${nxt} →</a></div>
        </aside>
      </div>`,
    after(root) {
      const stage = root.querySelector(".stage");
      root.querySelectorAll(".strip button").forEach((b) => (b.onclick = () => {
        root.querySelectorAll(".strip button").forEach((x) => x.classList.toggle("on", x === b));
        stage.replaceChildren(Object.assign(document.createElement("img"), { src: imgs[+b.dataset.i], alt: "" }));
      }));
      root.querySelector("[data-pick]").onclick = () => { S.mother = n; save(); go("#/genetic/eye"); };
    },
  };
}

function genetic(key) {
  if (key === "height") return height();
  const i = Math.max(0, GENETIC.findIndex((g) => g.key === key));
  const g = GENETIC[i];
  if (!S.mother) { S.mother = 1; save(); }
  const nextHref = i < GENETIC.length - 1 ? "#/genetic/" + GENETIC[i + 1].key : "#/genetic/height";
  return {
    step: g.key,
    bg: g.bg,
    html: `
      ${back(i ? "#/genetic/" + GENETIC[i - 1].key : "#/mother/" + S.mother)}
      <div class="builder">
        ${summary()}
        <section>
          <p class="kicker">Genetic selection · ${i + 1} of 5</p>
          ${type(g.key, "big")}
          <div class="opts">${g.options.map((o) => `
            <button class="opt ${S[g.key] === o ? "on" : ""}" data-opt="${o}">
              <div class="pic"><img src="${A}cards/${g.key}-${o}.jpg" alt=""></div><span>${nm(o)}</span>
            </button>`).join("")}</div>
          <div class="actions end">${next(nextHref, "Next", !!S[g.key])}</div>
        </section>
      </div>`,
    after(root) {
      wireSummary(root);
      root.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => { S[g.key] = b.dataset.opt; save(); render(); }));
    },
  };
}

function height() {
  return {
    step: "height",
    bg: "p17",
    html: `
      ${back("#/genetic/ear")}
      <div class="builder">
        ${summary()}
        <section>
          <p class="kicker">Genetic selection · 5 of 5</p>
          ${type("height", "big")}
          <p class="height-read"><span data-h>${S.height}</span> cm</p>
          ${range({ min: 140, max: 190, step: 5, value: S.height, label: "Height" })}
          <div class="range"><div class="ends"><span>Short</span><span>High</span></div></div>
          <p class="note">We can only guarantee an approximate height. The height will be within a 5 cm difference range.</p>
          <div class="actions end">${next("#/pro")}</div>
        </section>
      </div>`,
    after(root) {
      wireSummary(root);
      const out = root.querySelector("[data-h]");
      wireRange(root.querySelector("input[type=range]"), (v) => {
        S.height = v; out.textContent = v; save();
        const dd = root.querySelectorAll(".summary dd"); dd[dd.length - 1].textContent = v + " cm";
      });
    },
  };
}

const skip = `<button class="link" data-skip>No thanks, skip to checkout</button>`;
function wireSkip(root) {
  root.querySelectorAll("[data-skip]").forEach((b) => (b.onclick = () => { S.pro = false; S.gender = null; S.personality = {}; S.advanced = []; save(); go("#/cart"); }));
}

function pro() {
  return {
    step: "pro",
    bg: "p18",
    html: `
      ${back("#/genetic/height")}
      <h1 class="h1">Would you like your BB that truly stands out?</h1>
      <div class="upsell" style="margin-top:36px">
        <div class="price"><small>Only</small><b>${money(PRO_PRICE)}</b></div>
        <div>
          <ul class="perks">
            <li><b>Select the gender</b><span>Gender selection is purely for aesthetic and personal preference.</span></li>
            <li><b>Choose the personality</b><span>Personalize your BB with these exciting options, influencing future behaviour and interactions.</span></li>
            <li><b>Remove genetic diseases</b><span>This advanced procedure removes any potential genetic diseases that may affect your BB’s health and lifespan.</span></li>
          </ul>
          <div class="actions"><button class="btn" data-yes>Of course, I will <span class="arr">→</span></button>${skip}</div>
        </div>
      </div>`,
    after(root) {
      wireSkip(root);
      root.querySelector("[data-yes]").onclick = () => { S.pro = true; save(); go("#/gender"); };
    },
  };
}

function gender() {
  return {
    step: "gender",
    bg: "p19",
    html: `
      ${back("#/pro")}
      <p class="kicker">Pro selection · 1 of 3</p>
      ${type("gender", "big")}
      <div class="opts two">${["boy", "girl"].map((o) => `
        <button class="opt ${S.gender === o ? "on" : ""}" data-opt="${o}"><div class="pic"><img src="${A}cards/gender-${o}.jpg" alt=""></div><span>${nm(o)}</span></button>`).join("")}</div>
      <p class="note" style="max-width:620px">This selection refers to the biological characteristics such as its physical appearance and voice. It will not determine or influence the gender identity.</p>
      <div class="actions end">${skip}${next("#/personality", "Next", !!S.gender)}</div>`,
    after(root) {
      wireSkip(root);
      root.querySelectorAll("[data-opt]").forEach((b) => (b.onclick = () => { S.gender = b.dataset.opt; S.pro = true; save(); render(); }));
    },
  };
}

function personality() {
  return {
    step: "personality",
    bg: "p21",
    html: `
      ${back("#/gender")}
      <p class="kicker">Pro selection · 2 of 3</p>
      ${type("personality", "big")}
      <div class="split">
        <div class="traits">${COLORS.map(([k, name, c]) => `
          <div class="trait" data-k="${k}">
            <button class="name" style="color:${c}">${name}</button>
            ${range({ min: 0, max: 100, value: S.personality[k] || 0, label: name })}
            <span class="val">${S.personality[k] || 0}%</span>
          </div>`).join("")}</div>
        <aside class="preview"><img src="${A}personality/red.jpg" alt=""><p>Confidence, ambition, passionate</p></aside>
      </div>
      <div class="actions end">${skip}${next("#/diseases")}</div>`,
    after(root) {
      wireSkip(root);
      const pimg = root.querySelector(".preview img"), ptxt = root.querySelector(".preview p");
      const show = (k) => { const c = COLORS.find((x) => x[0] === k); pimg.src = `${A}personality/${k}.jpg`; ptxt.textContent = c[3]; };
      root.querySelectorAll(".trait").forEach((row) => {
        const k = row.dataset.k, val = row.querySelector(".val");
        wireRange(row.querySelector("input"), (v) => { S.personality[k] = v; S.pro = true; val.textContent = v + "%"; save(); show(k); });
        row.addEventListener("mouseenter", () => show(k));
        row.querySelector(".name").onclick = () => show(k);
      });
    },
  };
}

function diseases() {
  return {
    step: "diseases",
    bg: "p22",
    html: `
      ${back("#/personality")}
      <p class="kicker">Pro selection · 3 of 3</p>
      ${type("remove", "big", "Remove genetic diseases")}
      <div class="pkg">
        <ul>${PACKAGE.map((d) => `<li>${d}</li>`).join("")}</ul>
        <p class="mono">Included with Pro: single-gene (monogenic) disorders removal.</p>
      </div>
      <h2 class="h1">Advanced Removal</h2>
      <p class="lede">We can remove polygenic or multifactorial conditions.</p>
      <div class="adv">${ADVANCED.map((a, i) => `
        <div class="arow ${S.advanced.includes(i) ? "on" : ""}" data-i="${i}">
          <div class="head">
            <button class="box" data-buy aria-label="Add ${a.name}">✓</button>
            <button class="name" data-more>${a.name}</button>
            <span class="cost">${money(a.price)}</span>
            <button class="more" data-more aria-label="More about ${a.name}">${chev}</button>
          </div>
          <div class="info mono">${a.info.map((t) => `<p>${t}</p>`).join("")}</div>
        </div>`).join("")}</div>
      <div class="actions end">${next("#/cart", "Go to checkout")}</div>`,
    after(root) {
      root.querySelectorAll(".arow").forEach((row) => {
        const i = +row.dataset.i;
        row.querySelector("[data-buy]").onclick = () => {
          S.advanced = S.advanced.includes(i) ? S.advanced.filter((x) => x !== i) : [...S.advanced, i];
          S.pro = true; save(); row.classList.toggle("on");
        };
        row.querySelectorAll("[data-more]").forEach((b) => (b.onclick = () => row.classList.toggle("open")));
      });
    },
  };
}

function cart() {
  const line = (ok, label, price = "") => `<li class="${ok ? "" : "x"}"><span>${label}</span><span>${price}</span></li>`;
  const hasP = Object.values(S.personality).some((v) => v > 0);
  const f = (label, value, req = true, wide = false) => `<div class="f ${wide ? "wide" : ""}"><label>${label}${req ? " <i>*</i>" : ""}</label><input value="${value}" spellcheck="false"></div>`;
  return {
    step: "cart",
    bg: "p23",
    html: `
      ${back(S.pro ? "#/diseases" : "#/pro")}
      <h1 class="h1">Cart</h1>
      <div class="cart">
        <form onsubmit="return false" autocomplete="off">
          <fieldset><legend>Address</legend>
            ${f("Street name", "Huning St", true, true)}${f("Apartment / Condo / Office", "#2230", false)}${f("Postal code", "264947", false)}
            ${f("City", "Qingdao")}${f("Province / State", "Shandong")}${f("Country", "China")}${f("Phone number", "+86 138 0000 0000")}
          </fieldset>
          <fieldset><legend>Payment</legend>
            ${f("Name on card", "Jane", false, true)}${f("Card number", "0000 0000 0000 0000", false, true)}
            ${f("Expiration date", "04 / 34", false)}${f("CVV", "000", false)}${f("Email", "jane@example.com", true, true)}
          </fieldset>
        </form>
        <aside class="receipt">
          <p class="h2">What you have</p>
          <ul>
            ${line(S.mother, S.mother ? `Mother · Top Choice #${S.mother}` : "Mother", S.mother ? money(MOTHER_FEE[S.mother]) : "")}
            ${GENETIC.map((g) => line(S[g.key], `${g.label}${S[g.key] ? " · " + nm(S[g.key]) : ""}`)).join("")}
            ${line(true, `Height · ${S.height} cm`)}
            ${line(S.pro, "Pro selection", S.pro ? money(PRO_PRICE) : "")}
            ${line(S.pro && S.gender, `Gender${S.gender ? " · " + nm(S.gender) : ""}`)}
            ${line(S.pro && hasP, "Personality")}
            ${line(S.pro, "Genetic diseases package")}
            ${S.advanced.length ? S.advanced.map((i) => line(true, ADVANCED[i].name, money(ADVANCED[i].price))).join("") : line(false, "Advanced removal")}
          </ul>
          <div class="sum"><span>Total</span><span>${money(total())}</span></div>
          <button class="btn" data-go="#/thanks">Confirm order</button>
        </aside>
      </div>`,
  };
}

function thanks() {
  return {
    bg: "p24",
    html: `
      <section class="thanks">
        <h1 class="display">Thank You<br>for Ordering</h1>
        <p class="lede">Please patiently wait for your baby to arrive.</p>
        <div><button class="btn ghost" data-restart>Order another</button></div>
      </section>`,
    after(root) { root.querySelector("[data-restart]").onclick = () => { S = fresh(); save(); go("#/"); }; },
  };
}

/* ---------- router ---------- */
const ROUTES = { "": home, mother, genetic, pro, gender, personality, diseases, cart, thanks };
function render() {
  const [, name = "", arg] = (location.hash || "#/").replace(/^#/, "").split("/");
  const screen = (ROUTES[name] || home)(arg);
  const main = document.createElement("main");
  main.id = "app";
  main.innerHTML = screen.html;
  document.getElementById("app").replaceWith(main);
  bg.style.backgroundImage = `url(${A}scribbles/${screen.bg}.svg)`;
  setStep(screen.step);
  main.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  screen.after && screen.after(main);
  updateTotal();
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
render();
