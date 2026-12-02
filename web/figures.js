// Figures of the paper that the page draws itself, from assets/figs.js (project_page/build_assets.py): the teaser (Fig. 1),
// the construction pipeline (Fig. 4) and the gain of the stream per backbone and by stream length (Fig. 8). The teaser and
// the pipeline are HTML laid out in em: .nf__in takes a type size in proportion to its width (fit below), so that a figure
// keeps its layout at every width, as a picture would, with real text.
(() => {
  const G = window.SNIFFQA_FIGS;
  if (!G) return;
  const el = (id) => document.getElementById(id);
  const pct = (v) => (100 * v).toFixed(2) + "%";
  const arr = (cls = "") => `<span class="arr ${cls}" aria-hidden="true"></span>`;
  const chip = (k) => `<span class="mchip mchip--${k}">${k}</span>`;
  const mark = (ok) => `<span class="mk mk--${ok ? "ok" : "no"}" aria-hidden="true">${ok ? "✓" : "✕"}</span>`;
  const tag = (t) => `<span class="nbox__tag">${t}</span>`;

  // ---- Fig. 1 ----
  const T = G.teaser, tz = el("fig-teaser");
  if (tz) {
    const B = T.box, lb = B.lunch_box, mg = B.mango, ga = B.garlic;
    const rect = (b, cls) => `<span class="tzs__box ${cls}" style="left:${pct(b[0])};top:${pct(b[1])};width:${pct(b[2])};height:${pct(b[3])}"></span>`;
    const nsX = ga[0] + ga[2] + 0.025, nsY = Math.max(mg[1] + mg[3] + 0.035, ga[1] + ga[3] / 2 - 0.05);
    const Q = [
      ["Spatial Referring", ["see", "smell"], "Look only at the food item nearest the bottom edge … Can you smell it?", "Yes"],
      ["Hidden-Source Identification", ["smell", "see"], "Which smell in this sniff has no visible source here?", "Peach"],
      ["Concealed-Source Localization", ["smell", "see", "know"], "… Is the source of a smell in this sniff most likely inside the closed container?", "Yes, container 2"],
    ];
    const belief = (rows, ours) => `<div class="blf${ours ? " blf--ours" : ""}">` + rows.map(([s, p], i) =>
      `<div class="blf__r${ours && !i ? " is-top" : ""}"><span><i>${s}</i><b>${p.toFixed(2)}</b></span><span class="blf__bar"><i style="width:${pct(p)}"></i></span></div>`).join("") + `</div>`;
    const bars = G.bars.map(([name, v, kind]) => {
      const bar = (val, part) => { const ch = G.chance[part], near = val < ch + 4 && val > ch - 18;      // a value beside the chance tick goes after the tick
        return `<span class="tzc__bar tzc__bar--${part}"><i style="width:${val}%"></i><u style="left:${ch}%"></u><b style="left:${near ? ch + 1.5 : val}%">${val.toFixed(1)}</b></span>`; };
      return `<div class="tzc__row tzc__row--${kind}"><span class="tzc__name">${name.replace(" memory", "<br>memory").replace(" (", "<br>(")}</span>` +
        `<span class="tzc__plot">${bar(v.seen, "seen")}${bar(v.unseen, "unseen")}</span><span class="tzc__all">${v.main.toFixed(1)}</span></div>`;
    }).join("");
    tz.innerHTML = `<div class="nf__in tz" data-u="74">
      <div class="tz__row tz__a"><span class="tz__lab">(a)</span>
        <div class="nbox nbox--prior tz__old">${tag("Existing Datasets")}
          <img class="strip" src="${T.strip}" alt="Sensor signal of a sniff"><span class="tz__down" aria-hidden="true">↓</span>
          <p class="ask is-ok">${mark(true)}<span><b>What is it?</b><i>${T.truth}</i></span></p>
          <p class="ask">${mark(false)}<span>Where is it?</span></p><p class="ask">${mark(false)}<span>Is it hidden?</span></p><p class="ask">${mark(false)}<span>What to do?</span></p>
        </div>
        <div class="nbox nbox--ours tz__new">${tag("SniffQA (ours)")}
          <div class="tzs">
            <div class="tzs__pic" style="aspect-ratio:${T.aspect}"><img src="${T.scene}" alt="A lunch box, glasses, garlic, a mango and a banana on a train table">
              ${rect(lb, "tzs__box--hid")}${rect(mg, "")}${rect(ga, "")}
              <span class="tzs__lab tzs__lab--hid" style="left:${pct(lb[0])};bottom:${pct(1 - lb[1] + 0.012)}"><em>2</em>peach hidden inside</span>
              <span class="tzs__lab" style="left:${pct(nsX)};top:${pct(nsY)}">no smell</span>
              <svg class="tzs__ln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="${100 * (nsX + 0.1)}" y1="${100 * nsY}" x2="${100 * (nsX + 0.1)}" y2="${100 * (mg[1] + mg[3])}"/><line x1="${100 * nsX}" y1="${100 * (nsY + 0.045)}" x2="${100 * (ga[0] + ga[2])}" y2="${100 * (nsY + 0.045)}"/></svg>
              ${chip("image")}
            </div>
            <p class="tzs__sniff">${chip("sniff")}<img class="strip" src="${T.strip}" alt="Sensor signal of the sniff"></p>
          </div>
          ${arr("arr--ours arr--fix")}
          <div class="tzq">` + Q.map(([t, chips, q, a]) => `<div class="tzq__c"><p class="tzq__h"><b>${t}</b><span>${chips.map(chip).join("")}</span></p><p class="tzq__q">${q} <b class="ans">→&nbsp;${a.replace(" ", "&nbsp;")}</b></p></div>`).join("") + `</div>
          ${arr("arr--ours arr--fix")}
          <div class="tze"><p class="tze__h">Embodied Reasoning</p><img class="tze__box" src="${T.lunchbox}" alt="The lunch box"><p class="tze__open"><span aria-hidden="true">↓</span><i>open</i></p><img class="tze__peach" src="${T.peach}" alt="Peaches"><p class="ans">Open lunch box&nbsp;2</p></div>
        </div>
      </div>
      <div class="tz__row tz__bc">
        <div class="tz__b"><span class="tz__lab">(b)</span>
          <div class="nbox nbox--prior lane">${tag("Baseline: each sniff read alone")}
            <div class="lane__in"><img class="strip strip--one" src="${T.strip}" alt="The sniff">${arr()}<span class="mod">e-nose<br>encoder</span><span class="plus">+</span><img class="thumb" src="${T.thumb}" alt="The image"></div>
            ${arr("arr--fix")}${belief(T.alone, false)}${arr("arr--fix")}<span class="mod">VLM</span>${arr("arr--fix")}<span class="out out--no">${mark(false)}<b>None:<br>all in view</b></span>
          </div>
          <div class="nbox nbox--ours lane lane--ours">${tag("SniffTrace (ours): sniffs read with the test stream")}
            <div class="lane__in obf"><div class="obf__s">${T.group.map((g) => `<img class="strip" src="${g.strip}" alt="Another sniff of the stream">`).join("")}<img class="strip is-own" src="${T.strip}" alt="The sniff"><span>same<br>odorant set</span></div>
              ${arr()}<div class="obf__g"><p><b>Odor Belief Field (OBF)</b></p><div>${T.group.map((g) => `<img src="${g.img}" alt="Image of another question of the stream">`).join("")}</div><p>${T.pooled.map(([f, n]) => `${f}&nbsp;×${n}`).join(", ")}</p></div></div>
            ${arr("arr--ours arr--fix")}${belief(T.belief, true)}${arr("arr--ours arr--fix")}
            <span class="cor"><span class="cor__in"><img class="thumb" src="${T.thumb}" alt="The image"><i>image,<br>question</i></span><span class="cor__dn" aria-hidden="true">↓</span><span class="mod mod--ours">COR</span><i class="cor__note">no test labels,<br>no weight updates</i></span>
            ${arr("arr--ours arr--fix")}<span class="out out--ok">${mark(true)}<b>Peach</b></span>
          </div>
        </div>
        <div class="tz__c"><span class="tz__lab">(c)</span>
          <p class="tzc__key"><span><i class="sw sw--seen"></i>seen</span><span><i class="sw sw--unseen"></i>unseen</span><span><i class="sw sw--ch"></i>chance</span><b>all</b></p>
          <div class="tzc">${bars}<div class="tzc__row tzc__axis"><span></span><span class="tzc__plot"><em style="left:0">0</em><em style="left:50%">50</em><em style="left:100%">100</em></span><span></span></div></div>
        </div>
      </div></div>`;
  }

  // ---- Fig. 4 ----
  const pp = el("fig-pipeline"), P = G.pipe;
  if (pp) {
    const food = (o, hid) => `<img class="pp__food${hid ? " is-hid" : ""}" src="${P.icons[o]}" alt="${o}"${hid ? ` title="${o}: its source is hidden"` : ""}>`;
    const stage = (name, body, ours) => `<div class="pp__st${ours ? " pp__st--ours" : ""}"><p class="pp__h">${name}</p>${body}</div>`;
    pp.innerHTML = `<div class="nf__in pp" data-u="50">` +
      stage("Collect", `<img class="strip" src="${P.strip}" alt="Sensor signal of a sniff"><p class="pp__l">e-nose sniff</p><div class="pp__two"><figure><img src="${P.photo}" alt="A photograph of fruit"><figcaption>photo</figcaption></figure><figure><img src="${P.scene}" alt="A generated kitchen scene"><figcaption>scene</figcaption></figure></div>`) + arr("arr--navy arr--fix") +
      stage("Ground", `<img class="pp__big" src="${P.marked}" alt="A photograph with numbered marks on its items"><p class="pp__l">marked items</p>`) + arr("arr--navy arr--fix") +
      stage("Generate", `<p class="pp__air"><span class="schip">S1</span>${food("almond")}${food("coriander")}${food("peach")}</p><p class="pp__air"><span class="schip schip--2">S2</span>${food("coriander")}${food("cumin", true)}${food("peach")}</p><p class="pp__l">scene smells</p>` +
        `<p class="pp__chain"><span style="background:var(--abG);color:var(--abGd);border-color:var(--abGd)">EC</span>›<span style="background:var(--abB);color:var(--abBd);border-color:var(--abBd)">HI</span>›<span style="background:var(--abE);color:var(--abEd);border-color:var(--abEd)">AP</span></p><p class="pp__l">question chain</p>`, true) + arr("arr--navy arr--fix") +
      stage("Verify", `<div class="pp__ck"><span>gates</span><span>controls</span><span>reviews</span></div>`) + `</div>`;
  }

  // ---- the task ring of Fig. 3 and the method of Fig. 5, shown where the animated figures are not (narrow screens, reduced motion) ----
  const ring = el("fig-ring");
  if (ring) {
    const AB = [["G", [["EC", 1873], ["SR", 1693]]], ["C", [["SM", 1428], ["SN", 1307], ["OC", 1871]]], ["B", [["HD", 1872], ["HC", 1872], ["HI", 1872], ["HL", 1139], ["SA", 1871]]],
                ["K", [["AR", 608], ["GD", 1169], ["MK", 801]]], ["E", [["SS", 1770], ["NA", 1692], ["AP", 1873]]]];      // questions per task (all splits), as in the animated ring
    const total = AB.reduce((a, b) => a + b[1].reduce((x, t) => x + t[1], 0), 0), cx = 260, cy = 260, gT = 1, gA = 3.5, k = (360 - 11 * gT - 5 * gA) / total, rT = 196, wT = 70, rA = 136, wA = 24;
    const pt = (r, a) => [(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1), (cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)];
    const arc = (r, a0, a1) => `M${pt(r, a0).join(" ")} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(r, a1).join(" ")}`;
    let g = "", a = gA / 2;
    AB.forEach(([ab, tasks]) => {
      const a0 = a;
      tasks.forEach(([code, n], j) => {
        const a1 = a + n * k, m = pt(rT, (a + a1) / 2);
        g += `<path d="${arc(rT, a, a1)}" fill="none" stroke="var(--ab${ab})" stroke-width="${wT}"><title>${code}: ${n.toLocaleString("en-US")} questions</title></path>` +
          `<text x="${m[0]}" y="${m[1]}" text-anchor="middle" dominant-baseline="central" class="rg__t" fill="var(--ab${ab}d)">${code}</text>`;
        a = a1 + (j < tasks.length - 1 ? gT : 0);
      });
      g += `<path d="${arc(rA, a0, a)}" fill="none" stroke="var(--ab${ab}d)" stroke-width="${wA}"/>`;
      a += gA;
    });
    ring.innerHTML = `<svg viewBox="0 0 520 520">${g}<text x="${cx}" y="${cy - 8}" text-anchor="middle" class="rg__n">${total.toLocaleString("en-US")}</text>` +
      `<text x="${cx}" y="${cy + 22}" text-anchor="middle" class="rg__s">scored questions</text><text x="${cx}" y="${cy + 46}" text-anchor="middle" class="rg__s rg__s--2">30K with the perception diagnostics</text></svg>`;
  }
  const mt = el("fig-method");
  if (mt && tz) {      // the flow of Fig. 5 on the teaser's example: inputs, the three steps of the Odor Belief Field, the belief, the two steps of Cortical Olfactory Reasoning, the answer
    const st = (n, name, body) => `<div class="mt__st"><b><i>${n}</i>${name}</b>${body}</div>`;
    mt.innerHTML = `<div class="nf__in mt" data-u="100">
      <div class="mt__in"><div class="mt__box"><p class="mt__k">Test stream</p><p class="mt__s">unlabeled questions</p><div class="mt__strips">${T.group.map((g) => `<img class="strip" src="${g.strip}" alt="A sniff">`).join("")}<img class="strip is-own" src="${T.strip}" alt="The sniff of the question"></div></div>` +
        `<div class="mt__box"><p class="mt__k">Training batches</p><p class="mt__s">labeled sniffs</p></div></div>${arr("arr--ours arr--fix")}
      <div class="nbox nbox--ours mt__mod">${tag("(a) Odor Belief Field")}` +
        st(1, "Hierarchical sniff grouping", `<div class="mt__pics">${T.group.map((g) => `<img src="${g.img}" alt="Image of another question">`).join("")}</div><span>Sniffs that share an odorant set are grouped; a VLM lists the foods in their images: ${T.pooled.map(([f, n]) => `${f}&nbsp;×${n}`).join(", ")}.</span>`) + arr("arr--fix") +
        st(2, "Familiarity gate", `<p class="mt__gate"><em>known</em><u></u><em>new</em></p><span>Is the sniff from a known food batch or a new one?</span>`) + arr("arr--fix") +
        st(3, "Associative context", `<span>The belief is refined from neighboring sniffs, in sensor space and in belief space.</span>`) + `</div>${arr("arr--ours arr--fix")}
      <div class="mt__blf"><p class="mt__k">Belief about the sniff</p>${document.querySelector(".blf--ours").outerHTML}</div>${arr("arr--ours arr--fix")}
      <div class="nbox nbox--ours mt__mod mt__mod--cor">${tag("(b) Cortical Olfactory Reasoning")}` +
        st(1, "Belief verbalization", `<span>The belief is written as text, with its uncertainty.</span>`) + arr("arr--fix") +
        st(2, "Belief-conditioned reading", `<p class="mt__side"><img class="thumb" src="${T.thumb}" alt="The image"><em>image,<br>question</em></p><span>A VLM with LoRA reads it with the image and the question.</span>`) + `</div>${arr("arr--ours arr--fix")}
      <span class="out out--ok mt__out">${mark(true)}<b>Peach</b></span></div>`;
  }

  // A drawn figure is always shown whole. It is laid out at the width of its place, or, where the place is so narrow that its
  // type would fall under 10.5 px, at the width that gives that size, and is then scaled down as one piece (data-u = its width
  // in em): on a phone it keeps its layout as a picture would.
  const fit = () => document.querySelectorAll(".nf__in").forEach((n) => {
    const box = n.parentElement, cw = box.clientWidth;
    if (!cw) return;
    const B = box.closest(".zoom") ? cw : Math.max(cw, Math.round(10.5 * +n.dataset.u)), sc = cw / B;
    n.style.width = B + "px"; n.style.fontSize = (B / +n.dataset.u).toFixed(2) + "px";
    n.style.transform = sc < 1 ? `scale(${sc.toFixed(4)})` : "";
    box.style.height = sc < 1 ? Math.ceil(n.offsetHeight * sc) + "px" : "";
  });
  // A figure shown clearly smaller than it was drawn for (data-zoom = that width in px) opens at that width on a tap, in a
  // layer that scrolls sideways.
  const marks = () => document.querySelectorAll("[data-zoom]").forEach((f) => {
    const on = f.clientWidth > 0 && f.clientWidth < 0.82 * +f.dataset.zoom, fr = f.closest(".frame");
    f.classList.toggle("is-zoomable", on);
    if (fr) fr.classList.toggle("has-zoom", on);      // the frame carries the hint, clear of the figure
  });
  const refit = () => { fit(); marks(); };
  if (window.ResizeObserver) new ResizeObserver(refit).observe(document.body);
  addEventListener("resize", refit);
  refit();
  let layer = null;
  const close = () => { if (layer) { layer.remove(); layer = null; } };
  document.addEventListener("click", (ev) => {
    if (layer) { if (!ev.target.closest(".zoom__fig") || ev.target.closest(".zoom__x")) close(); return; }
    const f = ev.target.closest(".is-zoomable");
    if (!f) return;
    const c = f.cloneNode(true);
    c.removeAttribute("id"); c.removeAttribute("data-zoom"); c.classList.remove("is-zoomable"); c.style.height = "";
    layer = document.createElement("div");
    layer.className = "zoom"; layer.setAttribute("role", "dialog"); layer.setAttribute("aria-label", "Enlarged figure");
    layer.innerHTML = `<p class="zoom__bar"><span>Swipe sideways to see the whole figure</span><button type="button" class="zoom__x" aria-label="Close">✕ Close</button></p><div class="zoom__pan"><div class="zoom__fig" style="width:${+f.dataset.zoom}px"></div></div>`;
    layer.querySelector(".zoom__fig").appendChild(c);
    document.body.appendChild(layer);
    fit();
  });
  addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); });

  // ---- Fig. 8: (a) dumbbells per backbone, (b) accuracy by the number of questions in the stream ----
  const gen = el("fig-general");
  if (gen) {
    const W = 560, H = 330, f = (x) => x.toFixed(1);
    // (a)
    const ax0 = 122, ax1 = 306, lo = 55, hi = 90, X = (v) => ax0 + (v - lo) / (hi - lo) * (ax1 - ax0), y0 = 68, rh = 44, yb = y0 + (G.backbones.length - 1) * rh + 26;
    let s = `<text class="g__t" x="${ax1 / 2 + 14}" y="20" text-anchor="middle">Gain of the stream per backbone</text>`;
    [60, 70, 80, 90].forEach((v) => { s += `<line class="g__grid" x1="${f(X(v))}" y1="${y0 - 22}" x2="${f(X(v))}" y2="${yb}"/><text class="g__tick" x="${f(X(v))}" y="${yb + 17}" text-anchor="middle">${v}</text>`; });
    s += `<line class="g__axis" x1="${ax0}" y1="${yb}" x2="${ax1}" y2="${yb}"/>`;
    G.backbones.forEach(([nm, a, b], i) => {
      const y = y0 + i * rh;
      s += `<text class="g__name" x="${ax0 - 14}" y="${y + 4.5}" text-anchor="end">${nm}</text><line class="g__bar" x1="${f(X(a))}" y1="${y}" x2="${f(X(b))}" y2="${y}"/>` +
        `<circle class="g__dot g__dot--o" cx="${f(X(a))}" cy="${y}" r="6.5"><title>${nm}, w/o stream: ${a.toFixed(1)}</title></circle><circle class="g__dot" cx="${f(X(b))}" cy="${y}" r="6.5"><title>${nm}, SniffTrace: ${b.toFixed(1)}</title></circle>` +
        `<text class="g__gain" x="${f((X(a) + X(b)) / 2)}" y="${y - 11}" text-anchor="middle">+${(b - a).toFixed(1)}</text>`;
    });
    const ky = yb + 46;
    s += `<circle class="g__dot g__dot--o" cx="12" cy="${ky - 4.5}" r="6"/><text class="g__key" x="24" y="${ky}">w/o stream</text><circle class="g__dot" cx="112" cy="${ky - 4.5}" r="6"/><text class="g__key" x="124" y="${ky}">SniffTrace</text>` +
      `<text class="g__unit" x="${ax1}" y="${ky}" text-anchor="end">accuracy (%)</text>`;
    // (b)
    const bx0 = 372, bx1 = 552, vlo = 60, vhi = 90, yt = 44, Y = (v) => yb - (v - vlo) / (vhi - vlo) * (yb - yt), S = G.stream;
    const xs = S.pts.map((_, i) => bx0 + 26 + i * (bx1 - bx0 - 52) / (S.pts.length - 1));
    s += `<text class="g__t" x="${(bx0 + bx1) / 2 - 8}" y="20" text-anchor="middle">Stream length</text>`;
    [60, 70, 80, 90].forEach((v) => { s += `<line class="g__grid" x1="${bx0}" y1="${f(Y(v))}" x2="${bx1}" y2="${f(Y(v))}"/><text class="g__tick" x="${bx0 - 8}" y="${f(Y(v) + 4)}" text-anchor="end">${v}</text>`; });
    s += `<line class="g__axis" x1="${bx0}" y1="${yb}" x2="${bx1}" y2="${yb}"/><line class="g__base" x1="${bx0}" y1="${f(Y(S.base))}" x2="${bx1}" y2="${f(Y(S.base))}"/><text class="g__unit" x="${bx1 - 2}" y="${f(Y(S.base) + 16)}" text-anchor="end">w/o stream</text>`;
    s += `<polyline class="g__line" points="${S.pts.map((p, i) => f(xs[i]) + "," + f(Y(p[1]))).join(" ")}"/>`;
    S.pts.forEach(([lab, v, l, h], i) => {
      s += `<line class="g__err" x1="${f(xs[i])}" y1="${f(Y(Math.max(l, vlo)))}" x2="${f(xs[i])}" y2="${f(Y(Math.min(h, vhi)))}"/><circle class="g__dot" cx="${f(xs[i])}" cy="${f(Y(v))}" r="6.5"><title>${lab} questions: ${v.toFixed(1)}</title></circle>` +
        (v < S.base + 3 ? `<text class="g__val" x="${f(xs[i] + 9)}" y="${f(Y(v) + 19)}">${v.toFixed(1)}</text>` : `<text class="g__val" x="${f(xs[i] - 10)}" y="${f(Y(v) - 10)}" text-anchor="end">${v.toFixed(1)}</text>`) + `<text class="g__tick" x="${f(xs[i])}" y="${yb + 17}" text-anchor="middle">${lab}</text>`;
    });
    s += `<text class="g__unit" x="${(bx0 + bx1) / 2}" y="${ky}" text-anchor="middle">questions in the stream</text>`;
    gen.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Accuracy without and with the stream for five backbones, and accuracy by the number of questions in the stream">${s}</svg>`;
  }
})();
