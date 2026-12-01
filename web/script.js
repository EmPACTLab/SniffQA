// Project page of SniffQA.
// Links to come: fill them in here; a button without a link is shown as "soon".
const LINKS = {
  paper: "",      // arXiv abstract page
  supp: "",       // the "Supp" button
  code: "https://github.com/EmPACTLab/SniffQA",                  // code repository
  dataset: "https://huggingface.co/datasets/Lozumi/SniffQA",     // dataset on the Hugging Face Hub
};
// These open their address already and keep the "soon" mark until their content is out; remove a name here on its release.
const SOON = ["code", "dataset"];

document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noreferrer"; if (SOON.includes(a.dataset.link)) a.classList.add("is-soon-link"); } else { a.classList.add("is-soon"); a.setAttribute("aria-disabled", "true"); }
});

// ---- abilities and their tasks (colours of the paper's figures) ----
const ABIL = [
  ["Grounding", "G", ["EC", "SR"]], ["Comparison", "C", ["SM", "SN", "OC"]], ["Beyond-view reasoning", "B", ["HD", "HC", "HI", "HL", "SA"]],
  ["Knowledge", "K", ["AR", "GD", "MK"]], ["Embodied decision", "E", ["SS", "NA", "AP"]],
];
const EX = window.SNIFFQA_EXAMPLES || [], byId = Object.fromEntries(EX.map((e) => [e.id, e]));
const col = (k, dark) => `var(--ab${k}${dark ? "d" : ""})`;
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

document.getElementById("abilities").innerHTML = ABIL.map(([name, k, tasks]) =>
  `<div class="abil__row"><span class="abil__name" style="background:${col(k)};color:${col(k, 1)}">${name}</span>` +
  `<span class="abil__tasks" style="color:${col(k, 1)}">${tasks.map((t) => `<a href="#examples" data-task="${t}" title="${esc((byId[t] || {}).task || t)}">${t}</a>`).join("")}</span></div>`).join("");

// ---- example browser ----
const tabs = document.getElementById("ex-tabs"), card = document.getElementById("ex-card");
tabs.innerHTML = ABIL.map(([name, k, tasks]) =>
  `<div class="ex__group"><p style="color:${col(k, 1)}">${name}</p><div>` +
  tasks.map((t) => `<button type="button" class="ex__tab" role="tab" data-task="${t}" style="background:${col(k)};color:${col(k, 1)}" title="${esc((byId[t] || {}).task || t)}">${t}</button>`).join("") + `</div></div>`).join("");

function show(id) {
  const e = byId[id];
  if (!e) return;
  const k = ABIL.find((a) => a[2].includes(id))[1], many = e.images.length > 1;
  tabs.querySelectorAll(".ex__tab").forEach((b) => b.classList.toggle("is-on", b.dataset.task === id));
  const comp = (c) => Object.entries(c).sort((a, b) => b[1] - a[1]).map(([o, v]) => `${o} ${Math.round(v * 100)}%`).join(", ");
  card.innerHTML =
    `<div class="ex__head" style="background:${col(k)};color:${col(k, 1)}"><span>${e.id} · ${esc(e.task)}</span><span>${e.level} · ${esc(e.source)} · mixture ${esc(e.mixture)}</span></div>` +
    `<div class="ex__body"><div class="ex__imgs${many ? " ex__imgs--n" : ""}">` +
    e.images.map((src, i) => `<figure><img src="${src}" alt="Image of the question" loading="lazy">${many ? `<figcaption>Image ${"ABCD"[i]}</figcaption>` : ""}</figure>`).join("") + `</div><div>` +
    `<div class="ex__block"><span class="tag tag--s">Sniff${e.sniffs.length > 1 ? "s" : ""}</span>` +
    e.sniffs.map((s, i) => `<p class="sniff"><img src="${s.strip}" alt="Sensor signal of the sniff"><span>Sniff ${i + 1}: ${esc(comp(s.composition))}</span></p>`).join("") + `</div>` +
    `<div class="ex__block"><span class="tag tag--q">Question</span><p class="ex__q">${esc(e.question)}</p>` +
    `<ul class="ex__opts">${e.options.map((o, i) => `<li class="${i === e.answer ? "is-key" : ""}"><b>${"ABCD"[i]}</b><span>${esc(o)}</span></li>`).join("")}</ul></div>` +
    `<span class="tag tag--a">Why</span><p class="ex__why">${esc(e.rationale)}</p></div></div>`;
}
document.addEventListener("click", (ev) => { const t = ev.target.closest("[data-task]"); if (t) show(t.dataset.task); });
show("HI");

