// EDIT EVERYTHING HERE. All personal content lives in this file.
export const site = {
  name: "Hirusha Bhashitha",
  initials: "HB",
  role: "Software Engineering Undergraduate",
  tagline: "I build full-stack web and mobile apps, from clean React interfaces to solid backend APIs.",
  roles: ["Software Engineering Undergraduate", "Full-Stack Developer", "Problem Solver"],
  github: "hirushabhashitha",
  email: "2003hirusha@gmail.com",
  linkedin: "https://www.linkedin.com/in/hirusha-bhashitha/",
  location: "Sri Lanka",
  cv: "/cv.pdf",
  story: [
    "I’m a Software Engineering student at NIBM, currently following the BSc (Hons) Computing pathway. I work across the full stack with React.js, Next.js, ASP.NET Core, Spring Boot and Node.js, and I’m comfortable with MySQL, PostgreSQL, MongoDB and Firebase.",
    "I enjoy writing clean, maintainable code in Agile teams and turning real-world problems into working software. I’m currently looking for an Intern Software Engineer role.",
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const education = [
  {
    school: "National Institute of Business Management (NIBM)",
    degree: "BSc (Hons) Computing – Software Engineering Pathway",
    period: "2025 Nov – Present",
    gpa: "",
    modules: [] as string[],
    achievements: [] as string[],
  },
  {
    school: "National Institute of Business Management (NIBM)",
    degree: "Higher National Diploma in Software Engineering",
    period: "2024 Dec – 2025 Dec",
    gpa: "Current GPA 3.15",
    modules: [] as string[],
    achievements: [] as string[],
  },
  {
    school: "National Institute of Business Management (NIBM)",
    degree: "Diploma in Software Engineering",
    period: "2023 Dec – 2024 Dec",
    gpa: "GPA 3.25",
    modules: [] as string[],
    achievements: [] as string[],
  },
  {
    school: "Mahinda Rajapaksha College, Matara",
    degree: "G.C.E. Advanced Level",
    period: "2021",
    gpa: "",
    modules: [] as string[],
    achievements: [] as string[],
  },
];

export const stats = [
  { label: "Projects built", value: 6 },
  { label: "Technologies", value: 25 },
  { label: "Years coding", value: 3 },
];

// Levels (0-100) are estimates. Adjust them to match how you honestly rate yourself.
export const skillGroups: { title: string; items: [string, number][] }[] = [
  { title: "Frontend", items: [["React.js", 85], ["Next.js", 80], ["JavaScript", 85], ["HTML & CSS", 90]] },
  { title: "Backend", items: [["ASP.NET / C#", 80], ["Spring Boot / Java", 75], ["Node.js / Express", 75], ["PHP", 65]] },
  { title: "Databases", items: [["MySQL", 85], ["MongoDB", 75], ["PostgreSQL", 70], ["Firebase", 70]] },
  { title: "Mobile & Tools", items: [["Flutter / Dart", 65], ["Kotlin", 65], ["Git & GitHub", 85], ["VS Code / Visual Studio", 90]] },
];

// Repo names shown first (must match your GitHub repo names exactly)
export const featured: string[] = ["Medi-care", "Vehicle-Rental-Service", "Recipe-share", "SmartLicense"];

// Used when the GitHub API fails or you have no public repos yet
export const fallbackProjects = [
  { name: "Medi-care", description: "Full-stack hospital management system for patient records, appointments, consultations, labs, pharmacy, admissions, billing, and staff workflows.", language: "TypeScript" as string | null, stars: 0, topics: ["Next.js", "TypeScript", "Prisma", "SQLite"], url: `https://github.com/${site.github}/Medi-care`, demo: "" },
  { name: "Vehicle-Rental-Service", description: "Vehicle rental platform for discovering vehicles, managing bookings, operating fleets, and issuing printable receipts.", language: "TypeScript" as string | null, stars: 0, topics: ["Next.js", "Spring Boot", "PostgreSQL", "JWT"], url: `https://github.com/${site.github}/Vehicle-Rental-Service`, demo: "" },
  { name: "Recipe-share", description: "Recipe-sharing app with discovery search, personal collections, adjustable servings, and guided cooking with timers.", language: "JavaScript" as string | null, stars: 0, topics: ["React", "Express", "MongoDB", "Vite"], url: `https://github.com/${site.github}/Recipe-share`, demo: "" },
  { name: "SmartLicense", description: "Driving licence management platform with an applicant web app, ASP.NET Core API, and Windows administration client.", language: "C#" as string | null, stars: 1, topics: ["React", "ASP.NET Core", "MySQL", "WinForms"], url: `https://github.com/${site.github}/SmartLicense`, demo: "" },
];
