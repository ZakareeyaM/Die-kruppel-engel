/* Shared helpers: storage, interface language, bilingual passage component, small UI parts. */
(function () {
  var KEY = "dke-state-v1";
  var defaults = { lang:"en", passage:"af", done:{}, doneOn:{}, recent:[], last:null, marks:[], goal:1, notes:{}, light:true };
  var state;
  try { state = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || "{}")); }
  catch (e) { state = Object.assign({}, defaults); }

  var DKE = window.DKE;
  DKE.state = state;
  DKE.save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  DKE.resetProgress = function () {
    var keep = { lang:state.lang, passage:state.passage, light:state.light };
    Object.assign(state, JSON.parse(JSON.stringify(defaults)), keep); DKE.save();
  };

  /* Interface text: independent from passage language. */
  DKE.t = function (en, af) { return state.lang === "af" ? af : en; };
  DKE.tp = function (pair) { return state.lang === "af" ? pair[0] : pair[1]; };

  DKE.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; });
  };

  /* Bilingual passage: click (or Enter/Space) swaps language in place. */
  DKE.flipped = {};
  DKE.p = function (pair, cls) {
    var flipped = !!DKE.flipped[pair[0]];
    var lang = flipped ? (state.passage === "af" ? "en" : "af") : state.passage;
    var text = lang === "af" ? pair[0] : pair[1];
    return '<button type="button" class="p ' + (cls || "") + '" lang="' + lang + '" data-af="' + DKE.esc(pair[0]) + '" data-en="' + DKE.esc(pair[1]) + '">' +
      '<span class="p-tag" aria-hidden="true">' + lang.toUpperCase() + '</span><span class="p-text">' + DKE.esc(text) + '</span></button>';
  };
  function setPassage(el, lang) {
    el.lang = lang;
    el.querySelector(".p-tag").textContent = lang.toUpperCase();
    el.querySelector(".p-text").textContent = el.getAttribute("data-" + lang);
    if (lang === state.passage) delete DKE.flipped[el.getAttribute("data-af")];
    else DKE.flipped[el.getAttribute("data-af")] = true;
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest(".p");
    if (el && !String(window.getSelection())) setPassage(el, el.lang === "af" ? "en" : "af");
  });
  DKE.setAllPassages = function (lang) {
    state.passage = lang; DKE.flipped = {}; DKE.save();
    document.querySelectorAll(".p").forEach(function (el) { setPassage(el, lang); });
    document.querySelectorAll("[data-passage]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.passage === lang); });
  };

  DKE.char = function (id) { return DKE.characters.filter(function (c) { return c.id === id; })[0]; };
  DKE.theme = function (id) { return DKE.themes.filter(function (c) { return c.id === id; })[0]; };
  DKE.charLinks = function (ids) {
    return '<ul class="tags">' + ids.map(function (id) { return '<li><a href="#/characters/' + id + '">' + DKE.esc(DKE.char(id).name) + '</a></li>'; }).join("") + '</ul>';
  };
  DKE.themeLinks = function (ids) {
    return '<ul class="tags">' + ids.map(function (id) { var t = DKE.theme(id); return '<li><a href="#/themes/' + id + '">' + DKE.esc(DKE.tp([t.af, t.en])) + '</a></li>'; }).join("") + '</ul>';
  };
  DKE.chapterLinks = function (list) {
    return '<ul class="tags">' + list.map(function (n) { return '<li><a href="#/chapters/' + n + '">' + DKE.t("Chapter ", "Hoofstuk ") + n + '</a></li>'; }).join("") + '</ul>';
  };

  DKE.isMarked = function (id) { return state.marks.indexOf(id) > -1; };
  DKE.markButton = function (id) {
    var on = DKE.isMarked(id);
    return '<button type="button" class="btn small" data-mark="' + id + '" aria-pressed="' + on + '">' + (on ? DKE.t("Bookmarked", "Geboekmerk") : DKE.t("Bookmark", "Boekmerk")) + '</button>';
  };

  DKE.pageHead = function (title, lead, extra) {
    return '<div class="page-head wrap"><h1>' + title + '</h1><div class="lead">' + lead + '</div>' +
      '<div class="toolbar"><span class="muted">' + DKE.t("Show all passages in", "Wys alle tekste in") + '</span><span class="seg">' +
      ['af','en'].map(function (l) { return '<button type="button" data-passage="' + l + '" aria-pressed="' + (state.passage === l) + '">' + (l === "af" ? "Afrikaans" : "English") + '</button>'; }).join("") +
      '</span>' + (extra || "") + '</div></div>';
  };

  DKE.sourceNote = function () {
    return '<p class="source">' + DKE.t(
      "Source: learner study notes, rewritten. Not yet checked against the novel. Themes and effects are educational interpretation.",
      "Bron: leerders se studienotas, herskryf. Nog nie teen die roman nagegaan nie. Temas en effekte is opvoedkundige interpretasie.") + '</p>';
  };
  DKE.careNote = function () {
    return '<p class="care">' + DKE.t(
      "This part deals with suicide and deep grief. If it feels close to home, talk to an adult you trust. In South Africa: SADAG Suicide Crisis Helpline 0800 567 567, or Childline 116 (both free).",
      "Hierdie deel handel oor selfdood en diepe rou. As dit jou raak, praat met ’n volwassene wat jy vertrou. In Suid-Afrika: SADAG-krisislyn 0800 567 567, of Childline 116 (albei gratis).") + '</p>';
  };

  DKE.pages = {};
})();