// ---- results: accuracy by method (Tab. 2 of the paper), with the part of the test split as a switch ----
const RES = [
  ["Sensor numbers", [34.5, 33.7, 36.4], ""], ["SmellNet-LSTM", [72.2, 83.3, 49.2], ""], ["SmellNet-Transformer", [73.1, 86.1, 45.9], ""], ["Our encoder", [74.2, 87.3, 47.1], ""],
  null,
  ["Sniff-kNN memory", [75.8, 88.8, 49.0], "stream"], ["+ visual evidence", [83.3, 94.2, 60.7], "stream"], ["SniffTrace", [86.3, 91.3, 76.0], "ours"],
];
const CHANCE = [33.3, 32.2, 35.5], PART = { main: 0, seen: 1, unseen: 2 }, bars = document.getElementById("bars");
function draw(part) {
  const j = PART[part];
  bars.innerHTML = RES.map((r) => r === null ? `<div class="bars__sep"></div>` :
    `<div class="bar ${r[2] ? "bar--" + r[2] : ""}"><span class="bar__name">${r[0]}</span>` +
    `<span class="bar__track"><span class="bar__fill" style="width:0%" data-w="${r[1][j]}"></span><span class="bar__chance" style="left:${CHANCE[j]}%"></span></span>` +
    `<span class="bar__val">${r[1][j].toFixed(1)}</span></div>`).join("");
  requestAnimationFrame(() => bars.querySelectorAll(".bar__fill").forEach((f) => { f.style.width = f.dataset.w + "%"; }));
}
document.querySelectorAll(".seg__b").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".seg__b").forEach((x) => x.classList.toggle("is-on", x === b));
  draw(b.dataset.part);
}));
draw("main");

