// Site copy, kept short on purpose: one idea per line. Longer reading lives in lib/data/posts.ts.

export const nav = [
  {
    href: "/capabilities",
    label: "Capabilities",
    note: "Four domains, ten capabilities.",
  },
  {
    href: "/solutions",
    label: "Solutions",
    note: "Programmes delivered at national scale.",
  },
  {
    href: "/products",
    label: "Products",
    note: "AI Expert, Naahel LMS and MateenX.",
  },
  {
    href: "/advisory",
    label: "Advisory",
    note: "Decisions that come before building.",
  },
  { href: "/blog", label: "Insights", note: "How we think about the work." },
  { href: "/about", label: "About", note: "Since 2006, from Khobar." },
];

export const contact = {
  title: "Tell us what your people need next.",
  text: "Every engagement starts with a conversation about where you are and where you need to be.",
  email: "info@dolftech.com",
  phone: "+966 13 882 9411",
  whatsapp: { href: "https://wa.me/966548161616", label: "+966 54 816 1616" },
  place: "Khobar, Saudi Arabia",
  hours: "Sunday to Thursday, 08:00 to 17:00",
};

export const social = [
  { href: "https://sa.linkedin.com/company/dolftech", label: "LinkedIn" },
  { href: "https://twitter.com/DolfLtd", label: "X" },
  {
    href: "https://www.youtube.com/channel/UCTgckXVPfFfCkXdIbY2kunA",
    label: "YouTube",
  },
];

/* ---------- Home ---------- */
export const home = {
  hero: {
    lines: ["Twenty years", "of capability.", "Engineered for AI."],
    lead: "We help governments and enterprises across the GCC build the skills, platforms and intelligence they need next.",
  },
  eras: [
    {
      from: 2006,
      to: 2012,
      title: "Foundation",
      text: "National learning programmes across the Kingdom.",
    },
    {
      from: 2013,
      to: 2021,
      title: "Expansion",
      text: "Learning platforms, immersive environments and digital twins.",
    },
    {
      from: 2022,
      to: 2026,
      title: "Evolution",
      text: "AI capability: data, skills intelligence and expert knowledge.",
    },
  ],
  proof:
    "100+ clients. 1,000+ programmes. 10,000 hours of content in Arabic and English. Since 2006.",
  expert: [
    { word: "Capture.", text: "Experts record what they know." },
    { word: "Review.", text: "Colleagues check it." },
    { word: "Approve.", text: "Owners sign it off." },
    { word: "Remember.", text: "It becomes the organisation’s." },
    { word: "Retrieve.", text: "Anyone finds the approved answer." },
  ],
};

/* ---------- Capabilities: four domains ---------- */
export const domains = [
  {
    title: "Intelligence and data",
    summary: "Applied AI and skills data that turn information into decisions.",
    items: ["AI and applied intelligence", "Data and skills intelligence"],
  },
  {
    title: "Platforms and systems",
    summary: "The technology that carries learning at national scale.",
    items: [
      "Software, cloud and platforms",
      "Learning technology",
      "Digital twins and simulation",
    ],
  },
  {
    title: "Human capability",
    summary: "How people learn the work, in Arabic and English.",
    items: [
      "Learning architecture",
      "Content engineering",
      "Immersive environments",
    ],
  },
  {
    title: "Transformation and assurance",
    summary: "Advice before you build, evidence after.",
    items: ["Transformation consulting", "Quality and accreditation"],
  },
];

/* ---------- Delivery model, shared by solutions ---------- */
export const stages = [
  { title: "Discover", text: "Diagnose the capability gap." },
  { title: "Design", text: "Set the governing architecture." },
  { title: "Develop", text: "Engineer content, platforms and environments." },
  { title: "Deploy", text: "Go live and transfer to your team." },
  { title: "Demonstrate", text: "Measure and evidence the impact." },
];

/* ---------- Solutions (client identities withheld) ---------- */
export const solutions = [
  {
    slug: "bilingual-national-e-learning-platform",
    sector: "Government",
    title: "A bilingual national e-learning platform",
    challenge:
      "One bilingual platform for a national authority’s entire learning estate, under regulatory scrutiny.",
    role: "We led architecture, content, platform delivery and accreditation readiness, end to end.",
    services: [
      "Learning technology",
      "Content engineering",
      "Quality and accreditation",
    ],
  },
  {
    slug: "ai-enabled-skills-intelligence-for-a-national-agency",
    sector: "Government",
    title: "AI skills intelligence for a national agency",
    challenge:
      "An evidence-based view of skills supply and demand to support policy.",
    role: "We engineered the skills taxonomy, the AI matching layer and the analytics used by policy teams.",
    services: [
      "Applied AI",
      "Skills intelligence",
      "Transformation consulting",
    ],
  },
  {
    slug: "clinical-competency-framework-digitisation",
    sector: "Healthcare",
    title: "Digitising a clinical competency framework",
    challenge:
      "A digital competency framework for clinical staff across many specialties.",
    role: "We engineered the skills system, the content backbone and the assessment engine.",
    services: [
      "Skills intelligence",
      "Learning architecture",
      "Learning technology",
    ],
  },
  {
    slug: "standards-aligned-e-content-at-university-scale",
    sector: "Higher Education",
    title: "University courseware at scale",
    challenge:
      "Standards-aligned modules across faculties, in Arabic and English.",
    role: "We produced the courseware to international standards and enabled faculty authoring.",
    services: [
      "Content engineering",
      "Learning architecture",
      "Quality and accreditation",
    ],
  },
  {
    slug: "immersive-safety-training-for-high-risk-operations",
    sector: "Energy & Industry",
    title: "Immersive safety training for high-risk operations",
    challenge:
      "The scenarios that matter most cannot be rehearsed on a live site.",
    role: "We built the immersive environments, integrated them and handed them to the client’s team.",
    services: ["Immersive environments", "Simulation", "Learning technology"],
  },
  {
    slug: "cybersecurity-awareness-across-a-tier-1-bank",
    sector: "Financial Services",
    title: "Cybersecurity awareness for a tier-1 bank",
    challenge:
      "Fragmented awareness training that could not show behaviour change to the regulator.",
    role: "We designed the Arabic-first curriculum, bilingual delivery and the evidence reporting.",
    services: ["Content engineering", "Learning technology"],
  },
];

