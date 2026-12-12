/* Vocabulary dictionary and exam preparation. */
(function () {
  var D = window.DKE, p = D.p, t = D.t, tp = D.tp, esc = D.esc;

  var filter = { q:"", cat:"", letter:"" };
  function plain(w) { return w.replace(/^[’']n\s+/, "").toLowerCase(); }
  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function rows() {
    var q = filter.q.trim().toLowerCase();
    var out = D.vocab.slice().sort(function (a, b) { return plain(a[0]).localeCompare(plain(b[0]), "af"); }).filter(function (v) {
      return (!filter.cat || v[2] === filter.cat) && (!filter.letter || plain(v[0]).charAt(0) === filter.letter) &&
        (!q || (v[0] + " " + v[1] + " " + v[3].join(" ")).toLowerCase().indexOf(q) > -1);
    });
    if (!out.length) return '<p class="empty">' + t("No words match. Clear the search or filters.", "Geen woorde pas nie. Vee die soektog of filters uit.") + '</p>';
    return out.map(function (v) {
      return '<article class="card word"><h2>' + p([v[0], v[1]], "p-word") + '</h2><h3>' + t("In context", "In konteks") + '</h3>' + p(v[3]) + '<h3>' + t("Example (written for this site)", "Voorbeeld (vir hierdie werf geskryf)") + '</h3>' + p(v[4]) +
        '<p class="muted">' + tp(D.categories[v[2]]) + (v[5] ? ' · <a href="#/chapters/' + v[5] + '">' + t("study notes, ch. ", "studienotas, h. ") + v[5] + '</a>' : '') + '</p>' +
        '<div class="actions">' + (canSpeak ? '<button type="button" class="btn small" data-say="' + esc(v[0]) + '">' + t("Listen", "Luister") + '</button>' : '') + D.markButton("word:" + v[0]) + '</div></article>';
    }).join("");
  }
  D.pages.vocabulary = function () {
    var letters = D.vocab.map(function (v) { return plain(v[0]).charAt(0); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort();
    return D.pageHead(t("Vocabulary", "Woordeskat"), p(["Klik op ’n woord om die Engelse betekenis te sien.","Click a word to see its English meaning."])) +
      '<div class="wrap"><div class="filters">' +
      '<label class="field">' + t("Search", "Soek") + '<input type="search" id="vq" value="' + esc(filter.q) + '" placeholder="koshuis, scar…"></label>' +
      '<label class="field">' + t("Category", "Kategorie") + '<select id="vc"><option value="">' + t("All, including difficult words", "Alles, ook moeilike woorde") + '</option>' + Object.keys(D.categories).map(function (k) { return '<option value="' + k + '"' + (filter.cat === k ? " selected" : "") + '>' + tp(D.categories[k]) + '</option>'; }).join("") + '</select></label></div>' +
      '<div class="letters" role="group" aria-label="' + t("Browse by letter", "Blaai per letter") + '"><button type="button" data-letter="" aria-pressed="' + !filter.letter + '">' + t("All", "Alles") + '</button>' + letters.map(function (l) { return '<button type="button" data-letter="' + l + '" aria-pressed="' + (filter.letter === l) + '">' + l.toUpperCase() + '</button>'; }).join("") + '</div>' +
      '<p class="muted" id="say-note" role="status"></p><div class="grid" id="words">' + rows() + '</div>' +
      '<p class="source">' + t("This list comes from the study notes, not the school edition’s own word list. Chapter links mean the notes use the word there; check your book.", "Hierdie lys kom uit die studienotas, nie die skooluitgawe se woordelys nie. Kyk in jou boek.") + '</p></div>';
  };
  D.vocabEvents = function (root) {
    var box = root.querySelector("#words");
    if (!box) return;
    root.querySelector("#vq").addEventListener("input", function (e) { filter.q = e.target.value; box.innerHTML = rows(); });
    root.querySelector("#vc").addEventListener("change", function (e) { filter.cat = e.target.value; box.innerHTML = rows(); });
    root.querySelector(".letters").addEventListener("click", function (e) {
      var b = e.target.closest("[data-letter]"); if (!b) return;
      filter.letter = b.dataset.letter;
      root.querySelectorAll("[data-letter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      box.innerHTML = rows();
    });
  };
  D.speak = function (word) {
    if (!canSpeak) return;
    var voices = speechSynthesis.getVoices();
    var af = voices.filter(function (v) { return /^af/i.test(v.lang); })[0];
    var nl = voices.filter(function (v) { return /^nl/i.test(v.lang); })[0];
    var u = new SpeechSynthesisUtterance(word);
    u.lang = af ? af.lang : nl ? nl.lang : "af-ZA";
    if (af || nl) u.voice = af || nl;
    u.rate = 0.85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    var note = document.getElementById("say-note");
    if (note) note.textContent = af ? "" : t("This device has no Afrikaans voice, so pronunciation is only approximate.", "Hierdie toestel het nie ’n Afrikaanse stem nie; die uitspraak is net by benadering.");
  };

  /* ---------- Exam ---------- */
  var answers = {}, checked = {}, examCat = "";

  function question(q, i) {
    var done = checked[i], ans = answers[i], body = "", verdict = "";
    if (q.type === "mc" || q.type === "tf") {
      var opts = q.type === "tf" ? [["Waar","True"],["Onwaar","False"]] : q.opts;
      body = '<div class="opts" role="radiogroup">' + opts.map(function (o, j) {
        var sel = ans === j;
        return '<div class="opt' + (sel ? " selected" : "") + '"><button type="button" class="pick" role="radio" aria-checked="' + sel + '" aria-label="' + t("Choose option ", "Kies opsie ") + "ABC".charAt(j) + '" data-pick="' + i + ':' + j + '">' + "ABC".charAt(j) + '</button>' + p(o) + '</div>';
      }).join("") + '</div>';
      if (done) {
        var right = q.type === "tf" ? (q.ok ? 0 : 1) : q.ok;
        verdict = '<p class="verdict ' + (ans === right ? "good" : "bad") + '">' + (ans === right ? t("Correct", "Korrek") + " · " + q.marks + "/" + q.marks : t("Not quite. The answer is ", "Nie heeltemal nie. Die antwoord is ") + "ABC".charAt(right) + " · 0/" + q.marks) + '</p>' + p(q.a);
      }
    } else {
      body = '<label class="field wide">' + t("Your answer", "Jou antwoord") + '<textarea rows="' + (q.type === "para" ? 6 : 3) + '" data-answer="' + i + '">' + esc(ans || "") + '</textarea></label>';
      if (done) verdict = '<p class="verdict">' + t("Memorandum: compare, then mark yourself", "Memorandum: vergelyk en merk jouself") + '</p>' + p(q.a) +
        '<label class="field">' + t("My mark out of ", "My punt uit ") + q.marks + '<select data-self="' + i + '"><option value="">-</option>' + Array.apply(null, Array(q.marks + 1)).map(function (_, m) { return '<option' + (String(answers["s" + i]) === String(m) ? " selected" : "") + '>' + m + '</option>'; }).join("") + '</select></label>';
    }
    return '<article class="card q" id="q' + i + '"><p class="muted">' + tp(D.examCats[q.cat]) + ' · ' + q.marks + ' ' + t(q.marks > 1 ? "marks" : "mark", q.marks > 1 ? "punte" : "punt") + '</p>' + p(q.q, "big") + body +
      '<p class="error" role="alert"></p>' + verdict + (done ? '' : '<button type="button" class="btn small" data-check="' + i + '">' + (q.type === "mc" || q.type === "tf" ? t("Check answer", "Merk antwoord") : t("Show memorandum", "Wys memorandum")) + '</button>') + '</article>';
  }
  function score() {
    var got = 0, of = 0;
    D.exam.forEach(function (q, i) {
      if (!checked[i]) return;
      if (q.type === "mc" || q.type === "tf") { of += q.marks; if (answers[i] === (q.type === "tf" ? (q.ok ? 0 : 1) : q.ok)) got += q.marks; }
      else if (answers["s" + i] !== undefined && answers["s" + i] !== "") { of += q.marks; got += Number(answers["s" + i]); }
    });
    return t("Score so far: ", "Punte tot dusver: ") + got + " / " + of;
  }
  D.pages.exam = function () {
    var total = D.exam.reduce(function (s, q) { return s + q.marks; }, 0);
    return D.pageHead(t("Exam preparation", "Eksamenvoorbereiding"), p(["Dit is oefenvrae, nie amptelike ou vraestelle nie.","These are practice questions, not official past papers."]),
      '<label class="field">' + t("Question type", "Soort vraag") + '<select id="exam-cat"><option value="">' + t("Full practice paper", "Volledige oefenvraestel") + " (" + total + ")" + '</option>' + Object.keys(D.examCats).map(function (k) { return '<option value="' + k + '"' + (examCat === k ? " selected" : "") + '>' + tp(D.examCats[k]) + '</option>'; }).join("") + '</select></label>') +
      '<div class="wrap split"><div class="stack">' + D.exam.map(function (q, i) { return !examCat || q.cat === examCat ? question(q, i) : ""; }).join("") + '</div>' +
      '<aside><div class="card sticky"><h3>' + t("Marks", "Punte") + '</h3><p id="score" role="status">' + score() + '</p><button type="button" class="btn small" id="exam-reset">' + t("Start again", "Begin weer") + '</button><h3>' + t("More practice", "Meer oefening") + '</h3><p><a href="#/chapters">' + t("Questions in each chapter", "Vrae by elke hoofstuk") + '</a><br><a href="#/themes">' + t("Theme questions", "Temavrae") + '</a></p></div></aside></div>';
  };
  D.examEvents = function (root, rerender) {
    var cat = root.querySelector("#exam-cat");
    if (!cat) return;
    function redraw(i) { var el = root.querySelector("#q" + i); el.outerHTML = question(D.exam[i], i); root.querySelector("#score").textContent = score(); }
    cat.addEventListener("change", function () { examCat = cat.value; rerender(); });
    root.querySelector("#exam-reset").addEventListener("click", function () { answers = {}; checked = {}; rerender(); });
    root.querySelector(".stack").addEventListener("click", function (e) {
      var pick = e.target.closest("[data-pick]"), check = e.target.closest("[data-check]");
      if (pick) { var a = pick.dataset.pick.split(":").map(Number); answers[a[0]] = a[1]; checked[a[0]] = false; redraw(a[0]); root.querySelector('[data-pick="' + a.join(":") + '"]').focus(); }
      if (check) {
        var i = Number(check.dataset.check);
        if (answers[i] === undefined || String(answers[i]).trim() === "") {
          root.querySelector("#q" + i + " .error").textContent = D.exam[i].type === "mc" || D.exam[i].type === "tf" ? t("Choose an option first.", "Kies eers ’n opsie.") : t("Write your attempt first.", "Skryf eers jou poging.");
          return;
        }
        checked[i] = true; redraw(i);
      }
    });
    root.querySelector(".stack").addEventListener("input", function (e) {
      if (e.target.dataset.answer !== undefined) { answers[e.target.dataset.answer] = e.target.value; e.target.closest("article").querySelector(".error").textContent = ""; }
    });
    root.querySelector(".stack").addEventListener("change", function (e) {
      if (e.target.dataset.self !== undefined) { answers["s" + e.target.dataset.self] = e.target.value; root.querySelector("#score").textContent = score(); }
    });
  };
})();
