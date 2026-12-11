// All portfolio content lives here, so updating the site means editing this file only.

export const profile = {
  name: "Priyanka Garg",
  firstName: "Priyanka",
  lastName: "Garg",
  initials: "PG",
  location: "Bangalore, India",
  email: "gargpriyanka039@gmail.com",
  roles: [
    "Placement & Retention at Pazcare",
    "Marketing strategist in the making",
    "Power BI & data storyteller",
    "Brand & growth enthusiast",
  ],
  tagline:
    "I read the numbers behind a decision — insurer quotes, campaign funnels, churn risk — and turn them into clear choices for clients and teams. Next chapter: marketing, brand and growth strategy.",
  links: {
    linkedin: "https://www.linkedin.com/in/priyanka-garg039",
    resume: "/resume.pdf",
  },
};

// Shown as wax seals under the hero. Every number comes from the résumé.
export const stats = [
  { value: 8, suffix: "", label: "insurers worked with" },
  { value: 50, suffix: "+", label: "SKUs repackaged" },
  { value: 38, suffix: "%", label: "MoM growth in trips" },
  { value: 23, suffix: "%", label: "lift in backlink engagement" },
  { value: 7043, suffix: "", label: "customer records analysed" },
];

// The quill letter in the hero writes these lines out, one after another.
export const letterLines = [
  "Dear Reader,",
  "By day I weigh insurer quotes and claims risk for corporate clients.",
  "Before that: packaging for 50+ SKUs, funnels, campaigns, A/B tests.",
  "My next chapter is marketing, brand and growth strategy.",
  "Yours in data and good stories,",
];

// Footer credit for the person who built this site.
export const credit = {
  name: "Nitin Arya",
  links: [
    { emoji: "🌐", label: "Portfolio", href: "https://nitin-portfolio-mauve.vercel.app" },
    { emoji: "🐙", label: "GitHub", href: "https://github.com/nitinarya1" },
    { emoji: "📄", label: "Résumé", href: "https://nitin-portfolio-mauve.vercel.app/resume.pdf" },
  ],
};

export type Role = {
  id: string;
  company: string;
  companyNote: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tags: string[];
  metric: { value: string; label: string };
};

export const experience: Role[] = [
  {
    id: "pazcare",
    company: "Pazcare",
    companyNote: "InsurTech · employee benefits",
    role: "Placement & Retention",
    period: "Mar 2026 — Present",
    location: "Bangalore",
    summary:
      "Helping companies choose and keep the right group health and accident cover, by reading the risk, comparing insurers and explaining the value clearly.",
    points: [
      "Analyse client employee demographics and claims data to understand each company's needs and assess risk for group health (GMC) and accident (GPA) policies",
      "Build quote comparison reports and client-ready proposals that position coverage options clearly, helping HR decision-makers choose the right plan",
      "Benchmark and coordinate with insurers including Niva Bupa, SBI General, ICICI Lombard, Tata AIG, Aditya Birla Health, Bajaj Allianz, Care Health and Magma on pricing, terms and value",
      "Drive client retention at renewal by tracking claims experience and communicating coverage value to clients",
    ],
    tags: ["Risk analysis", "Quote comparison", "Client proposals", "Insurer relations", "Renewals"],
    metric: { value: "8", label: "insurers benchmarked" },
  },
  {
    id: "organic",
    company: "Organic Delight",
    companyNote: "Anaya Retailers Pvt Ltd",
    role: "Founder's Intern",
    period: "May 2025 — Oct 2025",
    location: "Mumbai (Remote)",
    summary: "Working directly with the founder on brand, packaging and growth for a natural foods label.",
    points: [
      "Led packaging revamp for 50+ SKUs, improving brand alignment and coordinating multiple vendors for execution",
      "Analysed pricing, inventory and supplier data to support category-level business decisions",
      "Collaborated with marketing, operations and vendor teams to execute growth initiatives end-to-end",
      "Designed and executed social media strategies to improve engagement and brand visibility",
    ],
    tags: ["Brand", "Packaging", "Vendor management", "Social media", "Pricing analysis"],
    metric: { value: "50+", label: "SKUs revamped" },
  },
  {
    id: "kanga",
    company: "Kanga Travel",
    companyNote: "Travel marketplace",
    role: "Marketing Analyst Intern",
    period: "Feb 2024 — Jul 2024",
    location: "UK (Remote)",
    summary: "Finding where visitors dropped off and which channels actually paid back.",
    points: [
      "Used Google Analytics to identify conversion bottlenecks, improving website performance",
      "Built campaign performance tracking models to optimise acquisition strategy",
      "Achieved 38% MoM growth in uploaded trips through data-driven experimentation",
      "Increased backlink-driven engagement by 23% via influencer ROI analysis",
    ],
    tags: ["Google Analytics", "Funnel analysis", "Campaign tracking", "Influencer ROI"],
    metric: { value: "38%", label: "MoM trip growth" },
  },
  {
    id: "glammint",
    company: "Glammint Media",
    companyNote: "Loud Promotion",
    role: "Social Media Marketing Intern",
    period: "Sep 2020 — Jun 2021",
    location: "Delhi (Remote)",
    summary: "Where it started: reading audience data to make content land better.",
    points: [
      "Tracked engagement metrics and audience segmentation insights using platform analytics",
      "Conducted performance analysis of content campaigns to refine targeting strategy",
      "Used A/B testing insights to optimise content format and posting schedules",
    ],
    tags: ["Audience segmentation", "A/B testing", "Content analytics"],
    metric: { value: "A/B", label: "tested content" },
  },
];