/* ---------- Products ---------- */
export const products = [
  {
    slug: "ai-expert",
    title: "AI Expert",
    subtitle: "Governed institutional knowledge",
    idea: "Knowledge becomes institutional only once it is reviewed, authorised and traceable.",
    lead: "Capture what your experts know, review and authorise it, and make it available with its source attached.",
    features: [
      {
        title: "Capture at source",
        text: "From the people who hold the knowledge.",
      },
      { title: "Peer review", text: "Checked before it enters the corpus." },
      { title: "Authorisation", text: "Signed off by an accountable owner." },
      {
        title: "Trusted retrieval",
        text: "Answers come with their provenance.",
      },
    ],
  },
  {
    slug: "naahel-lms",
    title: "Naahel LMS",
    subtitle: "Arabic-first learning management",
    idea: "Arabic-first by design, not by translation.",
    lead: "A learning platform built for how institutions in the Kingdom actually work, with English as a full second language.",
    features: [
      {
        title: "Arabic-first experience",
        text: "Data, reports and interface built for Arabic.",
      },
      {
        title: "Fully bilingual",
        text: "English as a complete second language.",
      },
      {
        title: "Built in Saudi Arabia",
        text: "Engineered and supported in the Kingdom.",
      },
      { title: "Connected", text: "Integrates with HR and ERP platforms." },
    ],
  },
  {
    slug: "mateen",
    title: "MateenX",
    subtitle: "Cybersecurity awareness",
    idea: "Awareness that changes behaviour, not just completion rates.",
    lead: "Arabic-first cybersecurity awareness built on scenarios from the region, with reporting a regulator can use.",
    features: [
      {
        title: "Arabic-first curriculum",
        text: "Written for the region, not translated.",
      },
      {
        title: "Regional scenarios",
        text: "The lures people here actually receive.",
      },
      { title: "Bilingual delivery", text: "Arabic and English." },
      {
        title: "Evidence reporting",
        text: "Behaviour change, not attendance.",
      },
    ],
  },
];

/* ---------- Advisory ---------- */
export const advisory = {
  premise:
    "The decisions that matter most come before implementation. We help leaders make them.",
  lines: [
    {
      title: "Ecosystem architecture",
      text: "One transformation agenda across ministries, regulators and enterprises.",
    },
    {
      title: "AI, data and skills",
      text: "Strategy and workforce intelligence built on evidence.",
    },
    {
      title: "Maturity diagnostics",
      text: "Independent assessment against defined models.",
    },
    {
      title: "Governance and credentials",
      text: "Assurance and recognition that connect investment to outcomes.",
    },
    {
      title: "KPIs and impact",
      text: "Measurement that shows what transformation delivered.",
    },
    {
      title: "Expert partnerships",
      text: "Senior expertise when a decision needs it.",
    },
  ],
  tiers: [
    {
      title: "Strategic retainer",
      text: "A multi-quarter partnership with leadership.",
    },
    {
      title: "Project advisory",
      text: "A focused diagnosis, roadmap or framework.",
    },
    {
      title: "Executive workshops",
      text: "Confidential sessions for a defined decision.",
    },
  ],
};

/* ---------- About ---------- */
export const about = {
  who: "Since 2006 we have designed and delivered AI-enabled capability systems, platforms and programmes for institutions across Saudi Arabia, the GCC and MENA.",
  principles: [
    {
      title: "Begin with the problem",
      text: "The capability gap comes before the solution.",
    },
    {
      title: "Design one system",
      text: "People, technology and governance together.",
    },
    { title: "Stay accountable", text: "Through implementation, end to end." },
    { title: "Transfer capability", text: "Your team owns it when we leave." },
    { title: "Show the evidence", text: "Outcomes measured and defensible." },
  ],
  stats: [
    { value: 100, suffix: "+", label: "Clients" },
    { value: 1000, suffix: "+", label: "Programmes delivered" },
    { value: 10000, suffix: "+", label: "Content hours, Arabic and English" },
    { value: 20, suffix: "", label: "Years, since 2006" },
  ],
  vision:
    "Building Saudi capability: we grow national talent in software, AI, design, XR and learning technology.",
};

export const privacy = `This notice explains what this website collects, why, and how long it is kept.

## What we collect
This website has no contact form and sets no cookies. If you email or call us, we receive only what you choose to send. We do not use advertising trackers and do not share data with third parties for marketing.

## Why
To respond to your enquiry. That is the only purpose.

## How long
Correspondence is kept for as long as needed to handle it, then deleted.

## Analytics
This website does not load any analytics script.

## Your rights
You can ask what we hold about you, ask for it to be corrected, or ask for it to be deleted. Write to the address on the contact page.`;
