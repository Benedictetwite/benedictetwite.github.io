/* Site behaviour: language, theme, the TB forest plot. No tracking, no dependencies. */
(function () {
  "use strict";

  // ---------------------------------------------------------------- settings
  // Fill these in to show the matching buttons (they stay hidden while empty).
  var CONFIG = {
    demoUrl: "https://tb-cough-audio-screening-93muwjsonminsvmsojhvrv.streamlit.app/",      // Streamlit demo, e.g. "https://<app>.streamlit.app"
    linkedinUrl: "https://www.linkedin.com/in/b%C3%A9n%C3%A9dicte-twite-84288331a/"   // e.g. "https://www.linkedin.com/in/<profile>"
  };

  function showLink(id, url) {
    var a = document.getElementById(id);
    if (a && url) { a.href = url; a.hidden = false; }
  }
  showLink("demo-link", CONFIG.demoUrl);
  showLink("linkedin-link", CONFIG.linkedinUrl);

  // ---------------------------------------------------------------- language
  var FR = {
    skip: "Aller au contenu",
    nav_research: "Projets", nav_experience: "Parcours", nav_community: "Communauté", nav_contact: "Contact",
    hero_meta: "Kinshasa, RDC · Data analyst · Chercheuse en ML",
    hero_lead: "Je construis des systèmes d'apprentissage automatique pour la santé et je les évalue sans complaisance : des données gardées de côté jusqu'à la fin, des intervalles de confiance, et un compte rendu clair de ce qu'ils ne savent pas faire.",
    hero_sub: "Data Analyst chez Equity BCDC. Diplômée en informatique de l'Université Mapon. Co-organisatrice d'IndabaX RDC. Mon étude sur le dépistage de la tuberculose par la toux a été présentée en poster au Deep Learning Indaba 2026 à Lagos.",
    cta_research: "Lire l'étude sur la TB", cta_cv: "Télécharger le CV",
    sec_research: "Projets",
    r_title: "Un enregistrement de toux peut-il aider à dépister la tuberculose ?",
    r_intro: "La tuberculose tue plus d'un million de personnes par an, et beaucoup ne sont jamais testées. Un enregistrement de toux sur téléphone ferait un premier filtre peu coûteux, s'il fonctionne. J'ai testé cette idée sur les données CODA TB DREAM : 1 082 personnes de sept pays, 9 772 toux, avec une TB confirmée par des tests microbiologiques.",
    r_found: "Ce que j'ai trouvé",
    r_f1: "La toux porte un signal de TB réel mais faible : une AUC de <b class=\"num\">0,66</b> (IC 95 % 0,57–0,75) sur 217 personnes gardées de côté jusqu'à la fin.",
    r_f2: "Les informations cliniques font mieux seules (<b class=\"num\">0,77</b>). Leur ajouter l'audio ne change presque rien : <b class=\"num\">+0,008</b>.",
    r_f3: "Aucun modèle n'atteint la cible de l'OMS pour un test de triage, 90 % de sensibilité avec 70 % de spécificité. Le meilleur atteint <b class=\"num\">52 %</b> de spécificité.",
    r_f4: "Le score audio capte aussi le site d'enregistrement et le sexe de la personne. Chaque résultat est donc mesuré à l'intérieur de chaque pays.",
    r_method: "Méthode : validation croisée par participant · un jeu de test utilisé une seule fois, avec un protocole publié avant le calcul · embeddings wav2vec2 et régression logistique · intervalles de confiance par bootstrap · analyse des erreurs, des biais et de la robustesse au bruit.",
    r_demo: "Essayer la démo", r_poster: "Poster · Deep Learning Indaba 2026, Lagos",
    p_title: "Jeu de test mis de côté · AUC dans chaque pays",
    p_cap: "Points : estimation. Barres : intervalle de confiance à 95 % (bootstrap). Ligne pointillée : le hasard, qui est aussi ce qu'obtient le seul site d'enregistrement à l'intérieur d'un pays. Données : CODA TB DREAM.",
    p_table: "Afficher sous forme de tableau",
    t_model: "Modèle", t_sens: "Sensibilité", t_spec: "Spécificité",
    m_audio: "Toux (audio)", m_clin: "Informations cliniques", m_both: "Clinique + audio",
    sec_focus: "Ce sur quoi je veux travailler",
    f_title: "Une IA fiable dans les langues africaines",
    f_p1: "La plupart des tests de fiabilité et de sécurité des modèles de langue se font en anglais. Je veux mesurer comment ces systèmes se comportent dans des langues africaines peu dotées, dont les langues nationales de la RDC, et où ils échouent : des réponses fausses données avec assurance, des refus inégaux, des écarts de qualité entre groupes de locuteurs.",
    f_p2: "L'étude sur la TB m'a appris la méthode que je veux appliquer à ce travail : choisir la mesure qui correspond à l'usage réel, ne pas toucher aux données de test, chercher les raccourcis cachés, et publier les résultats faibles avec les bons.",
    sec_exp: "Parcours", exp_work: "Expérience", exp_edu: "Formation", exp_cert: "Certifications",
    e1_when: "Avr. 2026 – aujourd'hui",
    e1_desc: "J'analyse des données bancaires pour dégager des tendances et des pistes métier, je les nettoie et les valide, et je construis les rapports et tableaux de bord qui servent aux décisions.",
    e2_when: "Févr. 2026 – avr. 2026", e2_role: "Ingénieure en automatisation ML",
    e2_desc: "Conception de pipelines pour collecter, nettoyer, enrichir et standardiser les données, automatisation de leur préparation en Python et SQL, entraînement et réglage de modèles selon les besoins des clients.",
    e3_when: "Mai 2024 – juil. 2024", e3_role: "Stagiaire ingénieure logiciel",
    e3_desc: "Analyse des données de performance des équipements pour repérer les pertes d'efficacité et développement d'un logiciel de suivi des installations. Les changements qu'il a permis ont augmenté l'efficacité des installations de 20 %.",
    ed1_role: "Licence en informatique",
    ed1_desc: "Mention 77 %. Travail de fin d'études sur le dépistage de la tuberculose par la toux. Bourse d'excellence académique Matata Ponyo en 2021, 2022 et 2023.",
    ed2_role: "Diplôme d'État, Chimie-Biologie",
    ed2_desc: "Mention 77 %. Mathématiques, physique, chimie et biologie.",
    sec_com: "Communauté et distinctions",
    c_lead: "Engagement",
    c_l1: "Co-organisatrice des rencontres et conférences de la communauté d'apprentissage automatique en RDC : programme, communication avec les membres et logistique.",
    c_l2: "Vice-coordinatrice des étudiants : suivi des projets étudiants, des échéances et du lien avec l'administration.",
    c_events: "Conférences", c_e1: "Lagos, Nigeria · présentation d'un poster",
    c_awards: "Distinctions",
    c_a1t: "Premier prix, hackathon Hack4Trust", c_a2t: "Deuxième prix, hackathon",
    c_a3t: "Bourse d'excellence académique Matata Ponyo",
    sec_skills: "Compétences", s_ml: "Apprentissage automatique", s_eval: "évaluation de modèles et analyse des erreurs",
    s_data: "Données", s_pipe: "nettoyage de données et pipelines, tableaux de bord",
    s_work: "Travail en équipe", s_people: "Coordination de projets, organisation d'événements, rédaction et présentation claires, travail d'équipe",
    sec_contact: "Contact", ct_title: "Parlons-en",
    ct_p: "Je suis ouverte aux postes de recherche, aux programmes de master et doctorat, et aux postes en données et en apprentissage automatique. Le plus rapide est de m'écrire.",
    foot: "Kinshasa, RDC · Sans cookies, sans pistage"
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var EN = {};
  nodes.forEach(function (n) { var k = n.dataset.i18n; if (!(k in EN)) EN[k] = n.innerHTML; });
  var lang = "en";

  function setLang(l) {
    lang = l === "fr" ? "fr" : "en";
    var dict = lang === "fr" ? FR : EN;
    nodes.forEach(function (n) { var v = dict[n.dataset.i18n]; if (v != null) n.innerHTML = v; });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
    if (plot) plot.relabel();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  // ---------------------------------------------------------------- theme
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  function isDark() {
    var t = root.dataset.theme;
    return t === "dark" || (t === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  themeBtn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------------------------------------------------------------- nav border
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------------------------------------------------------------- forest plot
  // Held-out test set, within-country AUC with 95% bootstrap CI (reports/metrics/final_test_results.csv).
  var ROWS = [
    { key: "m_audio", auc: 0.659, lo: 0.570, hi: 0.753, sens: 93.2, spec: 15.2, ref: 87.1 },
    { key: "m_clin", auc: 0.773, lo: 0.696, hi: 0.847, sens: 91.5, spec: 51.9, ref: 59.9 },
    { key: "m_both", auc: 0.777, lo: 0.699, hi: 0.853, sens: 91.5, spec: 48.1, ref: 62.7 }
  ];
  var READ = {
    en: { hint: "Point at a model to read its numbers.", sens: "sensitivity", spec: "specificity", ref: "referred for testing", ci: "95% CI" },
    fr: { hint: "Survolez un modèle pour lire ses chiffres.", sens: "sensibilité", spec: "spécificité", ref: "orientés vers un test", ci: "IC 95 %" }
  };
  function fmt(x, d) { var s = x.toFixed(d); return lang === "fr" ? s.replace(".", ",") : s; }

  var drawn = false;
  function buildPlot() {
    var svg = document.getElementById("forest-svg");
    var out = document.getElementById("forest-readout");
    if (!svg) return null;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var NS = "http://www.w3.org/2000/svg";
    var W = Math.round(Math.min(560, Math.max(280, svg.parentNode.clientWidth || 560)));
    var L = W < 420 ? 118 : 168, R = W < 420 ? 44 : 70, T = 16, rowH = 56, B = 40;
    var H = T + rowH * ROWS.length + B;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("width", W); svg.setAttribute("height", H);
    var x0 = 0.4, x1 = 0.9;
    function X(v) { return L + (v - x0) / (x1 - x0) * (W - L - R); }
    function el(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      (parent || svg).appendChild(e);
      return e;
    }
    var plotBottom = T + rowH * ROWS.length;
    (W < 420 ? [0.4, 0.6, 0.8] : [0.4, 0.5, 0.6, 0.7, 0.8, 0.9]).forEach(function (v) {
      el("line", { x1: X(v), x2: X(v), y1: T - 4, y2: plotBottom, "class": "grid" });
      var t = el("text", { x: X(v), y: plotBottom + 20, "text-anchor": "middle", "class": "tick" });
      t.dataset.v = v;
    });
    el("line", { x1: X(0.5), x2: X(0.5), y1: T - 4, y2: plotBottom, "class": "chance" });
    var chanceLabel = el("text", { x: X(0.5) + 6, y: plotBottom - 6, "class": "chance-label" });

    var rows = ROWS.map(function (r, i) {
      var cy = T + rowH * i + rowH / 2;
      var g = el("g", { "class": "row", tabindex: "0" });
      el("rect", { x: 0, y: cy - rowH / 2 + 3, width: W, height: rowH - 6, rx: 8, "class": "row-bg" }, g);
      var label = el("text", { x: 12, y: cy + 4.5, "class": "label" }, g);
      var ci = el("line", { x1: X(r.auc), x2: X(r.auc), y1: cy, y2: cy, "class": "ci" }, g);
      var capL = el("line", { x1: X(r.lo), x2: X(r.lo), y1: cy - 6, y2: cy + 6, "class": "cap", opacity: 0 }, g);
      var capR = el("line", { x1: X(r.hi), x2: X(r.hi), y1: cy - 6, y2: cy + 6, "class": "cap", opacity: 0 }, g);
      el("circle", { cx: X(r.auc), cy: cy, r: 6, "class": "pt" }, g);
      var val = el("text", { x: W - 8, y: cy + 4.5, "text-anchor": "end", "class": "val" }, g);
      el("rect", { x: 0, y: cy - rowH / 2, width: W, height: rowH, "class": "row-hit" }, g);
      function on() { rows.forEach(function (o) { o.g.classList.toggle("on", o === api); }); show(r); }
      g.addEventListener("mouseenter", on);
      g.addEventListener("focus", on);
      g.addEventListener("click", on);
      var api = { g: g, r: r, label: label, val: val, ci: ci, capL: capL, capR: capR };
      return api;
    });
    svg.addEventListener("mouseleave", function () { rows.forEach(function (o) { o.g.classList.remove("on"); }); hint(); });

    function show(r) {
      var d = READ[lang];
      out.innerHTML = "<b>" + (lang === "fr" ? FR : EN)[r.key] + "</b> · AUC <b>" + fmt(r.auc, 3) + "</b> (" + d.ci + " " +
        fmt(r.lo, 3) + "–" + fmt(r.hi, 3) + ")<br>" + d.sens + " <b>" + fmt(r.sens, 1) + " %</b> · " + d.spec + " <b>" +
        fmt(r.spec, 1) + " %</b> · " + d.ref + " " + fmt(r.ref, 1) + " %";
      if (lang === "en") out.innerHTML = out.innerHTML.replace(/ %/g, "%");
    }
    function hint() { out.textContent = READ[lang].hint; }

    function relabel() {
      var dict = lang === "fr" ? FR : EN;
      rows.forEach(function (o) { o.label.textContent = dict[o.r.key]; o.val.textContent = fmt(o.r.auc, 2); });
      svg.querySelectorAll(".tick").forEach(function (t) { t.textContent = fmt(+t.dataset.v, 1); });
      chanceLabel.textContent = lang === "fr" ? "hasard" : "chance";
      var active = rows.filter(function (o) { return o.g.classList.contains("on"); })[0];
      if (active) show(active.r); else hint();
    }

    // Signature moment: each interval extends from its estimate, once, when the plot comes into view.
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function drawIn() {
      rows.forEach(function (o, i) {
        var start = null, dur = 650, delay = 120 + i * 90;
        function frame(ts) {
          if (start === null) start = ts;
          var t = Math.min(1, Math.max(0, (ts - start - delay) / dur));
          var e = 1 - Math.pow(1 - t, 3);
          o.ci.setAttribute("x1", X(o.r.auc + (o.r.lo - o.r.auc) * e));
          o.ci.setAttribute("x2", X(o.r.auc + (o.r.hi - o.r.auc) * e));
          if (t >= 1) { o.capL.setAttribute("opacity", 1); o.capR.setAttribute("opacity", 1); return; }
          requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      });
    }
    function drawNow() {
      rows.forEach(function (o) {
        o.ci.setAttribute("x1", X(o.r.lo)); o.ci.setAttribute("x2", X(o.r.hi));
        o.capL.setAttribute("opacity", 1); o.capR.setAttribute("opacity", 1);
      });
    }
    if (drawn || reduce || !("IntersectionObserver" in window)) drawNow();
    else {
      var io = new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); drawn = true; drawIn(); }
      }, { threshold: 0.4 });
      io.observe(svg);
    }
    return { relabel: relabel, width: W };
  }
  var plot = buildPlot();
  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      var w = document.getElementById("forest-svg").parentNode.clientWidth;
      if (plot && Math.abs(Math.min(560, w) - plot.width) > 8) { plot = buildPlot(); plot.relabel(); }
    }, 150);
  });

  // ---------------------------------------------------------------- start
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var initial = saved || ((navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  setLang(initial);
})();
