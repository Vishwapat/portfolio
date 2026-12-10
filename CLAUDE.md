@AGENTS.md

# Portfolio: project memory

Personal portfolio for Vishwa Patel. Live at https://vishwapat.vercel.app.
Repo https://github.com/Vishwapat/portfolio. Vercel project `vishwapat` (Hobby, free).

## Owner expectations (non negotiable)

- **Bar**: top 0.1% engineering and design. Act as lead design engineer, make decisions,
  do not ask the owner questions. Must stay free (Vercel Hobby, public GitHub repo).
- **Not vibe coded**: NO rounded cards, NO card grids, NO bento boxes, NO glassmorphism,
  NO purple gradients, NO emoji icons. Editorial, typographic, ruled lines, asymmetric layout.
- **Multi page, not one long scroll**: real routes with clear links between them
  (`/`, `/projects`, `/projects/[slug]`, `/experience`, `/about`, `/resume`, `/contact`).
  `/work` redirects to `/projects`.
- **Original, not a copy**: sunnypatel.net was used only as a checklist of sections.
  Never reuse its layout, phrases ("Let's build something", "See the full path",
  "Tools I reach for", "Currently") or its rule plus mono label eyebrow.
- **Mobile first, iPhone first**: test at 390x844 and 430x932 in Chrome DevTools MCP
  (emulate) and Playwright `iPhone 15 Pro` WebKit. Respect WebKit specifics:
  `viewport-fit=cover` plus `env(safe-area-inset-*)`, `100dvh`/`svh` not `100vh`,
  `theme-color` per scheme, 16px minimum input font, 44px touch targets,
  `-webkit-tap-highlight-color`, `-webkit-backdrop-filter`, no hover only affordances.
- **Story first, NOT money centric**: hook a recruiter in under 7 seconds. Owner does
  not only build finance software and has few projects so far. Positioning is range plus
  rigour: full stack CS student who ships to production standards, taught for 4 years
  (martial arts TA, 50+ members), earned a professional licence (LLQP) while studying.
  Finance is one facet of the story, never the headline. The site itself is proof of rigour.
  Skills are only those on the resume; the About skills table links each to its project.
- **Design concept**: lecture notes. Section titles live in a left margin as blue italic
  serif notes (`MarginSection`, `MarginLabel`), key phrases get a highlighter (`Mark`),
  the home headline carries footnotes, lists use a. b. c. or 1. 2. 3. in the margin style.
  Ties to the story: he learned to explain before he learned to build.
- **Palette**: no green, no orange. Warm paper light theme, deep ink navy dark theme,
  one cobalt blue "pen" accent (periwinkle at night) plus a translucent highlighter.
  Tokens live in `src/app/globals.css`. Must work day and night (system default, toggle).
- **Images**: always `next/image`, static imports for blur placeholders.
- **Resume**: LaTeX in `resume/`, FontAwesome icons, clickable WYSIWYG links (show the
  actual handle, not "LinkedIn"), XYZ bullets, selective bold keywords, one page,
  not green. `npm run resume:build` copies the PDF to `public/resume.pdf`.

## Git rules

- Conventional Commits only (commitlint enforces). Commit and push often.
- NEVER add Claude attribution or `Co-Authored-By` trailers to commits or PRs.
- Push to `main` deploys production through the Vercel Git integration.

## Writing style for copy

Plain keyboard characters only: no em or en dashes, no curly quotes, no unicode symbols.
Code comments lowercase, brief, no filler.

## Privacy

- Location is general only: "Ontario, Canada". Never a city, coordinates or a map.
- No build dates, revision hashes or "issued" stamps anywhere on the site.
- Keep personal details to the minimum a recruiter needs.

The contact email is never committed. It comes from `NEXT_PUBLIC_CONTACT_EMAIL`
(set in Vercel project env). The resume PDF is the only place it appears.

## Assets

- Portrait: `src/assets/portrait.webp` (4:5 crop of the owner's headshot), used in the hero
  plate and the home OG card. Project screenshots live in `src/assets/work/`.
- Favicons: `npm run icons:build` regenerates `src/app/favicon.ico` and `public/icon-*.png`;
  `src/app/icon.svg` only regenerates with `npm i --no-save satori` (kept out of deps).
- Resume preview: `npm run resume:build` regenerates `public/resume.pdf` and
  `src/assets/resume-preview.webp` (needs TeX + poppler locally). Contact details live in
  the gitignored `resume/contact.tex`.

## Pending from owner

- Optional: set `GOOGLE_SITE_VERIFICATION` after adding the site to Google Search Console.
- Contact is form only (EmailJS, keys set in Vercel) plus LinkedIn; no public email.
  Template variables are `{{name}}`, `{{email}}`, `{{message}}`, `{{time}}`.
- Public resume has no phone number; `npm run resume:private` builds a copy with it
  from the gitignored `resume/contact-private.tex`.
