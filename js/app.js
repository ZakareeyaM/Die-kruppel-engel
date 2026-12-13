/* Router, header/footer, global events and the colour-changing light. */
(function () {
  var D = window.DKE, t = D.t;
  var main = document.getElementById("main"), header = document.getElementById("header"), footer = document.getElementById("footer");
  var NAV = [["chapters","Chapters","Hoofstukke"],["characters","Characters","Karakters"],["themes","Themes","Temas"],["exam","Exam prep","Eksamen"]];
  var MORE = [["dashboard","Dashboard","Kontroleskerm"],["events","Important events","Belangrike gebeure"],["vocabulary","Vocabulary","Woordeskat"],["devices","Literary devices","Literêre tegnieke"],["notes","Study notes","Studienotas"]];

  function route() { var s = location.hash.replace(/^#\/?/, "").split("/"); return { page: D.pages[s[0]] ? s[0] : "home", arg: s[1] }; }
  function link(n, current, cls) { return '<a class="' + (cls || "") + '" href="#/' + n[0] + '"' + (current === n[0] ? ' aria-current="page"' : '') + '>' + t(n[1], n[2]) + '</a>'; }

  function chrome(page) {
    header.innerHTML = '<div class="wrap bar"><a class="brand" href="#/"><img src="' + D.asset("cover") + '" width="22" height="34" alt="">Die kruppel engel</a>' +
      '<nav class="primary-nav" aria-label="' + t("Main", "Hoof") + '">' + NAV.map(function (n) { return link(n, page); }).join("") + '</nav>' +
      '<span class="seg" role="group" aria-label="' + t("Interface language", "Koppelvlaktaal") + '">' + ["en","af"].map(function (l) { return '<button type="button" data-lang="' + l + '" aria-pressed="' + (D.state.lang === l) + '">' + l.toUpperCase() + '</button>'; }).join("") + '</span>' +
      '<button type="button" class="btn small" id="menu-btn" aria-expanded="false" aria-controls="menu">' + t("Menu", "Kieslys") + '</button></div>' +
      '<nav id="menu" class="wrap menu" hidden aria-label="' + t("All sections", "Alle afdelings") + '">' + link(["","Home","Tuis"], page === "home" ? "" : "x") + NAV.map(function (n) { return link(n, page, "narrow-only"); }).join("") + MORE.map(function (n) { return link(n, page); }).join("") + '</nav>';

    var share = encodeURIComponent("Die kruppel engel study site" + (location.protocol.indexOf("http") === 0 ? " " + location.origin + location.pathname : ""));
    var col = function (h, items) { return '<div><h3>' + h + '</h3>' + items.map(function (n) { return link(n, page); }).join("") + '</div>'; };
    footer.innerHTML = '<div class="wrap"><div class="foot-cols">' +
      col(t("Study", "Studie"), [NAV[0], NAV[1], NAV[2]]) + col(t("Revise", "Hersien"), [NAV[3], MORE[4], MORE[3]]) + col(t("Tools", "Hulpmiddels"), [MORE[0], MORE[1], MORE[2]]) +
      '</div><p class="giant" aria-hidden="true">Die kruppel engel</p><div class="foot-base"><span><a href="https://wa.me/?text=' + share + '" target="_blank" rel="noopener">' + t("Share on WhatsApp", "Deel op WhatsApp") + '</a> · <a href="mailto:?subject=Die%20kruppel%20engel&body=' + share + '">' + t("Share by email", "Deel per e-pos") + '</a></span>' +
      '<span>' + t("Unofficial study aid. Novel by Zenobia Kock; cover and school edition © their owners (Macmillan South Africa).", "Nie-amptelike studiehulp. Roman deur Zenobia Kock; voorblad en uitgawe © hulle eienaars (Macmillan Suid-Afrika).") + '</span></div></div>';
  }

  function render(keepScroll) {
    var r = route(), y = window.scrollY;
    document.documentElement.lang = D.state.lang;
    chrome(r.page);
    main.innerHTML = D.pages[r.page](r.arg);
    D.vocabEvents(main);
    D.examEvents(main, function () { render(true); });
    if (D.afterRender) D.afterRender(main, r);
    document.title = (r.page === "home" ? "" : D.routeLabel(location.hash) + " · ").replace(/^dashboard/, t("Dashboard", "Kontroleskerm")) + "Die kruppel engel";
    window.scrollTo(0, keepScroll === true ? y : 0);
  }

  function visit() {
    var h = location.hash, r = route();
    if (r.page !== "home" && r.page !== "dashboard") {
      D.state.last = h;
      D.state.recent = [h].concat(D.state.recent.filter(function (x) { return x !== h; })).slice(0, 12);
      D.save();
    }
  }

  window.addEventListener("hashchange", function () {
    if (location.hash === "#main") { main.focus(); return; }
    visit(); render(); main.focus({ preventScroll: true });
  });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.lang) { D.state.lang = b.dataset.lang; D.save(); render(true); document.querySelector('[data-lang="' + b.dataset.lang + '"]').focus(); }
    else if (b.dataset.passage) D.setAllPassages(b.dataset.passage);
    else if (b.id === "menu-btn") { var m = document.getElementById("menu"); m.hidden = !m.hidden; b.setAttribute("aria-expanded", !m.hidden); }
    else if (b.dataset.done) {
      var n = b.dataset.done;
      if (D.state.done[n]) { delete D.state.done[n]; delete D.state.doneOn[n]; } else { D.state.done[n] = true; D.state.doneOn[n] = new Date().toDateString(); }
      D.save(); render(true);
    }
    else if (b.dataset.mark) {
      var id = b.dataset.mark, i = D.state.marks.indexOf(id);
      if (i > -1) D.state.marks.splice(i, 1); else D.state.marks.push(id);
      D.save();
      b.setAttribute("aria-pressed", i < 0); b.textContent = i < 0 ? t("Bookmarked", "Geboekmerk") : t("Bookmark", "Boekmerk");
    }
    else if (b.dataset.goal) { D.state.goal = Number(b.dataset.goal); D.save(); render(true); }
    else if (b.dataset.say) D.speak(b.dataset.say);
    else if (b.id === "reset") {
      if (b.dataset.sure) { D.resetProgress(); render(true); }
      else { b.dataset.sure = "1"; b.textContent = t("Click again to erase progress, bookmarks and notes", "Klik weer om vordering, boekmerke en notas uit te vee"); }
    }
    else if (b.id === "light-toggle") { D.state.light = !D.state.light; D.save(); render(true); document.getElementById("light-toggle").focus(); }
  });
  document.addEventListener("keydown", function (e) {
    var m = document.getElementById("menu");
    if (e.key === "Escape" && m && !m.hidden) { m.hidden = true; var b = document.getElementById("menu-btn"); b.setAttribute("aria-expanded", "false"); b.focus(); }
  });
  document.addEventListener("change", function (e) { if (e.target.id === "chapter-select") location.hash = "#/chapters/" + e.target.value; });
  document.addEventListener("input", function (e) { if (e.target.dataset.note) { D.state.notes[e.target.dataset.note] = e.target.value; D.save(); } });

  /* The light fades in and out every 5 seconds. The colour changes at the dimmest point,
     so it never jumps. Each new hue is at least 60 degrees from the last one. */
  var hue = 356;
  document.addEventListener("animationiteration", function (e) {
    if (e.animationName !== "breathe") return;
    hue = (hue + 60 + Math.floor(Math.random() * 241)) % 360;
    e.target.style.setProperty("--hue", hue);
  });

  var skip = document.querySelector(".skip");
  skip.addEventListener("click", function (e) { e.preventDefault(); main.focus(); main.scrollIntoView(); });

  render();
})();
