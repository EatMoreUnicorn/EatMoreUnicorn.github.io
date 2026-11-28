/* Renders the site from window.SITE_DATA (js/data.js). No dependencies. */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- helpers ---------- */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(d) {
    if (!d) return "";
    if (d === "present") return "Present";
    var p = d.split("-");
    return p[1] ? MONTHS[+p[1] - 1] + " " + p[0] : p[0];
  }
  function fmtRange(a, b) {
    if (!b || b === a) return fmtDate(a);
    return fmtDate(a) + " – " + fmtDate(b);
  }
  function terms(q) {
    return q.toLowerCase().split(/\s+/).filter(Boolean);
  }
  // Escape + highlight search terms + turn "TODO" into a visible badge
  function hl(text, ts) {
    var out = esc(text);
    if (ts && ts.length) {
      var re = new RegExp("(" + ts.map(function (t) { return esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "gi");
      // only replace outside of tags/entities
      out = out.replace(/(&[a-z#0-9]+;)|([^&]+)/gi, function (m, ent, txt) {
        return ent ? ent : txt.replace(re, "<mark>$1</mark>");
      });
    }
    return out.replace(/TODO:?/g, '<span class="todo">TODO</span>');
  }
  function haystack(obj, keys) {
    return keys.map(function (k) {
      var v = obj[k];
      return Array.isArray(v) ? v.join(" ") : v || "";
    }).join(" ").toLowerCase();
  }
  function matches(hay, ts) {
    return ts.every(function (t) { return hay.indexOf(t) !== -1; });
  }
  function initials(name) {
    return name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  }
  function placeholder(label) {
    return '<div class="ph"><span>' + esc(label) + "</span></div>";
  }
  function img(src, alt, label, pos) {
    return src ? '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy"' + (pos ? ' style="object-position:' + esc(pos) + '"' : "") + ">" : placeholder(label || "Photo coming soon");
  }
  function sortKey(d) { return d === "present" ? "9999-99" : d || ""; }

  var gitIcon = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>';

  /* ---------- profile / hero ---------- */
  var P = D.profile;
  document.title = P.name;
  $("#heroName").textContent = P.name;
  $("#heroHeadline").textContent = P.headline;
  $("#heroTagline").textContent = P.tagline;
  $("#heroLocation").textContent = P.location;
  $("#heroPhoto").innerHTML = P.photo
    ? '<img src="' + esc(P.photo) + '" alt="' + esc(P.name) + '">'
    : '<div class="ph-initials">' + esc(initials(P.name)) + "<small>Photo here</small></div>";
  $("#brand").textContent = initials(P.name);

  var ICONS = {
    resume: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3a3.2 3.2 0 0 1 2.8-1.6c3 0 3.6 2 3.6 4.6z"/></svg>',
    email: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  };
  function linkAttrs(url) {
    return /^https?:|\.pdf$/i.test(url) ? ' target="_blank" rel="noopener"' : "";
  }
  $("#heroLinks").innerHTML = P.links.map(function (l, i) {
    var icon = l.icon === "github" ? gitIcon.replace(/14/g, "16") : ICONS[l.icon] || "";
    return '<a class="btn' + (i === 0 ? " btn--primary" : "") + '" href="' + esc(l.url) + '"' + linkAttrs(l.url) + ">" + icon + esc(l.label) + "</a>";
  }).join("");

  $("#footerName").textContent = "© " + new Date().getFullYear() + " " + P.name;
  $("#footerLinks").innerHTML = P.links.map(function (l) {
    return '<a href="' + esc(l.url) + '"' + linkAttrs(l.url) + ">" + esc(l.label) + "</a>";
  }).join("");

  /* ---------- about ---------- */
  var A = D.about;
  $("#aboutBio").innerHTML = A.paragraphs.map(function (p) { return "<p>" + hl(p) + "</p>"; }).join("") +
    (A.personal ? '<div class="about__personal"><h3>Outside the lab</h3><p>' + hl(A.personal.text) + '</p>' +
      '<div class="pills">' + (A.personal.hobbies || []).map(function (h) { return '<span class="pill">' + esc(h) + "</span>"; }).join("") + "</div></div>" : "");
  $("#aboutFacts").innerHTML = A.facts.map(function (f) {
    return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>";
  }).join("");
  $("#skills").innerHTML = Object.keys(A.skills).map(function (group) {
    return '<div class="skills__row"><div class="skills__label">' + esc(group) + '</div><div class="pills">' +
      A.skills[group].map(function (s) { return '<button class="pill" data-skill="' + esc(s) + '" title="Find projects using ' + esc(s) + '">' + esc(s) + "</button>"; }).join("") +
      "</div></div>";
  }).join("");
  $("#skills").addEventListener("click", function (e) {
    var b = e.target.closest("[data-skill]");
    if (!b) return;
    projSearch.value = b.dataset.skill;
    state.q = b.dataset.skill;
    state.type = "all"; state.tag = "";
    renderProjects();
    document.getElementById("projects").scrollIntoView();
  });

  /* ---------- projects ---------- */
  var projects = D.projects.slice().sort(function (a, b) {
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
    return sortKey(b.end || b.start).localeCompare(sortKey(a.end || a.start));
  });
  var PROJ_KEYS = ["title", "summary", "details", "tags", "award", "course", "type", "start", "end"];
  var FILTERS = [
    { id: "all", label: "All", test: function () { return true; } },
    { id: "project", label: "Projects", test: function (p) { return p.type !== "lab-report"; } },
    { id: "lab-report", label: "Lab reports", test: function (p) { return p.type === "lab-report"; } },
    { id: "award", label: "🏆 Award winners", test: function (p) { return !!p.award; } },
  ];
  var state = { q: "", type: "all", tag: "" };
  var projSearch = $("#projectSearch");

  $("#projectFilters").innerHTML = FILTERS.map(function (f) {
    var n = projects.filter(f.test).length;
    if (!n) return "";
    return '<button class="chip" data-filter="' + f.id + '" aria-pressed="' + (f.id === "all") + '">' + f.label + '<span class="n">' + n + "</span></button>";
  }).join("");

  function projectCard(p, ts) {
    var isLab = p.type === "lab-report";
    var actions = [];
    if (p.repo) actions.push('<a class="btn btn--sm" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + gitIcon + " Code</a>");
    if (p.report) actions.push('<a class="btn btn--sm" href="' + esc(p.report) + '" target="_blank" rel="noopener">📄 Report</a>');
    if (p.demo) actions.push('<a class="btn btn--sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">▶ Demo</a>');
    if (p.model) actions.push('<button class="btn btn--sm" data-open="' + projects.indexOf(p) + '">🧊 3D model</button>');
    actions.push('<button class="btn btn--sm" data-open="' + projects.indexOf(p) + '">Details</button>');

    return '<article class="card proj">' +
      (p.award ? '<span class="ribbon">🏆 ' + esc(p.award) + "</span>" : "") +
      (isLab ? '<span class="type-badge">Lab report</span>' : "") +
      '<div class="proj__media" data-open="' + projects.indexOf(p) + '">' + img(p.image, p.title, isLab ? "Lab report" : "Project image", p.imagePosition) + "</div>" +
      '<div class="proj__body">' +
        '<div class="proj__date">' + esc(fmtRange(p.start, p.end)) + (p.course ? " · " + esc(p.course) : "") + "</div>" +
        '<h3 class="proj__title"><button data-open="' + projects.indexOf(p) + '">' + hl(p.title, ts) + "</button></h3>" +
        '<p class="proj__summary">' + hl(p.summary, ts) + "</p>" +
        '<div class="pills">' + (p.tags || []).map(function (t) {
          return '<button class="pill" data-tag="' + esc(t) + '">' + hl(t, ts) + "</button>";
        }).join("") + "</div>" +
        '<div class="proj__actions">' + actions.join("") + "</div>" +
      "</div></article>";
  }

  function renderProjects() {
    var ts = terms(state.q);
    var f = FILTERS.filter(function (x) { return x.id === state.type; })[0];
    var list = projects.filter(function (p) {
      return f.test(p) &&
        (!state.tag || (p.tags || []).indexOf(state.tag) !== -1) &&
        matches(haystack(p, PROJ_KEYS) + " " + fmtRange(p.start, p.end).toLowerCase(), ts);
    });
    $("#projectGrid").innerHTML = list.map(function (p) { return projectCard(p, ts); }).join("");
    $("#projectEmpty").hidden = list.length > 0;
    $("#projectCount").textContent = list.length === projects.length ? projects.length + " total" : list.length + " of " + projects.length;
    document.querySelectorAll("#projectFilters .chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.filter === state.type);
    });
    var at = $("#activeTag");
    at.hidden = !state.tag;
    at.innerHTML = state.tag ? "Tagged <span class='pill'>" + esc(state.tag) + "</span> <button data-cleartag>Clear</button>" : "";
  }

  projSearch.addEventListener("input", function () { state.q = projSearch.value; renderProjects(); });
  $("#projectFilters").addEventListener("click", function (e) {
    var c = e.target.closest("[data-filter]");
    if (c) { state.type = c.dataset.filter; renderProjects(); }
  });
  $("#activeTag").addEventListener("click", function (e) {
    if (e.target.closest("[data-cleartag]")) { state.tag = ""; renderProjects(); }
  });
  $("#projectGrid").addEventListener("click", function (e) {
    var t = e.target.closest("[data-tag]");
    if (t) { state.tag = t.dataset.tag; renderProjects(); return; }
    var o = e.target.closest("[data-open]");
    if (o) openProject(projects[+o.dataset.open]);
  });


  /* ---------- modal ---------- */
  var modal = $("#modal");
  function openModal(html) {
    $("#modalBody").innerHTML = html;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }
  function openProject(p) {
    var links = [];
    if (p.repo) links.push('<a class="btn btn--sm" href="' + esc(p.repo) + '" target="_blank" rel="noopener">' + gitIcon + " View code</a>");
    if (p.report) links.push('<a class="btn btn--sm" href="' + esc(p.report) + '" target="_blank" rel="noopener">📄 Read report</a>');
    if (p.demo) links.push('<a class="btn btn--sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">▶ Demo</a>');
    if (p.model) links.push('<a class="btn btn--sm" href="' + esc(p.model) + '" download>⬇ Download STL</a>');
    openModal(
      '<div class="modal__media' + (p.model ? ' modal__media--3d" id="modelView' : "") + '">' + img(p.image, p.title, "Project image", p.imagePosition) + "</div>" +
      (p.model ? '<p class="modal__hint" id="modelHint">Loading 3D model…</p>' : "") +
      '<div class="modal__content">' +
        (p.award ? '<span class="ribbon">🏆 ' + esc(p.award) + "</span>" : "") +
        "<h3>" + hl(p.title) + "</h3>" +
        '<div class="proj__date">' + esc(fmtRange(p.start, p.end)) + (p.course ? " · " + esc(p.course) : "") + (p.type === "lab-report" ? " · Lab report" : "") + "</div>" +
        '<p class="proj__summary">' + hl(p.summary) + "</p>" +
        ((p.details || []).length ? "<ul>" + p.details.map(function (d) { return "<li>" + hl(d) + "</li>"; }).join("") + "</ul>" : "") +
        '<div class="pills">' + (p.tags || []).map(function (t) { return '<span class="pill">' + esc(t) + "</span>"; }).join("") + "</div>" +
        (links.length ? '<div class="proj__actions">' + links.join("") + "</div>" : "") +
      "</div>"
    );
    if (p.model) loadModel(p.model);
  }

  /* ---------- 3D model (STL) viewer ---------- */
  var disposeModel = null;
  function loadModel(url) {
    var view = $("#modelView"), hint = $("#modelHint");
    function fail() {
      hint.textContent = location.protocol === "file:"
        ? "The 3D viewer runs once the site is online (it can't load from a file on your computer)."
        : "Couldn't load the 3D model. You can still download the STL below.";
    }
    if (location.protocol === "file:") return fail();
    import(new URL("js/stl-viewer.js", document.baseURI).href)
      .then(function (m) { return m.showSTL(view, url); })
      .then(function (dispose) {
        if (!modal.open || !document.body.contains(view)) return dispose();
        disposeModel = dispose;
        hint.textContent = "Drag to rotate · scroll to zoom";
      })
      .catch(function (e) { console.warn(e); fail(); });
  }
  modal.addEventListener("close", function () {
    if (disposeModel) { disposeModel(); disposeModel = null; }
  });

  $("#modalClose").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });

  /* ---------- timeline ---------- */
  var KINDS = {
    work: { label: "Work", color: "var(--k-work)" },
    education: { label: "Education", color: "var(--k-education)" },
    leadership: { label: "Leadership", color: "var(--k-leadership)" },
    award: { label: "Award", color: "var(--k-award)" },
    project: { label: "Project", color: "var(--k-project)" },
  };
  var timeline = D.timeline.slice().sort(function (a, b) {
    return sortKey(b.start).localeCompare(sortKey(a.start));
  });
  var TL_KEYS = ["title", "org", "summary", "details", "tags", "kind", "location", "start", "end"];
  var tlState = { q: "", kind: "all" };
  var tlSearch = $("#timelineSearch");
  var kindsPresent = Object.keys(KINDS).filter(function (k) { return timeline.some(function (t) { return t.kind === k; }); });

  $("#timelineFilters").innerHTML = ['<button class="chip" data-kind="all" aria-pressed="true">All</button>']
    .concat(kindsPresent.map(function (k) {
      return '<button class="chip" data-kind="' + k + '" aria-pressed="false">' + KINDS[k].label + "</button>";
    })).join("");

  function renderTimeline() {
    var ts = terms(tlState.q);
    var list = timeline.filter(function (t) {
      return (tlState.kind === "all" || t.kind === tlState.kind) &&
        matches(haystack(t, TL_KEYS) + " " + fmtRange(t.start, t.end).toLowerCase(), ts);
    });
    var lastYear = null;
    $("#timelineList").innerHTML = list.map(function (t) {
      var k = KINDS[t.kind] || KINDS.work;
      var year = (t.start || "").slice(0, 4);
      var yearRow = year !== lastYear ? '<li class="tl__year"><span>' + esc(year) + "</span></li>" : "";
      lastYear = year;
      return yearRow +
        '<li class="tl__item" style="--kind:' + k.color + '"><span class="tl__dot"></span>' +
        '<div class="card tl__card">' +
          '<div class="tl__top"><span class="tl__kind">' + k.label + '</span><span class="proj__date">' + esc(fmtRange(t.start, t.end)) + "</span></div>" +
          '<h3 class="tl__title">' + hl(t.title, ts) + "</h3>" +
          '<div class="tl__org">' + hl(t.org, ts) + (t.location ? ' <span class="muted">· ' + esc(t.location) + "</span>" : "") + "</div>" +
          (t.summary ? '<p class="tl__summary">' + hl(t.summary, ts) + "</p>" : "") +
          ((t.details || []).length ? '<ul class="tl__details">' + t.details.map(function (d) { return "<li>" + hl(d, ts) + "</li>"; }).join("") + "</ul>" : "") +
          ((t.tags || []).length ? '<div class="pills">' + t.tags.map(function (x) { return '<span class="pill">' + hl(x, ts) + "</span>"; }).join("") + "</div>" : "") +
        "</div></li>";
    }).join("");
    $("#timelineEmpty").hidden = list.length > 0;
    $("#timelineCount").textContent = list.length === timeline.length ? timeline.length + " entries" : list.length + " of " + timeline.length;
    document.querySelectorAll("#timelineFilters .chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.kind === tlState.kind);
    });
  }
  tlSearch.addEventListener("input", function () { tlState.q = tlSearch.value; renderTimeline(); });
  $("#timelineFilters").addEventListener("click", function (e) {
    var c = e.target.closest("[data-kind]");
    if (c) { tlState.kind = c.dataset.kind; renderTimeline(); }
  });

  /* ---------- rolling collages ---------- */
  (D.collages || []).forEach(function (c, ci) {
    var imgs = (c.images || []).map(function (x) { return { src: (c.folder || "") + x.file, caption: x.caption || "" }; });
    if (imgs.length < 3) return;
    var rows = imgs.length >= 10 ? [imgs.filter(function (_, i) { return i % 2 === 0; }), imgs.filter(function (_, i) { return i % 2 === 1; })] : [imgs];
    var pIdx = -1;
    projects.forEach(function (p, i) { if (c.project && p.title === c.project) pIdx = i; });
    var html = '<section class="section collage" aria-label="' + esc(c.title) + '"><div class="wrap section__head">' +
      '<h2 class="section__title">' + esc(c.title) + "</h2>" +
      (pIdx >= 0 ? '<button class="btn btn--sm" data-open="' + pIdx + '">About the project</button>' : "") + "</div>" +
      (c.subtitle ? '<p class="wrap collage__sub">' + esc(c.subtitle) + "</p>" : "") +
      rows.map(function (row, ri) {
        // repeat the row so the loop is seamless and always wider than the screen
        var reps = Math.max(2, Math.ceil(12 / row.length) * 2);
        if (reps % 2) reps++;
        var items = "";
        for (var k = 0; k < reps; k++) items += row.map(function (g) {
          return '<figure data-collage="' + ci + '" data-src="' + esc(g.src) + '" data-cap="' + esc(g.caption) + '"' + (k ? ' aria-hidden="true"' : "") +
            '><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '">' + (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
        }).join("");
        return '<div class="collage__row"><div class="collage__track' + (ri % 2 ? " is-reverse" : "") + '" style="--dur:' + (row.length * 6 * reps / 2) + 's">' + items + "</div></div>";
      }).join("") + "</section>";
    $("#collages").insertAdjacentHTML("beforeend", html);
  });
  $("#collages").addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) return openProject(projects[+o.dataset.open]);
    var f = e.target.closest("[data-src]");
    if (!f) return;
    openModal('<div class="modal__media modal__media--photo"><img src="' + esc(f.dataset.src) + '" alt="' + esc(f.dataset.cap) + '"></div>' +
      (f.dataset.cap ? '<div class="modal__content"><p>' + esc(f.dataset.cap) + "</p></div>" : ""));
  });

  /* ---------- gallery ---------- */
  var gallery = D.gallery || [];
  $("#gallery").innerHTML = gallery.map(function (g, i) {
    return '<figure data-photo="' + i + '">' + img(g.src, g.caption, "Photo") +
      (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
  }).join("");
  $("#gallery").addEventListener("click", function (e) {
    var f = e.target.closest("[data-photo]");
    if (!f) return;
    var g = gallery[+f.dataset.photo];
    if (!g.src) return;
    openModal('<div class="modal__media modal__media--photo"><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '"></div>' +
      (g.caption ? '<div class="modal__content"><p>' + esc(g.caption) + "</p></div>" : ""));
  });

  /* ---------- email links ----------
   * mailto: does nothing on many computers (no default mail app set up),
   * so clicking Email copies the address and shows a small popup with
   * options. Phones still open their mail app directly. */
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.hidden = true;
  document.body.appendChild(toast);
  var toastTimer;
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var t = document.createElement("textarea");
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); }
      t.remove();
    });
  }
  function showEmailToast(addr, copied) {
    toast.innerHTML =
      '<span class="toast__msg">' + (copied ? "Copied " : "") + "<strong>" + esc(addr) + "</strong></span>" +
      '<a class="btn btn--sm" href="mailto:' + esc(addr) + '" data-mail-direct>Open mail app</a>' +
      '<a class="btn btn--sm" href="https://mail.google.com/mail/?view=cm&to=' + encodeURIComponent(addr) + '" target="_blank" rel="noopener">Gmail</a>' +
      '<a class="btn btn--sm" href="https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(addr) + '" target="_blank" rel="noopener">Outlook</a>' +
      '<button class="icon-btn toast__close" aria-label="Close">✕</button>';
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 8000);
  }
  toast.addEventListener("click", function (e) {
    if (e.target.closest(".toast__close")) { toast.hidden = true; return; }
    if (e.target.closest("a")) setTimeout(function () { toast.hidden = true; }, 300);
  });
  toast.addEventListener("mouseenter", function () { clearTimeout(toastTimer); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="mailto:"]');
    if (!a || a.hasAttribute("data-mail-direct")) return;
    if (matchMedia("(pointer: coarse)").matches) return; // phones/tablets: let the mail app open
    e.preventDefault();
    var addr = decodeURIComponent(a.getAttribute("href").slice(7).split("?")[0]);
    copyText(addr).then(function () { showEmailToast(addr, true); }, function () { showEmailToast(addr, false); });
  });

  /* ---------- theme toggle ---------- */
  $("#themeToggle").addEventListener("click", function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  /* ---------- keyboard: "/" focuses project search ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      projSearch.focus();
      projSearch.scrollIntoView({ block: "center" });
    }
  });

  /* ---------- active nav link ---------- */
  if ("IntersectionObserver" in window) {
    var navLinks = document.querySelectorAll(".nav__links a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["about", "projects", "timeline", "photos"].forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  renderProjects();
  renderTimeline();
})();
