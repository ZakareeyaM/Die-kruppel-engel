/* Dashboard, chapters, characters, themes, events, devices and study notes. */
(function () {
  var D = window.DKE, p = D.p, t = D.t, tp = D.tp, esc = D.esc;

  function list(items) { return '<ul class="plain">' + items.map(function (i) { return '<li>' + p(i) + '</li>'; }).join("") + '</ul>'; }
  function block(title, body) { return '<section class="block"><h2>' + title + '</h2>' + body + '</section>'; }
  D.doneCount = function () { return Object.keys(D.state.done).length; };

  function markLabel(id) {
    var parts = id.split(":");
    if (parts[0] === "ch") return ['#/chapters/' + parts[1], t("Chapter ", "Hoofstuk ") + parts[1]];
    if (parts[0] === "char") return ['#/characters/' + parts[1], D.char(parts[1]).name];
    if (parts[0] === "theme") { var th = D.theme(parts[1]); return ['#/themes/' + parts[1], tp([th.af, th.en])]; }
    return ['#/vocabulary', parts[1]];
  }
  D.routeLabel = function (hash) {
    var s = hash.replace("#/", "").split("/");
    var names = { chapters:t("Chapters","Hoofstukke"), characters:t("Characters","Karakters"), themes:t("Themes","Temas"), events:t("Important events","Belangrike gebeure"), vocabulary:t("Vocabulary","Woordeskat"), devices:t("Literary devices","Literêre tegnieke"), exam:t("Exam preparation","Eksamenvoorbereiding"), notes:t("Study notes","Studienotas") };
    if (s[0] === "chapters" && s[1]) return t("Chapter ", "Hoofstuk ") + s[1];
    if (s[0] === "characters" && s[1] && D.char(s[1])) return D.char(s[1]).name;
    return names[s[0]] || s[0];
  };

  D.pages.dashboard = function () {
    var done = D.doneCount(), today = new Date().toDateString();
    var todayCount = Object.keys(D.state.doneOn).filter(function (k) { return D.state.doneOn[k] === today; }).length;
    var nextCh = D.chapters.filter(function (c) { return !D.state.done[c.n]; })[0];
    var recentCh = D.state.recent.filter(function (r) { return r.indexOf("#/chapters/") === 0; });
    var links = ["chapters","characters","themes","events","vocabulary","devices","exam","notes"];
    return D.pageHead(t("Dashboard", "Kontroleskerm"), p(D.notes.summary)) +
    '<div class="wrap dash">' +
      '<div class="card id-card"><img class="cover" src="' + D.asset("cover") + '" width="307" height="481" alt="Die kruppel engel"><div><h2>Die kruppel engel</h2><p>Zenobia Kock · Macmillan</p><p class="muted">' + t("Grade 11 Afrikaans First Additional Language", "Graad 11 Afrikaans Eerste Addisionele Taal") + '<br>ISBN 9781431039722<br>' + t("15 chapters (from study notes)", "15 hoofstukke (volgens studienotas)") + '</p></div></div>' +
      '<div class="card"><h2>' + t("Study progress", "Studievordering") + '</h2><p class="stat">' + done + ' / 15</p><progress max="15" value="' + done + '" aria-label="' + t("Chapters studied", "Hoofstukke bestudeer") + '"></progress><p class="muted">' + t("chapters studied", "hoofstukke bestudeer") + '</p></div>' +
      '<div class="card"><h2>' + t("Daily goal", "Daaglikse doelwit") + '</h2><p class="stat">' + todayCount + ' / ' + D.state.goal + '</p><progress max="' + D.state.goal + '" value="' + Math.min(todayCount, D.state.goal) + '" aria-label="' + t("Today’s goal", "Vandag se doelwit") + '"></progress><p class="muted">' + t("Chapters per day", "Hoofstukke per dag") + '</p><div class="seg">' + [1,2,3].map(function (n) { return '<button type="button" data-goal="' + n + '" aria-pressed="' + (D.state.goal === n) + '">' + n + '</button>'; }).join("") + '</div></div>' +
      '<div class="card"><h2>' + t("Continue studying", "Gaan voort met studie") + '</h2>' +
        (D.state.last ? '<p>' + t("You were last on", "Jy was laas by") + ' <strong>' + esc(D.routeLabel(D.state.last)) + '</strong>.</p><a class="btn primary" href="' + D.state.last + '">' + t("Continue", "Gaan voort") + '</a>' :
          '<p>' + t("Nothing studied yet.", "Nog niks bestudeer nie.") + '</p><a class="btn primary" href="#/chapters/1">' + t("Start chapter 1", "Begin hoofstuk 1") + '</a>') +
        (nextCh && done ? '<p><a href="#/chapters/' + nextCh.n + '">' + t("Next unread chapter: ", "Volgende hoofstuk: ") + nextCh.n + '</a></p>' : '') + '</div>' +
      '<div class="card"><h2>' + t("Recently studied chapters", "Onlangs bestudeer") + '</h2>' + (recentCh.length ? '<ul class="tags">' + recentCh.slice(0, 5).map(function (r) { return '<li><a href="' + r + '">' + esc(D.routeLabel(r)) + '</a></li>'; }).join("") + '</ul>' : '<p class="muted">' + t("Chapters you open appear here.", "Hoofstukke wat jy oopmaak, verskyn hier.") + '</p>') +
        '<h3>' + t("Recently viewed", "Onlangs besoek") + '</h3>' + (D.state.recent.length ? '<ul class="tags">' + D.state.recent.slice(0, 6).map(function (r) { return '<li><a href="' + r + '">' + esc(D.routeLabel(r)) + '</a></li>'; }).join("") + '</ul>' : '<p class="muted">-</p>') + '</div>' +
      '<div class="card"><h2>' + t("Bookmarks", "Boekmerke") + '</h2>' + (D.state.marks.length ? '<ul class="tags">' + D.state.marks.map(function (m) { var l = markLabel(m); return '<li><a href="' + l[0] + '">' + esc(l[1]) + '</a></li>'; }).join("") + '</ul>' : '<p class="muted">' + t("Use Bookmark on a chapter, character, theme or word.", "Gebruik Boekmerk by ’n hoofstuk, karakter, tema of woord.") + '</p>') + '</div>' +
      '<div class="card span"><h2>' + t("Quick navigation", "Vinnige navigasie") + '</h2><div class="actions">' + links.map(function (l) { return '<a class="btn" href="#/' + l + '">' + D.routeLabel("#/" + l) + '</a>'; }).join("") + '</div></div>' +
      '<div class="card span"><h2>' + t("Preferences", "Voorkeure") + '</h2><p class="muted">' + t("Interface language is in the header. Passage language is above. Both are remembered.", "Die koppelvlaktaal is boaan. Die tekstaal is hierbo. Albei word onthou.") + '</p><button type="button" class="btn small" id="reset">' + t("Reset my progress", "Vee my vordering uit") + '</button></div>' +
    '</div>';
  };

  D.pages.chapters = function (arg) {
    var n = parseInt(arg, 10), c = D.chapters[n - 1];
    if (!c) {
      return D.pageHead(t("Chapters", "Hoofstukke"), p(["Kies ’n hoofstuk. Klik op ’n titel om dit te vertaal.","Choose a chapter. Click a title to translate it."])) +
        '<div class="wrap grid">' + D.chapters.map(function (c) {
          return '<article class="card ch-card"><p class="stat">' + c.n + '</p><h2>' + p(c.title) + '</h2><p class="muted">' + esc(tp(c.time)) + (D.state.done[c.n] ? ' · ' + t("Studied", "Bestudeer") : '') + '</p><a class="btn" href="#/chapters/' + c.n + '">' + t("Open chapter ", "Maak hoofstuk oop: ") + c.n + '</a></article>';
        }).join("") + '</div>';
    }
    var words = D.vocab.filter(function (v) { return v[5] === c.n; });
    var select = '<label class="field">' + t("Chapter", "Hoofstuk") + ' <select id="chapter-select">' + D.chapters.map(function (x) { return '<option value="' + x.n + '"' + (x.n === c.n ? " selected" : "") + '>' + x.n + '. ' + esc(tp(x.title)) + (D.state.done[x.n] ? " ✓" : "") + '</option>'; }).join("") + '</select></label>';
    var pager = '<nav class="pager" aria-label="' + t("Chapter navigation", "Hoofstuknavigasie") + '">' +
      (c.n > 1 ? '<a class="btn" href="#/chapters/' + (c.n - 1) + '">← ' + t("Previous chapter", "Vorige hoofstuk") + '</a>' : '<span></span>') +
      '<button type="button" class="btn primary" data-done="' + c.n + '" aria-pressed="' + !!D.state.done[c.n] + '">' + (D.state.done[c.n] ? t("Studied ✓ (undo)", "Bestudeer ✓ (ontdoen)") : t("Mark as studied", "Merk as bestudeer")) + '</button>' +
      (c.n < 15 ? '<a class="btn" href="#/chapters/' + (c.n + 1) + '">' + t("Next chapter", "Volgende hoofstuk") + ' →</a>' : '<span></span>') + '</nav>';
    return D.pageHead(t("Chapter ", "Hoofstuk ") + c.n, p(c.title, "big"), select + D.markButton("ch:" + c.n)) +
    '<div class="wrap split">' +
      '<article>' +
        (c.care ? D.careNote() : '') +
        block(t("Summary", "Opsomming"), '<div class="prose">' + c.summary.map(function (s) { return p(s); }).join("") + '</div>') +
        (c.note ? '<p class="source"><strong>' + t("Check this: ", "Kyk hierna: ") + '</strong>' + esc(tp(c.note)) + '</p>' : '') +
        block(t("Important events", "Belangrike gebeure"), list(c.events)) +
        block(t("Important developments", "Belangrike ontwikkelinge"), p(c.development)) +
        block(t("Exam-style questions", "Eksamenagtige vrae"), c.q.map(function (q, i) {
          return '<div class="card q"><p class="muted">' + t("Question ", "Vraag ") + (i + 1) + ' · ' + q[2] + ' ' + t("marks", "punte") + '</p>' + p(q[0]) + '<details><summary>' + t("Show model answer", "Wys modelantwoord") + '</summary>' + p(q[1]) + '</details></div>';
        }).join("")) +
        block(t("My notes and quotes from my book", "My notas en aanhalings uit my boek"), '<label class="field wide">' + t("Saved on this device", "Gestoor op hierdie toestel") + '<textarea rows="4" data-note="' + c.n + '">' + esc(D.state.notes[c.n] || "") + '</textarea></label>') +
        pager + D.sourceNote() +
      '</article>' +
      '<aside>' +
        '<div class="card"><h3>' + t("Time and place", "Tyd en plek") + '</h3>' + p(c.time) + p(c.place) + '</div>' +
        '<div class="card"><h3>' + t("Characters", "Karakters") + '</h3>' + D.charLinks(c.chars) + '</div>' +
        '<div class="card"><h3>' + t("Themes", "Temas") + '</h3>' + D.themeLinks(c.themes) + '</div>' +
        '<div class="card"><h3>' + t("Important vocabulary", "Belangrike woorde") + '</h3>' + (words.length ? '<ul class="plain">' + words.map(function (w) { return '<li>' + p([w[0], w[1]]) + '</li>'; }).join("") + '</ul>' : '<p class="muted"><a href="#/vocabulary">' + t("See the full word list", "Sien die woordelys") + '</a></p>') + '</div>' +
        '<div class="card"><h3>' + t("Quotations", "Aanhalings") + '</h3><p class="muted">' + t("No verified quotations from this chapter. Add your own from the book.", "Geen geverifieerde aanhalings uit hierdie hoofstuk nie. Voeg jou eie uit die boek by.") + '</p></div>' +
      '</aside>' +
    '</div>';
  };

  var groups = { main:["Hoofkarakters","Main characters"], home:["Huis op Coetzeesrus","Home on Coetzeesrus"], engel:["Engelsplaas","Engelsplaas"], school:["Skool","School"], community:["Gemeenskap","Community"] };

  function relMap() {
    var cols = [
      [t("Raised her", "Maak haar groot"), ["lettie","at","family"]],
      [t("Biological family", "Biologiese familie"), ["stefaans","oumies","dale"]],
      [t("Friends", "Vriende"), ["lindiwe","loisie","hanmarie"]],
      [t("Past and guidance", "Verlede en leiding"), ["jakob","merlin","buffel"]]
    ];
    return '<figure class="map" aria-label="' + t("Relationship diagram around Tina", "Verhoudingsdiagram rondom Tina") + '"><a class="map-root" href="#/characters/tina">Tina</a><div class="map-cols">' +
      cols.map(function (c) { return '<div class="map-col"><h3>' + c[0] + '</h3>' + c[1].map(function (id) { return '<a href="#/characters/' + id + '">' + esc(D.char(id).name) + '</a>'; }).join("") + '</div>'; }).join("") + '</div></figure>';
  }

  D.pages.characters = function (id) {
    var c = D.char(id);
    if (!c) {
      return D.pageHead(t("Characters", "Karakters"), p(["Wie is wie, en hoe hulle verbind is.","Who is who, and how they are connected."])) +
        '<div class="wrap">' + relMap() + Object.keys(groups).map(function (g) {
          return '<h2 class="group">' + tp(groups[g]) + '</h2><div class="grid">' + D.characters.filter(function (c) { return c.group === g; }).map(function (c) {
            return '<article class="card"><h3><a href="#/characters/' + c.id + '">' + esc(c.name) + '</a></h3>' + p(c.intro) + '</article>';
          }).join("") + '</div>';
        }).join("") + D.sourceNote() + '</div>';
    }
    var sec = [["background", t("Background","Agtergrond")], ["role", t("Role in the story","Rol in die verhaal")], ["development", t("Character development","Karakterontwikkeling")], ["significance", t("Significance","Betekenis")]];
    return D.pageHead(esc(c.name), p(c.intro, "big"), D.markButton("char:" + c.id) + '<a class="btn small" href="#/characters">' + t("All characters", "Alle karakters") + '</a>') +
      '<div class="wrap split"><article>' +
      (c.look ? block(t("Physical description", "Voorkoms"), p(c.look)) : '') +
      (c.traits ? block(t("Personality", "Persoonlikheid"), '<div class="chips">' + c.traits.map(function (x) { return p(x); }).join("") + '</div>') : '') +
      sec.map(function (s) { return c[s[0]] ? block(s[1], p(c[s[0]])) : ""; }).join("") +
      (c.actions ? block(t("Important actions", "Belangrike dade"), list(c.actions)) : '') +
      (c.rel ? block(t("Relationships", "Verhoudings"), list(c.rel)) : '') +
      (c.note ? '<p class="source">' + esc(tp(c.note)) + '</p>' : '') + D.sourceNote() +
      '</article><aside><div class="card"><h3>' + t("Important events involving this character", "Gebeure met hierdie karakter") + '</h3>' +
      (D.events.filter(function (e) { return e.chars.indexOf(c.id) > -1; }).map(function (e) { return p(e.t); }).join("") || '<p class="muted">' + t("See the chapters below.", "Sien die hoofstukke hieronder.") + '</p>') +
      '</div><div class="card"><h3>' + t("Appears in", "Verskyn in") + '</h3>' + D.chapterLinks(c.chapters) + '</div></aside></div>';
  };

  D.pages.themes = function (id) {
    return D.pageHead(t("Themes", "Temas"), p(["Hoe die groot idees met die verhaal verbind.","How the big ideas connect to the story."])) +
      '<div class="wrap stack">' + D.themes.map(function (th) {
        return '<details class="card theme" id="theme-' + th.id + '"' + (id === th.id || (!id && th.id === "identity") ? " open" : "") + '><summary><span class="theme-name">' + esc(tp([th.af, th.en])) + '</span><span class="muted">' + esc(state() === "af" ? th.en : th.af) + '</span></summary>' +
          (th.care ? D.careNote() : '') +
          '<div class="two"><div><h3>' + t("Explanation", "Verduideliking") + '</h3>' + p(th.explain) + '<h3>' + t("How it develops", "Hoe dit ontwikkel") + '</h3>' + p(th.develop) +
          '<h3>' + t("Events that show it", "Gebeure wat dit wys") + '</h3>' + (D.events.filter(function (e) { return e.themes.indexOf(th.id) > -1; }).map(function (e) { return p(e.d); }).join("") || p(th.develop)) + '</div>' +
          '<div><h3>' + t("Characters", "Karakters") + '</h3>' + D.charLinks(th.chars) + '<h3>' + t("Chapters", "Hoofstukke") + '</h3>' + D.chapterLinks(th.chapters) +
          '<h3>' + t("Practice question", "Oefenvraag") + '</h3>' + p(th.question) + '<details><summary>' + t("Show model answer", "Wys modelantwoord") + '</summary>' + p(th.answer) + '</details>' + D.markButton("theme:" + th.id) + '</div></div></details>';
      }).join("") + D.sourceNote() + '</div>';
    function state() { return D.state.lang; }
  };

  D.pages.events = function (mode) {
    var story = mode === "story";
    var ev = D.events.slice().sort(function (a, b) { return story ? a.order - b.order : (a.book - b.book || a.order - b.order); });
    return D.pageHead(t("Important events", "Belangrike gebeure"), p(["Die verhaal word nie in volgorde vertel nie. Vergelyk albei volgordes.","The story is not told in order. Compare both orders."]),
      '<span class="seg"><a href="#/events" aria-current="' + !story + '">' + t("As the book tells it", "Soos die boek dit vertel") + '</a><a href="#/events/story" aria-current="' + story + '">' + t("As it happened", "Soos dit gebeur het") + '</a></span>') +
      '<ol class="wrap timeline">' + ev.map(function (e) {
        return '<li><span class="when">' + (e.past ? t("Before the story · told in ch. ", "Voor die verhaal · vertel in h. ") : t("Chapter ", "Hoofstuk ")) + e.book + '</span><details class="card"><summary>' + esc(tp(e.t)) + '</summary>' +
          p(e.d) + '<h3>' + t("Why it matters", "Waarom dit saak maak") + '</h3>' + p(e.why) + '<h3>' + t("Consequence", "Gevolg") + '</h3>' + p(e.then) + D.charLinks(e.chars) + D.themeLinks(e.themes) + '<a href="#/chapters/' + e.book + '">' + t("Open chapter ", "Maak hoofstuk oop: ") + e.book + '</a></details></li>';
      }).join("") + '</ol><div class="wrap">' + (story ? '<p class="source">' + t("The order of the two childhood events is not stated in the notes.", "Die notas sê nie watter kinderjare-gebeurtenis eerste was nie.") + '</p>' : '') + D.sourceNote() + '</div>';
  };

  D.pages.devices = function () {
    return D.pageHead(t("Literary devices", "Literêre tegnieke"), p(["Tegnieke wat vir hierdie verhaal belangrik is.","Techniques that matter in this story."])) +
      '<div class="wrap grid wide-grid">' + D.devices.map(function (d) {
        return '<article class="card"><h2>' + esc(tp([d.af, d.en])) + '</h2><p class="muted">' + esc(D.state.lang === "af" ? d.en : d.af) + '</p><h3>' + t("Definition", "Definisie") + '</h3>' + p(d.def) + '<h3>' + t("In this story", "In hierdie verhaal") + '</h3>' + p(d.ex) + '<h3>' + t("Effect on the reader", "Effek op die leser") + '</h3>' + p(d.effect) + '<h3>' + t("Why the author uses it", "Waarom die skrywer dit gebruik") + '</h3>' + p(d.why) + '</article>';
      }).join("") + '</div><div class="wrap"><p class="source">' + t("Simile and personification are common exam terms, but no example from the novel could be verified, so none is claimed here.", "Vergelyking en personifikasie is algemene eksamenterme, maar geen voorbeeld uit die roman kon geverifieer word nie.") + '</p>' + D.sourceNote() + '</div>';
  };

  D.pages.notes = function (mode) {
    var quick = mode === "revision";
    var toggle = '<span class="seg"><a href="#/notes" aria-current="' + !quick + '">' + t("Full notes", "Volledige notas") + '</a><a href="#/notes/revision" aria-current="' + quick + '">' + t("Revision mode", "Hersiening") + '</a></span>';
    var head = D.pageHead(t("Study notes", "Studienotas"), p(["Alles op een plek.","Everything in one place."]), toggle);
    if (quick) {
      return head + '<div class="wrap grid wide-grid">' +
        '<div class="card"><h2>' + t("Who", "Wie") + '</h2>' + ["tina","jakob","stefaans","lettie","at","dale"].map(function (id) { return '<h3>' + esc(D.char(id).name) + '</h3>' + p(D.char(id).intro); }).join("") + '</div>' +
        '<div class="card"><h2>' + t("Turning points", "Keerpunte") + '</h2>' + [1,10,11,14,15].map(function (n) { return '<h3>' + t("Chapter ", "Hoofstuk ") + n + '</h3>' + p(D.chapters[n - 1].development); }).join("") + '</div>' +
        '<div class="card"><h2>' + t("Themes in one line", "Temas in een sin") + '</h2>' + D.themes.map(function (th) { return '<h3>' + esc(tp([th.af, th.en])) + '</h3>' + p(th.explain); }).join("") + '</div>' +
        '<div class="card"><h2>' + t("Setting and narrator", "Ruimte en verteller") + '</h2>' + p(D.notes.setting) + p(D.notes.narrator) + '</div></div>';
    }
    return head + '<div class="wrap split"><article>' +
      block(t("Overall summary", "Oorsig van die roman"), p(D.notes.summary, "big")) +
      block(t("Setting", "Ruimte en tyd"), p(D.notes.setting)) +
      block(t("Conflict", "Konflik"), list(D.notes.conflict)) +
      block(t("Narrative perspective", "Vertelperspektief"), p(D.notes.narrator)) +
      block(t("Main characters and relationships", "Hoofkarakters en verhoudings"), relMap()) +
      block(t("Important quotations", "Belangrike aanhalings"), '<p class="muted">' + t("Only the publisher’s back-cover lines are verified.", "Net die uitgewer se agterbladreëls is geverifieer.") + '</p>' + list(D.blurb)) +
      '</article><aside>' +
      '<div class="card"><h3>' + t("Major themes", "Hooftemas") + '</h3>' + D.themeLinks(D.themes.map(function (x) { return x.id; })) + '</div>' +
      '<div class="card"><h3>' + t("Important events", "Belangrike gebeure") + '</h3><a href="#/events">' + t("Open the timeline", "Maak die tydlyn oop") + '</a></div>' +
      '<div class="card"><h3>' + t("Key vocabulary", "Sleutelwoorde") + '</h3>' + ["grootmaakpa","koshuis","beskermengel","geslag","geborgenheid"].map(function (w) { var v = D.vocab.filter(function (x) { return x[0] === w; })[0]; return p([v[0], v[1]]); }).join("") + '</div>' +
      '<div class="card"><h3>' + t("Where the notes disagree", "Waar die notas verskil") + '</h3>' + list(D.differences) + '</div>' +
      '</aside></div><div class="wrap">' + D.sourceNote() + '</div>';
  };
})();
