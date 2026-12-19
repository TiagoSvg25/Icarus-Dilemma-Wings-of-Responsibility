
(() => {
  const $ = id => document.getElementById(id);

  const TOPICS = {
    militar: "Military", saude: "Health", ambiente: "Environment", trabalho: "Work and economy",
    redes: "Social networks", seguranca: "Public security", educacao: "Education", justica: "Justice"
  };
  const COLORS = {
    militar: "#8b2626", saude: "#2a8a73", ambiente: "#5f8f2f", trabalho: "#b9770e",
    redes: "#2c6fa3", seguranca: "#55509a", educacao: "#b4527a", justica: "#4b5563"
  };

  // text is always set with textContent, so case or model text can never inject markup
  function h(tag, attrs = {}, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs) k === "text" ? (e.textContent = attrs[k]) : e.setAttribute(k, attrs[k]);
    e.append(...kids);
    return e;
  }
  const fold = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const paras = text => String(text || "").split(/\n\n+/).filter(Boolean).map(t => h("p", { text: t }));
  const block = (label, ...kids) => h("div", { class: "case-block" }, h("h4", { text: label }), ...kids);
  const safeUrl = u => (/^https?:\/\//i.test(u) ? u : null);

  let entries = [];
  let topic = "all";
  let query = "";
  const openIds = new Set();

  const playedSet = () =>
    new Set((typeof roundHistory !== "undefined" ? roundHistory : []).map(r => r.caseId));

  function build() {
    entries = caseStudies.map(c => {
      const link = (typeof CASE_LINKS !== "undefined" && CASE_LINKS[c.rule_link]) || null;
      const area = link ? link.area : null;
      const rules = link
        ? link.regras.map(code => ({ code, ...(RULES[code] || {}) })).filter(r => r.titulo)
        : [];
      const gaps = area && typeof LOOPHOLES !== "undefined" ? LOOPHOLES[area] || [] : [];
      const hay = fold([
        c.title, c.scenario, c.outcome, c.goal, TOPICS[area], link && link.nome, link && link.lacuna,
        ...rules.flatMap(r => [r.code, r.titulo, r.exige, r.criterio]),
        ...(c.fonts || []).map(f => f.title)
      ].join(" "));
      return { c, link, area, rules, gaps, hay };
    });
  }

  function matches(e, played) {
    if (topic === "played" && !played.has(e.c.id)) return false;
    if (topic !== "all" && topic !== "played" && e.area !== topic) return false;
    return fold(query).split(/\s+/).filter(Boolean).every(t => e.hay.includes(t));
  }

  function card(e, isPlayed) {
    const { c, link, area, rules, gaps } = e;
    const id = `case-${c.id}`;
    const d = h("details", { class: "case-card", id });
    if (openIds.has(id)) d.open = true;
    d.addEventListener("toggle", () => (d.open ? openIds.add(id) : openIds.delete(id)));

    d.append(h("summary", {},
      h("span", { class: "case-dot", style: `background:${COLORS[area] || "#5d6b78"}` }),
      h("span", { class: "case-main" },
        h("span", { class: "case-topic", text: TOPICS[area] || "Other" }),
        h("span", { class: "case-title", text: c.title })),
      isPlayed ? h("span", { class: "case-played", text: "Played" }) : ""));

    const left = h("div", { class: "case-col" },
      block("The case", ...paras(c.scenario)),
      block("What happened", ...paras(c.outcome)));

    const right = h("div", { class: "case-col" });
    if (c.goal) right.append(block("Icarus's goal in this case", h("p", { text: c.goal })));

    if (rules.length) {
      right.append(block("Rules that apply",
        h("ul", { class: "rule-list" }, ...rules.map(r =>
          h("li", {},
            h("span", { class: "rule-code", text: r.code }),
            h("strong", { text: r.titulo }),
            h("p", { text: r.exige }),
            h("small", { text: `How it is assessed: ${r.criterio}` }))))));
    } else {
      right.append(block("Rules that apply", h("p", { class: "muted", text: "No rules are linked to this case." })));
    }
    if (link && link.lacuna) right.append(block("Note on this case", h("p", { text: link.lacuna })));

    if ((c.fonts || []).length) {
      left.append(block("Sources", h("ul", { class: "source-list" }, ...c.fonts.map(f => {
        const url = safeUrl(f.url);
        return h("li", {}, url
          ? h("a", { href: url, target: "_blank", rel: "noopener noreferrer", text: f.title })
          : h("span", { text: f.title }));
      }))));
    }

    if (gaps.length) {
      left.append(h("details", { class: "gaps" },
        h("summary", { text: `Exceptions and gaps in this area (${gaps.length})` }),
        h("ul", {}, ...gaps.map(g =>
          h("li", {}, h("strong", { text: g.nome }), h("span", { text: g.descricao }),
            h("em", { text: `Risk: ${g.risco}` }))))));
    }

    d.append(h("div", { class: "case-body" }, left, right));
    return d;
  }

  function renderChips(played) {
    const counts = { all: entries.length, played: entries.filter(e => played.has(e.c.id)).length };
    entries.forEach(e => { if (e.area) counts[e.area] = (counts[e.area] || 0) + 1; });

    const defs = [{ key: "all", label: "All" }];
    if (counts.played) defs.push({ key: "played", label: "Played" });
    Object.keys(TOPICS).filter(k => counts[k]).forEach(k => defs.push({ key: k, label: TOPICS[k] }));
    if (!defs.some(d => d.key === topic)) topic = "all";

    $("library-topics").replaceChildren(...defs.map(d => {
      const b = h("button", { type: "button", class: "chip", "aria-pressed": String(topic === d.key) },
        ...(COLORS[d.key] ? [h("i", { style: `background:${COLORS[d.key]}` })] : []),
        d.label, h("span", { class: "chip-n", text: String(counts[d.key]) }));
      b.addEventListener("click", () => { topic = d.key; render(); });
      return b;
    }));
  }

  function render() {
    const played = playedSet();
    renderChips(played);
    const list = entries.filter(e => matches(e, played));
    $("library-list").replaceChildren(...list.map(e => card(e, played.has(e.c.id))));
    $("library-count").textContent = `${list.length} of ${entries.length} cases`;
    $("library-empty").hidden = list.length > 0;
  }

  function openFromHash() {
    const m = /^#case-(\d+)$/.exec(location.hash);
    if (!m) return;
    openIds.add(`case-${m[1]}`);
    topic = "all";
    query = "";
    $("library-search").value = "";
    render();
    const el = $(`case-${m[1]}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- setup ----------
  if (typeof caseStudies === "undefined") {
    $("library-count").textContent = "Case data is not loaded.";
    return;
  }
  build();

  $("library-search").addEventListener("input", e => { query = e.target.value; render(); });
  $("library-clear").addEventListener("click", () => {
    query = ""; topic = "all"; $("library-search").value = ""; render();
  });
  window.addEventListener("hashchange", openFromHash);

  render();
  openFromHash();

  window.refreshLibrary = render; 
})();