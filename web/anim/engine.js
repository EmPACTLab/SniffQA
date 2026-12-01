let TL = null, CH = [], T0 = 0, T1 = 0;
const VERT = /vertical/.test(location.search);
if (VERT) {                                       // the frame of the vertical cut around the stage
  document.body.classList.add("vert");
  const st = document.getElementById("stage"), fr = document.createElement("div");
  fr.id = "frame"; st.parentNode.insertBefore(fr, st); fr.appendChild(st);
  fr.insertAdjacentHTML("beforeend", `<div id="vtop"><div class="vlogo"></div><div class="vtitle">Smelling and Reasoning about Hidden Sources<br>in Odor Mixtures</div></div>` +
    `<div id="vcap"><span class="capt"></span></div><div id="vfoot"><div id="vlogos"><img src="brand/ntu.png"><img src="brand/empact.png"></div><div class="vurl">empactlab.github.io/SniffQA</div></div>`);
}
const FO = 0.28, FI = 0.32, LAP = 0;            // a scene fades out over its last FO seconds, then the next one fades in (no overlap: two titles never share the header)
window.MISS = [];                                 // data-word keys that no spoken word matches (checked by tools/render.py)
function wordTime(s, cue, key) {
  const [w, nth] = key.toLowerCase().split("#"), ws = (s.words && s.words[cue]) || [];
  let k = 0;
  for (const x of ws) if (x[0].toLowerCase().replace(/[^a-z0-9.]/g, "").startsWith(w) && ++k === (+nth || 1)) return x[1];
  MISS.push(s.id + " cue " + cue + ": " + key);
  return 0;
}
const clamp = (x) => Math.max(0, Math.min(1, x)), ease = (p) => 1 - Math.pow(1 - p, 3);
function init(script, timeline) {
  window.buildScenes(script, timeline); TL = timeline;
  const stage = document.getElementById("stage"), by = {};
  TL.scenes.forEach((s) => { by[s.id] = s; });
  TL.scenes.forEach((s) => {                     // entries on a spoken word: the word's time becomes the element's delay
    document.getElementById("s-" + s.id).querySelectorAll("[data-word]").forEach((e) => {
      e.dataset.delay = (wordTime(s, +e.dataset.cue, e.dataset.word) + (+e.dataset.delay || 0)).toFixed(3);
    });
  });
  script.forEach((sc) => {                       // chapters: runs of scenes with the same name
    if (!sc.chapter) return;
    const s = by[sc.id], last = CH[CH.length - 1];
    if (last && last.name === sc.chapter) last.end = s.end; else CH.push({ name: sc.chapter, start: s.start, end: s.end });
  });
  T0 = CH[0].start; T1 = CH[CH.length - 1].end;
  const gap = 12, W = 1680 - gap * (CH.length - 1);
  let x = 0, h = "";
  CH.forEach((c, i) => { c.w = W * (c.end - c.start) / (T1 - T0); h += `<div class="seg" id="ch${i}" style="left:${x.toFixed(1)}px;width:${c.w.toFixed(1)}px"><div class="trk"><div class="fill"></div></div><div class="nm">${c.name}</div></div>`; x += c.w + gap; });
  stage.insertAdjacentHTML("beforeend", `<div id="brand"></div><div id="chap">${h}</div>`);
  return document.querySelectorAll(".scene").length;
}
function setTime(t) {
  const sig = [];
  TL.scenes.forEach((s, k) => {
    const el = document.getElementById("s-" + s.id), last = k === TL.scenes.length - 1;
    let a = (k ? clamp((t - (s.start - LAP)) / FI) : clamp(t / 0.5)) * (last ? 1 : 1 - clamp((t - (s.end - FO)) / FO));
    if (t < s.start - (k ? LAP : 0) || t >= s.end) a = 0;
    el.style.opacity = a.toFixed(3);
    el.style.visibility = a > 0 ? "visible" : "hidden";
    if (a <= 0) return;
    sig.push(s.id, a.toFixed(3));
    el.querySelectorAll("[data-cue]").forEach((e) => {
      const d = e.dataset, t0 = s.cues[+d.cue] + (+d.delay || 0), dur = +d.dur || 0.6, p = ease(clamp((t - t0) / dur));
      let o = p;
      if (d.out !== undefined) o *= 1 - clamp((t - ((+d.out < s.cues.length ? s.cues[+d.out] : s.end - 0.1) - 0.3)) / 0.3);
      const an = d.anim || "up";
      if (an === "up") { e.style.opacity = o.toFixed(3); e.style.transform = "translateY(" + ((1 - p) * 26).toFixed(1) + "px)"; }
      else if (an === "fade") e.style.opacity = o.toFixed(3);
      else if (an === "dim") e.style.opacity = (1 - 0.72 * o).toFixed(3);                                 // fade to a faint state
      else if (an === "grow") { e.style.opacity = t >= t0 ? 1 : 0; e.style.width = (p * +d.w).toFixed(1) + "px"; }
      else if (an === "growv") { e.style.opacity = t >= t0 ? 1 : 0; e.style.height = (p * +d.h).toFixed(1) + "px"; e.style.top = (+d.base - p * +d.h).toFixed(1) + "px"; }
      else if (an === "num") { e.style.opacity = o.toFixed(3); const v = +d.v; e.textContent = (d.dec ? v.toFixed(+d.dec) : Math.round(v).toLocaleString("en-US")) + (d.suf || ""); }
      else if (an === "cover") e.style.opacity = (1 - p).toFixed(3);
      else if (an === "draw") { e.style.opacity = t >= t0 ? 1 : 0; e.style.strokeDashoffset = (1 - p).toFixed(4); }   // paths with pathLength = 1
      else if (an === "pop") { e.style.opacity = o.toFixed(3); e.style.transform = "scale(" + (0.7 + 0.3 * p).toFixed(3) + ")"; }
      else if (an === "move") { const q = clamp((t - t0) / dur), m = q * q * (3 - 2 * q);                 // always shown; slides by (data-x, data-y)
        e.style.transform = "translate(" + (m * (+d.x || 0)).toFixed(1) + "px," + (m * (+d.y || 0)).toFixed(1) + "px)"; }
      sig.push(o.toFixed(3) + p.toFixed(3));
    });
  });
  const v = clamp((t - T0) / 0.5) * (1 - clamp((t - (T1 - 0.4)) / 0.4)), q = Math.round(t * 6) / 6;
  document.getElementById("brand").style.opacity = v.toFixed(3);
  document.getElementById("chap").style.opacity = v.toFixed(3);
  CH.forEach((c, i) => {
    const el = document.getElementById("ch" + i), f = clamp((q - c.start) / (c.end - c.start));
    el.className = "seg" + (q >= c.end ? " done" : q >= c.start ? " on" : "");
    el.querySelector(".fill").style.width = (f * c.w).toFixed(1) + "px";
  });
  if (v > 0) sig.push("bar", v.toFixed(3), q.toFixed(2));
  if (VERT) {                                     // the subtitle on show, in large type under the stage
    let best = 0, html = "";
    TL.scenes.forEach((s) => {
      const el = document.getElementById("s-" + s.id), a = +el.style.opacity;
      if (a > 0) el.querySelectorAll(".cap").forEach((c) => {
        const sp = c.querySelector(".capt"), o = a * (+c.style.opacity) * (sp.style.opacity === "" ? 1 : +sp.style.opacity);
        if (o > best) { best = o; html = sp.innerHTML; }
      });
    });
    const vc = document.getElementById("vcap");
    vc.style.opacity = best.toFixed(3);
    if (best > 0) vc.firstChild.innerHTML = html;
    document.getElementById("vtop").style.opacity = v.toFixed(3);
    document.getElementById("vlogos").style.opacity = v.toFixed(3);       // the title and closing cards show the two logos themselves
  }
  return sig.join("|");
}

