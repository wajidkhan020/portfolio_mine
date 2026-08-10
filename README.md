# Wajid Ali — AI Engineer Portfolio

A dark, professional single-page portfolio built with plain HTML, CSS, and JavaScript — no frameworks, no build step. Open `index.html` in a browser, or deploy the folder as-is to any static host.

## Structure

```
portfolio/
├── index.html              All sections: Home, About, Skills, Projects, Contact
├── css/
│   └── style.css           Design tokens + all styles, organized by section
├── js/
│   └── script.js           Project data, nav behavior, scroll reveal, hero canvas
├── assets/
│   ├── images/
│   │   ├── heart-disease.svg     Placeholder project image
│   │   └── cybersecurity.svg     Placeholder project image
│   └── Wajid-Ali-CV.pdf          ← add your real CV here (see below)
└── README.md
```

## Adding your CV

The "Download CV" buttons link to `assets/Wajid-Ali-CV.pdf`. That file isn't included (a fake CV wasn't generated). To make the buttons work, just drop your real CV into `assets/` using that exact filename — no code changes needed.

## Adding a new project

Open `js/script.js` and add an object to the `PROJECTS` array at the top of the file:

```js
{
  title: "Your Project Name",
  description: "A short, clear description of what it does.",
  image: "assets/images/your-image.jpg",
  technologies: ["Python", "PyTorch"],
  category: "Machine Learning",
  projectUrl: "https://...",   // or "#" if not live yet
  githubUrl: "https://github.com/...", // or null to hide the GitHub button
},
```

The grid, cards, and buttons render automatically from this array — nothing else needs to change. Real project images can replace the SVG placeholders in `assets/images/`; any common format (`.jpg`, `.png`, `.webp`, `.svg`) works.

## Customizing colors and type

All colors, fonts, spacing, and radii are defined as CSS variables at the top of `css/style.css` under `:root`. Changing a value there updates it everywhere it's used.

## Planned future sections

The layout and navigation are built so these can be added later without a redesign:

- Certificates
- Education
- Experience
- Blog / articles
- Services
- Additional skills

Each would follow the same pattern already used across the page: an `.eyebrow` + `.section-title` heading, a `.section` wrapper, and content cards styled from the existing design tokens.

## Notes

- Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts via CDN — an internet connection is needed the first time a browser loads the page.
- The hero background is a lightweight canvas particle field; it respects `prefers-reduced-motion` and renders a single static frame instead of animating for users who have that setting on.
- No frameworks or dependencies are required to run or edit this site.
