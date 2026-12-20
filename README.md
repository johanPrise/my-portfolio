# Portfolio - Johan Priso

My interactive portfolio: a macOS-style desktop on a computer, an iPhone-style home screen on a phone. Available in French and English.

**Live site:** [www.johan-priso.dev](https://www.johan-priso.dev/)

I am currently looking for a work-study position (*alternance*).

## Features

### On a computer

- **Windows and Dock**: windows open from the Dock, can be dragged, maximized, and minimized with a genie effect.
- **Finder, Photos, Resume and Contact**: projects, gallery, resume and contact links.
- **Safari**: a tech watch with one page per technology, showing where I used it.
- **Terminal**: type `help` to explore my skills and resume from the command line.
- **Spotlight**: search apps, skills and projects with `Cmd+K` or `Ctrl+K`.
- **Interview**: pick a day and a time, and the app prepares the email.
- **QR code**: continue the visit on a phone.

### On a phone

- **Home screen**: apps open from their icon and close with a swipe.
- **Dynamic Island**: shows my job search status, language changes and resume downloads.

### On both

- **Gravity mode**: icons and widgets fall, and can be grabbed and thrown. On a phone, they follow its tilt.
- **Language**: follows the browser on the first visit, then remembers the visitor's choice.
- **Reduced motion**: animations are toned down when the visitor's system asks for it.

## Tech stack

| Role | Tools |
|---|---|
| Interface | [React 19](https://react.dev/), [Vite 7](https://vite.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Animations | [GSAP](https://gsap.com/) |
| Physics | [Matter.js](https://brm.io/matter-js/), loaded only when gravity mode starts |
| State | [Zustand](https://zustand.docs.pmnd.rs/), [Immer](https://immerjs.github.io/immer/) |
| Translations | [i18next](https://www.i18next.com/) |
| Resume viewer | [react-pdf](https://github.com/wojtekmaj/react-pdf) |
| Icons | [Lucide](https://lucide.dev/) |

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/johanPrise/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Project structure

```text
src/
├── constants/    Content: projects, skills, career, resources
├── locales/      French and English texts
├── windows/      Content of each desktop window
├── hoc/          Shared window behavior: drag, minimize, maximize, close
├── components/   Desktop: Dock, menu bar, Spotlight, wallpaper…
├── widgets/      Desktop widgets
├── safari/       Tech watch pages
├── terminal/     Commands of the Terminal
├── spotlight/    Search
├── interview/    Calendar and email
├── mobile/       iPhone-style version
├── gravity/      Gravity mode
├── wallpaper/    Animated wallpaper
├── hooks/        Shared React hooks
├── store/        Global state
└── utils/        Dates, text and motion helpers
```

To change the content, start with `src/constants/` and `src/locales/`.

Imports starting with `#` point to `src/`: `#utils/date.js` is `src/utils/date.js`. The shortcut is defined once, in `package.json`.
