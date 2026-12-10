import type { StaticImageData } from "next/image";
import dashboard from "@/assets/work/dashboard.png";
import dashboardCharts from "@/assets/work/dashboard-charts.png";
import optimizerInsurance from "@/assets/work/optimizer-insurance.png";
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
      "A live planner that turns a licensed advisor's reasoning into tested code: where to save, what it could grow to, and how much insurance a family needs.",
    tagline: "Advisor reasoning, as tested code",
    highlights: [
      "Live demo, no sign up",
      "34 automated tests across the engine and the API",
      "Monte Carlo range from 1,000 simulated market paths",
      "DIME life insurance needs calculator",
      "Every number comes with the reason behind it",
    ],
    year: "2026",
    role: "Solo, end to end",
    status: "Live on Vercel, CI on every push",
    stack: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SQL",
      "Jest",
      "GitHub Actions",
      "Vercel",
    ],
    links: [
      { label: "Live demo", href: "https://registered-accounts-optimizer.vercel.app" },
      { label: "Source", href: "https://github.com/Vishwapat/registered-accounts-optimizer" },
    ],
    cover: {
      src: optimizerResults,
      alt: "Projected growth chart: a shaded band for the likely range of outcomes, a median line and a dashed line for a steady 6 percent return, with a plain language summary underneath.",
      caption:
        "One steady line hides risk. The band shows where 8 of 10 simulated futures land, and the summary says it in plain words.",
    },
    problem:
      "Canadians juggle three tax advantaged accounts with different rules, and the right order depends on income, goals and employer benefits. That reasoning usually lives in an advisor's head, and most calculators show one confident line that markets never follow. I wanted the reasoning in code, where it can be tested and explained, and the uncertainty shown honestly.",
    built: [
      "A pure calculation engine with no I/O: tax brackets, the allocation rules, growth projection, a Monte Carlo simulation and a DIME insurance estimate are all plain functions.",
      "A seeded Monte Carlo model that runs 1,000 market paths with lognormal yearly returns and reports the 10th, 50th and 90th percentile balance for every year.",
      "A life insurance needs calculator using the DIME method (debt, income, mortgage, education) from the needs analysis I use as a licensed advisor.",
      "An Express API with JWT authentication and PostgreSQL saved scenarios, plus serverless functions that reuse the same handlers for the live demo.",
      "34 automated tests (Jest and Supertest) and a client lint and build, all running in GitHub Actions on every push.",
    ],
    decisions: [
      {
        title: "Keep the math pure",
        body: "All financial logic sits in modules that never touch the network or the database. That made every branch easy to test and impossible for an API bug to silently change a number.",
      },
      {
        title: "Seed the randomness",
        body: "Random simulations are hard to test. A seeded generator makes every run reproducible, so the tests can check exact behaviour, like a zero volatility run matching the fixed return projection to the cent.",
      },
      {
        title: "One handler, two hosts",
        body: "Locally the app runs on Express; the public demo runs as serverless functions so it loads instantly and costs nothing. Both call the same handler, so the demo can never drift from the tested code.",
      },
    ],
    outcome:
      "A live app anyone can try in one click, with 34 tests and CI on every push. Next on the roadmap: tax brackets for every province and saved scenarios in the frontend.",
    gallery: [
      {
        src: optimizerInsurance,
        alt: "Insurance needs results: an estimated coverage gap in large type, bars for debt, income, mortgage and education, and a numbered explanation.",
        caption:
          "The insurance tab breaks the coverage gap into its four parts and explains each one.",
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
      "About 3,000 of the 7,800 lines of Java, the most on the team",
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
    title: "Portfolio Analyzer",
    summary:
      "Enter what a portfolio holds and see its real growth, worst drop, risk and diversification against the TSX or S&P 500.",
    tagline: "How a portfolio really behaved",
    highlights: [
      "Any mix of US and Canadian holdings",
      "Return, drawdown, Sharpe ratio and beta, each next to the benchmark",
      "All math in a pure package covered by 24 pytest tests",
      "Linting and tests in CI on every push",
    ],
    year: "2026",
    role: "Solo, end to end",
    status: "Live on Streamlit Community Cloud",
    stack: [
      "Python",
      "Streamlit",
      "pandas",
      "NumPy",
      "scikit-learn",
      "matplotlib",
      "yfinance",
      "pytest",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://stock-market-dashboard-b8yxfqbmw8yjd3gmcyiah6.streamlit.app/",
      },
      { label: "Source", href: "https://github.com/Vishwapat/stock-market-dashboard" },
    ],
    cover: {
      src: dashboard,
      alt: "Portfolio Analyzer with a holdings table, benchmark and period settings, and six metrics with their difference from the TSX.",
      caption: "Type holdings and weights, pick a benchmark, and every metric is shown against it.",
    },
    problem:
      "In client reviews the real question is not how one stock did. It is how the whole portfolio behaved: how much it grew, how far it fell, and whether the holdings actually spread the risk. My first version only charted a single ticker and fit a straight line to its price, which says little. I rebuilt it to answer the real question.",
    built: [
      "A holdings table for any mix of US and Canadian tickers, with weights scaled to 100 percent and clear errors for bad input.",
      "Total return, CAGR, volatility, maximum drawdown and Sharpe ratio for the portfolio and the benchmark side by side.",
      "Beta and R squared from a scikit-learn regression of daily portfolio returns on the benchmark.",
      "Growth of $10,000, a drawdown chart, a per holding table and a correlation heatmap that shows whether the holdings diversify.",
      "A pure analytics package with 24 pytest tests on known inputs, plus Ruff and the tests in GitHub Actions on every push.",
    ],
    decisions: [
      {
        title: "Replace the weak statistic",
        body: "A regression line on raw price looks rigorous but means little, because prices compound. I removed it and used regression where it belongs: estimating beta from daily returns.",
      },
      {
        title: "Only one module touches the network",
        body: "All math lives in pure functions, and only the data module calls Yahoo Finance. The tests run in about a second with no internet, and every number on screen is covered by one.",
      },
      {
        title: "State the limits on the page",
        body: "Weights are rebalanced daily and currencies are not converted. Saying so in the app is more useful to a reader than hiding it.",
      },
    ],
    outcome:
      "Rebuilt from a single 143 line script into a tested package with a live demo. A scheduled job visits the app every few hours so the free host does not put it to sleep.",
    gallery: [
      {
        src: dashboardCharts,
        alt: "Growth of 10,000 dollars for the portfolio against the TSX over five years, with a drawdown chart below.",
        caption: "Growth against the benchmark, then how far below its last peak each one fell.",
      },
    ],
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
