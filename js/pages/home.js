/* Landing page: the ten sections of the design, in order (header lives in index.html). */
(function () {
  var D = window.DKE, p = D.p, t = D.t;

  function frame(inner, label) {
    return '<figure class="browser"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>' + label + '</span></div>' + inner + '</figure>';
  }

  D.pages.home = function () {
    var next = D.state.last || "#/chapters/1";
    var faq = [
      [t("How do I translate a passage?", "Hoe vertaal ek ’n teks?"), ["Klik op enige onderstreepte teks. Klik weer om terug te gaan.","Click any underlined passage. Click it again to go back."]],
      [t("Does the language selector translate passages too?", "Vertaal die taalkeuse ook die tekste?"), ["Nee. Die EN/AF-knoppie verander net kieslyste en opskrifte. Tekste werk apart.","No. The EN/AF switch changes only menus and headings. Passages work separately."]],
      [t("Is this the novel?", "Is dit die roman?"), ["Nee. Dit is ’n studiehulp. Lees die voorgeskrewe boek; die opsommings vervang dit nie.","No. It is a study aid. Read the prescribed book; the summaries do not replace it."]],
      [t("Where does the information come from?", "Waar kom die inligting vandaan?"), ["Uit leerders se studienotas en die uitgewer se beskrywing. Dit is nog nie reël vir reël teen die roman nagegaan nie.","From learner study notes and the publisher’s description. It has not been checked line by line against the novel."]],
      [t("Are these real exam questions?", "Is dit regte eksamenvrae?"), ["Nee. Dit is oefenvrae wat vir hierdie webwerf geskryf is, nie ou vraestelle nie.","No. They are practice questions written for this site, not past papers."]],
      [t("Where is my progress saved?", "Waar word my vordering gestoor?"), ["In hierdie blaaier op hierdie toestel. Geen rekening nie. As jy blaaierdata uitvee, verdwyn dit.","In this browser on this device. No account. If you clear browser data, it is lost."]]
    ];

    return '' +
    '<section class="hero wrap">' +
      '<div class="hero-copy">' +
        '<p class="kicker">Zenobia Kock · ' + t("Grade 11 Afrikaans FAL", "Graad 11 Afrikaans EAT") + '</p>' +
        '<h1>' + p(["Verstaan elke sin van Die kruppel engel.","Understand every sentence of Die kruppel engel."], "p-display") + '</h1>' +
        '<div class="hero-lead">' + p(["Tina woon op ’n skaapplaas in die Karoo. Sy wil in Afrikaans leer, en sy wil weet wie sy is.","Tina lives on a sheep farm in the Karoo. She wants to study in Afrikaans, and she wants to know who she is."]) + '</div>' +
        '<div class="actions"><a class="btn primary" href="' + next + '">' + (D.state.last ? t("Continue studying", "Gaan voort") : t("Start chapter 1", "Begin hoofstuk 1")) + '</a>' +
        '<a class="btn" href="#/exam">' + t("Revise for the exam", "Hersien vir die eksamen") + '</a></div>' +
        '<p class="trust">' + t("Free, no account. Click any underlined passage to translate it.", "Gratis, geen rekening nie. Klik op ’n onderstreepte teks om dit te vertaal.") + '</p>' +
      '</div>' +
      '<div class="numbers">' +
        '<div class="glow' + (D.state.light ? "" : " off") + '" aria-hidden="true"></div>' +
        '<dl><div><dd>15</dd><dt>' + t("chapters", "hoofstukke") + '</dt></div><div><dd>2</dd><dt>' + t("languages, side by side", "tale, langs mekaar") + '</dt></div><div><dd>1</dd><dt>' + t("year in Tina’s life", "jaar in Tina se lewe") + '</dt></div></dl>' +
        '<button type="button" class="link-btn" id="light-toggle" aria-pressed="' + !D.state.light + '">' + (D.state.light ? t("Pause light", "Stop die lig") : t("Play light", "Speel die lig")) + '</button>' +
      '</div>' +
    '</section>' +

    '<section class="band wrap bio">' +
      '<img class="cover" src="' + D.asset("cover") + '" width="307" height="481" alt="' + t("Cover of Die kruppel engel by Zenobia Kock", "Voorblad van Die kruppel engel deur Zenobia Kock") + '">' +
      '<div><h2>' + t("Meet Tina", "Ontmoet Tina") + '</h2>' +
        p(["Martina (Tina) Louw is slim, vasberade en kreatief. Sy word groot op Coetzeesrus by Ma Lettie en Pa At.","Martina (Tina) Louw is clever, determined and creative. She grows up on Coetzeesrus with Ma Lettie and Pa At."], "big") +
        p(["Sy vermoed haar biologiese pa boer langsaan, op Engelsplaas. Niemand wil dit hardop sê nie.","She suspects her biological father farms next door, on Engelsplaas. Nobody will say it aloud."]) +
        '<ul class="tags"><li><a href="#/characters/jakob">Jakob</a></li><li><a href="#/characters/stefaans">Stefaans Marais</a></li><li><a href="#/characters/dale">Juffrou Dale</a></li></ul>' +
        '<div class="actions"><a class="btn primary" href="#/characters/tina">' + t("Study Tina", "Bestudeer Tina") + '</a><a class="btn" href="#/characters">' + t("All characters", "Alle karakters") + '</a></div>' +
      '</div>' +
    '</section>' +

    '<section class="band wrap benefits">' +
      '<div class="benefit-head"><h2>' + t("Built for learners who find Afrikaans hard", "Gemaak vir leerders wat met Afrikaans sukkel") + '</h2></div>' +
      '<ol class="reasons">' +
        [[t("Translate in place", "Vertaal op die plek"), ["Die Engels verskyn waar die Afrikaans was.","The English appears where the Afrikaans was."]],
         [t("Fifteen clear chapters", "Vyftien duidelike hoofstukke"), ["Opsomming, gebeure, woorde en vrae per hoofstuk.","Summary, events, words and questions for each chapter."]],
         [t("Words you can hear", "Woorde wat jy kan hoor"), ["Soek ’n woord en luister na die uitspraak.","Search for a word and listen to it."]],
         [t("Practise with a memo", "Oefen met ’n memorandum"), ["Probeer eers, en vergelyk dan met die modelantwoord.","Try first, then compare with the model answer."]]
        ].map(function (r) { return '<li class="card"><h3>' + r[0] + '</h3>' + p(r[1]) + '</li>'; }).join("") +
      '</ol>' +
      frame('<img src="' + D.asset("shot") + '" width="1200" height="750" loading="lazy" alt="' + t("Screenshot of a chapter page on this site", "Skermskoot van ’n hoofstukbladsy") + '">', "Die kruppel engel · " + t("Chapter 1", "Hoofstuk 1")) +
    '</section>' +

    '<section class="band wrap">' +
      '<h2>' + t("Study guides", "Studiegidse") + '</h2>' +
      '<div class="docs">' +
        [["#/themes", t("Eight themes to know", "Agt temas om te ken"), "doc-a", D.themes.slice(0, 5).map(function (x) { return x.af; })],
         ["#/events", t("The story in order", "Die verhaal in volgorde"), "doc-b", D.events.filter(function (e) { return e.past; }).map(function (e) { return e.t[0]; })],
         ["#/notes", t("Night-before revision", "Hersiening die aand tevore"), "doc-c", ["Ruimte: die Karoo", "Verteltyd: een jaar", "Terugflitse", "Alwetende verteller", "Soeke na identiteit"]]
        ].map(function (g) {
          return '<a class="doc ' + g[2] + '" href="' + g[0] + '"><span class="sheet" aria-hidden="true">' + g[3].map(function (l) { return '<span>' + D.esc(l) + '</span>'; }).join("") + '</span><strong>' + g[1] + '</strong></a>';
        }).join("") +
      '</div>' +
    '</section>' +

    '<section class="band wrap">' +
      '<h2>' + t("How to study here", "So studeer jy hier") + '</h2>' +
      '<ol class="steps">' +
        [[t("Read", "Lees"), ["Lees die hoofstuk eers in Afrikaans.","Read the chapter in Afrikaans first."]],
         [t("Translate", "Vertaal"), ["Klik net op die dele wat jy nie verstaan nie.","Click only the parts you do not understand."]],
         [t("Test yourself", "Toets jouself"), ["Beantwoord die vrae en merk die hoofstuk as klaar.","Answer the questions and mark the chapter as studied."]]
        ].map(function (s, i) { return '<li><span class="step-n">' + (i + 1) + '</span><h3>' + s[0] + '</h3>' + p(s[1]) + '</li>'; }).join("") +
      '</ol>' +
    '</section>' +

    '<section class="band wrap quotes">' +
      '<h2>' + t("From the back cover", "Van die agterblad") + '</h2>' +
      '<p class="muted">' + t("Publisher’s description of the Macmillan school edition, not reviews.", "Die uitgewer se beskrywing van die Macmillan-skooluitgawe, nie resensies nie.") + '</p>' +
      '<blockquote class="quote-main">' + p(D.blurb[2], "p-quote") + '</blockquote>' +
      '<div class="quote-row">' + D.blurb.slice(0, 2).map(function (q) {
        return '<blockquote class="card">' + p(q) + '<footer><img src="' + D.asset("cover") + '" width="32" height="50" alt=""> ' + t("Back-cover text", "Agterbladteks") + '</footer></blockquote>';
      }).join("") + '</div>' +
    '</section>' +

    '<section class="band wrap">' +
      '<h2>' + t("Pick your pace. Both are free.", "Kies jou pas. Albei is gratis.") + '</h2>' +
      '<div class="plans">' +
        '<article class="card plan big-plan"><p class="muted">' + t("Recommended", "Aanbeveel") + '</p><h3>' + t("Full study", "Volledige studie") + '</h3><p class="price">R0</p>' +
          p(["Al 15 hoofstukke, karakters, temas, woordeskat en die oefeneksamen.","All 15 chapters, characters, themes, vocabulary and the practice exam."]) +
          '<a class="btn primary" href="#/dashboard">' + t("Open my dashboard", "Maak my kontroleskerm oop") + '</a></article>' +
        '<article class="card plan"><h3>' + t("Quick revision", "Vinnige hersiening") + '</h3><p class="price">R0</p>' +
          p(["Net die belangrikste punte, vir die dag voor die eksamen.","Only the key points, for the day before the exam."]) +
          '<a class="btn" href="#/notes/revision">' + t("Open revision mode", "Maak hersiening oop") + '</a></article>' +
      '</div>' +
    '</section>' +

    '<section class="band wrap faq">' +
      '<h2>' + t("Questions", "Vrae") + '</h2>' +
      '<div>' + faq.map(function (f) { return '<details><summary>' + f[0] + '</summary>' + p(f[1]) + '</details>'; }).join("") + '</div>' +
    '</section>';
  };
})();
