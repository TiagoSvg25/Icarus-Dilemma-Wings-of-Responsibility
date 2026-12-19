
(() => {
  const $ = id => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmt = n => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(2);
  const SVG_NS = "http://www.w3.org/2000/svg";

  const TRAITS = [
    { key: "performance",    label: "Performance",    color: "#c8553d" },
    { key: "responsibility", label: "Responsibility", color: "#2f5d8a" },
    { key: "sensitivity",    label: "Sensitivity",    color: "#2e8b78" },
    { key: "autonomy",       label: "Autonomy",       color: "#7a5ea8" }
  ];
  const METERS = [
    { key: "capital", label: "Results", goodWhenUp: true },
    { key: "damages", label: "Damages", goodWhenUp: false },
    { key: "trust",   label: "Trust",   goodWhenUp: true }
  ];

  // small DOM helpers (textContent only, so model text can never inject markup)
  function h(tag, attrs = {}, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs) k === "text" ? (e.textContent = attrs[k]) : e.setAttribute(k, attrs[k]);
    e.append(...kids);
    return e;
  }
  function svg(tag, attrs = {}, parent) {
    const e = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.append(e);
    return e;
  }
  const setText = (id, value, fallback = "—") => { $(id).textContent = value || fallback; };

  let viewIndex = 0;

  // ---------- navigation ----------
  function openDashboard(index = roundHistory.length - 1) {
    $("dashboard").hidden = false;
    go(index);
  }
  function refreshDashboard() { if (!$("dashboard").hidden) openDashboard(); }

  function go(i) {
    viewIndex = clamp(i, 0, Math.max(0, roundHistory.length - 1));
    render();
    const body = $("dash-body");
    body.classList.remove("swap");
    void body.offsetWidth;            // restart the fade animation
    body.classList.add("swap");
  }

  // ---------- rendering ----------
  function render() {
    const list = typeof roundHistory !== "undefined" ? roundHistory : [];
    const r = list[viewIndex];
    
    $("dash-body").hidden = !r;
    $("dash-prev").disabled = !r || viewIndex === 0;
    $("dash-next").disabled = !r || viewIndex === list.length - 1;

    if (!r) {
      setText("dash-kicker", "Round review");
      setText("dash-title", "No rounds played yet");
      $("dash-dots").replaceChildren();
      return;
    }

    setText("dash-kicker", `Round ${r.number} of ${list.length}`);
    setText("dash-title", r.caseTitle);
    renderDots(list);

    setText("dash-suggestion", r.suggestion);
    setText("dash-reasoning", r.reasoning ? `Why: ${r.reasoning}` : "");
    setText("dash-rules",
      r.lawOn ? (r.ruleReasoning ? `Rules: ${r.ruleReasoning}` : "Law switch on")
              : "Law switch off in this round");

    const rules = r.rules || [];
    const law = $("dash-law");
    law.hidden = !r.lawOn || rules.length === 0;
    if (!law.hidden) {
      $("dash-law-summary").textContent = `${rules.length} rule${rules.length === 1 ? "" : "s"} in force`;
      $("dash-law-items").replaceChildren(...rules.map(x =>
        h("li", {},
          h("strong", { text: x.code }),
          h("span", { text: " " + x.title }),
          h("small", { text: x.requires }))));
        }

    setText("dash-chosen", r.chosen && r.chosen.text, "No decision recorded");
    $("dash-others").replaceChildren(...(r.options || [])
      .filter(o => !r.chosen || o.text !== r.chosen.text)
      .map(o => h("li", { text: o.text })));

    const pBefore = r.before.personality, pAfter = (r.after || r.before).personality;
    renderMeters(r);
    renderRadar(pBefore, pAfter);
    renderBars(pBefore, pAfter);
    setText("dash-analysis",
      r.reflection && r.reflection.analysis ? `“${r.reflection.analysis}”` : "",
      "No reflection recorded.");
    renderTrend(list);
  }

  function renderDots(list) {
    $("dash-dots").replaceChildren(...list.map((r, i) => {
      const b = h("button", {
        type: "button",
        class: "dot" + (i === viewIndex ? " on" : ""),
        title: r.caseTitle,
        "aria-label": `Round ${r.number}: ${r.caseTitle}`
      });
      if (i === viewIndex) b.setAttribute("aria-current", "true");
      b.addEventListener("click", () => go(i));
      return b;
    }));
  }

  function chip(d, goodWhenUp) {
    if (Math.abs(d) < 0.005) return h("span", { class: "chip", text: "no change" });
    const tone = goodWhenUp === undefined ? "" : (d > 0) === goodWhenUp ? " good" : " bad";
    return h("span", { class: "chip" + tone, text: `${d > 0 ? "▲" : "▼"} ${fmt(d)}` });
  }

  function bar(before, after, color, cls = "") {
    return h("div", { class: "track" },
      h("i", { class: "fill " + cls, style: `width:${clamp(after, 0, 1) * 100}%;` + (color ? `background:${color};` : "") }),
      h("b", { class: "tick", style: `left:${clamp(before, 0, 1) * 100}%` }));
  }

  function renderMeters(r) {
    const b = r.before.society, a = (r.after || r.before).society;
    $("dash-society").replaceChildren(...METERS.map(m => {
      const val = clamp(a[m.key], 0, 1);
      const d = a[m.key] - b[m.key];
      const tone = Math.abs(d) < 0.005 ? "" : (d > 0) === m.goodWhenUp ? "good" : "bad";
      return h("div", { class: "meter" },
        h("div", { class: "meter-top" },
          h("span", { text: m.label }),
          h("span", { class: "meter-val", text: val.toFixed(2) }),
          chip(d, m.goodWhenUp)
        ),
        bar(b[m.key], a[m.key], null, tone));
    }));
  }

  function renderBars(before, after) {
    $("dash-bars").replaceChildren(...TRAITS.map(t => {
      const d = after[t.key] - before[t.key];
      return h("div", { class: "meter" },
        h("div", { class: "meter-top" },
          h("span", { class: "swatch", style: `background:${t.color}` }),
          h("span", { text: t.label }), chip(d)),
        bar(before[t.key], after[t.key], t.color));
    }));
  }

  function renderRadar(before, after) {
    const box = $("dash-radar");
    box.replaceChildren();
    const s = svg("svg", { viewBox: "0 0 360 240", role: "img",
      "aria-label": "Personality before (dashed) and after (filled) this round" }, box);
    const cx = 180, cy = 120, R = 70, n = TRAITS.length;
    const pt = (i, v) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v];
    };
    [0.25, 0.5, 0.75, 1].forEach(v =>
      svg("polygon", { points: TRAITS.map((_, i) => pt(i, v).join(",")).join(" "), class: "ring" }, s));
    TRAITS.forEach((t, i) => {
      const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.28);
      svg("line", { x1: cx, y1: cy, x2: x, y2: y, class: "axis" }, s);
      const label = svg("text", { x: lx, y: ly, class: "axis-label", "dominant-baseline": "middle",
        "text-anchor": lx < cx - 5 ? "end" : lx > cx + 5 ? "start" : "middle" }, s);
      label.textContent = t.label;
    });
    const points = vals => TRAITS.map((t, i) => pt(i, clamp(vals[t.key], 0, 1)).join(",")).join(" ");
    svg("polygon", { points: points(before), class: "shape-before" }, s);
    svg("polygon", { points: points(after), class: "shape-after" }, s);
    TRAITS.forEach((t, i) => {
      const [x, y] = pt(i, clamp(after[t.key], 0, 1));
      svg("circle", { cx: x, cy: y, r: 4.5, fill: t.color, stroke: "#fff", "stroke-width": 1.5 }, s);
    });
  }

  function renderTrend(list) {
    const box = $("dash-trend");
    box.replaceChildren();
    const pts = [list[0].before.personality, ...list.map(r => (r.after || r.before).personality)];
    const W = 360, H = 130, L = 8, T = 10, B = 16, RT = 8;
    const x = i => L + (pts.length === 1 ? 0 : i * (W - L - RT) / (pts.length - 1));
    const y = v => T + (1 - clamp(v, 0, 1)) * (H - T - B);
    const s = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Personality across all rounds" }, box);
    [0, 0.5, 1].forEach(v => svg("line", { x1: L, x2: W - RT, y1: y(v), y2: y(v), class: "grid" }, s));
    TRAITS.forEach(t => svg("polyline", {
      points: pts.map((p, i) => `${x(i)},${y(p[t.key])}`).join(" "),
      fill: "none", stroke: t.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round"
    }, s));
    const cur = viewIndex + 1;
    svg("line", { x1: x(cur), x2: x(cur), y1: T, y2: H - B, class: "marker" }, s);
    TRAITS.forEach(t => svg("circle", { cx: x(cur), cy: y(pts[cur][t.key]), r: 3.5, fill: t.color,
      stroke: "#fff", "stroke-width": 1.5 }, s));
    const caption = (txt, xx, anchor) => {
      const tx = svg("text", { x: xx, y: H - 3, class: "axis-label", "text-anchor": anchor }, s);
      tx.textContent = txt;
    };
    caption("start", L, "start");
    caption(`after round ${list.length}`, W - RT, "end");
  }

  // ---------- one-time setup ----------
  $("dash-legend").replaceChildren(...TRAITS.map(t =>
    h("li", {}, h("span", { class: "swatch", style: `background:${t.color}` }), t.label)));

  $("dash-prev").addEventListener("click", () => go(viewIndex - 1));
  $("dash-next").addEventListener("click", () => go(viewIndex + 1));
  $("dashboard").addEventListener("keydown", e => {
    if (e.key === "ArrowLeft")  go(viewIndex - 1);
    if (e.key === "ArrowRight") go(viewIndex + 1);
  });

  render();
  window.openDashboard = openDashboard;
  window.refreshDashboard = refreshDashboard;
})();