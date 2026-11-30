# Vini · UX/UI designer portfolio

Portfolio site of **Vinicia DSouza**, UX/UI designer and user researcher based in the UK.

A static website: plain HTML, CSS and a little JavaScript. No build step, no frameworks, no dependencies to install.

## Pages

| File | Page |
|---|---|
| `index.html` | Homepage: hero, work (UX Design / Visual Design), how I work, get to know me, testimonials, contact |
| `about.html` | About: story, mission, toolbox, off the clock, quiz |
| `basketbuddy.html` | Case study: BasketBuddy |
| `dwp.html` | Case study: DWP bereavement service |
| `panda.html` | Case study: PANDA framework |
| `autodesk.html` | Case study: Autodesk clash and change |
| `studyarcade.html` | Case study: StudyArcade (visual design) |
| `aleks.html` | Case study: ALEKS Adventure (visual design) |

## Folder structure

```
vini-portfolio/
├── index.html, about.html, …      one file per page
├── assets/
│   ├── favicon.svg
│   ├── js/
│   │   ├── dc-core.js             template engine (lists, conditions, values)
│   │   ├── dc-lite.js             makes tabs, toggles and menus interactive
│   │   └── site.js                contact note → opens an email with the message filled in
│   ├── media/                     images, illustrations and silent videos
│   └── docs/Vinicia_Dsouza_CV.pdf the Download CV file
├── .nojekyll
└── README.md
```

Each page ships fully rendered HTML, so content is visible and searchable even before JavaScript runs. The page's template and logic are stored in the same file (`#dc-template`, `#dc-component`), and `dc-lite.js` re-renders only what changes when someone clicks a tab or toggle.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `vini-portfolio`.
2. Upload everything in this folder to the repository (drag and drop works, or use `git push`).
3. In the repository go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/vini-portfolio/`.

To use your own domain, add it under **Settings → Pages → Custom domain**.

## Preview locally

Open `index.html` in a browser, or for videos and links to behave exactly as online:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Editing

- Text lives inside each page file. Search for the sentence you want to change.
- To swap the CV, replace `assets/docs/Vinicia_Dsouza_CV.pdf` with a file of the same name.
- The contact note has no server. "Send it" opens the visitor's email app with their message filled in. To receive messages without email, connect a form service such as Formspree.

## Not yet included

- ALEKS Adventures case study (its card links back to the work section until the page exists).

## Credits and rights

Design, writing and research © 2026 Vinicia DSouza. All rights reserved.
Character illustrations are made with StoryTribe and used for non-commercial purposes.
Autodesk visuals are generic versions shared under the project agreement.
Fonts are served from Google Fonts.
