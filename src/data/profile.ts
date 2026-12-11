// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Shijin P",
  firstName: "Shijin",
  role: "Full Stack Web Developer",
  location: "Malappuram, Kerala, India",
  email: "shijinp9404@gmail.com",
  phone: "+91 9562919404",
  linkedin: "https://linkedin.com/in/shijin-p",
  github: "https://github.com/shijinp006",
  resume: "/Shijin_P_Resume.pdf",
  summary:
    "MERN stack developer with 2+ years of building full-stack web applications end to end. I craft responsive, user-friendly interfaces with React and Next.js, build scalable REST APIs with Node.js and Express, and design data layers in MongoDB and MySQL. Agile team player who loves debugging, performance tuning and shipping to production.",
};

export const counters = [
  { value: 2, suffix: "+", label: "Years in the game" },
  { value: 3, suffix: "", label: "Crews joined" },
  { value: 2, suffix: "", label: "Live apps shipped" },
  { value: 3, suffix: "", label: "Major heists" },
];

// Self-rated skill stats (0-100). Tune these to taste.
export const stats = [
  { label: "Frontend", value: 92 },
  { label: "Backend", value: 85 },
  { label: "Databases", value: 82 },
  { label: "Debugging", value: 88 },
  { label: "Teamwork", value: 90 },
];

export const arsenal = [
  { name: "React.js", tag: "Frontend", blurb: "Component-driven, responsive UIs with hooks and reusable patterns." },
  { name: "Next.js", tag: "Frontend", blurb: "Production apps with routing, server rendering and API routes." },
  { name: "JavaScript", tag: "Language", blurb: "Modern JS end to end, from DOM work to async server code." },
  { name: "Tailwind", tag: "Styling", blurb: "Fast, consistent styling on top of solid HTML & CSS." },
  { name: "Node.js", tag: "Backend", blurb: "Scalable, performant server-side apps and integrations." },
  { name: "Express", tag: "Backend", blurb: "RESTful APIs, middleware, validation and file uploads." },
  { name: "MongoDB", tag: "Database", blurb: "NoSQL data modelling, storage and optimization." },
  { name: "MySQL", tag: "Database", blurb: "Relational design, queries and data management." },
];

export const gear = ["Git", "GitHub", "GitLab", "Firebase", "Canva"];
export const safehouses = ["Vercel", "Railway", "Firebase", "Hostinger"];

export const missions = [
  {
    no: "01",
    company: "Wpadroit",
    role: "Full-Stack Developer",
    period: "Jan 2024 – Apr 2025",
    status: "complete" as const,
    objectives: [
      "Developed dynamic web apps with React.js, Node.js, MongoDB and MySQL",
      "Built RESTful APIs and integrated third-party services",
      "Worked with UI/UX teams on responsive, user-friendly interfaces",
      "Optimized load speed and mobile compatibility",
      "Managed code with Git version control",
    ],
  },
  {
    no: "02",
    company: "Scann Tek",
    role: "React Developer",
    period: "May 2025 – May 2026",
    status: "complete" as const,
    objectives: [
      "Built dynamic, scalable apps with React.js, Node.js, MongoDB and MySQL",
      "Developed REST APIs and third-party integrations",
      "Delivered responsive interfaces alongside UI/UX teams",
      "Optimized performance across devices",
      "Kept code clean and version-controlled with Git",
    ],
  },
  {
    no: "03",
    company: "Zorx",
    role: "Full-Stack Developer",
    period: "Current role",
    status: "active" as const,
    objectives: [
      "Build and maintain full-stack apps with React, Next.js, Node and Express",
      "Design REST APIs and manage data in MongoDB and MySQL",
      "Ship features end to end, from database to UI",
      "Collaborate with design and product in an Agile workflow",
      "Debug, test and optimize across frontend and backend",
    ],
  },
];

export type MockKind = "orders" | "dispatch" | "store" | "yacht";

export type Heist = {
  codename: string;
  title: string;
  subtitle: string;
  status: string;
  link: string;
  accent: string;
  /** which fake app window to draw for it */
  mock: MockKind;
  /** shown in the stacked cards on the home page; every heist is on /projects */
  featured: boolean;
  crew: string[];
  loot: string[];
};

export const heists: Heist[] = [
  {
    codename: "The Marina Job",
    title: "SeaSeekrs",
    subtitle: "Yacht & Boat Rental Platform",
    status: "Live",
    link: "https://seaseekrs.vercel.app",
    accent: "#4f8cff",
    mock: "yacht",
    featured: true,
    crew: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS", "GSAP"],
    loot: [
      "Yacht and boat rental site for Dubai with tours, services and a blog",
      "Admin panel for boats, bookings, amenities, services and users",
      "SEO studio to edit pages, meta tags and posts, with draft preview before publishing",
    ],
  },
  {
    codename: "The Procurement Job",
    title: "Fawri.app",
    subtitle: "Purchase Management System",
    status: "Live",
    link: "https://admin.fawri.in",
    accent: "#ff2e88",
    mock: "orders",
    featured: true,
    crew: ["React.js", "Node.js", "Express.js", "MySQL"],
    loot: [
      "Create purchase orders, add items with quantities and manage design codes",
      "Real-time form validation and document uploads",
      "Better workflow transparency and record-keeping for purchase tracking",
    ],
  },
  {
    codename: "The Dispatch Job",
    title: "LMS",
    subtitle: "Logistics Management System",
    status: "Live",
    link: "",
    accent: "#22d3ee",
    mock: "dispatch",
    featured: true,
    crew: ["React.js", "Node.js", "Express.js", "MySQL"],
    loot: [
      "Vehicle, driver and delivery-trip management for e-commerce operations",
      "Trip assignment & tracking, document uploads, credit management and reports",
      "Separate admin and driver modules with a mobile-friendly UI",
    ],
  },
  {
    codename: "The Starter Job",
    title: "E-Cart",
    subtitle: "E-Commerce Web App",
    status: "Learning project",
    link: "",
    accent: "#ff9f1c",
    mock: "store",
    featured: false,
    crew: ["HTML", "CSS", "JavaScript", "Node.js"],
    loot: [
      "Product listing, shopping cart and checkout flow",
      "User authentication with backend integration",
      "Hands-on routing and database operations",
    ],
  },
];

export const loadingTips = [
  "TIP: Shijin ships features end to end — database to UI.",
  "TIP: Every REST API comes with validation built in.",
  "TIP: Scroll slowly. The city reveals itself.",
  "TIP: Two live production apps and counting.",
  "TIP: Mobile-friendly by default. Always.",
];
