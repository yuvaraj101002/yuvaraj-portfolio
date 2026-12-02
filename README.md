# Yuvaraj Palani — Portfolio

A premium, dark-themed developer portfolio for **Yuvaraj Palani**, Full Stack Developer (React.js · Node.js). Built as a fast single-page app with smooth, accessible motion and a content layer that lets you personalize everything without touching JSX.

![Open Graph preview](public/og-image.png)

## Tech stack

| Area      | Tools                                                          |
| --------- | -------------------------------------------------------------- |
| Framework | [React 19](https://react.dev) (JSX)                            |
| Build     | [Vite 8](https://vite.dev)                                     |
| Styling   | [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite` |
| Motion    | [Framer Motion](https://motion.dev)                            |
| Icons     | [lucide-react](https://lucide.dev), [react-icons](https://react-icons.github.io/react-icons/) |
| Fonts     | [Geist & Geist Mono](https://vercel.com/font) (Google Fonts)   |
| Forms     | [Formspree](https://formspree.io) (optional)                   |

## Getting started

Requires Node.js 20+.

```bash
npm install       # install dependencies
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build into dist/
npm run preview   # preview the production build locally
npm run lint      # lint with oxlint
```

## Project structure

```
.
├── index.html            # SEO meta, Open Graph, JSON-LD, fonts
├── public/
│   ├── favicon.svg       # "YP" monogram
│   ├── apple-touch-icon.png
│   ├── og-image.svg/.png # social share card (1200×630)
│   ├── resume.pdf        # placeholder, replace with your resume
│   └── robots.txt
└── src/
    ├── components/       # reusable UI (Navbar, Footer, cards, timeline, form…)
    ├── sections/         # page sections (Hero, About, Experience, Skills, Contact…)
    ├── data/             # all editable content lives here
    ├── hooks/            # custom React hooks
    ├── App.jsx
    ├── main.jsx
    └── index.css         # Tailwind import + design tokens (@theme)
```

## Personalize

All content is driven by plain JavaScript files in `src/data/`. Edit those files instead of the components. Look for `TODO` comments.

| File                     | What it controls                                                             |
| ------------------------ | ---------------------------------------------------------------------------- |
| `src/data/profile.js`    | Name, role, intro, about text, social links (GitHub, LinkedIn, email), nav links, contact copy, photo, resume URL |
| `src/data/projects.js`   | Featured projects: title, description, stack, links, screenshots             |
| `src/data/skills.js`     | Skill groups and the technologies in each                                    |
| `src/data/experience.js` | Roles and responsibilities shown in the experience timeline                  |

### Resume

Replace `public/resume.pdf` with your own resume, keeping the same file name. The download buttons link to `/resume.pdf` (set in `profile.resumeUrl`).

### Profile photo

Put your photo in `src/assets/` (for example `src/assets/profile.jpg`), import it in `src/data/profile.js`, and assign it to `photo`. While `photo` is `null`, a styled placeholder is shown.

```js
import photo from '../assets/profile.jpg'

export const profile = {
  // ...
  photo,
}
```

### Project screenshots

In `src/data/projects.js`, import a screenshot from `src/assets/` and set it as the project's `image`. Update `imageAlt` to describe it. While `image` is `null`, a designed placeholder visual is shown.

### Social share image

`public/og-image.png` (1200×630) is used for link previews on LinkedIn, X, Slack and other platforms. Edit `public/og-image.svg` and export it to PNG at 1200×630, or drop in your own image. After deploying, uncomment the `canonical` and `og:url` tags in `index.html` and set them to your live URL. Some platforms need absolute image URLs, so you may also want to change `og:image` to `https://your-domain.com/og-image.png`.

### Contact form (Formspree)

1. Create a free form at [formspree.io](https://formspree.io) and copy its ID (the part after `/f/` in the endpoint).
2. Copy `.env.example` to `.env` and set the ID:

   ```bash
   VITE_FORMSPREE_ID=your_form_id
   ```

3. Restart the dev server. On your hosting provider, add the same `VITE_FORMSPREE_ID` environment variable before building.

Until the ID is set, the form shows a notice and offers an email fallback. `.env` and `.env.local` are git-ignored.

### Colors and fonts

Design tokens (colors, fonts, radii) are defined in the `@theme` block in `src/index.css`. The palette is dark navy (`#070a14`) with indigo (`#6366f1`), violet (`#a78bfa`) and electric blue (`#60a5fa`) accents.

## Deployment

This is a static single-page app, so any static host works.

**Vercel**: import the repository. The Vite preset is detected automatically.
**Netlify**: create a new site from the repository.

| Setting          | Value                       |
| ---------------- | --------------------------- |
| Build command    | `npm run build`             |
| Output directory | `dist`                      |
| Env variable     | `VITE_FORMSPREE_ID` (optional) |

No redirect rules are needed: the site is a single page with in-page section links.

After deploying, update the commented `canonical`/`og:url` tags in `index.html` and the `Sitemap` line in `public/robots.txt` with your domain.

## Accessibility and motion

- Semantic landmarks, keyboard-navigable controls and visible focus styles.
- Text colors are chosen to meet WCAG AA contrast on the dark background.
- Animations respect the operating system's **reduced motion** setting (`prefers-reduced-motion`). When it is enabled, entrance and background animations are minimized or turned off.
- A `<noscript>` message is shown when JavaScript is disabled.

## License

Personal portfolio. All rights reserved unless stated otherwise.