// ---- results: the radar by ability and the paper's tables (assets/results.js) ----
const R = window.SNIFFQA_RESULTS;
if (R) {
  const fmt = (v, signed) => v === null ? "" : (signed && v > 0 ? "+" : "") + v.toFixed(1).replace("-", "−");
  const cell = (v, m, signed) => `<td class="${m === "b" ? "is-b" : m === "u" ? "is-u" : ""}">${fmt(v, signed)}</td>`;

  // radar: five abilities, three methods; the axes run from 60 to 100
  (() => {
    const W = 580, H = 410, cx = W / 2, cy = 200, rad = 136, lo = 60, hi = 100;
    const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, r = rad * (v - lo) / (hi - lo); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const poly = (vals) => vals.map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(",")).join(" ");
    const S = [["Our encoder", "cas", "best per-question model"], ["+ visual evidence", "knn", "Sniff-kNN memory + visual evidence"], ["SniffTrace", "ours", "SniffTrace"]];
    let g = "";
    [70, 80, 90, 100].forEach((v) => { g += `<polygon class="rd__grid" points="${poly([v, v, v, v, v])}"/>`; });
    for (let i = 0; i < 5; i++) { const [x, y] = pt(i, hi); g += `<line class="rd__grid" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }
    [70, 80, 90].forEach((v) => { const [x, y] = pt(0, v); g += `<text class="rd__tick" x="${x + 5}" y="${y + 4}">${v}</text>`; });
    S.forEach(([k, c]) => { g += `<polygon class="rd__p rd__p--${c}" points="${poly(R.ability[k])}"/>`; });
    R.ability.SniffTrace.forEach((v, i) => { const [x, y] = pt(i, v); g += `<circle class="rd__dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`; });
    ABIL.forEach(([name, k], i) => {
      const [x, y] = pt(i, hi + 5), anchor = i === 0 ? "middle" : x > cx ? "start" : "end", dy = i === 0 ? -24 : i === 2 || i === 3 ? 18 : -2;
      const short = name.replace("-view reasoning", " view").replace(" decision", "");
      g += `<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}"><tspan class="rd__name" fill="${col(k, 1)}">${short}</tspan>` +
        `<tspan class="rd__val" x="${x.toFixed(1)}" dy="17"><tspan class="rd__v--ours">${R.ability.SniffTrace[i].toFixed(1)}</tspan> · <tspan class="rd__v--knn">${R.ability["+ visual evidence"][i].toFixed(1)}</tspan> · <tspan class="rd__v--cas">${R.ability["Our encoder"][i].toFixed(1)}</tspan></tspan></text>`;
    });
    document.getElementById("radar").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Accuracy by ability for SniffTrace, the Sniff-kNN memory with visual evidence, and the best per-question model">${g}</svg>` +
      `<p class="rd__key">` + S.slice().reverse().map(([k, c, label]) => `<span class="rd__k rd__k--${c}">${label}</span>`).join("") + `</p>`;
  })();

  // Tab. 2: every task, columns grouped by ability
  (() => {
    const names = Object.fromEntries(EX.map((e) => [e.id, e.task]));
    let head = `<tr><th rowspan="2" class="tbl__name">Setting</th><th rowspan="2">Main</th><th rowspan="2">Seen</th><th rowspan="2">Unseen</th>` +
      ABIL.map(([name, k, tasks]) => `<th colspan="${tasks.length}" class="tbl__ab" style="background:${col(k)};color:${col(k, 1)}">${name.replace("-view reasoning", " view").replace(" decision", "")}</th>`).join("") +
      `<th rowspan="2" title="Perception diagnostics">L0</th></tr><tr>` +
      ABIL.map(([, k, tasks]) => tasks.map((t, i) => `<th class="tbl__task${i === 0 ? " tbl__first" : ""}" style="color:${col(k, 1)}" title="${esc(names[t] || t)}">${t}</th>`).join("")).join("") + `</tr>`;
    const first = new Set([3, 5, 8, 13, 16, 19]);          // columns that open a block (after Main / Seen / Unseen, each ability, L0)
    let body = "", group = null;
    R.table.forEach((r) => {
      if (r.group !== group && r.group) body += `<tr class="tbl__group"><td colspan="21">${esc(r.group)}</td></tr>`;
      group = r.group;
      body += `<tr class="${r.name === "SniffTrace" ? "is-ours" : ""}${r.name === "Chance" ? " is-chance" : ""}"><td class="tbl__name${r.name.startsWith("+") ? " tbl__sub" : ""}">${esc(r.name)}</td>` +
        r.v.map((v, i) => cell(v, r.m[i]).replace('class="', `class="${first.has(i) ? "tbl__first " : ""}`)).join("") + `</tr>`;
    });
    document.getElementById("tbl-main").innerHTML = `<table class="tbl tbl--main"><thead>${head}</thead><tbody>${body}</tbody></table>`;
  })();

  // Tab. 3: ablation
  document.getElementById("tbl-ablation").innerHTML = `<table class="tbl"><thead>` +
    `<tr><th rowspan="2" class="tbl__name">Variant</th><th colspan="5">Answers</th><th colspan="2" class="tbl__first">Belief</th></tr>` +
    `<tr><th>Main</th><th>Seen</th><th>Unseen</th><th>Δ</th><th>Δ unseen</th><th class="tbl__first">All</th><th>Unseen</th></tr></thead><tbody>` +
    R.ablation.map((r, k) => `<tr class="${r.name === "SniffTrace" ? "is-ours" : ""}${k === 6 ? " tbl__rule" : ""}"><td class="tbl__name${r.sub ? " tbl__sub" : ""}">${esc(r.name)}</td>` +
      r.v.map((v, i) => cell(v, r.m[i], i === 3 || i === 4).replace('class="', `class="${i === 5 ? "tbl__first " : ""}${i === 3 || i === 4 ? "tbl__d " : ""}`)).join("") + `</tr>`).join("") + `</tbody></table>`;

  // Tab. 5: SniffQA-C
  document.getElementById("tbl-robust").innerHTML = `<table class="tbl"><thead>` +
    `<tr><th rowspan="2" class="tbl__name"></th><th rowspan="2">Clear</th><th colspan="3" class="tbl__first">Dark</th><th colspan="3" class="tbl__first">Haze</th><th rowspan="2" class="tbl__first">Clear</th><th colspan="3" class="tbl__first">Occlusion</th></tr>` +
    `<tr>` + [1, 2, 3, 1, 2, 3, 1, 2, 3].map((n, i) => `<th class="${i % 3 === 0 ? "tbl__first" : ""}">${n}</th>`).join("") + `</tr></thead><tbody>` +
    R.robust.map((r) => `<tr class="${r.name === "SniffTrace" ? "is-ours" : ""}"><td class="tbl__name${r.sub ? " tbl__sub" : ""}">${esc(r.name)}</td>` +
      r.v.map((v, i) => cell(v, "-").replace('class="', `class="${[1, 4, 7, 8].includes(i) ? "tbl__first " : ""}`)).join("") + `</tr>`).join("") + `</tbody></table>`;
}

