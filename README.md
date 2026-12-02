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
| Backend   | Vercel serverless functions (`api/`), [Mongoose](https://mongoosejs.com), [jose](https://github.com/panva/jose) (JWT) |
| Database  | [MongoDB Atlas](https://www.mongodb.com/atlas) (free M0 tier)  |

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
├── api/                  # Vercel serverless functions (contact, login, logout, me, submissions)
├── server/               # shared backend code: MongoDB connection, model, auth
├── scripts/
│   └── hash-password.js  # prints ADMIN_PASSWORD_HASH and JWT_SECRET
├── vercel.json           # serves the app at /admin
├── index.html            # SEO meta, Open Graph, JSON-LD, fonts
├── public/
│   ├── favicon.svg       # "YP" monogram
│   ├── apple-touch-icon.png
│   ├── og-image.svg/.png # social share card (1200×630)
│   ├── resume.pdf        # placeholder, replace with your resume
│   └── robots.txt
└── src/
    ├── admin/            # /admin page: login + submissions table (separate chunk)
    ├── components/       # reusable UI (Navbar, Footer, cards, timeline, form…)
    ├── sections/         # page sections (Hero, About, Experience, Skills, Contact…)
    ├── data/             # all editable content lives here
    ├── hooks/            # custom React hooks
    ├── App.jsx
    ├── Root.jsx          # picks the portfolio or the admin page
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

### Contact form and admin page

Contact form messages are saved to MongoDB by `api/contact.js`. You read them at **`/admin`**, behind a login that only you have.

**One-time setup**

1. **Create the database.** Sign up at [MongoDB Atlas](https://www.mongodb.com/atlas), create a free **M0** cluster, then:
   - *Database Access*: add a database user with a password.
   - *Network Access*: add `0.0.0.0/0` (Vercel functions do not have fixed IP addresses).
   - *Connect > Drivers*: copy the connection string and put a database name before the `?`, e.g. `mongodb+srv://user:pass@cluster0.xxxx.mongodb.net/portfolio?retryWrites=true&w=majority`.
2. **Create your admin login.** Run `npm run hash-password`, type a password (12+ characters), and copy the two lines it prints.
3. **Set the environment variables.** Copy `.env.example` to `.env` and fill in all four values. Add the same four in Vercel under *Project > Settings > Environment Variables*, then redeploy.

| Variable              | What it is                                      |
| --------------------- | ----------------------------------------------- |
| `MONGODB_URI`         | Atlas connection string                         |
| `ADMIN_USERNAME`      | Your admin username                             |
| `ADMIN_PASSWORD_HASH` | From `npm run hash-password`                    |
| `JWT_SECRET`          | From `npm run hash-password` (signs the session) |

`npm run dev` serves the API locally too (see `vite.config.js`), so the form and `/admin` work at `http://localhost:5173` once `.env` is filled in. To change your password, run `npm run hash-password` again and replace both values; this also signs out existing sessions.

**API**

| Endpoint                      | Access | Purpose                                         |
| ----------------------------- | ------ | ----------------------------------------------- |
| `POST /api/contact`           | Public | Save a submission (validated, honeypot spam filter) |
| `POST /api/login`             | Public | Sign in; 5 failed attempts lock that IP for 15 minutes |
| `POST /api/logout`            | Admin  | Sign out                                        |
| `GET /api/me`                 | Admin  | Check the session                               |
| `GET /api/submissions?page=N` | Admin  | List submissions, newest first (25 per page)    |
| `PATCH /api/submissions?id=…` | Admin  | `{ "read": true/false }`                        |
| `DELETE /api/submissions?id=…`| Admin  | Delete a submission                             |

The session is a signed JWT in an `HttpOnly`, `SameSite=Strict` cookie that lasts 7 days. Shared server code is in `server/`.

### Colors and fonts

Design tokens (colors, fonts, radii) are defined in the `@theme` block in `src/index.css`. The palette is dark navy (`#070a14`) with indigo (`#6366f1`), violet (`#a78bfa`) and electric blue (`#60a5fa`) accents.

## Deployment

The site deploys to **Vercel**: import the repository and the Vite preset is detected automatically. Files in `api/` become serverless functions, and `vercel.json` serves the app at `/admin`.

| Setting          | Value                       |
| ---------------- | --------------------------- |
| Build command    | `npm run build`             |
| Output directory | `dist`                      |
| Env variables    | `MONGODB_URI`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `JWT_SECRET` |

After deploying, update the commented `canonical`/`og:url` tags in `index.html` and the `Sitemap` line in `public/robots.txt` with your domain.

## Accessibility and motion

- Semantic landmarks, keyboard-navigable controls and visible focus styles.
- Text colors are chosen to meet WCAG AA contrast on the dark background.
- Animations respect the operating system's **reduced motion** setting (`prefers-reduced-motion`). When it is enabled, entrance and background animations are minimized or turned off.
- A `<noscript>` message is shown when JavaScript is disabled.

## License

Personal portfolio. All rights reserved unless stated otherwise.
