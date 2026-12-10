/** facts about the owner, reused by pages, metadata and structured data */
export const profile = {
  firstName: "Vishwa",
  lastName: "Patel",
  role: "Full stack developer",
  headline: "Full stack software, built to be trusted.",
  location: "Ontario, Canada",
  availability: "Open to 2027 internships and co-ops",
  school: "Western University",
  degree: "B.Sc. Specialization in Computer Science, Minor in Software Engineering",
  graduation: "April 2028",
  focus: "Full stack",
  currently: "CS student and licensed financial associate",
} as const;

export interface Fact {
  label: string;
  value: string;
}

/** short key and value pairs under the portrait on /about */
export const facts: readonly Fact[] = [
  { label: "Home base", value: profile.location },
  { label: "Day job", value: "Licensed financial associate" },
  { label: "School", value: "Computer Science, Western" },
  { label: "Builds", value: "Full stack web apps" },
];

/** this term; keep it to three lines and update it often */
export const now: readonly string[] = [
  "Rebuilding this site into the home for everything I ship next",
  "Learning AI engineering: retrieval, evaluation and tool calling",
  "Third year Computer Science at Western, Minor in Software Engineering",
];

export interface Principle {
  title: string;
  body: string;
}

/** how i work, in three short rules i can defend in an interview */
export const principles: readonly Principle[] = [
  {
    title: "Explain it.",
    body: "If I cannot explain a piece of code to a first year student, I do not understand it well enough to ship it. Every project here has a README written for a newcomer.",
  },
  {
    title: "Test it.",
    body: "Numbers get tests before they get a user interface. CI runs unit, integration and end to end checks on every push, and nothing deploys until they pass.",
  },
  {
    title: "Ship it.",
    body: "A project that needs a setup guide is a project nobody opens. I deploy to a public link, from the database to the screen.",
  },
];

export interface Footnote {
  id: string;
  text: string;
  href: "/projects" | "/experience" | "/about";
  link: string;
}

/** the claims in the home headline, each backed by a page */
export const heroNotes: readonly Footnote[] = [
  {
    id: "note-1",
    text: "Three public projects, each built end to end and tested in CI.",
    href: "/projects",
    link: "See the projects",
  },
  {
    id: "note-2",
    text: "Four years teaching martial arts, and a licence earned advising real clients about their money.",
    href: "/experience",
    link: "See the experience",
  },
];

export interface Role {
  title: string;
  company: string;
  start: string;
  end: string;
  /** employment type, never a city */
  type: string;
  summary: string;
  points: readonly string[];
  current?: boolean;
}

export const experience: readonly Role[] = [
  {
    title: "Licensed Financial Associate",
    company: "World Financial Group",
    start: "Jun 2025",
    end: "Present",
    type: "Part time, alongside school",
    current: true,
    summary: "Help clients understand their money, plan what comes next, and feel calm about both.",
    points: [
      "Earned a life and accident and sickness insurance licence (LLQP) from FSRA Ontario while studying full time.",
      "Review what clients have already invested and walk them through future options in plain language.",
      "Run needs assessments that turn income, goals and risk into coverage and savings plans, the same reasoning I later encoded in the Registered Accounts Optimizer.",
      "Grow a client base through referrals and steady follow up while in school.",
    ],
  },
  {
    title: "Customer Service and Bakery Associate",
    company: "Fortinos",
    start: "May 2022",
    end: "Aug 2024",
    type: "Co-op",
    summary: "Two years on the register and in the bakery through the busiest shifts of the week.",
    points: [
      "Became the go to person for tech problems on shift, helping customers and coworkers troubleshoot store systems.",
      "Kept checkout fast and accurate through 2+ years of high traffic shifts, owning every cash and POS transaction end to end.",
      "Kept high volume bakery output on schedule at peak hours to food safety standards.",
    ],
  },
  {
    title: "Teaching Assistant",
    company: "Academy of Martial Arts",
    start: "Sep 2019",
    end: "Jul 2023",
    type: "Leadership",
    summary: "Four years co-instructing classes for students from young kids to adults.",
    points: [
      "Helped retain 50+ active members by adapting each lesson to the age and skill level in the room.",
      "Ran registration, scheduling and parent communication so new and returning families had a smooth start.",
    ],
  },
];

export const education = {
  school: profile.school,
  degree: profile.degree,
  period: `Expected ${profile.graduation}`,
  coursework: [
    "Data Structures and Algorithms",
    "Databases",
    "Software Engineering",
    "Data Science",
    "Discrete Mathematics",
    "Logic",
  ],
} as const;

export interface Credential {
  name: string;
  issuer: string;
  year: string;
}

export const credentials: readonly Credential[] = [
  {
    name: "Life and Accident and Sickness Insurance Licence (LLQP)",
    issuer: "FSRA Ontario",
    year: "2025",
  },
];

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

/** mirrors the resume skills section; nothing here that is not on the resume */
export const skills: readonly SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C++", "C#", "HTML/CSS"],
  },
  {
    label: "Web and product",
    items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Swing"],
  },
  {
    label: "Data",
    items: ["pandas", "NumPy", "scikit-learn", "matplotlib", "Streamlit", "Jupyter"],
  },
  {
    label: "Tooling and delivery",
    items: [
      "Git",
      "GitHub Actions",
      "PostgreSQL",
      "SQLite",
      "Jest",
      "JUnit",
      "Playwright",
      "Maven",
      "Vercel",
      "LaTeX",
    ],
  },
];
