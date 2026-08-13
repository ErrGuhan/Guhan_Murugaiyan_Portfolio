export const PROFILE = {
  name: "Guhan Murugaiyan",
  role: "AI Java Developer",
  roles: ["AI Java Developer", "AI Agent Architect", "Multi-Agent Systems"],
  location: "Puducherry / India",
  email: "mguhan6383@gmail.com",
  linkedin: "https://www.linkedin.com/in/guhan-murugaiyan",
  linkedinLabel: "www.linkedin.com/in/guhan-murugaiyan",
  github: "https://github.com/",
  intro:
    "Computer Science and Engineering student building intelligent software with Java, Agentic AI, LLMs and multi-agent systems.",
};

export const ABOUT_PARAGRAPHS = [
  "I am a driven Computer Science and Engineering student at Sri Venkateshwaraa College of Engineering and Technology, deeply passionate about Artificial Intelligence, Data Science, and software development.",
  "My technical focus lies in building intelligent, autonomous solutions, specifically utilizing Agentic AI and Java-based application development.",
  "I actively apply my academic learning to real-world challenges, having developed systems like multi-agent AI for bioinformatics and automated resume-parsing applications.",
  "Beyond academics, I am a dedicated representative in the National Service Scheme (NSS), engaging in national integration camps and community service.",
  "I thrive in dynamic environments that require analytical problem-solving, technical innovation, and strong teamwork, and I am currently seeking internship opportunities in AI and Data Science.",
];

export const HERO_STATS = [
  { top: "B.Tech", mid: "CSE", sub: "2024–2028" },
  { top: "AI", mid: "Focused", sub: "Agentic systems" },
  { top: "Java", mid: "Development", sub: "Applications" },
  { top: "Multi-Agent", mid: "Systems", sub: "Architecture" },
];

export const SKILLS = [
  { name: "Java Development", category: "Language / Applications" },
  { name: "AI Architecture", category: "Systems design" },
  { name: "AI Agent Architecture", category: "Agent design" },
  { name: "Agentic AI", category: "Autonomy" },
  { name: "Multi-Agent Systems", category: "Coordination" },
  { name: "Artificial Intelligence", category: "Core" },
  { name: "Data Science", category: "Analysis" },
  { name: "Software Development", category: "Engineering" },
];

export const EXPLORING = [
  "LLM Tooling",
  "Vector Memory",
  "Retrieval Augmented Generation",
  "Cloud Deployment",
  "Bioinformatics Pipelines",
];

export type Project = {
  index: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Multi-Agent AI for Bioinformatics",
    category: "Agentic AI / Research",
    description:
      "An intelligent multi-agent AI system exploring bioinformatics workflows and autonomous problem solving.",
    overview:
      "A multi-agent AI system built to explore how autonomous agents can coordinate across bioinformatics workflows.",
    problem:
      "Bioinformatics workflows involve many sequential, specialised steps that are tedious to orchestrate manually.",
    solution:
      "Specialised agents handle distinct parts of the workflow and cooperate towards a shared objective, coordinating their outputs autonomously.",
    features: [
      "Multiple cooperating agents",
      "Autonomous task delegation",
      "Bioinformatics workflow exploration",
    ],
    tech: ["Agentic AI", "Multi-Agent Systems", "Artificial Intelligence"],
  },
  {
    index: "02",
    title: "Automated Resume Parsing Application",
    category: "Java / Automation",
    description:
      "An application focused on automating resume parsing and extracting useful candidate information.",
    overview:
      "An application that automates the reading of resumes and extracts structured candidate information.",
    problem:
      "Reviewing resumes manually is slow and inconsistent when the volume of documents grows.",
    solution:
      "Automated parsing extracts the useful fields from each resume and presents them in a structured, comparable form.",
    features: ["Automated document parsing", "Structured information extraction", "Candidate data output"],
    tech: ["Java", "Software Development", "Data Science"],
  },
];

export const EDUCATION = [
  {
    index: "01",
    school: "Sri Venkateshwaraa College of Engineering and Technology",
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    period: "November 2024 – November 2028",
  },
  {
    index: "02",
    school: "Kuyilappalayam Higher Secondary School",
    degree: "Higher Studies",
    field: "BioMaths",
    period: "June 2022 – May 2024",
  },
  {
    index: "03",
    school: "Kuyilappalayam Higher Secondary School",
    degree: "Primary Education",
    field: "",
    period: "July 2018 – April 2022",
  },
];

export const CERTIFICATIONS = [
  "Basic Data Security",
  "Learner to Builder: Become an AI Architect",
  "Communication Skill",
  "The Rise of MultiAgent System",
  "Digital Productivity Certificate",
];

export const FOCUS = [
  "AI Agent Architecture",
  "Java Development",
  "Multi-Agent Systems",
  "Data Science",
  "AI Internship Search",
];

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];
