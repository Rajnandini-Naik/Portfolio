(function () {
  "use strict";
  var C = siteConfig, S = sectionConfig, A = achievementsData;
  var page = document.body.dataset.page, onHome = page === "home", base = onHome ? "" : "index.html";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var isUrl = function (u) { return /^https?:\/\//i.test(u || ""); };
  var P = {
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 7L2 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.4-.3-2.7-1-3.8.3-1.1.3-2.4 0-3.7 0 0-1 0-3 1.5a13.4 13.4 0 0 0-7 0C6 2 5 2 5 2c-.3 1.3-.3 2.6 0 3.7a5.4 5.4 0 0 0-1 3.8c0 3.5 3 5.5 6 5.5-.4.4-.8 1-.9 1.8-.2.5-.1 1.2-.1 2V22"/><path d="M9 18c-4.5 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    lt: '<path d="m15 18-6-6 6-6"/>', rt: '<path d="m9 18 6-6-6-6"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    ball: '<circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20M2 12h20"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    dl: '<path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16"/>'
  };
  var ic = function (n) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + "</svg>"; };

  /* contacts */
  var contacts = [
    ["Email", "mail", C.email, "mailto:" + C.email, "email address"],
    ["Phone", "phone", C.phone, "tel:" + (C.phone || "").replace(/\s/g, ""), "phone number"],
    ["GitHub", "github", C.github, C.github, "GitHub profile URL"],
    ["LinkedIn", "linkedin", C.linkedin, C.linkedin, "LinkedIn profile URL"],
    ["LeetCode", "code", C.leetcode, C.leetcode, "LeetCode profile URL"]
  ].filter(function (c) { return c[2]; });
  var ext = function (u) { return isUrl(u) ? ' target="_blank" rel="noopener noreferrer"' : ""; };

  /* section content checks */
  var has = {
    about: !!C.about, skills: skillsData.length > 0, experience: experienceData.length > 0,
    education: educationData.length > 0,
    achievements: A.achievements.length + A.certifications.length + A.extracurricular.length > 0,
    projects: projectsData.some(function (p) { return p.visible; }),
    contact: contacts.length > 0
  };
  var on = function (k) { return S[k] && has[k]; };
  var featured = projectsData.filter(function (p) { return p.visible && p.featured; }).sort(function (a, b) { return a.order - b.order; });
  var NAV = [["about", "About"], ["skills", "Skills"], ["experience", "Experience"], ["education", "Education"], ["projects", "Projects"], ["achievements", "Achievements"], ["contact", "Contact"]].filter(function (n) { return on(n[0]); });

  /* header */
  function header() {
    var links = '<a href="' + (base || "#") + '" data-id="home"' + (onHome ? ' class="on"' : "") + ">Home</a>" + NAV.map(function (n) {
      var href = n[0] === "projects" ? "projects.html" : base + "#" + n[0];
      return '<a href="' + href + '" data-id="' + n[0] + '"' + (n[0] === "projects" && page === "projects" ? ' class="on" aria-current="page"' : "") + ">" + n[1] + "</a>";
    }).join("") + (C.resumeAvailable ? '<a href="' + esc(C.resume) + '" target="_blank" rel="noopener noreferrer">Résumé</a>' : "");
    $("#site-header").innerHTML = '<div class="wrap bar"><a class="logo" href="' + (base || "#") + '">' + esc(C.name) + '</a><nav id="nav" class="nav" aria-label="Main">' + links + '</nav>' +
      '<button class="ib" id="theme" type="button" aria-label="Switch to dark mode" ><span class="si">' + ic("sun") + '</span><span class="mo">' + ic("moon") + '</span></button>' +
      '<button class="ib" id="menu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">' + ic("menu") + "</button></div>";
    var nav = $("#nav"), btn = $("#menu");
    var close = function () { nav.classList.remove("open"); document.body.classList.remove("lock"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Open menu"); };
    btn.onclick = function () { var o = nav.classList.toggle("open"); document.body.classList.toggle("lock", o); btn.setAttribute("aria-expanded", o); btn.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    matchMedia("(min-width:960px)").addEventListener("change", close);
    var tb = $("#theme"), lab = function () { tb.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"); };
    lab();
    tb.onclick = function () {
      var t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = t; lab();
      try { localStorage.setItem("theme", t); } catch (e) {}
    };
  }

  /* sections */
  function hero() {
    var initials = C.name.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("");
    var ph = '<div class="avatar ph" role="img" aria-label="Profile photo placeholder"><b aria-hidden="true">' + esc(initials) + "</b><small>Photo coming soon</small></div>";
    var av = C.profileImage ? '<img class="pimg" src="' + esc(C.profileImage) + '" alt="Portrait of ' + esc(C.name) + '" onerror="this.outerHTML=this.dataset.ph" data-ph="' + esc(ph) + '">' : ph;
    var gh = contacts.filter(function (c) { return c[0] === "GitHub"; })[0];
    return '<section class="hero wrap" id="home"><div><p class="hello">Hello, I\'m</p><h1>' + esc(C.name) + "</h1>" + (C.title ? '<p class="sub">' + esc(C.title) + "</p>" : "") +
      (C.tagline ? '<p class="lead">' + esc(C.tagline) + "</p>" : "") +
      '<div class="row">' + (on("projects") ? '<a class="btn p" href="#projects">View Projects</a>' : "") +
      (C.resumeAvailable ? '<a class="btn" href="' + esc(C.resume) + '" target="_blank" rel="noopener noreferrer">View Résumé</a><a class="btn" href="' + esc(C.resume) + '" download>' + ic("dl") + "Download Résumé</a>" : "") +
      (on("contact") ? '<a class="btn" href="#contact">Contact Me</a>' : "") + (gh ? '<a class="btn" href="' + esc(gh[3]) + '"' + ext(gh[3]) + ">" + ic("github") + "GitHub Profile</a>" : "") + "</div>" +
      '<p class="meta">' + (C.badge ? '<span class="pill">' + esc(C.badge) + "</span>" : "") + (C.location ? '<span class="pill">' + esc(C.location) + "</span>" : "") + "</p></div>" + av + "</section>";
  }
  var sec = function (id, title, body) { return '<section id="' + id + '"><div class="wrap"><h2>' + title + "</h2>" + body + "</div></section>"; };
  var hue = function (s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; };

  var R = {
    about: function () {
      var ps = [].concat(C.about), f = C.aboutFacts || [];
      return sec("about", "About", '<div class="aboutg"><div>' + ps.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
        (f.length ? '<dl class="facts">' + f.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "") + "</div>");
    },
    skills: function () {
      var flat = []; skillsData.forEach(function (g) { g.items.forEach(function (x) { flat.push([x, g.category]); }); });
      return sec("skills", "Skills", '<div class="car" id="swrap"><button class="ib cb" id="sp" type="button" aria-label="Previous skills">' + ic("lt") + '</button><div class="cbox"><div class="cvp" id="svp"><ul class="ctr" id="str">' + flat.map(skillCard).join("") +
        '</ul></div></div><button class="ib cb" id="sn" type="button" aria-label="Next skills">' + ic("rt") + '</button></div><p class="vh" id="spage" role="status" aria-live="polite"></p>');
    },
    experience: function () {
      return sec("experience", "Experience", '<div class="grid">' + experienceData.map(function (x) {
        return '<article class="card"><h3>' + esc(x.role) + " · " + esc(x.organization) + '</h3><p class="when">' + esc([x.location, [x.start, x.end].filter(Boolean).join(" – ")].filter(Boolean).join(" · ")) + "</p>" +
          (x.description ? "<p>" + esc(x.description) + "</p>" : "") + (x.bullets && x.bullets.length ? "<ul>" + x.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" : "") +
          (x.technologies && x.technologies.length ? '<div class="tags">' + x.technologies.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" : "") +
          (isUrl(x.url) ? '<a href="' + esc(x.url) + '"' + ext(x.url) + ">Learn more</a>" : "") + "</article>";
      }).join("") + "</div>");
    },
    education: function () {
      return sec("education", "Education", '<ol class="tl">' + educationData.map(function (e) {
        return '<li class="tli"><span class="yr">' + esc(e.end === "2026" ? "Graduating " + e.end : e.end) + '</span><article class="card"><h3>' + esc(e.degree) + "</h3><p>" + esc(e.institution) + "</p>" +
          (e.location ? '<p class="when">' + esc(e.location) + (e.start ? " · from " + esc(e.start) : "") + "</p>" : "") + (e.grade ? '<span class="pill g">' + esc(e.grade) + "</span>" : "") +
          (e.coursework && e.coursework.length ? "<p><strong>Coursework:</strong> " + esc(e.coursework.join(", ")) + "</p>" : "") +
          (e.achievements && e.achievements.length ? "<ul>" + e.achievements.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "") + "</article></li>";
      }).join("") + "</ol>");
    },
    achievements: function () {
      var T = { academic: ["award", "Academic", 45], leadership: ["users", "Leadership", 265], design: ["pen", "Design team", 330], sports: ["ball", "Sports", 25], cert: ["award", "Certification", 190] };
      var items = A.achievements.concat(A.certifications.map(function (c) { return Object.assign({ type: "cert" }, c); }), A.extracurricular);
      return sec("achievements", "Achievements and Activities", '<div class="grid ach">' + items.map(function (x) {
        var t = T[x.type] || T.academic, sub = [x.description, [x.issuer, x.date].filter(Boolean).join(", ")].filter(Boolean).join(" · ");
        return '<article class="card ac" style="--c:hsl(' + t[2] + ',70%,45%)"><span class="ai">' + ic(t[0]) + '</span><div><span class="cat">' + t[1] + "</span><h3>" + (isUrl(x.url) ? '<a href="' + esc(x.url) + '"' + ext(x.url) + ">" + esc(x.title) + "</a>" : esc(x.title)) + "</h3>" + (sub ? '<p class="when">' + esc(sub) + "</p>" : "") + "</div></article>";
      }).join("") + "</div>");
    },
    contact: function () {
      return sec("contact", "Contact", '<ul class="clist">' + contacts.map(function (c, i) {
        return '<li class="crow"><a href="' + esc(c[3]) + '"' + ext(c[3]) + ">" + ic(c[1]) + "<span>" + c[0] + (c[0] === "Email" || c[0] === "Phone" ? "<small>" + esc(c[2]) + "</small>" : "") + '</span></a><button class="cp" type="button" data-i="' + i + '" aria-label="Copy ' + c[4] + '">' + ic("copy") + '<span>Copy</span></button></li>';
      }).join("") + '</ul><p class="vh" id="live" role="status" aria-live="polite"></p>');
    },
    projects: function () {
      return sec("projects", "Featured Projects", '<div class="grid proj">' + featured.map(card).join("") + '</div><div class="row"><a class="btn p" href="projects.html">View all projects</a></div>');
    }
  };

  /* skills carousel */
  var DI = { Python: "python", C: "c", "C++": "cplusplus", MATLAB: "matlab", MySQL: "mysql", HTML: "html5", Git: "git", GitHub: "github", Linux: "linux", PyTorch: "pytorch", "Jupyter Notebook": "jupyter", Windows: "windows8", "Google Colab": "googlecolab" };
  function skillCard(a) {
    var n = a[0], h = hue(n), mono = '<b style="background:hsl(' + h + ',55%,38%)">' + esc(n.slice(0, 2)) + "</b>", d = DI[n];
    return '<li class="sk" style="--c:hsl(' + h + ',65%,48%)"><span class="ti">' + (d ? '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/' + d + "/" + d + '-original.svg" alt="" loading="lazy" width="28" height="28" data-m="' + esc(mono) + '">' : mono) + "</span><strong>" + esc(n) + "</strong><small>" + esc(a[1]) + "</small></li>";
  }
  /* page start indexes: 25 items, capacity 10 -> 0,10,15 */
  function pageStarts(n, cap) { var r = []; for (var s = 0; s + cap < n; s += cap) r.push(s); r.push(Math.max(0, n - cap)); return r; }
  function initSkills() {
    var wrap = $("#swrap"); if (!wrap) return;
    var vp = $("#svp"), tr = $("#str"), pb = $("#sp"), nb = $("#sn"), live = $("#spage"), n = tr.children.length, G = 12, W = 124, cap = n, starts = [0], pi = 0, first = 0;
    tr.addEventListener("error", function (e) { if (e.target.tagName === "IMG") e.target.parentNode.innerHTML = e.target.dataset.m; }, true);
    function go(i) {
      pi = Math.max(0, Math.min(starts.length - 1, i)); first = starts[pi];
      tr.style.transform = "translateX(" + (-first * (W + G)) + "px)";
      pb.disabled = pi === 0; nb.disabled = pi === starts.length - 1;
      for (var k = 0; k < n; k++) tr.children[k].inert = k < first || k >= first + cap;
      live.textContent = "Showing skills " + (first + 1) + " to " + (first + cap) + " of " + n;
    }
    function layout() {
      W = tr.children[0].offsetWidth || 124; var fw = wrap.clientWidth, all = Math.max(1, Math.floor((fw + G) / (W + G))), ctl = n > all;
      cap = ctl ? Math.max(1, Math.floor((fw - 104 - 20 + G) / (W + G))) : n;
      pb.hidden = nb.hidden = !ctl; vp.style.width = (cap * (W + G) - G) + "px";
      starts = pageStarts(n, cap); var k = 0; starts.forEach(function (s, i) { if (s <= first) k = i; }); go(k);
    }
    pb.onclick = function () { go(pi - 1); }; nb.onclick = function () { go(pi + 1); };
    if (window.ResizeObserver) new ResizeObserver(layout).observe(wrap); else addEventListener("resize", layout);
    layout();
  }

  /* project cards */
  function card(p) {
    var links = (isUrl(p.githubUrl) ? '<a class="btn" href="' + esc(p.githubUrl) + '"' + ext(p.githubUrl) + ">" + ic("github") + "GitHub</a>" : "") +
      (isUrl(p.deploymentUrl) ? '<a class="btn p" href="' + esc(p.deploymentUrl) + '"' + ext(p.deploymentUrl) + ">Live Demo</a>" : "");
    return '<article class="card">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' preview" loading="lazy">' : "") +
      "<h3>" + esc(p.title) + '</h3><p class="cat">' + esc((p.categories || []).join(", ")) + "</p><p>" + esc(p.description) + "</p><ul>" +
      (p.bullets || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul><div class="tags">' +
      (p.technologies || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" + (links ? '<div class="pl">' + links + "</div>" : "") + "</article>";
  }

  function projectsPage() {
    var all = projectsData.filter(function (p) { return p.visible; });
    var cats = []; all.slice().sort(function (a, b) { return a.order - b.order; }).forEach(function (p) { (p.categories || []).forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); }); });
    var st = { cat: "All Projects", q: "", sort: "default" };
    $("#main").innerHTML = '<section><div class="wrap"><h1 style="font-size:clamp(1.8rem,1.2rem + 2.5vw,2.8rem);margin-bottom:1.25rem">Projects</h1><div class="ctl">' +
      '<div class="srch"><label class="vh" for="q">Search projects</label><input id="q" type="search" placeholder="Search projects" autocomplete="off"><button type="button" id="qc" aria-label="Clear search" hidden>×</button></div>' +
      '<div class="sortbox"><label for="sort">Sort</label><select id="sort"><option value="default">Default</option><option value="az">Title A–Z</option></select></div>' +
      '<div class="filters" role="group" aria-label="Filter by category">' + ["All Projects"].concat(cats).map(function (c) { return '<button type="button" aria-pressed="' + (c === st.cat) + '" data-c="' + esc(c) + '">' + esc(c) + "</button>"; }).join("") + "</div></div>" +
      '<p class="when" id="count" role="status" aria-live="polite"></p><div class="grid proj" id="pg"></div></div></section>';
    function draw() {
      var q = st.q.toLowerCase().trim();
      var list = all.filter(function (p) {
        if (st.cat !== "All Projects" && (p.categories || []).indexOf(st.cat) < 0) return false;
        return !q || [p.title, p.description].concat(p.bullets || [], p.technologies || [], p.categories || []).join(" ").toLowerCase().indexOf(q) >= 0;
      });
      list.sort(st.sort === "az" ? function (a, b) { return a.title.localeCompare(b.title); } : function (a, b) { return a.order - b.order; });
      $("#pg").innerHTML = list.map(card).join("");
      $("#count").textContent = list.length ? list.length + (list.length === 1 ? " project" : " projects") : "";
      if (!list.length) $("#pg").innerHTML = '<p class="empty">No projects match your search. Try a different keyword or choose another category.</p>';
      $("#qc").hidden = !st.q;
    }
    $("#q").oninput = function (e) { st.q = e.target.value; draw(); };
    $("#qc").onclick = function () { st.q = ""; $("#q").value = ""; $("#q").focus(); draw(); };
    $("#sort").onchange = function (e) { st.sort = e.target.value; draw(); };
    document.querySelector(".filters").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return; st.cat = b.dataset.c;
      document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); draw();
    };
    draw();
  }

  /* clipboard */
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); } t.remove();
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".cp"); if (!b) return;
    e.preventDefault(); var lab = $("span", b), old = lab.textContent;
    copy(contacts[b.dataset.i][2]).then(function () { lab.textContent = "Copied!"; $("#live").textContent = "Copied to clipboard"; }, function () { lab.textContent = "Copy failed"; $("#live").textContent = "Copy failed. Select the text and copy manually."; });
    setTimeout(function () { lab.textContent = old; }, 1800);
  });

  /* build */
  header();
  var main = $("#main");
  if (onHome) {
    var html = hero();
    ["about", "skills", "experience", "education", "projects", "achievements", "contact"].forEach(function (k) {
      if (on(k) && !(k === "projects" && !featured.length)) html += R[k]();
    });
    main.innerHTML = html; initSkills();
    if ("IntersectionObserver" in window) {
      var links = {}; document.querySelectorAll("#nav a").forEach(function (a) { links[a.dataset.id] = a; });
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting && links[x.target.id]) { Object.keys(links).forEach(function (k) { links[k].classList.remove("on"); }); links[x.target.id].classList.add("on"); } });
      }, { rootMargin: "-40% 0px -55% 0px" });
      document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
    }
  } else projectsPage();

  var f = contacts.filter(function (c) { return c[0] !== "Phone"; }).map(function (c) { return '<a href="' + esc(c[3]) + '"' + ext(c[3]) + ">" + ic(c[1]) + c[0] + "</a>"; }).join("");
  $("#site-footer").innerHTML = '<div class="wrap"><span>© ' + new Date().getFullYear() + " " + esc(C.name) + "</span>" + (f ? '<div class="row">' + f + "</div>" : "") + '<a href="#top" class="top">Back to top</a></div>';
  document.title = onHome ? C.name + " | Portfolio" : "Projects | " + C.name;
})();
