(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const C = {
    grey: "#291e2e", yellow: "#bbf555", red: "#f81f1f", white: "#ffffff", blue: "#3770ff",
    navy: "#00068e", sun: "#ffd84a", pink: "#ff8fd1", plum: "#6b2a6b", moss: "#3f7a1f", slate: "#4a4152",
  };
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
    return `rgb(${ch(n >> 16)},${ch((n >> 8) & 255)},${ch(n & 255)})`;
  };
  let uid = 0;

  /* ---------- 3D block glyphs with grain (our own illustration style) ---------- */
  const GLYPH = {
    R: "M0,6 V0 H3 L4,1 V2 L3,3 H0 M2.3,3.6 L4,6",
    W: "M0,0 L1,6 L2.5,2.5 L4,6 L5,0",
    S: "M4,0 H0 V3 H4 V6 H0",
    "{": "M3,0 H2 L1,1 V2.5 L0,3 L1,3.5 V5 L2,6 H3",
    "}": "M0,0 H1 L2,1 V2.5 L3,3 L2,3.5 V5 L1,6 H0",
  };
  const grainFilter = (id, seed = 2) =>
    `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed}" result="t"/>` +
    `<feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.4 2.55" result="m"/>` +
    `<feComposite in="SourceGraphic" in2="m" operator="in"/></filter>`;
  // extrude a glyph: stacked offset copies in the side colour, then the face on top
  const glyph = (ch, { x, y, s, rot = 0, face, side, depth = 14, dx = 0.055, dy = 0.045, filter }) => {
    const d = GLYPH[ch];
    const st = `fill="none" stroke-width="1.35" stroke-linecap="square" stroke-linejoin="miter"`;
    let layers = "";
    for (let i = depth; i >= 1; i--) {
      const col = shade(side, 0.75 + 0.25 * (1 - i / depth));
      layers += `<path d="${d}" transform="translate(${(i * dx).toFixed(3)},${(i * dy).toFixed(3)})" stroke="${col}" ${st}/>`;
    }
    layers += `<path d="${d}" stroke="${face}" ${st}/>`;
    layers += `<path d="${d}" stroke="${shade(face, 1.18)}" stroke-width="0.25" fill="none" transform="translate(-0.25,-0.25)" opacity=".7"/>`;
    // filter sits outside the scale so the grain stays pixel-fine
    return `<g filter="url(#${filter})"><g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${layers}</g></g>`;
  };
  const artSvg = (vb, inner, seed) => {
    const id = `grain${++uid}`;
    return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>${grainFilter(id, seed)}</defs>${inner(id)}</svg>`;
  };

  const arts = {
    hero: () => artSvg("0 0 1200 1180", (f) =>
      `<path d="M60,360 C260,140 470,560 640,330 S960,40 1150,380" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M120,820 C320,640 520,1000 760,780 S1040,600 1180,760" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/>` +
      glyph("{", { x: 170, y: 250, s: 74, rot: -14, face: C.sun, side: C.blue, filter: f }) +
      glyph("R", { x: 420, y: 190, s: 92, rot: 7, face: C.yellow, side: C.moss, filter: f }) +
      glyph("}", { x: 860, y: 300, s: 70, rot: 15, face: C.pink, side: C.plum, filter: f }) +
      glyph("W", { x: 300, y: 700, s: 58, rot: -8, face: C.blue, side: C.navy, filter: f }) +
      glyph("S", { x: 780, y: 740, s: 54, rot: 11, face: C.white, side: C.slate, filter: f }) +
      `<circle cx="1040" cy="640" r="26" fill="${C.sun}" stroke="${C.grey}" stroke-width="4"/>` +
      `<rect x="120" y="560" width="54" height="54" fill="${C.yellow}" stroke="${C.grey}" stroke-width="4" transform="rotate(18 147 587)"/>`, 3),
    brace: () => artSvg("0 0 220 280", (f) => glyph("}", { x: 60, y: 20, s: 34, rot: 12, face: C.yellow, side: C.grey, filter: f }), 5),
    block: () => artSvg("0 0 260 240", (f) => glyph("{", { x: 70, y: 10, s: 32, rot: -12, face: C.yellow, side: C.moss, filter: f }), 7),
    stack: () => artSvg("0 0 460 520", (f) =>
      glyph("R", { x: 90, y: 60, s: 58, rot: -8, face: C.white, side: C.navy, filter: f }) +
      glyph("}", { x: 300, y: 250, s: 34, rot: 16, face: C.sun, side: C.grey, filter: f }), 9),
    footer: () => artSvg("0 0 260 260", (f) => glyph("{", { x: 70, y: 20, s: 34, rot: -20, face: C.yellow, side: C.grey, filter: f }), 11),
  };
  $$("[data-art]").forEach((el) => { const make = arts[el.dataset.art]; if (make) el.innerHTML = make(); });

  /* ---------- isometric scenes for panels & cards ---------- */
  const cube = (x, y, z, w, d, h, color, T) => {
    const P = (a, b, c) => [(a - b) * T * 0.866, (a + b) * T * 0.5 - c * T];
    const pts = (arr) => arr.map((p) => P(...p).map((v) => v.toFixed(1)).join(",")).join(" ");
    const st = `stroke="${C.grey}" stroke-width="2" stroke-linejoin="round"`;
    return `<polygon points="${pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])}" fill="${shade(color, 0.72)}" ${st}/>` +
           `<polygon points="${pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])}" fill="${shade(color, 0.86)}" ${st}/>` +
           `<polygon points="${pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])}" fill="${color}" ${st}/>`;
  };
  const scene = (blocks, T = 20) => {
    const sorted = [...blocks].sort((a, b) => (a[0] + a[1] + a[2] * 0.01) - (b[0] + b[1] + b[2] * 0.01));
    return `<svg viewBox="-200 -150 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g>${sorted.map((b) => cube(...b, T)).join("")}</g></svg>`;
  };
  const scenes = {
    map: () => scene([[-3, -3, 0, 7, 7, 0.4, C.yellow], [-2, -2, 0.4, 2, 2, 2.2, C.red], [1, -2, 0.4, 2, 1, 1, C.white], [1, 1, 0.4, 2, 2, 3.2, C.blue], [-2, 1.5, 0.4, 1, 1, 0.8, C.white], [2.2, -2.6, 0.4, 0.6, 0.6, 1.8, C.sun]]),
    system: () => scene([[-3, -1, 0, 1.6, 1.6, 1.6, C.red], [-0.8, -1, 0, 1.6, 1.6, 1.6, C.yellow], [1.4, -1, 0, 1.6, 1.6, 1.6, C.blue], [-2.3, -0.4, 1.6, 4.4, 0.4, 0.3, C.white], [-0.8, 1.4, 0, 1.6, 1.6, 2.6, C.pink]]),
    asset: () => scene([[-2.5, -1, 0, 2, 2, 2, C.yellow], [-0.2, -1.6, 0, 1.4, 1.4, 1.4, C.red], [-1.8, 1.3, 0, 1.2, 1.2, 1.2, C.white], [-2.2, -0.7, 2, 1.4, 1.4, 1.4, C.blue], [0.4, 0.6, 0, 1, 1, 3, C.sun]]),
    city: () => scene([[-4, -4, 0, 9, 9, 0.3, C.slate], [-3, -3, 0.3, 2, 2, 5, C.red], [0, -3, 0.3, 2, 2, 3, C.yellow], [2.6, -3, 0.3, 1.6, 1.6, 6, C.white], [-3, 0.5, 0.3, 1.6, 1.6, 2, C.yellow], [0, 0.5, 0.3, 2.2, 2.2, 4, C.white], [2.8, 1, 0.3, 1.4, 1.4, 1.4, C.pink], [-3, 3, 0.3, 1, 1, 1, C.white]]),
    nodes: () => scene([[-3.5, -3.5, 0, 8, 8, 0.25, C.white], [-3, -3, 0.25, 1.6, 1.6, 1.2, C.yellow], [0, -3, 0.25, 1.6, 1.6, 1.2, C.red], [2.8, -3, 0.25, 1.6, 1.6, 1.2, C.sun], [-3, 0.4, 0.25, 1.6, 1.6, 2.4, C.pink], [0, 0.4, 0.25, 1.6, 1.6, 1.2, C.yellow], [2.8, 0.4, 0.25, 1.6, 1.6, 3.4, C.red]]),
    crates: () => scene([[-4, -4, 0, 9, 9, 0.3, C.white], [-2.5, -2.5, 0.3, 2, 2, 2, C.yellow], [0, -2.5, 0.3, 2, 2, 2, C.red], [-1.3, -2.5, 2.3, 2, 2, 2, C.blue], [1, 0.5, 0.3, 1.4, 1.4, 1.4, C.yellow], [-2.5, 0.5, 0.3, 1.2, 2.4, 1, C.pink]]),
    lobby: () => scene([[-4, -4, 0, 9, 9, 0.3, C.white], [-1, -1, 0.3, 3, 3, 0.4, C.red], [-0.2, -0.2, 0.7, 1.4, 1.4, 3.6, C.yellow], [-3.4, -3.4, 0.3, 1, 1, 2.4, C.slate], [3, -3.4, 0.3, 1, 1, 2.4, C.slate], [-3.4, 3, 0.3, 1, 1, 2.4, C.slate]]),
    obby: () => scene([[-4, -1, 0, 1.4, 1.4, 0.6, C.yellow], [-2, -1, 0.8, 1.2, 1.2, 0.5, C.red], [-0.2, -1, 1.6, 1.2, 1.2, 0.5, C.white], [1.6, -1, 2.4, 1.2, 1.2, 0.5, C.red], [3.2, -1, 3.2, 1.4, 1.4, 0.6, C.yellow], [3.6, -0.6, 3.8, 0.5, 0.5, 2.2, C.slate]]),
    tycoon: () => scene([[-4, -4, 0, 9, 9, 0.3, C.slate], [-3, -3, 0.3, 3, 2, 2.2, C.red], [1, -3, 0.3, 3, 2, 2.2, C.yellow], [-3, 0.6, 0.3, 7, 0.8, 0.5, C.white], [-1.6, 2, 0.3, 1.2, 1.2, 1.2, C.sun], [0.6, 2, 0.3, 1.2, 1.2, 1.2, C.sun], [2.8, 2, 0.3, 1.2, 1.2, 1.2, C.sun]]),
  };
  $$("[data-scene]").forEach((el) => {
    const make = scenes[el.dataset.scene];
    if (!make) return;
    el.innerHTML = make();
    // fit the viewBox to the drawing so every scene fills its frame
    const svg = el.querySelector("svg"), g = svg.querySelector("g");
    try {
      const b = g.getBBox(), pad = Math.max(b.width, b.height) * 0.14;
      svg.setAttribute("viewBox", `${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`);
    } catch (e) { /* hidden element: keep default viewBox */ }
  });

  /* ---------- mobile menu ---------- */
  const btn = $("[data-menu-btn]"), menu = $("[data-menu]");
  const setMenu = (open) => {
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- order panel: slides in on load, pinned to the grid's left edge ---------- */
  const apply = $("[data-apply]");
  const placeApply = () => {
    const grid = innerWidth >= 1360 ? 1296 : 1100;
    apply.style.left = innerWidth > 992 ? `${Math.max(0, (innerWidth - grid) / 2)}px` : "";
  };
  addEventListener("resize", placeApply);
  placeApply();
  requestAnimationFrame(() => setTimeout(() => apply.classList.add("show"), 250));

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.15 }) : null;
  $$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
})();
