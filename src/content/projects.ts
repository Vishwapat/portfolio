import type { StaticImageData } from "next/image";
import dashboard from "@/assets/work/dashboard.png";
import optimizerForm from "@/assets/work/optimizer-form.png";
import optimizerResults from "@/assets/work/optimizer-results.png";
import portfolio from "@/assets/work/portfolio.png";
import wordblasterBoss from "@/assets/work/wordblaster-boss.png";
import wordblasterGameplay from "@/assets/work/wordblaster-gameplay.png";
import wordblasterParent from "@/assets/work/wordblaster-parent.png";

export interface ProjectImage {
  src: StaticImageData;
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  /** one line, shown in lists and meta descriptions */
  summary: string;
  /** a few words that sit above the title on the case study */
  tagline: string;
  /** short, checkable facts for the side panel */
  highlights: readonly string[];
  year: string;
  role: string;
  status: string;
  stack: readonly string[];
  links: readonly ProjectLink[];
  cover?: ProjectImage;
  problem: string;
  built: readonly string[];
  decisions: readonly { title: string; body: string }[];
  outcome: string;
  gallery?: readonly ProjectImage[];
}

export const projects: readonly Project[] = [
  {
    slug: "registered-accounts-optimizer",
    title: "Registered Accounts Optimizer",
    summary:
      "A full stack planner that turns a licensed advisor's reasoning into a tested allocation engine.",
    tagline: "Advisor reasoning, as tested code",
    highlights: [
      "18 automated tests across the engine and the API",
      "All tax and growth math in a pure module with no I/O",
      "JWT authentication with PostgreSQL saved scenarios",
      "Every recommendation returns the reason behind it",
      "CI runs the full suite on every push",
    ],
    year: "2026",
    role: "Solo, end to end",
    status: "Open source, CI on every push",
    stack: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SQL",
      "Jest",
      "GitHub Actions",
    ],
    links: [
      { label: "Source", href: "https://github.com/Vishwapat/registered-accounts-optimizer" },
    ],
    cover: {
      src: optimizerResults,
      alt: "Optimizer results showing a recommended allocation, the reasoning behind it, and a twenty year growth chart.",
      caption: "Every recommendation ships with its reasoning, then a twenty year projection.",
    },
    problem:
      "Canadians juggle three tax advantaged accounts with different rules, and the right order depends on income, goals and employer benefits. That reasoning usually lives in an advisor's head. I wanted it in code, where it can be tested, explained and reused.",
    built: [
      "A pure calculation engine with no I/O: tax brackets, growth projection and the allocation heuristic are plain functions.",
      "A REST API in Express with JWT authentication and PostgreSQL storage for saved scenarios.",
      "A React client that collects inputs, shows the allocation with plain language reasons, and charts growth year by year.",
      "Eighteen automated tests (Jest unit tests for the engine, a Supertest integration test for the API) running in GitHub Actions on every push.",
    ],
    decisions: [
      {
        title: "Keep the math pure",
        body: "All financial logic sits in a module that never touches the network or the database. That made it trivial to test every branch and impossible for an API bug to silently change a number.",
      },
      {
        title: "Explain every output",
        body: "Each allocation step pushes a human readable reason. A number nobody understands is a number nobody trusts, so the reasoning is part of the response, not an afterthought.",
      },
      {
        title: "Isolate yearly constants",
        body: "Contribution limits and tax brackets change every year. They live in one constants file so an annual update is a one file change with tests to prove nothing else moved.",
      },
    ],
    outcome:
      "A working full stack app with an 18 test safety net and CI on every push. Next on the roadmap: a hosted deployment and a Monte Carlo mode that shows a range of outcomes instead of a single line.",
    gallery: [
      {
        src: optimizerForm,
        alt: "Optimizer input form with income, province, monthly savings and contribution room fields.",
        caption: "Inputs map one to one to what a client would bring to a planning meeting.",
      },
    ],
  },
  {
    slug: "word-blaster",
    title: "Word Blaster",
    summary:
      "A typing game for kids, built by a team of five. I owned the gameplay screen and the parent and teacher controls.",
    tagline: "Team project, my screens",
    highlights: [
      "Most commits on a five person team (18 of 69)",
      "About 3,100 of the 8,800 lines of source",
      "19 of the team's 62 JUnit tests",
      "Wrote and ran all 12 system tests",
      "Passed acceptance testing with the TA",
    ],
    year: "2026",
    role: "Team of five, gameplay and parent screens",
    status: "Course project, passed acceptance testing",
    stack: ["Java", "Swing", "JUnit", "Maven", "Gson", "Git"],
    links: [],
    cover: {
      src: wordblasterGameplay,
      alt: "Word Blaster gameplay screen: alien ships carrying words drift toward the player's ship, with score, hearts, timer, typing speed and accuracy across the top and power-ups on the right.",
      caption:
        "The gameplay screen I built. The highlighted ship is the current target, and the typed letters turn green.",
    },
    problem:
      "Our course team had to build a Java desktop typing game for children aged 8 and up, supervised by a parent or teacher, with accounts, levels, power-ups and statistics. Five people meant five pieces that had to meet in the middle. My part was the screens where all of them meet: the game itself and the controls for the adult in the room.",
    built: [
      "The gameplay screen: a 60 frame per second Swing timer drives the game engine, draws the space scene and enemies, and updates score, hearts, time, typing speed and accuracy live.",
      "Pause, level complete, game over and win screens, plus power-up buttons with visible countdowns.",
      "A parent and teacher area to create players, reset passwords, statistics and progress, and clear the high score table, with checks on every form.",
      "Progress saving after each level, keyboard focus that works across screens, and 19 JUnit tests for saving, accounts and form rules.",
      "The team's system test plan: 12 test cases written, run (including on Windows) and documented on the project wiki.",
    ],
    decisions: [
      {
        title: "Build against the agreed design, not the code",
        body: "Half the classes my screens depended on did not exist yet. I wrote against the method names in our design documents, tested with stand ins on my own machine, and connected the real engine the same day it was pushed, adapting to the few names that had changed.",
      },
      {
        title: "Keep game rules out of the screens",
        body: "The screen only draws and forwards key presses. Scoring, lives and levels stay in the engine, so a rule change never meant touching the drawing code, and the rules could be tested without a window.",
      },
      {
        title: "Small branches, reviewed merges",
        body: "Every change went through a merge request reviewed by a teammate and tied to an issue. It was slower than pushing straight to main, and it kept five people from breaking each other's work in the final week.",
      },
    ],
    outcome:
      "The game passed acceptance testing with our TA with no issues found. The code lives in a private course repository, so there is no public source; I am happy to walk through my part in an interview.",
    gallery: [
      {
        src: wordblasterBoss,
        alt: "Boss level on a red planet background, with a large boss ship carrying a long word and a health bar.",
        caption: "Each level has its own background. The final level ends with a boss.",
      },
      {
        src: wordblasterParent,
        alt: "Parent and teacher dashboard listing players on the left, with progress by level and typing statistics for the selected player.",
        caption:
          "The parent and teacher area: every player's progress and typing statistics in one place.",
      },
    ],
  },
  {
    slug: "stock-market-dashboard",
    title: "Stock Market Dashboard",
    summary:
      "A live analytics dashboard for any US or Canadian ticker, with trend, volatility and regression in one view.",
    tagline: "Read a stock in thirty seconds",
    highlights: [
      "Any US or Canadian ticker, nothing to install",
      "Moving averages over 20, 50, 100 and 200 days",
      "Annualized 20 day rolling volatility",
      "Trend line reported with its R squared, not just drawn",
    ],
    year: "2026",
    role: "Solo, end to end",
    status: "Live on Streamlit Community Cloud",
    stack: ["Python", "Streamlit", "pandas", "NumPy", "scikit-learn", "matplotlib", "yfinance"],
    links: [
      {
        label: "Live demo",
        href: "https://stock-market-dashboard-b8yxfqbmw8yjd3gmcyiah6.streamlit.app/",
      },
      { label: "Source", href: "https://github.com/Vishwapat/stock-market-dashboard" },
    ],
    cover: {
      src: dashboard,
      alt: "Stock Market Dashboard showing price, total return, annualized volatility and a price chart with a 50 day moving average.",
      caption: "Headline metrics up top, then price against a configurable moving average.",
    },
    problem:
      "Checking whether a stock is trending or just noisy usually means a brokerage terminal or a spreadsheet. I wanted one link anyone could open, type a ticker into, and read in under a minute.",
    built: [
      "Live price history through the yfinance API for any US or Canadian ticker, over 6 months to 5 years.",
      "Moving average overlays with 20, 50, 100 and 200 day windows, plus a daily returns chart coloured by gain or loss.",
      "20 day rolling volatility, annualized with the square root of 252 trading days.",
      "A linear regression trend line that reports its slope and R squared score, so users can see how reliable the trend is.",
    ],
    decisions: [
      {
        title: "Ship a link, not a setup guide",
        body: "Streamlit Community Cloud turns a Python script into a public URL. Nobody has to install anything, which is the difference between a project people try and one they skip.",
      },
      {
        title: "Show confidence, not just a line",
        body: "A trend line alone can mislead. Reporting R squared next to it tells the reader how much of the movement the trend actually explains.",
      },
    ],
    outcome:
      "Live and public, used as the demo link on my resume. It taught me to design for a reader with thirty seconds, not thirty minutes.",
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    summary:
      "The site you are on, engineered like production software, from CI gates to iPhone WebKit tests.",
    tagline: "The site is the evidence",
    highlights: [
      "Lint, types, unit and end to end tests gate every deploy",
      "Tested on desktop Chromium and iPhone WebKit",
      "Automated accessibility checks on every page",
      "Strict Content Security Policy and pinned CI actions",
      "Resume typeset in LaTeX and built in CI",
    ],
    year: "2026",
    role: "Design and engineering",
    status: "Live, deployed on every push",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Playwright",
      "Git",
      "GitHub Actions",
      "Vercel",
      "LaTeX",
    ],
    links: [{ label: "Source", href: "https://github.com/Vishwapat/portfolio" }],
    cover: {
      src: portfolio,
      alt: "The portfolio home page: a large serif headline with two footnote markers, a short introduction, footnotes and a portrait.",
      caption:
        "The home page reads like a page of good notes: a claim, then footnotes that back it up.",
    },
    problem:
      "A portfolio that only claims engineering skill is easy to ignore. I wanted the site itself to be the evidence: something a reviewer can open on GitHub and find held to the same bar as production code.",
    built: [
      "A statically rendered, multi page Next.js 16 site with typed routes and typed content, so a broken link fails the build.",
      "A CI pipeline with ESLint at zero warnings, strict TypeScript, Prettier, unit tests, a production build and Playwright end to end tests on desktop Chromium and iPhone WebKit with axe accessibility checks.",
      "Supply chain hardening: CodeQL, OpenSSF Scorecard, dependency review, SHA pinned GitHub Actions and a strict Content Security Policy.",
      "A LaTeX resume compiled in CI, rendered to an optimized preview, and versioned alongside the site.",
    ],
    decisions: [
      {
        title: "Pages, not one endless scroll",
        body: "Recruiters skim. Separate routes give each idea its own address, a clear next step, and a URL worth sharing.",
      },
      {
        title: "Mobile is the primary target",
        body: "Most first visits come from a phone. Navigation sits in a thumb reach tab bar, layouts respect iPhone safe areas, and every change is tested in WebKit.",
      },
      {
        title: "Lecture notes, not a template",
        body: "Margin notes, footnotes and a single blue pen instead of rounded cards and gradients. The design borrows from well made lecture notes, because explaining clearly is the skill the site is about.",
      },
    ],
    outcome:
      "Every push to main is checked, built and deployed automatically, and every pull request gets a preview URL. The repository is public, so the process is part of the portfolio.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

/** projects on this site that use a skill, so a skill can point at its proof */
export function projectsUsing(skill: string): readonly Project[] {
  const key = skill.toLowerCase();
  return projects.filter((project) => project.stack.some((item) => item.toLowerCase() === key));
}
