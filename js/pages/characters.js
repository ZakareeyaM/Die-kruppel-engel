/* Characters: grid with filters and search, full profiles, interactive relationship map,
   influence on the ending, and importance ranking.
   Content comes from data/content.js (registry), data/profiles-*.js and data/relations.js. */
(function () {
  var D = window.DKE, p = D.p, t = D.t, tp = D.tp, esc = D.esc;
  var ui = { filter: "all", query: "" };

  /* ---------- small helpers ---------- */
  function norm(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function prof(id) { return D.profiles[id] || {}; }
  function groupOf(c) { return D.charGroups.filter(function (g) { return g.id === c.group; })[0]; }
  function tierOf(id) { var k = prof(id).tier; return D.tiers.filter(function (x) { return x.id === k; })[0]; }
  function lbl(o) { return tp([o.af, o.en]); }
  function hasPortrait(id) { return PORTRAITS.indexOf(id) > -1 && !prof(id).portraitHold; }
  var PORTRAITS = ["tina","jakob","lettie","at","maaghretjie","attie","stefaans","oumies","lya","dale","loisie","lindiwe","hanmarie","ruan","plaatjies","andries","april","bessie","merlin","buffel"];
  D.hasPortrait = hasPortrait;

  function initials(name) {
    var w = name.replace(/\(.*?\)/g, "").split(/[\s/]+/).filter(function (x) { return /^[A-ZÔ]/.test(x) && !/^(Ma|Pa|Ant|Uncle|Oompie|Tannie|Meneer|Mevrou|Juffrou|Dominee|Sersant|Konstabel|Klein|Ouma|Oumies)$/.test(x); });
    return (w[0] || name).charAt(0) + (w[1] ? w[1].charAt(0) : "");
  }
  /* Portrait or neutral placeholder. A placeholder is never another character's face. */
  function face(id, cls) {
    var c = D.char(id), cl = "pt " + (cls || "");
    if (hasPortrait(id)) {
      return '<img class="' + cl + '" src="assets/portraits/' + id + '.jpg" width="293" height="204" loading="lazy" alt="' +
        esc(t("Artistic portrait of ", "Kunstige portret van ") + c.name) + '">';
    }
    return '<span class="' + cl + ' ph" role="img" aria-label="' + esc(t("No portrait for ", "Geen portret vir ") + c.name) + '"><b aria-hidden="true">' + esc(initials(c.name)) + '</b><small>' +
      (prof(id).portraitHold ? t("Portrait on hold", "Portret in wagstand") : t("No portrait yet", "Nog geen portret")) + '</small></span>';
  }
  function kind(k) {
    var m = { f: ["Gestel in die studienotas", "Stated in the study notes"], i: ["Interpretasie", "Interpretation"], v: ["Nog nie teen die roman geverifieer nie.", "Not yet verified against the novel."] }[k || "f"];
    return '<span class="kind k-' + (k || "f") + '">' + esc(tp(m)) + '</span>';
  }
  function chLinks(list) { return list && list.length ? D.chapterLinks(list) : ""; }
  function sub(page) {
    var items = [["", t("All characters", "Alle karakters")], ["map", t("Relationship map", "Verhoudingskaart")], ["influence", t("Influence on the ending", "Invloed op die einde")], ["ranking", t("Importance", "Belangrikheid")]];
    return '<nav class="wrap subnav" aria-label="' + t("Character sections", "Karakterafdelings") + '"><span class="seg">' + items.map(function (i) {
      return '<a href="#/characters' + (i[0] ? "/" + i[0] : "") + '"' + (i[0] === page ? ' aria-current="true"' : '') + '>' + i[1] + '</a>';
    }).join("") + '</span></nav>';
  }
  function artNote() {
    return '<p class="source">' + t(
      "Portraits are artistic interpretations, not official photographs, and may differ from how the novel describes a character. Characters without a portrait show a neutral placeholder.",
      "Portrette is kunstige interpretasies, nie amptelike foto’s nie, en kan verskil van hoe die roman ’n karakter beskryf. Karakters sonder ’n portret toon ’n neutrale plekhouer.") + '</p>';
  }
  function legend() {
    return '<p class="source">' + t("How to read the labels: ", "Hoe om die etikette te lees: ") + kind("f") + ' ' + kind("i") + ' ' + kind("v") + ' ' +
      t("All text is built from learner study notes, not from the novel itself. Chapter numbers come from those notes.", "Alle teks kom uit leerders se studienotas, nie uit die roman self nie. Hoofstuknommers kom uit daardie notas.") + '</p>';
  }

  /* ---------- grid page ---------- */
  function matches(c) {
    var pr = prof(c.id);
    if (ui.filter !== "all" && (pr.tags || []).indexOf(ui.filter) < 0) return false;
    if (!ui.query) return true;
    var g = groupOf(c), ti = tierOf(c.id);
    var hay = norm([c.name, c.intro.join(" "), (pr.conn || []).join(" "), g ? g.af + " " + g.en : "", ti ? ti.af + " " + ti.en : ""].join(" "));
    return norm(ui.query).split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }
  function card(c) {
    var ti = tierOf(c.id), g = groupOf(c);
    return '<a class="card char-card" href="#/characters/' + c.id + '">' + face(c.id, "thumb") +
      '<span class="cc-body"><strong class="cc-name">' + esc(c.name) + '</strong>' +
      '<span class="cc-role">' + esc(tp(prof(c.id).conn || c.intro)) + '</span>' +
      '<span class="cc-meta"><span class="pill">' + esc(g ? lbl(g) : "") + '</span><span class="pill">' + esc(ti ? lbl(ti) : "") + '</span></span>' +
      '<span class="cc-more">' + t("More info", "Meer inligting") + ' →</span></span></a>';
  }
  function gridHtml() {
    var n = 0, out = D.charGroups.map(function (g) {
      var list = D.characters.filter(function (c) { return c.group === g.id && matches(c); });
      n += list.length;
      return list.length ? '<h2 class="group">' + esc(lbl(g)) + '</h2><div class="cgrid">' + list.map(card).join("") + '</div>' : "";
    }).join("");
    return '<p class="muted" role="status" aria-live="polite">' + n + ' ' + t("of", "van") + ' ' + D.characters.length + ' ' + t("characters shown", "karakters gewys") + '</p>' + (n ? out : '<p class="card">' + t("No character matches. Try another name or clear the filter.", "Geen karakter pas nie. Probeer ’n ander naam of maak die filter skoon.") + '</p>');
  }
  function gridPage() {
    return D.pageHead(t("Characters", "Karakters"), p(["Al 29 karakters uit die studienotas: wie hulle is, hoe hulle verbind is en hoe hulle die verhaal raak.", "All 29 characters from the study notes: who they are, how they connect and how they affect the story."])) + sub("") +
      '<div class="wrap"><div class="cfilters"><label class="field search">' + t("Search characters", "Soek karakters") +
      '<input id="char-search" type="search" autocomplete="off" value="' + esc(ui.query) + '" placeholder="' + t("Name, role, group…", "Naam, rol, groep…") + '"></label>' +
      '<div class="seg" role="group" aria-label="' + t("Filter", "Filter") + '">' + D.filters.map(function (f) {
        return '<button type="button" data-cfilter="' + f.id + '" aria-pressed="' + (ui.filter === f.id) + '">' + esc(lbl(f)) + '</button>';
      }).join("") + '</div></div>' +
      '<div id="char-grid">' + gridHtml() + '</div>' + artNote() + D.sourceNote() + '</div>';
  }

  /* ---------- profile page ---------- */
  function sec(id, title, body, open) {
    return '<details class="card sec" id="sec-' + id + '"' + (open ? " open" : "") + '><summary><h2>' + title + '</h2></summary><div class="sec-body">' + body + '</div></details>';
  }
  function dl(rows) {
    return '<dl class="facts">' + rows.filter(Boolean).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join("") + '</dl>';
  }
  function appsOf(id) {
    var pr = prof(id), c = D.char(id);
    if (pr.auto) return c.chapters.map(function (n) { var ch = D.chapters.filter(function (x) { return x.n === n; })[0]; return [n, ch.title[0], ch.title[1], ch.development]; });
    return pr.apps || [];
  }
  function edgesOf(id) { return D.edges.filter(function (e) { return e.a === id || e.b === id; }); }
  function other(e, id) { return e.a === id ? e.b : e.a; }

  function profilePage(id) {
    var c = D.char(id), pr = prof(id), g = groupOf(c), ti = tierOf(id);
    var apps = appsOf(id);
    var head = D.pageHead(esc(c.name), p(pr.conn || c.intro, "big"), D.markButton("char:" + id) + '<a class="btn small" href="#/characters">' + t("All characters", "Alle karakters") + '</a>');

    var aside = '<aside class="prof-aside"><div class="card">' + face(id, "hero-pt") +
      '<p class="source">' + t("Artistic interpretation, not an official photograph.", "Kunstige interpretasie, nie ’n amptelike foto nie.") + '</p>' +
      (pr.portraitHold ? '<p class="care">' + p(pr.portraitHold) + '</p>' : '') +
      (pr.portrait ? '<p class="source">' + p(pr.portrait) + '</p>' : '') +
      '<ul class="tags"><li><span class="pill">' + esc(g ? lbl(g) : "") + '</span></li><li><span class="pill">' + esc(ti ? lbl(ti) : "") + '</span></li></ul>' +
      '<h3>' + t("Appears in", "Verskyn in") + '</h3>' + D.chapterLinks(c.chapters) + '</div></aside>';

    var s = [];
    s.push(sec("basic", t("Basic information", "Basiese inligting"),
      dl([[t("Who", "Wie"), p(pr.who || c.intro)], [t("Group", "Groep"), esc(g ? lbl(g) : "")], [t("Importance", "Belangrikheid"), esc(ti ? lbl(ti) : "") + ' ' + p(pr.tierWhy || ["", ""])], [t("Role in the story", "Rol in die verhaal"), p(pr.imp || c.role || c.intro)]]), true));

    var pers = "";
    if (pr.traits) pers += '<h3>' + t("Traits, shown through what the character does", "Eienskappe, gewys deur wat die karakter doen") + '</h3><ul class="plain">' + pr.traits.map(function (x) { return '<li><strong>' + p(x[0]) + '</strong>' + p(x[1]) + '</li>'; }).join("") + '</ul>';
    var rows = [pr.wants && [t("Wants and ambitions", "Wil hê en ambisies"), p(pr.wants)], pr.weak && [t("Weaknesses", "Swakhede"), p(pr.weak)], pr.fears && [t("Fears", "Vrese"), p(pr.fears)]].filter(Boolean);
    if (rows.length) pers += dl(rows);
    s.push(sec("personality", t("Background and personality", "Agtergrond en persoonlikheid"),
      (pr.who ? p(pr.who) : "") + (pers || '<p class="muted">' + t("The notes give no more on personality. ", "Die notas gee nie meer oor persoonlikheid nie. ") + kind("v") + '</p>'), false));

    var noLook = !pr.look || /no appearance|no physical/.test(pr.look[1]);
    s.push(sec("appearance", t("Physical appearance", "Voorkoms"),
      (noLook ? '<p>' + t("The study notes give no physical description of this character.", "Die studienotas gee geen voorkoms van hierdie karakter nie.") + ' ' + kind("v") + '</p>' : '<p>' + p(pr.look) + '</p>' + kind("f")) +
      '<p class="source">' + t("The portrait is a separate artistic interpretation. Where it differs from the text, the text from the study notes counts for exams.", "Die portret is ’n aparte kunstige interpretasie. Waar dit verskil van die teks, geld die teks uit die studienotas vir eksamens.") + '</p>' +
      (pr.portrait ? '<p>' + p(pr.portrait) + '</p>' : '')));

    var first = pr.first;
    if (first) s.push(sec("first", t("First appearance", "Eerste verskyning"),
      '<p><a href="#/chapters/' + first.ch + '">' + t("Chapter ", "Hoofstuk ") + first.ch + '</a></p><p>' + p(first.t) + '</p>' + (first.v ? kind("v") : kind("f")), false));

    s.push(sec("timeline", t("Appearances through the novel", "Verskynings deur die roman"),
      apps.length ? '<ol class="apps">' + apps.map(function (a) {
        var txt = a[3] ? a[3] : [a[1], a[2]];
        return '<li><a class="chip-ch" href="#/chapters/' + a[0] + '">' + t("Ch ", "H") + a[0] + '</a><div>' + (a[3] ? '<strong>' + p([a[1], a[2]]) + '</strong>' : '') + p(txt) + '</div></li>';
      }).join("") + '</ol>' : '<p class="muted">' + t("No scene detail in the notes.", "Geen toneeldetail in die notas nie.") + ' ' + kind("v") + '</p>', false));

    if (pr.acts || pr.omits) {
      var ah = (pr.acts || []).map(function (a) {
        return '<article class="act"><h3>' + p(a.a) + '</h3>' + kind(a.k) +
          dl([[t("Why", "Hoekom"), p(a.why)], [t("Who it affects", "Wie dit raak"), p(a.who)], [t("Immediate result", "Onmiddellike gevolg"), p(a.now)], [t("Longer-term result", "Langtermyn-gevolg"), p(a.later)], a.end && [t("Contribution to the ending", "Bydrae tot die einde"), p(a.end)]]) + '</article>';
      }).join("");
      var oh = (pr.omits || []).length ? '<h3>' + t("What the character does not do", "Wat die karakter nie doen nie") + '</h3>' + pr.omits.map(function (o) { return '<article class="act"><p>' + p(o.a) + '</p>' + kind(o.k) + '<p>' + p(o.effect) + '</p></article>'; }).join("") : "";
      s.push(sec("actions", t("Actions and decisions", "Dade en besluite"), ah + oh, false));
    }

    s.push(sec("development", t("Character development", "Karakterontwikkeling"), p(pr.dev || c.development || ["Nie in die notas nie.", "Not covered in the notes."]), false));

    var es = edgesOf(id);
    s.push(sec("relations", t("Relationships", "Verhoudings"), es.length ? '<ul class="rels">' + es.map(function (e) {
      var o = other(e, id), ty = D.relTypes[e.type];
      return '<li>' + face(o, "mini") + '<div><a href="#/characters/' + o + '"><strong>' + esc(D.char(o).name) + '</strong></a> <span class="rtag" style="--rc:' + ty.color + '">' + esc(lbl(ty)) + '</span>' + p([e.af, e.en]) + chLinks(e.ch) + '</div></li>';
    }).join("") + '</ul><a class="btn small" href="#/characters/map" data-focus="' + id + '">' + t("Show on the relationship map", "Wys op die verhoudingskaart") + '</a>'
      : '<p>' + t("The notes do not link this character to any other character, so none is drawn.", "Die notas koppel hierdie karakter nie aan ’n ander karakter nie, daarom word geen verband geteken nie.") + ' ' + kind("v") + '</p>'));

    var cf = D.conflicts.filter(function (x) { return x.who.indexOf(id) > -1; });
    s.push(sec("conflicts", t("Conflict", "Konflik"), cf.length ? cf.map(conflictHtml).join("") : '<p>' + t("No conflict involving this character is described in the notes.", "Geen konflik waarby hierdie karakter betrokke is, word in die notas beskryf nie.") + '</p>'));

    var inf = pr.infl || { type: "none", t: ["", ""] };
    s.push(sec("influence", t("Influence on the ending", "Invloed op die einde"),
      '<p><span class="pill strong">' + esc(inflLabel(inf.type)) + '</span></p><p>' + p(inf.t) + '</p>' + (inf.alt ? '<p class="source">' + kind("i") + ' ' + p(inf.alt) + '</p>' : ''), false));

    if (pr.exam) s.push(sec("exam", t("Exam practice", "Eksamenoefening"), pr.exam.map(function (q) {
      return '<article class="qa"><p class="q">' + p(q.q) + '</p><p class="muted">' + q.m + ' ' + t(q.m === 1 ? "mark" : "marks", q.m === 1 ? "punt" : "punte") + '</p>' +
        '<details><summary>' + t("Show model answer", "Wys modelantwoord") + '</summary>' + p(q.a) + '<p class="muted"><strong>' + t("Why this answer", "Hoekom hierdie antwoord") + ':</strong></p>' + p(q.why) + chLinks(q.ch) + '</details></article>';
    }).join("") + '<p class="source">' + t("Practice questions written from the study notes; not taken from a past paper.", "Oefenvrae uit die studienotas geskryf; nie uit ’n vorige vraestel nie.") + '</p>', false));

    var evs = D.events.filter(function (e) { return e.chars.indexOf(id) > -1; });
    return head + sub("") + '<div class="wrap prof">' + aside + '<div class="prof-main">' + (pr.care ? D.careNote() : '') + s.join("") +
      (evs.length ? '<div class="card"><h2>' + t("Events involving this character", "Gebeure met hierdie karakter") + '</h2>' + evs.map(function (e) { return p(e.t); }).join("") + '</div>' : '') +
      (pr.note ? '<p class="source"><strong>' + t("Check this: ", "Kyk hierna: ") + '</strong>' + p(pr.note) + '</p>' : '') + legend() + D.sourceNote() + '</div></div>';
  }
  function inflLabel(k) {
    return tp({ direct: ["Direkte invloed", "Direct influence"], indirect: ["Indirekte invloed", "Indirect influence"], supporting: ["Ondersteunende invloed", "Supporting influence"], obstacle: ["Struikelblok", "Obstacle"], none: ["Geen invloed op die einde", "No influence on the ending"] }[k] || ["", ""]);
  }
  function conflictHtml(x) {
    var res = { yes: ["Ja", "Yes"], partly: ["Gedeeltelik", "Partly"], na: ["Nie van toepassing / nie in die notas nie", "Not applicable / not in the notes"], no: ["Nee", "No"] }[x.resolved];
    var cls = { obstacle: ["Struikelblok, nie ’n vyand nie", "Obstacle, not an enemy"], interests: ["Botsende belange", "Conflicting interests"], misunderstanding: ["Misverstand", "Misunderstanding"], event: ["Gebeurtenis, nie ’n voortgesette konflik nie", "Event, not an ongoing conflict"], "antagonistic-minor": ["Vyandige houding, maar kleinskaalse", "Hostile attitude, but minor"], internal: ["Innerlike konflik", "Internal conflict"] }[x.class];
    return '<article class="act"><h3>' + p(x.kind) + '</h3>' + kind(x.k) + '<p class="chips-line">' + x.who.map(function (w) { return '<a href="#/characters/' + w + '">' + esc(D.char(w).name) + '</a>'; }).join(" · ") + '</p>' +
      dl([[t("Cause", "Oorsaak"), p(x.cause)], [t("What each wants", "Wat elkeen wil hê"), p(x.wants)], [t("Why", "Hoekom"), p(x.why)], [t("Result", "Gevolg"), p(x.result)], [t("Resolved?", "Opgelos?"), esc(tp(res)) + ' ' + p(x.resText)], [t("Effect on the ending", "Uitwerking op die einde"), p(x.end)], [t("Type", "Soort"), esc(tp(cls))]]) + chLinks(x.ch) + '</article>';
  }

  /* ---------- relationship map ---------- */
  var POS = {
    tina:[700,520], jakob:[700,320], merlin:[700,130], buffel:[925,150],
    lettie:[430,450], at:[430,610], maaghretjie:[215,430], attie:[215,640], mevcoetzee:[250,230],
    stefaans:[960,470], dale:[1000,640], oumies:[1215,470], lya:[1215,290], ketlin:[1215,120], david:[1385,195],
    ruan:[1060,300], seekoei:[1385,420], mpemba:[1385,590],
    loisie:[480,810], lindiwe:[680,850], hanmarie:[880,810], plaatjies:[1120,820], debruyn:[1330,760], andries:[290,800], bessie:[100,720], april:[1400,900],
    sanna:[120,160], ketot:[330,70], evaan:[75,310]
  };
  var BEND = { "lettie|stefaans|bio": -150, "lettie|stefaans|conflict": 330 };
  function rad(id) { return id === "tina" ? 58 : id === "jakob" ? 46 : 30; }

  function edgePath(e, i, n) {
    var A = POS[e.a], B = POS[e.b], key = e.a + "|" + e.b + "|" + e.type, bend = BEND[key];
    if (bend === undefined) bend = n > 1 ? (i - (n - 1) / 2) * 70 : 0;
    var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = mx + (-dy / len) * bend, cy = my + (dx / len) * bend;
    return { d: "M" + A[0] + " " + A[1] + " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + B[0] + " " + B[1], x: (mx + cx) / 2, y: (my + cy) / 2 };
  }
  function mapSvg() {
    var cnt = {}, idx = {};
    D.edges.forEach(function (e) { var k = e.a + "|" + e.b; cnt[k] = (cnt[k] || 0) + 1; });
    var edges = D.edges.map(function (e, n) {
      var k = e.a + "|" + e.b; idx[k] = (idx[k] || 0); var path = edgePath(e, idx[k]++, cnt[k]), ty = D.relTypes[e.type];
      var label = D.char(e.a).name + " – " + D.char(e.b).name + ": " + lbl(ty);
      return '<g class="edge" data-i="' + n + '" data-type="' + e.type + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' +
        '<path class="hit" d="' + path.d + '"/><path class="ln" d="' + path.d + '" stroke="' + ty.color + '"' + (ty.dash ? ' stroke-dasharray="' + ty.dash + '"' : '') + '/></g>';
    }).join("");
    var defs = '<defs>' + D.characters.map(function (c) { var r = rad(c.id), P = POS[c.id]; return '<clipPath id="clip-' + c.id + '"><circle cx="' + P[0] + '" cy="' + P[1] + '" r="' + r + '"/></clipPath>'; }).join("") + '</defs>';
    var connected = {};
    D.edges.forEach(function (e) { connected[e.a] = connected[e.b] = true; });
    var nodes = D.characters.map(function (c) {
      var P = POS[c.id], r = rad(c.id), im = "";
      if (hasPortrait(c.id)) im = '<image href="assets/portraits/' + c.id + '.jpg" x="' + (P[0] - r * 1.5) + '" y="' + (P[1] - r) + '" width="' + (r * 3) + '" height="' + (r * 2) + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-' + c.id + ')"/>';
      else im = '<text class="ini" x="' + P[0] + '" y="' + (P[1] + 7) + '" text-anchor="middle">' + esc(initials(c.name)) + '</text>';
      var nm = c.name.replace(/ \(.*?\)/, "").replace("Oumies / ", "");
      return '<g class="node' + (connected[c.id] ? "" : " lone") + '" data-id="' + c.id + '" tabindex="0" role="link" aria-label="' + esc(t("Open profile: ", "Maak profiel oop: ") + c.name + (connected[c.id] ? "" : t(" (no connections in the notes)", " (geen verbande in die notas)"))) + '">' +
        '<circle class="ring" cx="' + P[0] + '" cy="' + P[1] + '" r="' + (r + 3) + '"/><circle class="disc" cx="' + P[0] + '" cy="' + P[1] + '" r="' + r + '"/>' + im +
        '<text class="nm' + (r > 40 ? " big" : "") + '" x="' + P[0] + '" y="' + (P[1] + r + 22) + '" text-anchor="middle">' + esc(nm) + '</text></g>';
    }).join("");
    return '<svg id="relmap" viewBox="0 0 1500 960" role="group" aria-label="' + t("Relationship map. Press a line for details, a face to open the profile.", "Verhoudingskaart. Druk ’n lyn vir besonderhede, ’n gesig om die profiel oop te maak.") + '">' + defs + '<g id="vp">' + edges + nodes + '</g></svg>';
  }
  function edgeList() {
    return Object.keys(D.relTypes).map(function (k) {
      var es = D.edges.filter(function (e) { return e.type === k; });
      return es.length ? '<details class="card"><summary><h3 style="display:inline"><span class="swatch" style="background:' + D.relTypes[k].color + '"></span>' + esc(lbl(D.relTypes[k])) + ' (' + es.length + ')</h3></summary><ul class="plain">' + es.map(function (e) {
        return '<li><a href="#/characters/' + e.a + '">' + esc(D.char(e.a).name) + '</a> – <a href="#/characters/' + e.b + '">' + esc(D.char(e.b).name) + '</a>' + p([e.af, e.en]) + '</li>';
      }).join("") + '</ul></details>' : "";
    }).join("");
  }
  function mapPage() {
    var lone = D.characters.filter(function (c) { return !D.edges.some(function (e) { return e.a === c.id || e.b === c.id; }); });
    return D.pageHead(t("Relationship map", "Verhoudingskaart"), p(["Tina staan in die middel, Jakob naby haar. Druk ’n lyn om die verhouding te verduidelik of ’n gesig om die profiel oop te maak.", "Tina is in the middle and Jakob close to her. Press a line to explain the relationship or a face to open the profile."])) + sub("map") +
      '<div class="wrap"><div class="maptools"><div class="seg" role="group" aria-label="' + t("Line types", "Lyntipes") + '">' + Object.keys(D.relTypes).map(function (k) {
        return '<button type="button" data-etype="' + k + '" aria-pressed="true"><span class="swatch" style="background:' + D.relTypes[k].color + '"></span>' + esc(lbl(D.relTypes[k])) + '</button>';
      }).join("") + '</div><div class="seg" role="group" aria-label="Zoom"><button type="button" data-zoom="in" aria-label="' + t("Zoom in", "Zoem in") + '">+</button><button type="button" data-zoom="out" aria-label="' + t("Zoom out", "Zoem uit") + '">−</button><button type="button" data-zoom="reset">' + t("Reset", "Herstel") + '</button></div></div>' +
      '<div class="mapbox card">' + mapSvg() + '</div><p class="muted">' + t("Drag to pan, scroll or pinch to zoom, or use the buttons.", "Sleep om te skuif, rol of knyp om te zoem, of gebruik die knoppies.") + '</p>' +
      '<div id="map-info" class="card" aria-live="polite"><p class="muted">' + t("Select a line to see what the relationship is and where it comes from.", "Kies ’n lyn om te sien wat die verhouding is en waar dit vandaan kom.") + '</p></div>' +
      (lone.length ? '<p class="source">' + t("Not connected on purpose: ", "Doelbewus nie gekoppel nie: ") + lone.map(function (c) { return '<a href="#/characters/' + c.id + '">' + esc(c.name) + '</a>'; }).join(", ") + '. ' + t("The notes do not link them to other characters, so no line is invented.", "Die notas koppel hulle nie aan ander karakters nie, so geen lyn word uitgedink nie.") + '</p>' : '') +
      '<h2 class="group">' + t("All relationships as a list", "Alle verhoudings as ’n lys") + '</h2><div class="stack">' + edgeList() + '</div>' + legend() + D.sourceNote() + '</div>';
  }

  /* ---------- influence on the ending ---------- */
  function infItem(id) {
    var pr = prof(id), c = D.char(id);
    return '<article class="card inf">' + face(id, "mini") + '<div><h3><a href="#/characters/' + id + '">' + esc(c.name) + '</a></h3>' + p(pr.infl.t) + (pr.infl.alt ? '<p class="source">' + kind("i") + ' ' + p(pr.infl.alt) + '</p>' : '') + '</div></article>';
  }
  function influencePage() {
    var by = function (k) { return D.characters.filter(function (c) { return prof(c.id).infl && prof(c.id).infl.type === k; }).map(function (c) { return c.id; }); };
    var groups = [["direct", ["Direkte invloed", "Direct influence"]], ["indirect", ["Indirekte invloed", "Indirect influence"]], ["supporting", ["Ondersteunende karakters", "Supporting characters"]]];
    return D.pageHead(t("How characters influence the outcome of the novel", "Hoe die karakters die afloop van die verhaal beïnvloed"), p(["Nie elke karakter beïnvloed die einde nie. Hier is wie dit wel doen, en hoe.", "Not every character influences the ending. Here is who does, and how."])) + sub("influence") +
      '<div class="wrap">' + groups.map(function (g) {
        return '<h2 class="group">' + tp(g[1]) + '</h2><div class="cgrid wide">' + by(g[0]).map(infItem).join("") + '</div>';
      }).join("") +
      '<h2 class="group">' + t("Conflict and obstacles", "Konflik en struikelblokke") + '</h2><div class="stack">' +
      '<div class="card"><p>' + p([D.antagonists.genuine.af, D.antagonists.genuine.en]) + '</p><p>' + p([D.antagonists.obstacle.af, D.antagonists.obstacle.en]) + '</p><p>' + p([D.antagonists.hostile.af, D.antagonists.hostile.en]) + '</p><p>' + p([D.antagonists.unintended.af, D.antagonists.unintended.en]) + '</p><p>' + p([D.antagonists.misunderstanding.af, D.antagonists.misunderstanding.en]) + '</p></div>' +
      D.conflicts.map(function (x) { return '<div class="card">' + conflictHtml(x) + '</div>'; }).join("") + '</div>' +
      '<h2 class="group">' + t("No influence on the ending", "Geen invloed op die einde") + '</h2><p>' + t("These characters appear in scenes but do not change how the story ends: ", "Hierdie karakters verskyn in tonele maar verander nie hoe die verhaal eindig nie: ") +
      by("none").map(function (id) { return '<a href="#/characters/' + id + '">' + esc(D.char(id).name) + '</a>'; }).join(", ") + '.</p>' + legend() + D.sourceNote() + '</div>';
  }

  /* ---------- importance ranking ---------- */
  function rankingPage() {
    return D.pageHead(t("Character importance", "Belangrikheid van karakters"), p(["’n Opvoedkundige rangorde: sentraal, belangrike newekarakter, kleiner newekarakter, gebeurtenisspesifiek.", "An educational ranking: central, major supporting, minor supporting, event-specific."])) + sub("ranking") +
      '<div class="wrap">' + D.tiers.map(function (ti) {
        var list = D.characters.filter(function (c) { return prof(c.id).tier === ti.id; });
        return '<h2 class="group">' + esc(lbl(ti)) + ' (' + list.length + ')</h2><div class="cgrid wide">' + list.map(function (c) {
          return '<article class="card inf">' + face(c.id, "mini") + '<div><h3><a href="#/characters/' + c.id + '">' + esc(c.name) + '</a></h3>' + p(prof(c.id).tierWhy) + '</div></article>';
        }).join("") + '</div>';
      }).join("") + '<p class="source">' + kind("i") + ' ' + t("The ranking is an interpretation based on how much each character appears and affects events in the study notes.", "Die rangorde is ’n interpretasie gebaseer op hoeveel elke karakter verskyn en gebeure raak in die studienotas.") + '</p>' + D.sourceNote() + '</div>';
  }

  /* ---------- router ---------- */
  D.pages.characters = function (arg) {
    if (arg === "map") return mapPage();
    if (arg === "influence") return influencePage();
    if (arg === "ranking") return rankingPage();
    if (arg && D.char(arg)) return profilePage(arg);
    return gridPage();
  };

  /* ---------- events: filter, search ---------- */
  function refreshGrid() { var g = document.getElementById("char-grid"); if (g) g.innerHTML = gridHtml(); }
  document.addEventListener("input", function (e) { if (e.target.id === "char-search") { ui.query = e.target.value; refreshGrid(); } });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cfilter]");
    if (b) {
      ui.filter = b.dataset.cfilter;
      document.querySelectorAll("[data-cfilter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      refreshGrid();
    }
    var f = e.target.closest("[data-focus]");
    if (f) D.mapFocus = f.dataset.focus;
  });

  /* ---------- map interaction: pan, zoom, pinch, select ---------- */
  D.afterRender = function (root, r) {
    var svg = root.querySelector("#relmap"); if (!svg) return;
    var vp = svg.querySelector("#vp"), info = root.querySelector("#map-info");
    var W = 1500, H = 960, v = { k: 1, x: 0, y: 0 }, moved = false, ptrs = {}, last = null, hidden = {};
    function apply() { vp.setAttribute("transform", "translate(" + v.x.toFixed(1) + " " + v.y.toFixed(1) + ") scale(" + v.k.toFixed(3) + ")"); }
    function clamp() { v.k = Math.max(0.6, Math.min(5, v.k)); }
    function zoomAt(f, cx, cy) { var nk = Math.max(0.6, Math.min(5, v.k * f)); f = nk / v.k; v.x = cx - (cx - v.x) * f; v.y = cy - (cy - v.y) * f; v.k = nk; apply(); }
    function toSvg(ev) { var b = svg.getBoundingClientRect(), s = Math.min(b.width / W, b.height / H); return [(ev.clientX - b.left - (b.width - W * s) / 2) / s, (ev.clientY - b.top - (b.height - H * s) / 2) / s, s]; }
    function focus(id, k) { var P = POS[id]; v.k = k; v.x = W / 2 - P[0] * k; v.y = H / 2 - P[1] * k; apply(); }
    function reset() { var narrow = svg.getBoundingClientRect().width < 700; if (narrow) focus("tina", 2.4); else { v = { k: 1, x: 0, y: 0 }; apply(); } }
    reset();
    if (D.mapFocus && POS[D.mapFocus]) { focus(D.mapFocus, 2); svg.querySelectorAll(".node").forEach(function (n) { n.classList.toggle("dim", n.dataset.id !== D.mapFocus); }); setTimeout(function () { svg.querySelectorAll(".node").forEach(function (n) { n.classList.remove("dim"); }); }, 1800); D.mapFocus = null; }

    svg.addEventListener("wheel", function (e) { e.preventDefault(); var q = toSvg(e); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, q[0], q[1]); }, { passive: false });
    svg.addEventListener("pointerdown", function (e) { ptrs[e.pointerId] = [e.clientX, e.clientY]; moved = false; last = null; });
    svg.addEventListener("pointermove", function (e) {
      if (!ptrs[e.pointerId]) return;
      var ids = Object.keys(ptrs), s = toSvg(e)[2];
      if (ids.length === 2) {
        var a = ptrs[ids[0]], b = ptrs[ids[1]], d0 = Math.hypot(a[0] - b[0], a[1] - b[1]);
        ptrs[e.pointerId] = [e.clientX, e.clientY];
        var a2 = ptrs[ids[0]], b2 = ptrs[ids[1]], d1 = Math.hypot(a2[0] - b2[0], a2[1] - b2[1]);
        if (d0 > 0) { var bx = svg.getBoundingClientRect(), mid = { clientX: (a2[0] + b2[0]) / 2, clientY: (a2[1] + b2[1]) / 2 }, q = toSvg(mid); zoomAt(d1 / d0, q[0], q[1]); }
        moved = true; return;
      }
      var dx = e.clientX - ptrs[e.pointerId][0], dy = e.clientY - ptrs[e.pointerId][1];
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true; ptrs[e.pointerId] = [e.clientX, e.clientY];
      v.x += dx / s; v.y += dy / s; apply();
    });
    function up(e) { delete ptrs[e.pointerId]; }
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up); svg.addEventListener("pointerleave", up);

    function showEdge(g) {
      var e = D.edges[g.dataset.i], ty = D.relTypes[e.type];
      svg.querySelectorAll(".edge.sel").forEach(function (x) { x.classList.remove("sel"); });
      g.classList.add("sel");
      svg.classList.add("has-sel");
      svg.querySelectorAll(".node").forEach(function (n) { n.classList.toggle("on", n.dataset.id === e.a || n.dataset.id === e.b); });
      info.innerHTML = '<div class="info-row">' + face(e.a, "mini") + '<span class="rtag" style="--rc:' + ty.color + '">' + esc(lbl(ty)) + '</span>' + face(e.b, "mini") + '</div>' +
        '<h3><a href="#/characters/' + e.a + '">' + esc(D.char(e.a).name) + '</a> – <a href="#/characters/' + e.b + '">' + esc(D.char(e.b).name) + '</a></h3>' + p([e.af, e.en]) + chLinks(e.ch) +
        '<p class="source">' + t("From the study notes; ", "Uit die studienotas; ") + kind("v") + '</p>';
    }
    svg.addEventListener("click", function (e) {
      if (moved) { moved = false; return; }
      var n = e.target.closest(".node"), g = e.target.closest(".edge");
      if (n) { location.hash = "#/characters/" + n.dataset.id; }
      else if (g) showEdge(g);
      else { svg.classList.remove("has-sel"); svg.querySelectorAll(".edge.sel").forEach(function (x) { x.classList.remove("sel"); }); svg.querySelectorAll(".node.on").forEach(function (x) { x.classList.remove("on"); }); }
    });
    svg.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var n = e.target.closest(".node"), g = e.target.closest(".edge");
      if (n) { e.preventDefault(); location.hash = "#/characters/" + n.dataset.id; } else if (g) { e.preventDefault(); showEdge(g); }
    });
    root.querySelectorAll("[data-zoom]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.dataset.zoom === "reset") reset(); else zoomAt(b.dataset.zoom === "in" ? 1.3 : 1 / 1.3, W / 2, H / 2);
      });
    });
    root.querySelectorAll("[data-etype]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.etype; hidden[k] = !hidden[k]; b.setAttribute("aria-pressed", !hidden[k]);
        svg.querySelectorAll('.edge[data-type="' + k + '"]').forEach(function (g) { g.style.display = hidden[k] ? "none" : ""; });
      });
    });
  };
})();
