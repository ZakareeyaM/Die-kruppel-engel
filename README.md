# Die kruppel engel: bilingual study site

A free, offline study website for **Die kruppel engel** by Zenobia Kock, a prescribed Grade 11 Afrikaans First Additional Language (FAL) setwork in South Africa (Macmillan South Africa, ISBN 9781431039722).

It is built for learners who find Afrikaans hard. Any Afrikaans passage can be translated into English in place, and the other way round.

> **Unofficial study aid.** It does not replace the novel. The book cover and school edition belong to their owners (Macmillan South Africa).

## Features

- **Click-to-translate passages.** Click (or press Enter or Space on) any underlined passage to swap Afrikaans and English where it stands. Click again to go back.
- **Two independent language controls.** The EN/AF switch in the header changes menus and headings only. "Show all passages in" changes the passage language. Each can be set on its own.
- **Dashboard** with continue studying, progress, a daily goal, recent pages and bookmarks.
- **15 chapter pages** with a summary, events, characters, themes, vocabulary, exam-style questions with model answers, a notes box, previous/next buttons, a chapter menu and mark-as-studied.
- **Characters**, with a relationship diagram.
- **Themes**, with practice questions and model answers.
- **Important events**, shown in book order or in the order they happened.
- **Vocabulary** with search, A to Z browsing, category filters and spoken pronunciation (uses the device's own voice).
- **Literary devices.**
- **Study notes**, with a short revision mode for the day before the exam.
- **Practice exam** with multiple choice, true or false, short answers and paragraphs. Marks are shown per question, multiple choice and true or false are marked automatically, and written answers reveal a memorandum for self-marking.
- **Hero light.** A glow behind the key numbers fades in and out every 5 seconds and changes to a new random colour at its dimmest point. It has a pause button and respects "reduce motion".
- **Saved in the browser** (localStorage): interface language, passage language, progress, bookmarks, notes, recent pages and goal. There are no accounts and no servers.

## Run it

No build step and no dependencies.

1. Download or clone this repository.
2. Open `index.html` in a browser.

To serve it locally instead:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

It can be hosted on any static host, such as GitHub Pages. All paths are relative.

## Project structure

```
index.html            Page shell and script loading order
css/styles.css        All styles
js/
  assets.js           Image paths
  core.js             Storage, language helpers, bilingual passage component
  app.js              Router, header and footer, global events, colour-changing light
  data/
    chapters.js       15 chapters (bilingual summaries, events, questions)
    content.js        Characters, themes, events, literary devices, study notes
    study.js          Vocabulary and practice exam questions
  pages/
    home.js           Landing page
    study.js          Dashboard, chapters, characters, themes, events, devices, notes
    practice.js       Vocabulary and exam preparation
assets/
  cover.png           Book cover (used on the site)
  favicon.ico, favicon-*.png   Favicons made from the cover
  screenshot-chapter.png       Image used on the landing page
  fonts/              Host Grotesk (woff2) and its licence
```

## Adding or editing content

All bilingual text is stored as pairs: `[Afrikaans, English]`. The same pair always powers both languages, so they stay linked.

- Edit chapters in `js/data/chapters.js`.
- Edit characters, themes, events, devices and notes in `js/data/content.js`.
- Edit vocabulary and exam questions in `js/data/study.js`.

To show a pair as a clickable passage in a page, use `DKE.p([afrikaans, english])`. Interface text uses `DKE.t(english, afrikaans)`.

## Accuracy and sources

Accuracy matters more than completeness here.

- Chapter summaries, characters and themes were **rewritten from learner study notes** and the publisher's description of the school edition. They have **not yet been checked line by line against the novel**, and each page says so.
- The only quotations shown are the publisher's back-cover lines. No other quotations are included.
- The vocabulary list and its example sentences were **written for this site**. They are not quotations from the novel.
- The practice exam questions are **practice material, not official past papers**.
- Where the study notes disagree, the site flags it instead of choosing a side:
  - Tina's grade (8 or 9)
  - the hospital Jakob was in (Van Noodt or Kimberley)
  - how the last chapter ends
  - whether the Christmas incident was on Christmas Eve or Christmas Day
- No simile or personification is claimed, because no example could be verified.

Please check any content against your own copy of the book. Corrections and contributions are welcome.

## Sensitive content

Chapter 15 and the guilt and grief theme deal with suicide. These pages show a short note with South African support lines: SADAG Suicide Crisis Helpline 0800 567 567 and Childline 116.

## Accessibility

- Works with keyboard only. It has a skip link and visible focus outlines.
- Passages are real buttons, so they work with a screen reader and keyboard.
- Layouts adapt from phone to wide desktop.
- Reduced-motion settings stop the hero light animation.

## Credits and licences

- **Novel:** Zenobia Kock, *Die kruppel engel*, Macmillan South Africa. The cover image is used to identify the book and remains the property of its owners.
- **Font:** [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk), bundled under the SIL Open Font License (see `assets/fonts/LICENSE.txt`).
- **Site code and original study text:** add your preferred licence here, for example MIT.