// ---- figures that play as the page scrolls ----
// Each .scrolly block is taller than its pinned part by (seconds of its scenes) x PX_PER_S. The pinned part (position: sticky)
// fills the window under the navigation and holds the lines that introduce the figure (the data-head previous siblings,
// moved in here) and the figure, as wide as the text column: while it rests, nothing else is in view and the page stands still.
// and the share of the way scrolled is sent to anim/player.html, which shows its scenes at that share of their time. The
// animation plays while the frame rests: on its way up into the window (lead) it shows only its first LEAD_S seconds, so
// that it does not arrive empty, and everything after that plays with the frame held still.
const PX_PER_S = 34, LEAD_S = 1.0;
if (!matchMedia("(max-width: 760px), (prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("anim-on");
  const blocks = [...document.querySelectorAll(".scrolly")].map((el) => {
    const b = { el, pin: el.querySelector(".scrolly__pin"), fig: el.querySelector(".anim"), frame: el.querySelector("iframe"), fill: el.querySelector(".anim__prog i"),
                btn: el.querySelector(".anim__play"), dur: +el.dataset.sec, p: -1, top: 58, lead: 0, ready: false, head: document.createElement("div") };
    b.head.className = "scrolly__head";
    const intro = [];
    for (let s = el.previousElementSibling; s && intro.length < +(el.dataset.head || 0); s = s.previousElementSibling) intro.unshift(s);
    intro.forEach((s) => b.head.appendChild(s));
    b.pin.prepend(b.head);
    b.frame.src = b.frame.dataset.src;
    return b;
  });
  const held = (b) => b.el.offsetHeight - b.pin.offsetHeight;        // the way scrolled with the frame held still
  const pl = (b) => Math.min(0.2, LEAD_S / b.dur);                   // share of the animation shown while the frame rises
  // d = how far the block's top is above the resting line of the frame (negative while the frame still rises)
  const shareAt = (b, d) => d <= 0 ? pl(b) * Math.max(0, 1 + d / b.lead) : pl(b) + (1 - pl(b)) * Math.min(1, d / held(b));
  const wayAt = (b, p) => p <= pl(b) ? (p / pl(b) - 1) * b.lead : (p - pl(b)) / (1 - pl(b)) * held(b);
  const nav = document.querySelector(".nav");
  const layout = () => blocks.forEach((b) => {
    const h = innerHeight - nav.offsetHeight;                          // the pinned part fills the window under the navigation
    b.top = nav.offsetHeight;
    b.lead = Math.round(0.4 * innerHeight);
    b.pin.style.top = b.top + "px";
    b.pin.style.height = h + "px";
    for (let i = 0; i < 2; i++) {                                      // the figure as wide as the text column, narrower if the window is low (twice: the caption may rewrap)
      const rest = b.fig.offsetHeight - b.frame.offsetHeight, room = h - 32 - b.head.offsetHeight - rest;
      b.fig.style.width = Math.round(Math.max(480, Math.min(b.el.offsetWidth, room * 1728 / 800))) + "px";
    }
    b.el.style.height = Math.round(h + b.dur * PX_PER_S) + "px";
  });
  const update = () => blocks.forEach((b) => {
    const p = shareAt(b, b.top - b.el.getBoundingClientRect().top);
    if (!b.ready || Math.abs(p - b.p) < 4e-4) return;
    b.p = p;
    b.fill.style.width = (100 * p).toFixed(1) + "%";
    b.frame.contentWindow.postMessage({ type: "sniffqa-anim", p }, "*");
  });
  let tick = false, playing = null;
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; update(); }); } }, { passive: true });
  addEventListener("resize", () => { layout(); update(); });
  addEventListener("message", (e) => {
    const b = blocks.find((x) => x.frame.contentWindow === e.source);
    if (!b || !e.data || e.data.type !== "sniffqa-anim-ready") return;
    b.ready = true; b.dur = e.data.dur; b.p = -1;
    layout(); update();
  });
  // Play: the frame is brought to rest (a short eased scroll), then the page scrolls through the block at the speed of the
  // video, which the reader sees as the animation playing in a frame that stands still; any input of the reader stops it
  const stop = () => { if (playing) { playing.btn.textContent = "▶ Play"; playing = null; } };
  ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stop, { passive: true }));
  blocks.forEach((b) => b.btn.addEventListener("click", () => {
    if (playing === b) return stop();
    stop();
    const p0 = Math.max(pl(b), b.p > 0.97 ? 0 : b.p), rest = scrollY + b.el.getBoundingClientRect().top - b.top;      // rest = scroll position at which the frame comes to rest
    const ys = scrollY, y0 = rest + wayAt(b, p0), T0 = Math.abs(y0 - ys) < 4 ? 0 : 450, t0 = performance.now(), T = b.dur * (1 - p0) * 1000;
    playing = b; b.btn.textContent = "❚❚ Pause";
    const step = (now) => {
      if (playing !== b) return;
      const dt = now - t0;
      if (dt < T0) { const e = dt / T0; scrollTo({ top: ys + (y0 - ys) * e * e * (3 - 2 * e), behavior: "instant" }); return requestAnimationFrame(step); }
      const q = Math.min(1, (dt - T0) / T);
      scrollTo({ top: rest + wayAt(b, p0 + (1 - p0) * q), behavior: "instant" });
      if (q < 1) requestAnimationFrame(step); else stop();
    };
    requestAnimationFrame(step);
  }));
  layout();
}

// ---- citation ----
document.getElementById("bib-copy").addEventListener("click", (ev) => {
  navigator.clipboard.writeText(document.getElementById("bib").textContent).then(() => { ev.target.textContent = "Copied"; setTimeout(() => { ev.target.textContent = "Copy"; }, 1400); });
});