export const nextChapter = {
  title: "Marketing, brand & growth strategy",
  body:
    "Insurance taught me how clients actually decide: what they fear, what they value and what makes them stay. I want to bring that, plus my analytics and campaign experience, into marketing, brand and growth roles.",
  pillars: [
    { name: "Brand positioning", note: "Packaging revamp for 50+ SKUs; positioning cover options for HR buyers" },
    { name: "Growth & funnels", note: "Conversion bottlenecks, campaign tracking, 38% MoM growth" },
    { name: "Customer insight", note: "Demographics, segmentation, churn and retention" },
  ],
};

export const projects = [
  {
    title: "Customer Churn & Risk Analysis",
    kind: "Power BI project",
    points: [
      "Analysed 7,043 customer records; identified 26.5% churn and the key risk drivers",
      "Quantified $16M revenue exposure; recommended contract and payment optimisation",
    ],
    tags: ["Power BI", "Churn", "Risk drivers"],
    seal: "26.5%",
  },
  {
    title: "Impact of Social Media Marketing Strategies on Business Enhancement",
    kind: "Research paper · Asian Journal of Management, 2024",
    points: ["Published study on how social media marketing strategies affect business growth"],
    tags: ["Research", "Social media", "Marketing"],
    seal: "2024",
  },
  {
    title: "Head of Data Dynamo & Social Media Club",
    kind: "Leadership · AKGIM",
    points: ["Led the data and social media clubs; selected for the SPEED Program at AKGIM"],
    tags: ["Leadership", "Community"],
    seal: "Lead",
  },
];

export const skills = [
  { group: "Insurance & Placement", items: ["GMC & GPA policies", "Risk analysis", "Quote comparison", "Insurer coordination", "Renewals"] },
  { group: "Marketing & Growth", items: ["Funnel analysis", "Performance marketing", "Campaign optimisation", "Social media strategy", "A/B testing"] },
  { group: "Data & Analytics", items: ["Power BI", "Advanced Excel", "Google Analytics", "KPI development", "Data-driven decisions"] },
  { group: "Business & Operations", items: ["Process improvement", "Vendor management", "Packaging", "Cross-functional execution"] },
  { group: "Tools", items: ["Microsoft Office", "Canva", "Meta Business Suite"] },
  { group: "Core Strengths", items: ["Problem solving", "Stakeholder management", "Structured thinking", "Ownership"] },
];

export const education = [
  { degree: "MBA, Operations & Marketing", school: "Ajay Kumar Garg Institute of Management", period: "2024 — 2026" },
  { degree: "Bachelor of Business Administration", school: "Inmantec Institutions, CCS University", period: "2018 — 2021" },
];

export const certifications = [
  "McKinsey Forward Program",
  "Google Data Analytics Professional Certificate (Coursera)",
  "SPEED Program, AKGIM",
];
