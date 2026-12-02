(function () {
  const A = "assets/img/", F = "assets/fig/", D = window.VDATA;
  const C = { ink: "#1F2430", mute: "#5B6472", navy: "#1F3A68", ours: "#1F5AA6", oursL: "#B9CDEB", ours2: "#5E8ED3", prior: "#C0392B", priorL: "#F0B6AE",
              vis: "#17867F", sme: "#B5294E", ok: "#1E7D45", bad: "#B42318", grid: "#DCE6F2", smem: "#2A8A8A", amber: "#C98420", violet: "#6D4BA3" };
  const at = (c, o = {}) => `data-cue="${c}"` + (o.w ? ` data-word="${o.w}"` : "") + (o.d ? ` data-delay="${o.d}"` : "") + (o.a ? ` data-anim="${o.a}"` : "") +
    (o.out !== undefined ? ` data-out="${o.out}"` : "") + (o.dur ? ` data-dur="${o.dur}"` : "");
  const box = (x, y, w, h) => `left:${x}px;top:${y}px;` + (w ? `width:${w}px;` : "") + (h ? `height:${h}px;` : "");
  const img = (src, x, y, w, h, c, o = {}) => `<div class="img" ${at(c, o)} style="${box(x, y, w, h)}background-image:url('${src}');${o.style || ""}"></div>`;
  const txt = (html, x, y, w, c, o = {}) => `<div class="abs ${o.cls || "p"}" ${at(c, o)} style="${box(x, y, w)}${o.style || ""}">${html}</div>`;
  const card = (html, x, y, w, h, c, o = {}) => `<div class="card" ${at(c, o)} style="${box(x, y, w, h)}padding:${o.pad === undefined ? 26 : o.pad}px;${o.style || ""}">${html}</div>`;
  const chip = (t, k, st) => `<span class="chip ${k}"${st ? ` style="${st}"` : ""}>${t}</span>`;
  const tick = `<span style="color:${C.ok};font-weight:800">&#10003;</span>`, cross = `<span style="color:${C.bad};font-weight:800">&#10007;</span>`;
  const fmt = (n) => n.toLocaleString("en-US");
  const ghost = () => "";      // (V2 outlined the parts that enter later; V3 lets them enter on their word instead)
  const strip = (f, h, w) => `height:${h}px;` + (w ? `width:${w}px;` : "") + `border-radius:10px;background:url('${A}${f}.png') center/100% 100% no-repeat`;
  const wipe = (src, x, y, w, h, c, o = {}) => `<div class="abs" ${at(c, { w: o.w, a: "grow", d: o.d || 0, dur: o.dur || 1.4 })} data-w="${w}" style="left:${x}px;top:${y}px;height:${h}px;overflow:hidden;border-radius:${o.r || 16}px;">` +
    `<div style="width:${w}px;height:${h}px;background:url('${src}') center/cover"></div></div>`;
  const svgFull = (inner) => `<svg class="abs" style="left:0;top:0" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`;
  const arrow = (x1, y1, x2, y2, col, cue, o = {}) => {
    const a = Math.atan2(y2 - y1, x2 - x1), s = o.s || 16, bx = x2 - s * Math.cos(a), by = y2 - s * Math.sin(a), nx = -Math.sin(a) * s * 0.55, ny = Math.cos(a) * s * 0.55;
    const wd = typeof o.w === "string" ? o.w : undefined, sw = o.ww || (typeof o.w === "number" ? o.w : 4);      // o.w: a line width (number) or the word to enter on
    return `<path d="M${x1} ${y1} L${bx.toFixed(1)} ${by.toFixed(1)}" pathLength="1" stroke="${col}" stroke-width="${sw}" fill="none" stroke-dasharray="1" ${at(cue, { w: wd, a: "draw", d: o.d || 0, dur: o.dur || 0.6 })}/>` +
      `<polygon points="${x2},${y2} ${(bx + nx).toFixed(1)},${(by + ny).toFixed(1)} ${(bx - nx).toFixed(1)},${(by - ny).toFixed(1)}" fill="${col}" ${at(cue, { w: wd, a: "fade", d: (o.d || 0) + 0.35, dur: 0.3 })}/>`;
  };

  function bars(x, y, rows, o = {}) {
    const lw = o.lw || 380, tw = o.tw || 900, rh = o.rh || 64, bh = o.bh || 36, max = o.max || 100, fs = o.fs || 27;
    let h = "";
    rows.forEach((r, i) => {
      const [label, val, col, cue, dl = 0, ro = {}] = r, yy = y + i * rh, w = tw * val / max, cl = ro.color ? `color:${ro.color};` : "", W = ro.w;
      h += `<div class="abs barlab ${ro.bold ? "b" : ""}" ${at(cue, { w: W, d: dl, a: "fade" })} style="${box(x, yy, lw - 22, bh)}line-height:${bh}px;font-size:${fs}px;${cl}">${label}</div>`;
      h += `<div class="abs" ${at(cue, { w: W, d: dl, a: "fade" })} style="${box(x + lw, yy, tw, bh)}background:rgba(31,58,104,.06);border-radius:8px;"></div>`;
      h += `<div class="abs" ${at(cue, { w: W, d: dl + 0.15, a: "grow", dur: 0.9 })} data-w="${w.toFixed(1)}" style="left:${x + lw}px;top:${yy}px;height:${bh}px;background:${col};border-radius:8px;"></div>`;
      h += `<div class="abs barval ${ro.bold ? "b" : ""}" ${at(cue, { w: W, d: dl + 0.6, a: "fade" })} style="left:${(x + lw + w + 14).toFixed(0)}px;top:${yy}px;line-height:${bh}px;font-size:${fs}px;${cl}">${val.toFixed(1)}` +
        (ro.tag ? `<span class="tag" style="background:${ro.tagc || C.ours}">${ro.tag}</span>` : "") + (ro.note ? `<span class="small" style="margin-left:14px;font-size:24px">${ro.note}</span>` : "") + `</div>`;
    });
    return h;
  }
  const vline = (x, y, h, c, label, cue, o = {}) => `<div class="abs" ${at(cue, { w: o.w, a: "fade", d: o.d || 0 })} style="${box(x, y, 0, h)}border-left:2.5px dashed ${c};"></div>` +
    `<div class="abs small" ${at(cue, { w: o.w, a: "fade", d: o.d || 0 })} style="${box(x - 150, y + h + 4, 300)}text-align:center;color:${c};font-size:24px">${label}</div>`;
  const AUTH = [["Like Liu", ""], ["Shriram Damodaran", ""], ["Soumyaratna Debnath", ""], ["Jiayi Sun", ""], ["Lin Wang", "*"]];      // one affiliation; the asterisk marks the corresponding author
  const AFF = ["EmPACT Lab, Nanyang Technological University, Singapore", `<span style="font-size:.85em"><sup style="font-size:.8em;color:${C.ours};margin-right:2px">*</sup>Corresponding author</span>`];
  const logos = (x, y, h, c, o = {}) => `<div class="abs" ${at(c, o)} style="${box(x, y, 0, h)}white-space:nowrap">` +
    `<img src="brand/ntu.png" style="height:${h}px;vertical-align:top"><img src="brand/empact.png" style="height:${h}px;vertical-align:top;margin-left:${Math.round(h * 0.42)}px"></div>`;
  const rule = (y, c, o = {}) => `<div class="abs" ${at(c, { a: "fade", ...o })} style="${box(680, y, 560, 0)}border-top:2px solid ${C.grid};"></div>`;

  const AB = [["Grounding", "#D3E6E2", "#1F6F68", [["EC", "Emission Check", 1873], ["SR", "Spatial Referring", 1693]]],
              ["Comparison", "#E3DBEE", "#6B4A93", [["SM", "Scene Matching", 1428], ["SN", "Sniff Matching", 1307], ["OC", "Odor Change", 1871]]],
              ["Beyond view", "#D6DEEB", "#34527F", [["HD", "Hidden-Source Detection", 1872], ["HC", "Hidden-Source Counting", 1872], ["HI", "Hidden-Source Identification", 1872],
                                                   ["HL", "Concealed-Source Localization", 1139], ["SA", "Source Attribution", 1871]]],
              ["Knowledge", "#F0E4D0", "#8C5E1A", [["AR", "Attribute Referring", 608], ["GD", "Goal-Directed Judgment", 1169], ["MK", "Multi-Hop Knowledge", 801]]],
              ["Embodied decision", "#DCE5D2", "#4B6F2A", [["SS", "Source Search", 1770], ["NA", "Next Action", 1692], ["AP", "Action Outcome", 1873]]]];

  const S = {};

  S.title = () =>
    logos(120, 56, 92, 0, { a: "fade", d: 0.2, dur: 0.9 }) +
    `<div class="abs" ${at(0, { a: "up", dur: 0.9 })} style="${box(610, 214, 700, 180)}background:url('${F}logo.png') center/contain no-repeat;"></div>` +
    txt("Smelling and Reasoning about Hidden Sources<br>in Odor Mixtures", 260, 432, 1400, 0, { d: 0.5, style: "text-align:center;font-size:46px;font-weight:600;line-height:1.3;" }) +
    rule(604, 0, { d: 1.0 }) +
    txt(AUTH.map((p) => p[0] + (p[1] ? `<sup style="font-size:.7em;color:${C.ours};margin-left:2px">${p[1]}</sup>` : "")).join(`<span style="display:inline-block;width:34px"></span>`), 160, 640, 1600, 0,
      { d: 1.2, style: "text-align:center;font-size:32px;font-weight:600;white-space:nowrap;" }) +
    txt(AFF.join("<br>"), 160, 712, 1600, 0,
      { d: 1.5, cls: "small", style: "text-align:center;font-size:28px;line-height:1.6;white-space:nowrap;" });

  const chapterCard = (num, name, line, cols) => {
    const col = (head, colr, items, x, w, cue) => `<div class="abs lab" ${at(cue, { w: items[0][1], a: "fade" })} style="${box(x, 476, w)}color:${colr};font-size:24px">${head}</div>` +
      items.map((it, i) => `<div class="abs row" ${at(cue, { w: it[1] })} style="${box(x, 528 + i * 104, w)}align-items:flex-start"><span style="flex:none;width:14px;height:14px;border-radius:50%;background:${colr};margin:14px 18px 0 0"></span>` +
        `<span style="font-size:32px;line-height:1.3;font-weight:560">${it[0]}</span></div>`).join("");
    return `<div class="abs" ${at(0, { a: "up", dur: 0.7 })} style="${box(120, 206, 300)}font-size:180px;font-weight:800;line-height:1;color:${C.oursL};letter-spacing:-.03em">${num}</div>` +
      txt(name, 396, 222, 1300, 0, { d: 0.15, style: `font-size:78px;font-weight:760;letter-spacing:-.015em;color:${C.navy};line-height:1.05` }) +
      txt(line, 400, 322, 1380, 0, { d: 0.3, cls: "small", style: `font-size:32px;color:${C.mute}` }) +
      `<div class="abs" ${at(0, { a: "fade", d: 0.4 })} style="${box(120, 436, 1680, 0)}border-top:2px solid ${C.grid};"></div>` +
      cols.map((k, j) => col(k[0], j ? C.ours : C.navy, k[1], j ? 960 : 120, j ? 840 : 780, k[2])).join("");
  };
  S.t_why = () => chapterCard("01", "Motivation", "Why a machine should reason with smell", [
    ["What sight misses", [["sources that are sealed, covered, or out of view", "misses"]], 0],
    ["What machines can now do", [["record odors with an electronic nose", "electronic"]], 0]]);
  S.t_data = () => chapterCard("02", "Dataset", "SniffQA: questions that need both smell and sight", [
    ["Two requirements", [["we must know which source is hidden", "know"], ["neither sense alone may give the answer away", "neither"]], 0],
    ["Our design", [["each scene smell is fixed first, from real e-nose recordings", "fixes"], ["questions are written by 16 task programs and balanced", "programs"],
                    ["held-out mixtures, a corruption set, and human review", "held"]], 1]]);
  S.t_insight = () => chapterCard("03", "Insight", "The perception bottleneck, and our key observation", [
    ["Two questions", [["why does single-sniff perception fail?", "why"]], 0],
    ["&nbsp;", [["what in the unlabeled test stream can help?", "what"]], 0]]);
  S.t_method = () => chapterCard("04", "Method", "SniffTrace, bio-inspired: perceive with the stream, then reason", [
    ["The difficulty", [["test sniffs come without labels", "labels"], ["food batches never seen in training", "batches"]], 0],
    ["Two modules", [["<b>Odor Belief Field</b>: pools the unlabeled sniffs and names each group from its images", "odor"],
                     ["<b>Cortical Olfactory Reasoning</b>: answers from the belief, its uncertainty, and the image", "cortical"]], 1]]);
  S.t_results = () => chapterCard("05", "Results", "On the SniffQA test split, with five backbones", [
    ["We compare with", [["models that read each question alone", "alone"], ["baselines that read the stream", "baselines"]], 0],
    ["We look at", [["accuracy by task and ability", "abilities"], ["ablations, backbones, and stream length", "ablations"], ["corrupted images: SniffQA-C", "corrupted"]], 0]]);

  S.why = () => {
    const X = 840, IY = 225, IS = 640;
    const pop = (t, k, w, c = 0, st = "") => `<span ${at(c, { w: w, a: "pop", dur: 0.35 })} style="display:inline-block">${chip(t, k, "font-size:25px;" + st)}</span>`;
    const opt = (l, t, key) => `<div class="row" style="position:relative;margin-top:10px;font-size:27px;${key ? "font-weight:700;" : ""}"><span style="width:44px;color:${C.mute}">${l}.</span><span>${t}</span>` +
      (key ? `<div ${at(2, { w: "peach", a: "fade" })} style="position:absolute;left:-12px;top:-5px;width:150px;height:42px;border:3.5px solid ${C.ok};border-radius:12px;"></div>` +
             `<span ${at(2, { w: "peach", d: 0.25, a: "fade" })} style="margin-left:34px;font-size:30px">${tick}</span>` : "") + `</div>`;
    return img(A + "scene.jpg", 120, IY, IS, IS, 0) +
      `<div class="abs" ${at(2, { w: "lunch", a: "fade" })} style="${box(120 + 0.1357 * IS, IY + 0.3086 * IS, 0.4023 * IS, 0.2373 * IS)}border:5px dashed ${C.sme};border-radius:16px;"></div>` +
      txt("Camera", X, 230, 400, 0, { d: 0.2, cls: "lab", style: `color:${C.vis}` }) +
      `<div class="abs" style="${box(X, 268, 960)}">` + pop("1 &nbsp;garlic", "vis", "garlic") + pop("4 &nbsp;banana", "vis", "banana") + pop("5 &nbsp;mango", "vis", "mango") +
        pop("3 &nbsp;glasses", "vis", "glasses") + pop("2 &nbsp;lunch box, closed", "vis", "lunch") + `</div>` +
      txt("Electronic nose", X, 350, 400, 1, { cls: "lab", style: `color:${C.sme}` }) +
      txt("4 gas sensors &times; 25 s", X + 262, 350, 400, 1, { cls: "small", a: "fade", d: 0.3, style: "font-size:22px" }) +
      wipe(A + "strip.png", X, 388, 640, 96, 1, { d: 0.2, dur: 2.0, r: 10 }) +
      `<div class="abs" style="${box(X, 504, 960)}">` + pop("banana", "sme", "banana", 1) + pop("peach", "sme", "peach", 1) + `</div>` +
      card(`<div class="h2" style="font-size:29px;line-height:1.25">Which smell in this sniff has no visible source here?</div>` +
        opt("A", "Banana") + opt("B", "Coriander seed") + opt("C", "Peach", 1) + opt("D", "None: every smell in this sniff has a source in view"),
        X, 590, 960, 292, 2, { pad: 28 }) +
      `<div class="abs" ${at(3, { w: "marked", a: "pop", dur: 0.35 })} style="${box(136, IY + IS - 62)}">${chip("marked image", "white", "margin:0")}</div>` +
      `<div class="abs" ${at(3, { w: "sniffs", a: "pop", dur: 0.35 })} style="${box(X + 660, 412)}">${chip("sniff", "sme", "margin:0;border:2px solid " + C.sme)}</div>` +
      `<div class="abs" ${at(3, { w: "answering", a: "pop", dur: 0.35 })} style="${box(X + 738, 826)}">${chip("2 to 4 options", "navy", "margin:0")}</div>`;
  };

  S.gap = () => {
    const COLS = ["Pure<br>odors", "Mixed<br>odors", "Images", "Language", "QA", "Hidden<br>sources", "Shortcut<br>control"];
    const R = [["SmellNet", "yynnn-n", "odor classification"], ["New York Smells", "ynynnnn", "smell-to-image matching"], ["See &amp; Sniff", "ynynnnp", "smell source segmentation"],
               ["SCENT", "ynyynpn", "smell-to-image / text matching"], ["COLIP-2", "ynypnnn", "smell-to-image / text matching"], ["CIAO", "ynnyp-n", "dialogue with e-nose tools"]];
    const MK = { y: `<span style="color:${C.ok}">&#10003;</span>`, n: `<span style="color:${C.bad}">&#10007;</span>`, p: `<span style="color:${C.amber}">~</span>`, "-": `<span style="color:${C.mute}">&ndash;</span>` };
    const X0 = 120, NW = 300, CW = 128, XT = X0 + NW + 7 * CW + 30, Y0 = 336, RH = 62, cx = (j) => X0 + NW + j * CW;   // the evaluation columns enter with "None scores ..."
    let s = card("", X0 - 20, 226, 1720, 596, 0, { pad: 0, a: "fade" }) +
      `<div class="abs" ${at(0, { w: "none", a: "fade" })} style="${box(cx(5) + 4, 236, 2 * CW - 8, 550)}background:rgba(31,90,166,.07);border-radius:14px;"></div>` +
      txt("Data", cx(0), 240, 5 * CW, 0, { cls: "lab", a: "fade", d: 0.2, style: `text-align:center;color:${C.navy}` }) +
      txt("Evaluation", cx(5), 240, 2 * CW, 0, { cls: "lab", a: "fade", w: "none", style: `text-align:center;color:${C.ours}` }) +
      txt("Dataset", X0 + 6, 284, NW, 0, { a: "fade", d: 0.2, style: "font-size:24px;font-weight:700" }) +
      txt("Task", XT, 284, 400, 0, { a: "fade", d: 0.2, style: "font-size:24px;font-weight:700" });
    COLS.forEach((c, j) => { s += txt(c, cx(j), 270, CW, 0, { a: "fade", ...(j < 5 ? { d: 0.2 } : { w: "none" }), style: "font-size:23px;font-weight:700;text-align:center;line-height:1.2" }); });
    R.forEach((r, i) => {
      const y = Y0 + i * RH, d = 0.4 + i * 0.25;
      s += `<div class="abs" ${at(0, { a: "fade", d: d })} style="${box(X0, y - 6, 1680, 0)}border-top:1.5px solid ${C.grid};"></div>` +
        txt(r[0], X0 + 6, y + 8, NW, 0, { d: d, style: "font-size:27px;font-weight:600" }) +
        txt(r[2], XT, y + 11, 440, 0, { d: d, cls: "small", style: "font-size:24px" });
      r[1].split("").forEach((m, j) => { s += txt(MK[m], cx(j), y + 2, CW, 0, { a: "fade", ...(j < 5 ? { d: d + 0.1 } : { w: "none", d: 0.2 + i * 0.12 }), style: "font-size:34px;font-weight:800;text-align:center" }); });
    });
    const yq = Y0 + 6 * RH + 6;
    s += `<div class="abs" ${at(1)} style="${box(X0 - 8, yq - 4, 1696, 76)}background:${"#DCE7F6"};border:2.5px solid ${C.ours};border-radius:14px;"></div>` +
      txt("SniffQA", X0 + 6, yq + 14, NW, 1, { style: `font-size:30px;font-weight:780;color:${C.ours}` }) +
      txt("reasoning question answering", XT, yq + 17, 440, 1, { style: `font-size:24px;font-weight:700;color:${C.ours}` });
    COLS.forEach((c, j) => { s += txt(MK.y, cx(j), yq + 10, CW, 1, { a: "fade", d: 0.5 + j * 0.5, style: "font-size:36px;font-weight:800;text-align:center" }); });
    return s + txt(`${MK.y} yes &nbsp;&nbsp; <b>${MK.p}</b> partly &nbsp;&nbsp; ${MK.n} no &nbsp;&nbsp; ${MK["-"]} not applicable or not reported`, X0, 842, 1680, 0, { d: 1.0, cls: "small", a: "fade", style: "text-align:center" });
  };

  S.data = () => {
    const stat = (v, suf, lab, x, c, w) => card(`<div class="row"><span class="num" style="font-size:68px" ${at(c, { w: w, a: "num", d: 0.1, dur: 1.0 })} data-v="${v}" data-suf="${suf}">0</span>` +
      `<span class="p" style="margin-left:18px;color:${C.mute};font-size:25px;line-height:1.2">${lab}</span></div>`, x, 228, 396, 124, c, { w: w, pad: 26 });
    const foods = ["almond", "apple", "banana", "clove", "coriander", "cumin", "garlic", "mango", "orange", "peach", "pear", "strawberry"];
    const X = [120, 690, 1260], W = 540, H = 262, Y = 376;
    const over = (t, x, c, w, d, col) => `<div class="abs" ${at(c, { w: w, d: d, a: "fade" })} style="${box(x + 14, Y + 14)}">${chip(t, "white", "font-size:24px;margin:0" + (col ? ";color:" + col : ""))}</div>`;
    return stat(30, "K", "multiple-choice<br>questions", 120, 0, "thirty") + stat(4596, "", "marked<br>images", 548, 0, "nearly") +
      stat(111, "", "recorded odor<br>mixtures", 976, 1, "one") + stat(12, "", "food<br>odorants", 1404, 1, "twelve") +
      img(A + "ex0.jpg", X[0], Y, W, H, 0, { w: "generated" }) + over("Generated scenes &nbsp;<b>1,368</b>", X[0], 0, "generated", 0.3) +
      img(A + "ex2.jpg", X[1], Y, W, H, 0, { w: "real", style: "background-position:center 12%;" }) + over("Real photographs &nbsp;<b>3,228</b>", X[1], 0, "real", 0.3) +
      img(A + "ed1_before.jpg", X[2], Y, W, H, 0, { w: "third" }) + wipe(A + "ed1_after.jpg", X[2], Y, W, H, 0, { w: "third", d: 0.6, dur: 1.4 }) +
      over("Edited photographs &nbsp;<b>1,057</b> of 3,228", X[2], 0, "third", 0.3, C.sme) +
      `<div class="abs" ${at(0, { w: "labeled", a: "fade" })} style="${box(X[2], Y + H - 58, W - 14)}text-align:right">${chip("a closed container, added", "white", "font-size:22px;margin:0")}</div>` +
      card(foods.map((f) => `<div style="display:inline-block;width:134px;text-align:center"><div style="width:64px;height:64px;margin:0 35px;border-radius:50%;background:url('${A}ic_${f}.png') center/cover"></div>` +
        `<div style="margin-top:4px;font-size:23px">${f}</div></div>`).join(""), 120, 662, 1680, 132, 1, { w: "twelve", d: 0.2, pad: 16, style: "padding-left:36px" }) +
      card(`<div class="row" style="font-size:26px"><span class="lab" style="color:${C.navy};width:130px">Splits</span>` +
        `<span style="display:inline-block;width:640px;height:44px;line-height:44px;background:${C.navy};color:#fff;text-align:center;border-radius:10px 0 0 10px">train 17,000</span>` +
        `<span style="display:inline-block;width:113px;height:44px;line-height:44px;background:${C.ours2};color:#fff;text-align:center;font-size:22px">val 3,000</span>` +
        `<span style="display:inline-block;width:376px;height:44px;line-height:44px;background:${C.ours};color:#fff;text-align:center;border-radius:0 10px 10px 0">test 10,000</span>` +
        `<span style="margin-left:26px;font-size:25px">seen + <b style="color:${C.ours}">unseen</b> mixtures</span></div>`, 120, 818, 1680, 84, 2, { pad: 18, style: "padding-left:30px" });
  };

  S.tasks = () => {
    const cx = 350, cy = 350, total = 24711, gT = 1.0, gA = 3.5, k = (360 - 11 * gT - 5 * gA) / total, rT = 258, wT = 84, rA = 186, wA = 30;
    const pt = (r, a) => [(cx + r * Math.sin(a * Math.PI / 180)).toFixed(2), (cy - r * Math.cos(a * Math.PI / 180)).toFixed(2)];
    const arc = (r, a0, a1) => `M${pt(r, a0).join(" ")} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(r, a1).join(" ")}`;
    const FULL = ["Grounding", "Comparison", "Beyond-view reasoning", "Knowledge", "Embodied decision"], pw = 440, IW = pw - 48, S2 = "coriander + cumin + peach";
    const crop = (b, rw, h, col) => {
      const fw = IW / rw, fh = fw / 1.5, rh = h / fh, x0 = Math.min(1 - rw, Math.max(0, b[0] + b[2] / 2 - rw / 2)), y0 = Math.min(1 - rh, Math.max(0, b[1] + b[3] / 2 - rh / 2));
      return `<div style="position:relative;height:${h}px;border-radius:10px;overflow:hidden;background:url('${A}demo_scene.jpg') no-repeat;background-size:${fw.toFixed(1)}px auto;background-position:-${(x0 * fw).toFixed(1)}px -${(y0 * fh).toFixed(1)}px">` +
        `<div style="position:absolute;box-sizing:border-box;left:${((b[0] - x0) * fw).toFixed(1)}px;top:${((b[1] - y0) * fh).toFixed(1)}px;width:${(b[2] * fw).toFixed(1)}px;height:${(b[3] * fh).toFixed(1)}px;border:5px solid ${col};border-radius:12px"></div></div>`;
    };
    const thumb = (f, w, h, lab, ok) => `<div style="position:relative;width:${w}px;height:${h}px;box-sizing:border-box;border-radius:8px;background:url('${A}demo_${f}.jpg') center/cover;${ok ? `border:6px solid ${C.ok};` : ""}">` +
      (lab ? `<span style="position:absolute;left:8px;bottom:8px;width:40px;height:40px;line-height:40px;text-align:center;border-radius:10px;background:#fff;font-size:26px;font-weight:${ok ? 800 : 600};color:${ok ? C.ok : C.navy}">${lab}</span>` : "") + `</div>`;
    const EX = [  // per ability: task, sniff, picture(s), question (\u2026 = an omitted sentence), key
      ["EC", "Emission Check", S2, (c) => crop([0.1634, 0.2227, 0.1751, 0.293], 0.44, 236, c), "\u2026 Can you smell the item marked 2?", "Yes"],
      ["SM", "Scene Matching", "clove + orange", () => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">` + ["a", "b", "c", "d"].map((k, j) => thumb("sm_" + k, (IW - 8) / 2, 112, "ABCD"[j], j === 2)).join("") + `</div>`,
        "\u2026 Which image matches this sniff?", "Image C"],
      ["HL", "Concealed-Source Localization", S2, (c) => crop([0.3509, 0.4521, 0.1081, 0.1758], 0.62, 170, c), "\u2026 Is the source of a smell in this sniff most likely inside the closed container?", "Yes, region 1"],
      ["GD", "Goal-Directed Judgment", S2, (c) => crop([0.6042, 0.3125, 0.1842, 0.2568], 0.62, 170, c), "I'm making a fruit salad. Does this sniff contain the smell of something I could use for it? If so, where is it?", "Yes, region 3"],
      ["SS", "Source Search", "coriander", () => `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;text-align:center;font-size:22px">` +
        [["ss_b", "B left", 1], ["ss_a", "A front", 0], ["ss_c", "C right", 0]].map(([f, l, ok]) => `<div>${thumb(f, (IW - 16) / 3, 92, "", ok)}<div style="margin-top:4px;${ok ? `font-weight:750;color:${C.ok}` : ""}">${l}</div></div>`).join("") + `</div>`,
        "\u2026 If it does not come from anything in Image A, which way should you turn to find its source?", "Turn left (Image B)"]];
    let g = `<circle cx="${cx}" cy="${cy}" r="${rT}" fill="none" stroke="#EDF1F7" stroke-width="${wT}" ${at(0, { a: "fade", dur: 0.9 })}/>` +
            `<circle cx="${cx}" cy="${cy}" r="${rA}" fill="none" stroke="#EDF1F7" stroke-width="${wA}" ${at(0, { a: "fade", dur: 0.9 })}/>`, side = "", a = gA / 2;
    AB.forEach((ab, i) => {
      const cue = i + 1, a0 = a, n = ab[3].reduce((s, t) => s + t[2], 0), out = i < 4 ? { out: i + 2 } : {}, ex = EX[i];
      ab[3].forEach((t, j) => {
        const a1 = a + t[2] * k, m = pt(rT, (a + a1) / 2);
        g += `<path d="${arc(rT, a, a1)}" pathLength="1" fill="none" stroke="${ab[1]}" stroke-width="${wT}" stroke-dasharray="1" ${at(cue, { a: "draw", d: 0.15 + j * 0.12, dur: 0.6 })}/>` +
          `<text x="${m[0]}" y="${m[1]}" text-anchor="middle" dominant-baseline="central" font-size="24" font-weight="760" fill="${ab[2]}" ${at(cue, { a: "fade", d: 0.5 + j * 0.12 })}>${t[0]}</text>`;
        a = a1 + (j < ab[3].length - 1 ? gT : 0);
      });
      g += `<path d="${arc(rA, a0, a)}" pathLength="1" fill="none" stroke="${ab[2]}" stroke-width="${wA}" stroke-dasharray="1" ${at(cue, { a: "draw", dur: 0.7 })}/>`;
      a += gA;
      side += `<div class="abs" ${at(cue, { ...out })} style="${box(850, 250, 1800 - pw - 880)}"><span class="chip" style="background:${ab[1]};color:${ab[2]};font-size:30px;padding:9px 22px;margin:0">${FULL[i]}</span>` +
        `<div class="small" style="margin-top:16px;font-size:24px">${ab[3].length} tasks &middot; ${fmt(n)} questions</div>` +
        `<div style="margin-top:18px;font-size:26px;line-height:44px">` + ab[3].map((t) => `<div style="white-space:nowrap"><b style="color:${ab[2]};display:inline-block;width:58px">${t[0]}</b>${t[1]}</div>`).join("") + `</div></div>` +
        `<div class="abs" ${at(cue, { a: "fade", ...out })} style="${box(1800 - pw, 240, pw)}padding:20px 21px 20px;border:3px solid ${ab[2]};border-radius:18px;background:#fff;box-shadow:0 10px 30px rgba(31,58,104,.12);">` +
        `<div style="font-size:28px;font-weight:760;line-height:1.25"><span style="color:${ab[2]}">${ex[0]}</span> ${ex[1]}</div>` +
        `<div style="margin:8px 0 12px;font-size:23px;font-style:italic;color:${C.mute}">sniff: ${ex[2]}</div>${ex[3](ab[2])}` +
        `<div style="margin-top:14px;font-size:24px;line-height:1.34">${ex[4]}</div>` +
        `<div style="margin-top:10px;font-size:26px;font-weight:780;color:${C.ok}">\u2192 ${ex[5]}</div></div>`;
    });
    return `<svg class="abs" style="${box(110, 222)}" width="690" height="690" viewBox="0 0 700 700">${g}</svg>` +
      `<div class="abs num" ${at(0, { a: "num", d: 0.2, dur: 1.2 })} data-v="24711" style="${box(305, 512, 300)}text-align:center;font-size:60px;color:${C.navy}">0</div>` +
      txt("scored questions", 305, 582, 300, 0, { d: 0.4, cls: "small", a: "fade", style: "text-align:center;font-size:24px" }) +
      txt("30K with the perception<br>diagnostics", 305, 622, 300, 0, { d: 0.7, cls: "small", a: "fade", style: "text-align:center;font-size:21px" }) + side;
  };

  S.controls = () => {
    const x = 120, y = 544, lw = 330, tw = 900, rh = 68, bh = 42;
    const CHN = [["SR", "Spatial Referring", 0], ["HC", "Hidden-Source Counting", 2], ["HI", "Hidden-Source Identification", 2], ["HL", "Concealed-Source Localization", 2], ["SA", "Source Attribution", 2], ["NA", "Next Action", 4]];
    let s = img(A + "scene.jpg", 120, 232, 236, 236, 0) +
      svgFull(arrow(362, 350, 392, 350, C.ours, 0, { d: 0.4, w: 5, s: 14 }) + `<g ${at(0, { w: "questions", a: "fade" })}>` + arrow(900, 350, 948, 350, C.ours, 0, { w: 5, s: 14 }) + `</g>`) +
      card(`<div class="lab" style="color:${C.sme}">1 &nbsp;Scene smell, fixed first</div><div style="margin-top:12px;${strip("strip", 38)}"></div>` +
        `<div style="margin-top:16px">${chip("banana", "sme", "margin-bottom:0")}<span style="font-size:24px">its source is in view</span></div>` +
        `<div style="margin-top:10px"><span class="chip" style="border:3px dashed ${C.sme};color:#8E1C3B;background:#fff;margin-bottom:0">peach</span><span style="font-size:24px">hidden by design</span></div>`, 396, 232, 500, 236, 0, { d: 0.5, pad: 22 }) +
      card(`<div class="lab" style="color:${C.navy}">2 &nbsp;Questions, written by 16 task programs</div><div style="margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:10px 14px">` +
        CHN.map((t) => `<span class="chip" style="background:${AB[t[2]][1]};color:${AB[t[2]][2]};font-size:22px;margin:0;padding:7px 14px;white-space:nowrap"><b>${t[0]}</b>&nbsp; ${t[1]}</span>`).join("") + `</div>`, 952, 232, 848, 236, 0, { w: "questions", pad: 22 }) +
      txt("Accuracy on the test split (%) &middot; Qwen3.5-4B, fine-tuned", x + lw, y - 46, 1200, 1, { cls: "lab", style: `color:${C.navy};letter-spacing:.08em` });
    return s + bars(x, y, [["Text-only", 34.6, C.navy, 1, 0, { w: "text", note: "the question alone" }], ["Anosmic", 34.7, C.vis, 1, 0, { w: "smell", note: "image, no smell" }],
        ["Blind", 35.2, C.sme, 1, 0, { w: "image", note: "smell, no image" }]], { lw, tw, rh, bh }) +
      vline(x + lw + tw * 0.333, y - 10, 4 * rh + 24, C.mute, "chance 33.3", 1, { w: "chance" }) +
      bars(x, y + 3 * rh + 22, [["True odorant sets", 98.5, C.navy, 2, 0, { w: "ninety", bold: true, color: C.navy, note: "as text, to a fine-tuned reader" }]], { lw, tw, rh, bh });
  };

  S.bottleneck = () => {
    const x = 120, y = 334, SH = D.shift, PX = 1052, PY = 318, PW = 706, PH = 352, COL = [C.amber, C.vis, C.violet, C.sme];
    const px = (v) => (18 + v * (PW - 36)).toFixed(1), py = (v) => (18 + (1 - v) * (PH - 36)).toFixed(1);
    let ga = "", gb = "", ar = "";
    SH.points.forEach((p) => {
      if (p[1] === 0) ga += `<circle cx="${px(p[2])}" cy="${py(p[3])}" r="5.5" fill="${COL[p[0]]}" fill-opacity=".8"/>`;
      else gb += `<circle cx="${px(p[2])}" cy="${py(p[3])}" r="5" fill="#fff" stroke="${COL[p[0]]}" stroke-width="2.4"/>`;
    });
    SH.centroids.forEach((c, i) => { ar += `<g ${at(2, { w: "moves", a: "fade", dur: 0.15 })}>` + arrow(+px(c[0][0]), +py(c[0][1]), +px(c[1][0]), +py(c[1][1]), C.ink, 2, { w: "moves", d: i * 0.2, ww: 3.5, dur: 0.9 }) + `</g>`; });
    return txt("Exact odorant set on unseen mixtures", x, 232, 900, 0, { cls: "h2", style: "font-size:30px" }) +
      txt("% of sniffs &middot; encoders that read one sniff at a time", x, 276, 900, 0, { cls: "small", style: "font-size:24px" }) +
      bars(x, y, [["Our e-nose encoder", 6.3, C.prior, 1, 0, { w: "encoders" }], ["SmellNet-LSTM", 3.6, C.prior, 1, 0.3, { w: "encoders" }], ["See &amp; Sniff", 3.0, C.prior, 1, 0.6, { w: "encoders" }],
        ["SmellNet-Transformer", 0.9, C.prior, 1, 0.9, { w: "encoders" }]], { lw: 330, tw: 440, rh: 78, bh: 42 }) +
      txt("0", x + 330 - 6, y + 4 * 78 - 8, 40, 1, { w: "encoders", cls: "small", a: "fade", style: "font-size:24px" }) + txt("100", x + 330 + 440 - 24, y + 4 * 78 - 8, 60, 1, { w: "encoders", cls: "small", a: "fade", style: "font-size:24px" }) +
      card(`<div class="row"><span class="num" style="color:${C.prior};font-size:66px">&lt; 7%</span><span class="p" style="margin-left:26px;font-size:26px;color:${C.mute}">of the sniffs of unseen mixtures<br>are identified exactly</span></div>`, x, 716, 780, 150, 1, { w: "seven", pad: 30, style: `border-color:${C.priorL};border-width:2.5px;` }) +
      ghost(1010, 225, 790, 665) +
      card(`<div class="lab" style="color:${C.navy}">Food-batch shift &nbsp;<span style="letter-spacing:0;text-transform:none;font-weight:500;color:${C.mute}">the sniffs of four odorant sets</span></div>`, 1010, 225, 790, 665, 2, { pad: 26 }) +
      `<svg class="abs" style="${box(PX, PY)}" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">` +
      `<rect x="1" y="1" width="${PW - 2}" height="${PH - 2}" rx="12" fill="#F7F9FC" stroke="${C.grid}" stroke-width="2" ${at(2, { a: "fade", d: 0.2 })}/>` +
      `<g ${at(2, { a: "fade", d: 0.4, dur: 0.9 })}>${ga}</g><g ${at(2, { w: "batches", a: "fade", dur: 0.9 })}>${gb}</g>${ar}</svg>` +
      txt(`principal components 1 and 2 (${Math.round(SH.explained[0] * 100)}% and ${Math.round(SH.explained[1] * 100)}% of the variance)`, PX, 284, PW, 2, { d: 0.2, cls: "small", a: "fade", style: "font-size:22px" }) +
      txt(`<span style="font-size:22px">&#9679;</span> food batch A &nbsp;&nbsp; <span style="font-size:22px">&#9675;</span> food batch B`, PX, PY + PH + 8, PW, 2, { d: 0.6, cls: "small", a: "fade", style: "font-size:23px;text-align:center" }) +
      txt(SH.sets.map((s, i) => `<span style="color:${COL[i]};font-weight:700;white-space:nowrap;margin:0 12px">${s.replace("+", " + ")}</span>`).join(""), PX, PY + PH + 40, PW, 2, { d: 0.6, cls: "small", a: "fade", style: "font-size:23px;text-align:center" }) +
      txt(`shift A &#10132; B &nbsp;=&nbsp; <b style="color:${C.prior};font-size:34px">${SH.ratio_all} &times;</b> &nbsp;the gap to the nearest other set`, PX, PY + PH + 88, PW, 2, { w: "three", style: "font-size:26px;text-align:center" }) +
      txt(`mean over ${SH.sets_all} odorant sets; ${SH.ratio} &times; for the four shown`, PX, PY + PH + 136, PW, 2, { w: "three", d: 0.4, cls: "small", a: "fade", style: "font-size:22px;text-align:center" });
  };

  S.observe = () => {
    const T = D.teaser, bel = (rows, col, n) => rows.slice(0, n).map((r, i) => `<div class="row" style="margin-top:11px;font-size:26px;${i ? "" : "font-weight:700;"}"><span style="width:250px;font-style:italic">${r[0]}</span>` +
      `<span style="display:inline-block;width:${(r[1] * 3.4).toFixed(0)}px;height:22px;border-radius:6px;background:${i ? col[1] : col[0]}"></span><span style="margin-left:12px;font-weight:650">${r[1]}%</span></div>`).join("");
    const G = [["g0", "sg0"], ["g1", "sg1"], ["g2", "sg2"]];
    return img(A + "scene.jpg", 120, 230, 400, 400, 0) +
      txt("Which smell in this sniff has no visible source here?", 120, 648, 400, 0, { d: 0.3, cls: "small", style: `font-size:24px;color:${C.ink};font-weight:600` }) +
      card(`<div class="lab" style="color:${C.prior}">The sniff read alone</div>` + bel(T.alone, [C.prior, C.priorL], 2) +
        `<div ${at(0, { w: "wrong", a: "fade" })} style="margin-top:22px">${chip("&#10007;&nbsp; None: every smell has a source in view", "bad")}</div>`, 580, 230, 600, 262, 0, { w: "alone", style: `border-color:${C.priorL};border-width:2.5px;` }) +
      ghost(1220, 230, 580, 262) + ghost(580, 552, 270, 180, { r: 16 }) + ghost(880, 552, 270, 180, { r: 16 }) + ghost(1180, 552, 270, 180, { r: 16 }) +
      txt("Other questions of the test stream &middot; same odorant set and food batch", 580, 512, 1200, 1, { cls: "lab", style: `color:${C.navy};letter-spacing:.08em` }) +
      G.map((g, i) => img(A + g[0] + ".jpg", 580 + i * 300, 552, 270, 180, 1, { d: 0.2 + i * 0.35 }) +
        `<div class="abs" ${at(1, { d: 0.3 + i * 0.35, a: "fade" })} style="${box(580 + i * 300, 740, 270, 0)}${strip(g[1], 42)}"></div>`).join("") +
      txt(chip("foods in their images, pooled: peach &times; 3, banana &times; 2", "vis", "font-size:26px"), 580, 806, 900, 1, { w: "peaches" }) +
      svgFull(`<path d="M1262 830 L1730 830 L1730 510" pathLength="1" stroke="${C.ours}" stroke-width="5" fill="none" stroke-dasharray="1" ${at(2, { a: "draw", d: 0.1, dur: 0.8 })}/>` +
        `<polygon points="1730,496 1720,514 1740,514" fill="${C.ours}" ${at(2, { a: "fade", d: 0.8, dur: 0.3 })}/>`) +
      card(`<div class="lab" style="color:${C.ours}">Read with the stream</div>` + bel(T.belief, [C.ours, C.oursL], 3) +
        `<div ${at(2, { w: "right", a: "fade" })} style="margin-top:14px">${chip("&#10003;&nbsp; Peach", "ok")}</div>`, 1220, 230, 580, 262, 2, { w: "identify", style: `border-color:${C.ours};border-width:2.5px;` });
  };

  S.obf = () => {
    const M = D.method, SC = [C.amber, C.violet, "#5E8A3A"], PY = 268, PH = 494, P = [[446, 500], [962, 400], [1378, 404]], BH = 150;
    const ic = (f, sz) => `<span style="display:inline-block;width:${sz}px;height:${sz}px;border-radius:50%;background:url('${A}ic_${f}.png') center/cover;vertical-align:middle"></span>`;
    const fl = `<span style="display:inline-block;width:30px;height:30px;margin-left:8px;background:url('${A}flame.png') center/contain no-repeat;vertical-align:-5px"></span>`;
    const vb = (x, base, v, col, c, d, w) => `<div class="abs" ${at(c, { w: w, a: "growv", d: d, dur: 0.8 })} data-h="${Math.max(3, v * BH).toFixed(1)}" data-base="${base}" style="left:${x}px;width:34px;background:${col};border-radius:6px 6px 0 0;"></div>`;
    const SETS = M.sets.map((t) => t.split(" + "));
    const hb = (y, vals, c, d, x0, pct, w) => vals.map((v, i) => `<div class="abs row" ${at(c, { w: w, a: "fade", d: d + i * 0.15 })} style="${box(x0, y + i * 36, 360)}font-size:22px;${i ? "" : "font-weight:760;"}">` +
      `<span style="width:104px;white-space:nowrap">${SETS[i].map((f) => ic(f, 29)).join("")}</span><span style="display:inline-block;width:${Math.max(4, v * 170).toFixed(0)}px;height:18px;border-radius:5px;background:${SC[i]}"></span>` +
      (pct ? `<span style="margin-left:10px;color:${SC[i]}">${Math.round(v * 100)}%</span>` : "") + `</div>`).join("");
    const dot = (x, y, col, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
    const THUMB = [["g0", "sg0"], ["g1", "sg1"], ["g2", "sg2"], ["m1", "strip_m1"]];
    let s = card(`<div class="lab" style="color:${C.navy}">Test stream</div><div class="small" style="font-size:22px">unlabeled questions</div>` +
        `<div style="position:absolute;left:20px;bottom:10px;font-size:21px;font-weight:650;color:${C.ours};white-space:nowrap"><span style="display:inline-block;width:18px;height:13px;border:3px solid ${C.ours};border-radius:4px;vertical-align:-1px;margin-right:8px"></span>followed question</div>`, 120, 228, 268, 336, 0, { pad: 20 }) +
      THUMB.map((t, i) => `<div class="abs" ${at(0, { d: 0.3 + i * 0.2 })} style="${box(140 + (i % 2) * 120, 306 + Math.floor(i / 2) * 108, 108, 100)}">` +
        `<div style="height:72px;border-radius:8px;background:url('${A}${t[0]}.jpg') center/cover;${i === 3 ? `outline:4px solid ${C.ours};` : ""}"></div><div style="margin-top:6px;${strip(t[1], 22)};border-radius:5px"></div></div>`).join("") +
      card(`<div class="lab" style="color:${C.navy}">Training batches</div><div class="small" style="font-size:22px">labeled sniffs</div>` +
        `<div style="margin-top:12px">${[["almond", "garlic"], ["banana", "coriander"]].map((f) => `<span class="chip" style="background:#E7F0DF;padding:5px 12px;margin:0 8px 0 0">${ic(f[0], 34)}${ic(f[1], 34)}</span>`).join("")}</div>`, 120, 584, 268, 178, 0, { d: 0.9, pad: 20 }) +
      `<div class="abs" ${at(0, { a: "fade", d: 0.6 })} style="${box(428, 240, 1372, 540)}border:3.5px solid ${C.ours};border-radius:22px;background:rgba(255,255,255,.55);"></div>` +
      `<div class="abs" ${at(0, { a: "fade", d: 0.6 })} style="${box(920, 222, 390, 40)}background:#fff;text-align:center;font-size:27px;font-weight:760;color:${C.ours};line-height:40px;border-radius:10px">Odor Belief Field</div>`;
    [["Hierarchical sniff grouping", 1], ["Familiarity gate", 0], ["Associative context", 1]].forEach((t, i) => {
      s += `<div class="abs" ${at(i + 1, { a: "fade" })} style="${box(P[i][0], PY, P[i][1], PH)}background:#F3F6FB;border:1.5px solid ${C.grid};border-radius:16px;"></div>` +
        `<div class="abs" ${at(i + 1, { a: "fade" })} style="${box(P[i][0], PY + 14, P[i][1])}text-align:center;font-size:25px;font-weight:720;white-space:nowrap">${t[0]}${t[1] ? fl : ""}</div>`;
    });
    const L = [arrow(392, 400, 424, 400, C.ours, 0, { d: 0.7, w: 5, s: 14 }), arrow(392, 672, 424, 672, C.ink, 0, { d: 1.0, w: 5, s: 14 })];
    const gx = 838, GA = [[838, 642], [806, 604], [870, 610], [796, 660], [878, 672], [838, 696], [820, 630]], GB = [[820, 398], [858, 388], [842, 428], [808, 430]];
    s += `<div class="abs" ${at(1, { a: "fade" })} style="${box(738, PY + 62, 196, 416)}background:#fff;border:1.5px solid ${C.grid};border-radius:14px;"></div>` +
      txt("sensor space", 738, PY + 444, 196, 1, { cls: "small", a: "fade", style: "font-size:21px;text-align:center;font-style:italic" }) +
      [0, 1, 2].map((k) => `<div class="abs" ${at(1, { d: 1.2 + k * 0.12 })} style="${box(466 + k * 12, PY + 70 + k * 8, 104, 70)}border-radius:8px;border:2px solid #fff;background:url('${A}${["g0", "g1", "m1"][k]}.jpg') center/cover;box-shadow:0 2px 8px rgba(31,58,104,.25)"></div>`).join("") +
      `<div class="abs" ${at(1, { d: 1.5 })} style="${box(626, PY + 82, 96, 52)}background:#DCEBF7;border:2px solid ${C.ours2};border-radius:10px;text-align:center;line-height:48px;font-size:23px;font-weight:650">VLM<span style="display:inline-block;width:20px;height:20px;margin-left:5px;background:url('${A}snowflake.png') center/contain no-repeat;vertical-align:-2px"></span></div>` +
      M.pooled.map((f, i) => `<div class="abs" ${at(1, { a: "fade", d: 1.9 + i * 0.2 })} style="${box(466, PY + 190 + i * 52, 40, 40)}">${ic(f[0] === "almonds" ? "almond" : f[0], 40)}</div>` +
        `<div class="abs" ${at(1, { a: "grow", d: 1.9 + i * 0.2, dur: 0.8 })} data-w="${(f[1] * 2.3).toFixed(0)}" style="left:516px;top:${PY + 200 + i * 52}px;height:20px;background:${SC[0]};border-radius:5px;"></div>` +
        txt("&times;" + f[1], 516 + f[1] * 2.3 + 8, PY + 194 + i * 52, 70, 1, { a: "fade", d: 2.3 + i * 0.2, style: "font-size:22px" })).join("") +
      txt("foods seen in the images<br>of one sniff group", 466, PY + 350, 260, 1, { cls: "small", a: "fade", d: 2.0, style: "font-size:21px;font-style:italic;line-height:1.25" }) +
      `<div class="abs" ${at(1, { a: "fade", d: 0.2 })} style="${box(466, PY + 416, 190, 0)}${strip("strip_m1", 40)}"></div>` +
      txt("the sniff of question <i>t</i>", 466, PY + 460, 240, 1, { cls: "small", a: "fade", d: 0.2, style: "font-size:21px" }) +
      `<div class="abs" ${at(1, { a: "pop", d: 3.0, dur: 0.5 })} style="${box(gx - 62, 508, 124, 46)}background:#fff;border:3px solid ${SC[0]};border-radius:23px;text-align:center;line-height:38px;">${M.pooled.map((f) => ic(f[0], 32)).join("")}</div>` +
      `<div class="abs" ${at(1, { a: "pop", d: 3.3, dur: 0.5 })} style="${box(gx - 62, 332, 124, 34)}background:#fff;border:3px solid ${SC[1]};border-radius:17px;text-align:center;line-height:26px;">${["banana", "coriander", "garlic"].map((f) => ic(f, 24)).join("")}</div>`;
    L.push(`<g ${at(1, { a: "fade", d: 0.3 })}>` + GA.map((p, i) => dot(p[0], p[1], i ? "#C7CFDB" : "#C7CFDB")).join("") + GB.map((p) => dot(p[0], p[1], "#C7CFDB")).join("") + `</g>`,
      `<g ${at(1, { a: "fade", d: 0.9 })}>` + GA.map((p) => dot(p[0], p[1], SC[0])).join("") + GB.map((p) => dot(p[0], p[1], SC[1])).join("") + `</g>`,
      `<ellipse cx="${gx}" cy="648" rx="72" ry="68" pathLength="1" fill="none" stroke="${SC[0]}" stroke-width="3.5" stroke-dasharray="1" ${at(1, { a: "draw", d: 0.9, dur: 0.9 })}/>`,
      `<ellipse cx="832" cy="410" rx="56" ry="44" pathLength="1" fill="none" stroke="${SC[1]}" stroke-width="3.5" stroke-dasharray="1" ${at(1, { a: "draw", d: 1.0, dur: 0.9 })}/>`,
      `<circle cx="838" cy="642" r="15" fill="none" stroke="${C.ink}" stroke-width="4" ${at(1, { a: "fade", d: 0.5 })}/>`,
      arrow(574, PY + 108, 622, PY + 108, C.ink, 1, { d: 1.5, w: 3.5, s: 12 }), arrow(674, PY + 138, 674, PY + 180, C.ink, 1, { d: 1.8, w: 3.5, s: 12 }),
      arrow(700, 531, 772, 531, C.ink, 1, { d: 2.8, w: 3.5, s: 12 }), arrow(660, 704, 820, 648, C.ink, 1, { d: 0.5, w: 3.5, s: 12 }));
    const x2 = P[1][0], bb = PY + 286;
    s += txt("known batch", x2 + 12, PY + 61, 150, 2, { a: "fade", style: "font-size:22px" }) + txt("new batch", x2 + 288, PY + 61, 112, 2, { a: "fade", style: "font-size:22px" }) +
      `<div class="abs" ${at(2, { a: "grow", d: 0.2, dur: 0.7 })} data-w="120" style="left:${x2 + 150}px;top:${PY + 73}px;height:5px;border-radius:3px;background:${C.navy};"></div>` +
      `<div class="abs" ${at(2, { w: "new", a: "pop", dur: 0.5 })} style="${box(x2 + 256, PY + 62, 26, 26)}border-radius:50%;background:${C.ours};border:3px solid #fff;box-shadow:0 2px 6px rgba(31,58,104,.4)"></div>` +
      txt(`this sniff: a new batch`, x2, PY + 94, 400, 2, { w: "new", a: "fade", d: 0.2, cls: "small", style: "font-size:22px;text-align:center" }) +
      txt("from past<br>sniffs", x2 + 22, PY + 124, 170, 2, { w: "past", a: "fade", cls: "small", style: "font-size:21px;font-style:italic;text-align:center;line-height:1.2" }) +
      txt("from the stream's<br>other sniffs", x2 + 208, PY + 124, 180, 2, { w: "rest", a: "fade", cls: "small", style: "font-size:21px;font-style:italic;text-align:center;line-height:1.2" }) +
      M.bars.causal.map((v, i) => vb(x2 + 50 + i * 40, PY + 322, v, SC[i], 2, 0.1 + i * 0.1, "past")).join("") +
      M.bars.transductive.map((v, i) => vb(x2 + 240 + i * 40, PY + 322, v, SC[i], 2, 0.1 + i * 0.1, "rest")).join("") +
      `<div class="abs" ${at(2, { w: "past", a: "fade" })} style="${box(x2 + 40, PY + 322, 134, 0)}border-top:3px solid ${C.ink};"></div>` +
      `<div class="abs" ${at(2, { w: "rest", a: "fade" })} style="${box(x2 + 230, PY + 322, 134, 0)}border-top:3px solid ${C.ink};"></div>` +
      txt("gated belief", x2, PY + 350, 400, 2, { w: "new", a: "fade", d: 0.5, style: "font-size:22px;font-weight:700;text-align:center" }) + hb(PY + 384, M.bars.gated, 2, 0.6, x2 + 34, 0, "new");
    L.push(arrow(x2 + 107, PY + 328, x2 + 180, PY + 350, C.ink, 2, { w: "new", d: 0.3, ww: 3.5, s: 12 }), arrow(x2 + 297, PY + 328, x2 + 224, PY + 350, C.ink, 2, { w: "new", d: 0.3, ww: 3.5, s: 12 }));
    const x3 = P[2][0], cx = x3 + 202, cy = PY + 222, NB = [[-118, -44, 0, 6], [-28, -92, 0, 3.5], [112, 64, 0, 3.5], [128, -70, 1, 5], [-110, 62, 1, 3], [136, 8, 2, 2.5]];
    s += txt(`<span style="display:inline-block;width:44px;border-top:4px solid ${C.ink};vertical-align:middle;margin-right:10px"></span>sensor-space neighbor`, x3 + 40, PY + 52, 340, 3, { a: "fade", cls: "small", style: `font-size:22px;color:${C.ink}` }) +
      txt(`<span style="display:inline-block;width:44px;border-top:4px dashed ${C.ink};vertical-align:middle;margin-right:10px"></span>belief-space neighbor`, x3 + 40, PY + 80, 340, 3, { a: "fade", d: 0.2, cls: "small", style: `font-size:22px;color:${C.ink}` }) +
      txt("+ learned residual", x3, PY + 350, 404, 3, { a: "fade", d: 2.0, style: "font-size:22px;font-weight:700;text-align:center" }) + hb(PY + 384, M.bars.context_transformer, 3, 2.2, x3 + 36, 1);
    L.push(NB.map((n, i) => `<path d="M${cx} ${cy} L${cx + n[0]} ${cy + n[1]}" pathLength="1" stroke="${C.ink}" stroke-width="${n[3]}" fill="none" ${n[2] ? `stroke-dasharray=".12 .08"` : `stroke-dasharray="1"`} ${at(3, { a: n[2] ? "fade" : "draw", d: 0.5 + i * 0.2, dur: 0.6 })}/>`).join(""),
      `<g ${at(3, { a: "fade", d: 0.3 })}>` + NB.map((n) => dot(cx + n[0], cy + n[1], n[2] === 2 ? SC[1] : SC[0], 15)).join("") + dot(cx, cy, SC[0], 17) + `<circle cx="${cx}" cy="${cy}" r="25" fill="none" stroke="${C.ink}" stroke-width="4.5"/></g>`);
    s += svgFull(L.join(""));
    const ch0 = (t, x, w0, dashed, cap) => `<div class="abs" ${at(0, { w: w0, a: "pop", dur: 0.35, out: 1 })} style="${box(x, 520)}">` +
      (dashed ? `<span class="chip" style="border:3px dashed ${C.sme};color:#8E1C3B;background:#fff;font-size:28px;margin:0">${t}</span>` : chip(t, "sme", "font-size:28px;margin:0")) +
      `<div class="small" style="margin-top:8px;font-size:22px;white-space:nowrap">${cap}</div></div>`;
    s += `<div class="abs" ${at(0, { w: "follow", out: 1 })} style="${box(560, 316, 400, 400)}border-radius:16px;background:url('${A}m1.jpg') center/cover;outline:5px solid ${C.ours};box-shadow:0 10px 30px rgba(31,58,104,.18)"></div>` +
      `<div class="abs" ${at(0, { w: "follow", d: 0.2, out: 1 })} style="${box(1020, 322, 700)}"><div class="lab" style="color:${C.ours}">The question we follow</div>` +
      `<div style="margin-top:14px;font-size:29px;font-weight:600;line-height:1.3">Which of these smells is in this sniff but has no source in view?</div></div>` +
      `<div class="abs lab" ${at(0, { w: "holds", a: "fade", out: 1 })} style="${box(1020, 476, 700)}color:${C.sme}">Its sniff holds</div>` +
      ch0("banana", 1020, "banana", 0, "in view") + ch0("garlic", 1196, "garlic", 1, "no source in view") + ch0("peach", 1420, "peach", 1, "no source in view");
    const step = (n, d, x, w, c) => `<div class="abs row" ${at(c)} style="${box(x, 796, w)}align-items:flex-start"><span class="badge" style="flex:none">${n}</span><span class="small" style="margin-left:12px;font-size:22px;line-height:1.3;color:${C.ink}">${d}</span></div>`;
    return s + step(1, "sniffs that share an odorant set form a group; the foods in the group's images name the set", P[0][0], P[0][1], 1) +
      step(2, "known food batches rely on past sniffs, new ones on the stream", P[1][0], P[1][1], 2) + step(3, "relations shared across batches sharpen the belief", P[2][0], P[2][1], 3) +
      txt(`<span style="display:inline-block;width:26px;height:26px;background:url('${A}flame.png') center/contain no-repeat;vertical-align:-5px"></span> trained &nbsp;&nbsp;<span style="display:inline-block;width:24px;height:24px;background:url('${A}snowflake.png') center/contain no-repeat;vertical-align:-5px"></span> frozen`, 120, 800, 268, 0, { d: 1.2, a: "fade", cls: "small", style: `font-size:22px;color:${C.ink}` });
  };

  S.cor = () => {
    const B = [["banana + garlic + peach", 82], ["banana + coriander + garlic", 2], ["banana + coriander", 2]];
    const ic = (f) => `<span style="display:inline-block;width:40px;height:40px;background:url('${A}${f}.png') center/contain no-repeat;vertical-align:middle"></span>`;
    return ghost(870, 450, 380, 280) + ghost(1348, 450, 452, 280) + ghost(120, 656, 640, 234) +
      card(`<div class="lab" style="color:${C.ours}">Odor belief of Sniff 1</div>` + B.map((r) => `<div class="row" style="margin-top:14px;font-size:24px"><span style="width:330px;font-style:italic">${r[0]}</span>` +
        `<span style="display:inline-block;width:${(r[1] * 2.2 + 4).toFixed(0)}px;height:20px;border-radius:6px;background:${r[1] > 50 ? C.ours : C.oursL}"></span><span style="margin-left:10px;font-weight:650">${r[1]}%</span></div>`).join(""), 120, 228, 640, 206, 0, { pad: 22 }) +
      svgFull(arrow(440, 438, 440, 480, C.ours, 0, { d: 0.8, w: 5, dur: 0.4 }) + arrow(760, 566, 868, 566, C.ours, 1, { d: 0.5, w: 5 }) + arrow(760, 700, 868, 700, C.ours, 1, { d: 0.5, w: 5 }) +
        arrow(1250, 590, 1346, 590, C.ours, 1, { w: "answers", ww: 5 })) +
      txt("belief verbalization", 462, 444, 300, 0, { d: 0.9, cls: "small", a: "fade", style: "font-size:22px" }) +
      card(`<div class="lab" style="color:${C.sme}">Belief text</div><div class="mono" style="margin-top:10px;font-size:23px;line-height:1.45">Sniff 1: banana + garlic + peach (82%);<br>other (18%)</div>`, 120, 484, 640, 148, 0, { d: 1.1, pad: 22, style: `border-color:${C.sme};` }) +
      card(`<div class="row" style="align-items:flex-start"><div style="flex:none;width:186px;height:186px;border-radius:12px;background:url('${A}m1.jpg') center/cover"></div>` +
        `<div style="margin-left:22px"><div class="lab" style="color:${C.vis}">Image and question</div><div style="margin-top:10px;font-size:23px;font-weight:600;line-height:1.3">Which of these smells is in this sniff but has no source in view?</div>` +
        `<div style="margin-top:12px">${["Banana", "None", "Almond", "Peach"].map((o) => chip(o, "navy", "font-size:20px;padding:4px 11px;margin:0 5px 6px 0")).join("")}</div></div></div>`, 120, 656, 640, 234, 1, { pad: 22, style: `border-color:${C.vis};` }) +
      card(`<div class="lab" style="color:${C.ours}">Belief reader</div><div class="h2" style="margin-top:16px;font-size:31px;line-height:1.25">Vision&ndash;language model</div>` +
        `<div class="row" style="margin-top:20px;font-size:24px">${ic("snowflake")}<span style="margin-left:12px">weights frozen</span></div>` +
        `<div class="row" style="margin-top:10px;font-size:24px">${ic("flame")}<span style="margin-left:12px"><b>LoRA</b>, trained</span></div>`, 870, 450, 380, 280, 1, { d: 0.9, pad: 28, style: `border-color:${C.ours};border-width:2.5px;` }) +
      card(`<div class="lab" style="color:${C.ok}">Answer</div><div style="margin-top:14px">${chip("&#10003;&nbsp; Peach", "ok", "font-size:32px;padding:10px 26px")}</div>` +
        `<div style="margin-top:16px;border-top:1.5px solid ${C.grid};padding-top:16px" class="small">the same sniff read alone:</div>` +
        `<div style="margin-top:8px">${chip("&#10007;&nbsp; None: all in view", "bad", "font-size:22px")}</div>`, 1348, 450, 452, 280, 1, { w: "answers", d: 0.2, pad: 28 }) +
      txt(chip("no test labels", "ours") + chip("no weight updates at test time", "ours"), 870, 786, 930, 1, { d: 1.6, style: "text-align:center" }) +
      [["1", "Belief verbalization", "the top set and others of at least 5% are written; the rest is &ldquo;other&rdquo;", 870, 0, 0.3],
       ["2", "Belief-conditioned reading", "the reader sees the belief text, the image, and the question", 1345, 0, 0.6]].map((t) =>
        card(`<div class="row"><span class="badge">${t[0]}</span><span class="h2" style="margin-left:14px;font-size:28px">${t[1]}</span></div><div class="small" style="margin-top:10px;font-size:22px">${t[2]}</div>`, t[3], 228, 455, 150, t[4], { d: t[5], pad: 20 })).join("");
  };

  S.main = () => {
    const T = D.table, X0 = 120, NW = 322, CW = 71.4, Y0 = 228, RH = 50, cx = (j) => X0 + NW + j * CW;
    const CODE = ["EC", "SR", "SM", "SN", "OC", "HD", "HC", "HI", "HL", "SA", "AR", "GD", "MK", "SS", "NA", "AP"], SPAN = [2, 3, 5, 3, 3];
    const yC = Y0 + 92, yG1 = Y0 + 142, yR1 = Y0 + 180, yG2 = yR1 + 4 * RH, yR2 = yG2 + 38, yEnd = yR2 + 3 * RH;
    const line = (y, c, d, w = 1.5, col = C.grid) => `<div class="abs" ${at(c, { a: "fade", d: d })} style="${box(X0, y, 1680, 0)}border-top:${w}px solid ${col};"></div>`;
    const row = (r, y, c, d, o = {}) => {
      let h = txt(o.name || r.name, X0 + (o.ind || 8), y + 8, NW, c, { w: o.w, d: d, a: "fade", style: `font-size:25px;white-space:nowrap;${o.ns || ""}` });
      r.v.slice(0, 19).forEach((v, j) => {
        const m = r.m[j];
        h += txt(v.toFixed(1), cx(j), y + 9, CW, c, { w: o.w, d: d + 0.08 + j * 0.012, a: "fade",
          style: `font-size:24px;text-align:center;${m === "b" ? "font-weight:780;" : m === "u" ? "text-decoration:underline;text-underline-offset:4px;" : ""}${o.cs || ""}` });
      });
      return h;
    };
    const grp = (t, y, c, d, note) => `<div class="abs" ${at(c, { a: "fade", d: d })} style="${box(X0, y, 1680, 36)}background:#EEF2F8;border-radius:8px;"></div>` +
      txt(t, X0 + 10, y + 3, NW, c, { d: d, a: "fade", style: `font-size:22px;font-style:italic;color:${C.navy};font-weight:600;white-space:nowrap` }) +
      "";
    const gnote = (note, y, c) => txt(note, cx(3) + 8, y + 3, 16 * CW, c, { d: 0.3, a: "fade", style: `font-size:22px;font-style:italic;color:${C.navy};white-space:nowrap` });
    const colbox = (j, c, w, col = C.ours) => `<div class="abs" ${at(c, { w: w, a: "fade" })} style="${box(cx(j) + 3, yC - 2, CW - 6, yEnd - yC + 4)}border:3.5px solid ${col};border-radius:12px;"></div>`;
    const cell = (j, y, c, d, col, w) => `<div class="abs" ${at(c, { w: w, a: "pop", d: d, dur: 0.45 })} style="${box(cx(j) + 4, y + 5, CW - 8, RH - 10)}border:3.5px solid ${col};border-radius:10px;"></div>`;
    let s = card("", X0 - 16, Y0 - 12, 1712, yEnd - Y0 + 26, 0, { pad: 0, a: "fade" }), j = 3;
    AB.forEach((ab, i) => {
      s += `<div class="abs" ${at(0, { a: "fade", d: 0.2 + i * 0.08 })} style="${box(cx(j) + 3, Y0, SPAN[i] * CW - 6, 36)}background:${ab[1]};color:${ab[2]};border-radius:8px;text-align:center;line-height:36px;font-size:22px;font-weight:760;white-space:nowrap;overflow:hidden">${["Grounding", "Comparison", "Beyond view", "Knowledge", "Embodied"][i]}</div>`;
      j += SPAN[i];
    });
    s += txt(`Accuracy (%) &middot; Qwen3.5-4B`, X0 + 8, Y0 + 2, NW, 0, { a: "fade", d: 0.2, style: `font-size:22px;font-weight:700;color:${C.navy}` }) +
      txt(`<b>bold</b> best, <u>underlined</u> second,<br>within each block`, X0 + 8, Y0 + 32, NW, 0, { a: "fade", d: 0.2, cls: "small", style: "font-size:20px;line-height:25px;white-space:nowrap" });
    ["Main", "Seen", "Unseen"].concat(CODE).forEach((h, k) => {
      s += txt(h, cx(k), Y0 + 46, CW, 0, { a: "fade", d: 0.2, style: `font-size:${k < 3 ? 19 : 23}px;${k === 2 ? "letter-spacing:-.5px;" : ""}font-weight:760;text-align:center;` + (k >= 3 ? `color:${AB[k < 5 ? 0 : k < 8 ? 1 : k < 13 ? 2 : k < 16 ? 3 : 4][2]}` : "") });
    });
    [3, 5, 8, 13, 16].forEach((k) => { s += `<div class="abs" ${at(0, { a: "fade", d: 0.3 })} style="${box(cx(k), Y0 + 44, 0, yEnd - Y0 - 44)}border-left:1.5px solid ${C.grid};"></div>`; });
    s += line(Y0 + 86, 0, 0.2, 2, C.navy) + row(T[0], yC, 0, 0.3, { ns: `color:${C.mute};`, cs: `color:${C.mute};` }) +
      grp("Each question alone", yG1, 0, 0, "an e-nose encoder writes the sniff as text for the language model") +
      [3, 4, 5, 6].map((k, i) => row(T[k], yR1 + i * RH, 0, 0.5 + i * 0.25)).join("") +
      grp("Reading the test stream", yG2, 1, 0, "the two baselines read earlier questions; SniffTrace reads the whole stream") +
      row(T[7], yR2, 1, 0.3) + row(T[8], yR2 + RH, 1, 0, { ind: 34, w: "eighty" }) +
      `<div class="abs" ${at(2, { a: "fade" })} style="${box(X0 - 6, yR2 + 2 * RH + 1, 1692, RH - 2)}background:#DCE7F6;border:2.5px solid ${C.ours};border-radius:12px;"></div>` +
      row(T[9], yR2 + 2 * RH, 2, 0.15, { ns: `font-weight:780;color:${C.ours};font-size:27px;`, cs: `color:${C.navy};` }) +
      `<div class="abs" ${at(0, { a: "fade", d: 0.3, out: 4 })} style="${box(cx(3) + 1, Y0 - 6, 16 * CW + 8, yEnd - Y0 + 14)}background:rgba(255,255,255,.62);border-radius:10px;"></div>` +
      gnote("an e-nose encoder writes the sniff as text for the language model", yG1, 0) + gnote("the two baselines read earlier questions; SniffTrace reads the whole stream", yG2, 1) +
      `<div class="abs" ${at(2, { w: "eighty", a: "fade", out: 3 })} style="${box(cx(0) + 3, yC - 2, CW - 6, yEnd - yC + 4)}border:3.5px solid ${C.ours};border-radius:12px;"></div>` +
      `<div class="abs" ${at(3, { w: "unseen", a: "fade", out: 4 })} style="${box(cx(2) + 3, yC - 2, CW - 6, yEnd - yC + 4)}border:3.5px solid ${C.ours};border-radius:12px;"></div>` +
      `<div class="abs" ${at(3, { w: "seen", a: "fade", out: 4 })} style="${box(cx(1) + 3, yC - 2, CW - 6, yEnd - yC + 4)}border:3.5px solid rgba(31,58,104,.45);border-radius:12px;"></div>` +
      cell(5, yR2 + RH, 4, 0.3, "rgba(31,58,104,.55)", "thirteen") + cell(16, yR2 + RH, 4, 0.5, "rgba(31,58,104,.55)", "thirteen") + cell(17, yR2 + RH, 4, 0.7, "rgba(31,58,104,.55)", "thirteen");
    const tag = (v, t2, c, w, col) => `<span ${at(c, { w: w, a: "pop", dur: 0.35 })} style="display:inline-block;white-space:nowrap;margin-right:34px"><span class="tag" style="background:${col || C.ours};margin:0 10px 0 0;font-size:25px">${v}</span>${t2}</span>`;
    return s + `<div class="abs" style="${box(X0, yEnd + 26, 1680)}font-size:25px">` + tag("+12.1", "over the best per-question model", 2, "twelve") + tag("+3.0", "over the strongest stream baseline", 2, "model") + `</div>` +
      `<div class="abs" style="${box(X0, yEnd + 72, 1680)}font-size:25px">` + tag("+15.2", "on unseen mixtures", 3, "fifteen") + tag("&minus;2.9", "on seen mixtures", 3, "ahead", C.prior) +
      tag("13 of 16", "tasks", 4, "thirteen") + `</div>`;
  };

  S.ability = () => {
    const A5 = D.ability, R = 232, cx = 480, cy = 318, lo = 60, hi = 95, NM = ["Grounding", "Comparison", "Beyond view", "Knowledge", "Embodied decision"];
    const SER = [["cascade", C.amber, 4, "10 7", 0, 0.3, undefined], ["knnvis", C.prior, 4.5, "", 0.06, 0.8, undefined], ["ST", C.ours, 6.5, "", 0.16, 0, "leads"]];
    const ang = (k) => (-90 + 72 * k) * Math.PI / 180;
    const pt = (k, v) => { const r = R * (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo); return [(cx + r * Math.cos(ang(k))).toFixed(1), (cy + r * Math.sin(ang(k))).toFixed(1)]; };
    const pent = (v) => [0, 1, 2, 3, 4].map((k) => pt(k, v).join(",")).join(" ");
    let ticks = "", g = `<g ${at(0, { a: "fade", dur: 0.6 })}>` + [95, 90, 80, 70].map((v, i) => `<polygon points="${pent(v)}" fill="${i % 2 ? "#fff" : "#EEF2F8"}" stroke="#CBD5E3" stroke-width="1.5"/>`).join("") +
      [0, 1, 2, 3, 4].map((k) => `<line x1="${cx}" y1="${cy}" x2="${pt(k, hi)[0]}" y2="${pt(k, hi)[1]}" stroke="#CBD5E3" stroke-width="1.5"/>`).join("") +
      `</g>`;
    ticks = `<g ${at(0, { a: "fade", dur: 0.6 })}>` + [70, 80, 90].map((v) => { const a = pt(4, v), b = pt(0, v); return `<text x="${((+a[0] + +b[0]) / 2).toFixed(1)}" y="${((+a[1] + +b[1]) / 2).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="22" fill="${C.mute}" stroke="#fff" stroke-width="5" paint-order="stroke">${v}</text>`; }).join("") +
      `<text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="20" fill="${C.mute}" stroke="#fff" stroke-width="5" paint-order="stroke">60</text></g>`;
    SER.forEach((se, i) => {
      const P = A5[se[0]].map((v, k) => pt(k, v)), o = { w: se[6], d: se[5] };
      g += `<polygon points="${P.map((q) => q.join(",")).join(" ")}" fill="${se[4] ? se[1] : "none"}" fill-opacity="${se[4]}" stroke="none" ${at(0, { ...o, a: "fade", d: se[5] + 0.3, dur: 0.8 })}/>` +
        (se[3] ? `<polygon points="${P.map((q) => q.join(",")).join(" ")}" fill="none" stroke="${se[1]}" stroke-width="${se[2]}" stroke-dasharray="${se[3]}" stroke-linejoin="round" ${at(0, { ...o, a: "fade" })}/>`
               : `<path d="M${P.map((q) => q.join(" ")).join(" L")} Z" pathLength="1" fill="none" stroke="${se[1]}" stroke-width="${se[2]}" stroke-dasharray="1" stroke-linejoin="round" ${at(0, { ...o, a: "draw", dur: 1.0 })}/>`) +
        `<g ${at(0, { ...o, a: "fade", d: se[5] + 0.5 })}>` + P.map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="${i === 2 ? 9 : 6.5}" fill="${i === 2 ? se[1] : "#fff"}" stroke="${se[1]}" stroke-width="3"/>`).join("") + `</g>`;
    });
    let h = `<svg class="abs" style="${box(120, 250)}" width="960" height="610" viewBox="0 0 960 610">${g}${ticks}</svg>`;      // the tick labels above the series
    const LP = [[cx, 2, "center"], [cx + 232, 232, "left"], [cx + 150, 520, "left"], [cx - 150, 520, "right"], [cx - 232, 232, "right"]];
    NM.forEach((nm, k) => {
      const [lx, ly, al] = LP[k], w = 330, x = 120 + (al === "center" ? lx - w / 2 : al === "left" ? lx : lx - w), st = A5.ST[k], kv = A5.knnvis[k];
      h += `<div class="abs" ${at(0, { a: "fade", d: 0.2 })} style="${box(x, 250 + ly + (k === 0 ? 0 : 0), w)}text-align:${al};white-space:nowrap">` +
        `<span class="chip" style="background:${AB[k][1]};color:${AB[k][2]};font-size:24px;padding:5px 16px;margin:0">${nm}</span>` +
        `<div ${at(0, { w: "leads", d: 0.8, a: "fade" })} style="margin-top:4px;font-size:25px"><b style="color:${C.ours}">${st.toFixed(1)}</b> <span style="color:${C.prior};margin-left:8px">${kv.toFixed(1)}</span></div></div>`;
    });
    const tagc = (v, x, y, col, c, w) => `<div class="abs" ${at(c, { w: w, a: "pop", dur: 0.4 })} style="${box(x, y)}"><span class="tag" style="background:${col};margin:0;font-size:27px">${v}</span></div>`;
    h += tagc("+7.7", 120 + cx + 150 + 8, 250 + 520 + 86, C.ours, 0, "seven");
    const key = (col, dash, t2, bold) => `<div style="white-space:nowrap;margin-top:12px;font-size:25px"><span style="display:inline-block;width:56px;border-top:${bold ? 6.5 : 4.5}px ${dash ? "dashed" : "solid"} ${col};vertical-align:middle;margin-right:14px"></span>` +
      `<span style="${bold ? `font-weight:780;color:${col}` : ""}">${t2}</span></div>`;
    const tw = 520;
    return h + `<div class="abs" ${at(0, { a: "fade", d: 0.6 })} style="${box(1150, 232, 650)}">` + key(C.ours, 0, "SniffTrace", 1) + key(C.prior, 0, "Sniff-kNN memory + visual evidence") + key(C.amber, 1, "Our encoder &#8594; text, the best cascade") +
      `<div class="small" style="margin-top:14px;font-size:22px">accuracy (%), all scored test questions; axis from 60</div></div>` +
      card(`<div style="font-size:24px;line-height:1.35"><b style="color:${AB[4][2]}">Embodied decision:</b> Source Search and Next Action use single-odorant sniffs, which one sniff already identifies well.</div>`, 1150, 424, 650, 142, 0, { w: "seven", d: 1.0, pad: 20 }) +
      card(`<div class="lab" style="color:${C.navy}">Perception on unseen mixtures</div><div class="small" style="margin-top:4px;font-size:22px">test sniffs whose exact odorant set is named (%)</div>` +
        [["SniffTrace belief", 38.4, C.ours, "thirty"], ["SniffTrace w/o stream", 0.4, C.oursL, "without"]].map((r, i) =>
          `<div ${at(1, { w: r[3], a: "fade" })} style="margin-top:${i ? 12 : 16}px;font-size:25px;${i ? "" : `font-weight:780;color:${C.ours}`}">${r[0]}</div>` +
          `<div class="row" style="margin-top:6px"><div ${at(1, { w: r[3], a: "fade" })} style="width:${tw}px;height:34px;background:rgba(31,58,104,.06);border-radius:8px;position:relative">` +
          `<div ${at(1, { w: r[3], a: "grow", d: 0.1, dur: 0.9 })} data-w="${Math.max(4, r[1] / 100 * tw).toFixed(0)}" style="position:absolute;left:0;top:0;height:34px;background:${r[2]};border-radius:8px"></div>` +
          `<div ${at(1, { w: r[3], a: "fade", d: 0.6 })} style="position:absolute;left:${(r[1] / 100 * tw + 12).toFixed(0)}px;top:0;line-height:34px;font-size:26px;font-weight:700;${i ? "" : `color:${C.ours}`}">${r[1].toFixed(1)}</div></div></div>`).join("") +
        `<div ${at(1, { w: "thirty", a: "fade" })} style="position:relative;width:${tw}px;height:26px;font-size:21px;color:${C.mute}"><span style="position:absolute;left:0;top:2px">0</span><span style="position:absolute;right:0;top:2px">100</span></div>`,
        1150, 588, 650, 302, 1, { pad: 24 });
  };

  S.qual = () => {
    const TN = { HC: ["Hidden-Source Counting", 2], HI: ["Hidden-Source Identification", 2], EC: ["Emission Check", 0] }, W = 825;
    return [D.qual[1], D.qual[2]].map((q, i) => {
      const t = TN[q.task], ok = q.correct, b = q.belief[0].replace("Sniff 1: ", "").split("; "), x = 120 + i * 855, k = i + 1;
      const short = (o) => o.replace(": every smell in this sniff has a source in view", "");
      return card(`<div class="row" style="align-items:flex-start"><div style="flex:none;width:330px;height:248px;border-radius:12px;background:url('${A}q${k}.jpg') center/cover"></div>` +
          `<div style="margin-left:24px"><span class="chip" style="background:${AB[t[1]][1]};color:${AB[t[1]][2]};font-size:23px;margin:0"><b>${q.task}</b>&nbsp; ${t[0]}</span>` +
          `<div style="margin-top:14px;font-size:27px;font-weight:600;line-height:1.3">${q.question}</div></div></div>` +
          `<div class="lab" style="margin-top:26px;font-size:20px;color:${C.ours}">Belief of SniffTrace</div>` +
          `<div class="mono" style="margin-top:10px;font-size:24px;line-height:1.5;min-height:112px">${b.map((y, j) => j ? y : `<b style="color:${C.ours}">${y}</b>`).join(";<br>")}</div>` +
          `<div style="margin-top:6px;font-size:24px;color:${C.mute}">true set: <i style="color:${C.ink}">${q.truth[0]}</i></div>` +
          `<div ${at(i, { w: i ? "wrong" : "right", a: "pop", dur: 0.4 })} style="margin-top:18px">${chip((ok ? "&#10003;" : "&#10007;") + "&nbsp; " + short(q.options[q.chosen]), ok ? "ok" : "bad", "font-size:28px;margin:0;padding:9px 22px")}` +
          (ok ? "" : `<span style="margin-left:16px;font-size:24px;color:${C.mute}">correct: ${short(q.options[q.ok])}</span>`) + `</div>`,
          x, 232, W, 640, i, { pad: 28, style: ok ? "" : `border-color:${C.priorL};border-width:2.5px;` });
    }).join("");
  };

  S.analysis = () => {
    const P = (t, x, w, c) => card(`<div class="lab" style="color:${C.navy}">${t}</div>`, x, 228, w, 662, c, { pad: 24 });
    const BB = [["Qwen3.5-4B", 73.7, 86.3, 12.6], ["Qwen3.5-9B", 73.4, 85.0, 11.7], ["Gemma-4-E4B", 73.6, 79.9, 6.3], ["SmolVLM2-2.2B", 70.7, 78.9, 8.3], ["SmolVLM2-0.5B", 59.4, 62.7, 3.3]];
    const AL = [["w/o associative context", 83.6, 2.7], ["w/o batch inventory", 84.0, 2.4], ["w/o familiarity gate", 81.9, 4.4, "strictly online"], ["w/o labeled batches", 77.7, 8.6], ["w/o stream", 73.7, 12.6, "", "twelve"]];
    let s = P("Ablation &middot; drop in main accuracy", 120, 590, 0) + P("Stream gain per backbone", 730, 520, 0) + P("Stream length &middot; questions", 1270, 530, 0) +
      txt(`SniffTrace &nbsp;<b style="font-size:34px">86.3</b> <span class="small" style="font-size:22px;font-weight:500;margin-left:10px">Qwen3.5-4B</span>`, 146, 290, 540, 0, { d: 0.2, style: `font-size:26px;font-weight:760;color:${C.ours}` });
    AL.forEach((a, i) => {
      const yy = 370 + i * 96, dl = 0.4 + i * 0.2, w = a[2] * 17;
      s += txt(a[0] + (a[3] ? ` <span style="color:${C.mute};margin-left:6px">(${a[3]})</span>` : ""), 146, yy, 540, 0, { d: dl, a: "fade", style: "font-size:24px;white-space:nowrap" }) +
        `<div class="abs" ${at(0, { d: dl + 0.1, a: "grow", dur: 0.8 })} data-w="${w.toFixed(0)}" style="left:146px;top:${yy + 38}px;height:26px;background:${i === 4 ? C.ours : C.ours2};border-radius:7px;"></div>` +
        txt(`<b>&minus;${a[2].toFixed(1)}</b> <span class="small" style="margin-left:10px;font-size:23px">${a[1].toFixed(1)}</span>`, 146 + w + 12, yy + 34, 200, 0, { d: dl + 0.6, a: "fade", style: `font-size:25px;color:${C.ours}` }) +
        (a[4] ? `<div class="abs" ${at(0, { w: a[4], a: "fade", ...(i === 4 ? { out: 99 } : {}) })} style="${box(134, yy - 8, 562, 84)}border:3px solid ${C.ours};border-radius:12px;"></div>` : "");
    });
    BB.forEach((b, i) => {
      const yy = 304 + i * 104, x0 = 756, tw = 380, wa = tw * b[1] / 100, wb = tw * b[2] / 100;
      s += txt(b[0], x0, yy, 400, 1, { d: 0.2 + i * 0.2, a: "fade", style: `font-size:24px` }) +
        `<div class="abs" ${at(1, { d: 0.2 + i * 0.2, a: "fade" })} style="${box(x0, yy + 36, tw, 30)}background:rgba(31,58,104,.06);border-radius:8px;"></div>` +
        `<div class="abs" ${at(1, { d: 0.5 + i * 0.2, a: "grow", dur: 0.9 })} data-w="${wb.toFixed(1)}" style="left:${x0}px;top:${yy + 36}px;height:30px;background:${C.ours};border-radius:8px;"></div>` +
        `<div class="abs" ${at(1, { d: 0.3 + i * 0.2, a: "grow", dur: 0.7 })} data-w="${wa.toFixed(1)}" style="left:${x0}px;top:${yy + 36}px;height:30px;background:${C.oursL};border-radius:8px 0 0 8px;"></div>` +
        txt("+" + b[3].toFixed(1) + `<span style="font-weight:500;font-size:21px;color:${C.mute};margin-left:10px">${b[2].toFixed(1)}</span>`, x0 + wb + 10, yy + 34, 150, 1, { d: 1.1 + i * 0.2, a: "fade", style: `font-size:25px;font-weight:760;color:${C.ours};line-height:34px;white-space:nowrap` });
    });
    s += txt(`<span style="color:${C.oursL};font-size:30px">&#9632;</span> w/o stream &nbsp; <span style="color:${C.ours};font-size:30px">&#9632;</span> SniffTrace`, 756, 836, 480, 1, { d: 1.2, cls: "small", a: "fade", style: "font-size:24px" });
    const GX = 1296, GY = 300, GW = 480, GH = 440, XS = [70, 185, 300, 430], N = ["100", "300", "1,000", "10,000"], WI = [71.2, 73.8, 79.7, 86.3], WO = [74.6, 74.8, 73.7, 73.7];
    const yv = (v) => (GH - 60 - (v - 68) * (GH - 100) / 20).toFixed(1), line = (V) => "M" + V.map((v, i) => `${XS[i]} ${yv(v)}`).join(" L");
    s += `<svg class="abs" style="${box(GX, GY)}" width="${GW}" height="${GH}" viewBox="0 0 ${GW} ${GH}">` +
      `<rect x="46" y="${yv(88)}" width="${(XS[1] + XS[2]) / 2 - 46 - 20}" height="${yv(68) - yv(88)}" rx="10" fill="${C.navy}" fill-opacity=".06" ${at(2, { w: "three", a: "fade" })}/>` +
      `<text x="58" y="${+yv(86) + 6}" font-size="21" font-weight="600" fill="${C.mute}" ${at(2, { w: "three", a: "fade" })}>100&#8211;300</text>` +
      `<text x="58" y="${+yv(86) + 32}" font-size="21" font-weight="600" fill="${C.mute}" ${at(2, { w: "three", a: "fade" })}>questions</text>` +
      [70, 75, 80, 85].map((v) => `<g ${at(2, { a: "fade" })}><line x1="46" x2="${GW - 6}" y1="${yv(v)}" y2="${yv(v)}" stroke="${C.grid}" stroke-width="1.5"/><text x="36" y="${yv(v)}" text-anchor="end" dominant-baseline="central" font-size="22" fill="${C.mute}">${v}</text></g>`).join("") +
      N.map((n, i) => `<text x="${XS[i]}" y="${GH - 22}" text-anchor="middle" font-size="23" fill="${C.ink}" ${at(2, { a: "fade" })}>${n}</text>`).join("") +
      `<path d="${line(WO)}" pathLength="1" fill="none" stroke="${C.ours2}" stroke-width="4" stroke-dasharray=".03 .025" ${at(2, { a: "fade", d: 0.3, dur: 0.8 })}/>` +
      `<path d="${line(WI)}" pathLength="1" fill="none" stroke="${C.ours}" stroke-width="6" stroke-dasharray="1" ${at(2, { a: "draw", d: 0.8, dur: 1.8 })}/>` +
      WO.map((v, i) => `<circle cx="${XS[i]}" cy="${yv(v)}" r="7" fill="#fff" stroke="${C.ours2}" stroke-width="3.5" ${at(2, { a: "fade", d: 0.4 })}/>`).join("") +
      WI.map((v, i) => `<g ${at(2, { a: "fade", d: 0.9 + i * 0.45 })}><circle cx="${XS[i]}" cy="${yv(v)}" r="9" fill="${C.ours}"/>` +
        `<text x="${XS[i] + (i === 0 ? 12 : i === 2 ? -30 : 0)}" y="${+yv(v) + (i < 2 ? 36 : i === 2 ? -24 : -20)}" text-anchor="middle" font-size="24" font-weight="760" fill="${C.ours}">${v.toFixed(1)}</text></g>`).join("") +
      WO.map((v, i) => i < 2 ? `<text x="${XS[i]}" y="${+yv(v) - 16}" text-anchor="middle" font-size="22" fill="${C.ours2}" ${at(2, { a: "fade", d: 0.5 })}>${v.toFixed(1)}</text>` : "").join("") +
      `<text x="${XS[3] + 14}" y="${+yv(73.7) + 32}" text-anchor="end" font-size="22" fill="${C.ours2}" ${at(2, { a: "fade", d: 0.5 })}>w/o stream 73.7</text></svg>` +
      txt("ten random sub-streams per length; 10,000 is the full test stream", 1296, 760, 480, 2, { d: 1.4, cls: "small", a: "fade", style: "font-size:22px" });
    return s;
  };

  S.robust = () => {
    const DD = [["Darkness", [[87.6, 76.9, 10.7], [85.4, 77.1, 8.3], [81.2, 72.1, 9.0], [71.0, 63.7, 7.4]], "dark"], ["Haze", [[87.6, 76.9, 10.7], [87.1, 77.5, 9.6], [78.0, 68.5, 9.6], [71.0, 65.5, 5.5]], "haze"],
                ["Occlusion", [[89.1, 77.0, 12.0], [88.6, 77.5, 11.2], [87.8, 76.6, 11.2], [80.3, 70.2, 10.1]], "occl"]];
    const base = 592, HM = 3.0, TW = 116, TH = 77;      // px per point; thumbnails under the bars
    let s = "";
    DD.forEach((d, k) => {
      const x0 = 120 + k * 570;
      s += card(`<div class="lab" style="color:${C.navy}">${d[0]}</div>`, x0, 228, 540, 554, 0, { d: k * 0.35, pad: 20 });
      d[1].forEach((v, i) => {
        const xx = x0 + 22 + i * 126, dl = k * 0.25 + i * 0.1;
        s += img(A + `vis_${i ? d[2] + i : "clear"}.jpg`, xx, 640, TW, TH, 0, { d: k * 0.35 + 0.3 + i * 0.12, style: "border-radius:8px;" }) +
          txt(i ? "level " + i : "clear", xx, 722, TW, 0, { d: k * 0.35 + 0.3 + i * 0.12, a: "fade", style: `text-align:center;font-size:23px` }) +
          `<div class="abs" ${at(1, { w: "adds", a: "growv", d: dl, dur: 0.6 })} data-h="${(v[0] * HM).toFixed(1)}" data-base="${base}" style="left:${xx + 10}px;width:46px;background:${C.ours};border-radius:8px 8px 0 0;"></div>` +
          `<div class="abs" ${at(1, { w: "adds", a: "growv", d: dl, dur: 0.6 })} data-h="${(v[1] * HM).toFixed(1)}" data-base="${base}" style="left:${xx + 60}px;width:46px;background:${C.oursL};border-radius:8px 8px 0 0;"></div>` +
          txt(v[0].toFixed(1), xx - 4, base - v[0] * HM - 32, 74, 1, { w: "adds", d: dl + 0.6, a: "fade", style: `font-size:22px;font-weight:700;color:${C.ours};text-align:center` }) +
          txt("+" + v[2].toFixed(1), xx, base + 6, TW, 1, { w: "adds", d: dl + 0.8, a: "fade", style: `text-align:center;font-size:25px;` + (i ? `font-weight:780;color:${C.ours}` : `font-weight:600;color:${C.mute}`) });
      });
      s += `<div class="abs" ${at(0, { a: "fade", d: k * 0.35 + 0.3 })} style="${box(x0 + 16, base, 508, 0)}border-top:2px solid ${C.navy};"></div>`;
    });
    return s + txt(`<span style="color:${C.ours};font-size:30px">&#9632;</span> SniffTrace &nbsp; <span style="color:${C.oursL};font-size:30px">&#9632;</span> w/o stream &nbsp;&middot;&nbsp; accuracy (%) and <b style="color:${C.ours}">+ gain of the stream</b>`, 120, 798, 1000, 1, { w: "adds", d: 0.4, a: "fade", style: "font-size:24px" }) +
      txt("Qwen3.5-4B, trained on clear images; gains from unrounded accuracies", 120, 846, 1020, 0, { d: 1.0, a: "fade", cls: "small", style: "font-size:22px" }) +
      card(`<div class="row" style="font-size:29px"><span class="lab" style="color:${C.sme};width:250px">Swapped sniffs</span><span>86.3 &nbsp;&#10132;&nbsp; <b style="color:${C.sme}">38.2</b></span>` +
        `<span class="small" style="margin-left:22px;font-size:24px">chance 33.3</span></div>`, 1150, 800, 650, 84, 2, { pad: 22 });
  };

  S.end = () => {
    const T = [["SniffQA, the benchmark", "30K questions &middot; 16 tasks<br>hidden sources by design"], ["Perception is the bottleneck", "single-sniff encoders: under 7% exact<br>on unseen mixtures"],
               ["SniffTrace, the method", "86.3% accuracy<br>76.0% on unseen mixtures"]];
    return `<div class="abs" ${at(0, { a: "up", dur: 0.9 })} style="${box(660, 120, 600, 150)}background:url('${F}logo.png') center/contain no-repeat;"></div>` +
      txt("Reasoning with smell about what a scene hides", 260, 306, 1400, 0, { d: 0.5, style: "text-align:center;font-size:42px;font-weight:600;" }) +
      T.map((t, i) => card(`<div class="h2" style="color:${C.ours};font-size:31px">${t[0]}</div><div class="p" style="margin-top:14px;font-size:25px;color:${C.mute}">${t[1]}</div>`,
        180 + i * 530, 420, 500, 200, 0, { d: 1.2 + i * 0.5, style: "text-align:center" })).join("") +
      `<div class="abs" style="${box(110, 664, 1700)}text-align:center;white-space:nowrap">` +
      [["Dataset and code: to be released", 1, "released", "navy"], ["Data sample: on the project page", 1, "sample", "ours"], ["More details: in the paper", 2, "details", "navy"]].map((t) =>
        `<span ${at(t[1], { w: t[2], a: "pop", dur: 0.4 })} style="display:inline-block">${chip(t[0], t[3], "font-size:26px;font-weight:650;padding:11px 26px;margin:0 10px")}</span>`).join("") + `</div>` +
      rule(764, 0, { d: 2.2 }) + logos(748, 806, 92, 0, { d: 2.4, a: "fade", dur: 0.9 });
  };

  const CAPMAX = 84;
  function subtitle(text, i, dur, words) {
    const part = (h, a, b) => (b === null ? `<div class="cap" data-cue="${i}" data-anim="fade" data-dur="0.3"${a ? ` data-delay="${a}"` : ""} data-out="${i + 1}"><span class="capt">${h}</span></div>`
      : `<div class="cap" data-cue="${i}" data-anim="cover" data-delay="${b}" data-dur="0.2"><span class="capt" data-cue="${i}" data-anim="fade" data-dur="0.3"${a ? ` data-delay="${a}"` : ""}>${h}</span></div>`);
    const n = Math.ceil(text.length / CAPMAX);
    if (n < 2) return part(text, 0, null);
    const cuts = [];                                  // a part ends before cuts[k]; the next one starts one character later
    for (let k = 1; k < n; k++) {
      const target = text.length * k / n;
      let best = -1;
      for (const m of text.matchAll(/[,;:.?] /g)) if (Math.abs(m.index - target) <= 20 && (best < 0 || Math.abs(m.index - target) < Math.abs(best - target))) best = m.index;
      if (best < 0) { const p = text.lastIndexOf(" ", target), q = text.indexOf(" ", target); best = (q < 0 || target - p <= q - target ? p : q) - 1; }
      cuts.push(best + 1);
    }
    const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
    const start = (pos) => {                          // when the voice reaches the word at pos
      const te = dur * pos / text.length, key = norm(text.slice(pos).split(" ")[0]);
      let t = te, bd = 1.5;
      if (key.length > 1 && !/[0-9]/.test(key)) for (const w of words || []) if (norm(w[0]).startsWith(key) && Math.abs(w[1] - te) < bd) { bd = Math.abs(w[1] - te); t = w[1]; }
      return Math.max(0, t - 0.05).toFixed(2);
    };
    const pos = [0].concat(cuts.map((c) => c + 1)), ts = pos.map((p, k) => (k ? start(p) : 0));
    return pos.map((p, k) => part(text.slice(p, k < n - 1 ? cuts[k] : text.length).trim(), ts[k], k < n - 1 ? ts[k + 1] : null)).join("");
  }

  window.buildScenes = function (script, timeline) {
    const stage = document.getElementById("stage"), by = {};
    ((timeline && timeline.scenes) || []).forEach((s) => { by[s.id] = s; });
    stage.innerHTML = script.map((sc) => {
      const head = sc.title ? `<div class="kicker">${sc.kicker}</div><div class="title">${sc.title}</div>` : "";
      const caps = (sc.title || sc.card) ? sc.cues.map((c, i) => subtitle(c.text, i, ((by[sc.id] || {}).durs || [])[i] || 6, ((by[sc.id] || {}).words || [])[i])).join("") : "";
      return `<div class="scene" id="s-${sc.id}">${head}${S[sc.id]()}${caps}</div>`;
    }).join("");
  };
})();

