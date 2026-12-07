import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma.js";

// Canonical public skills shown on the DevStak website. Add/edit these in Admin later.
const techs = [
  ["React", "react", "Frontend", "React"],
  ["TypeScript", "typescript", "Frontend", "TypeScript"],
  ["JavaScript", "javascript", "Frontend", "Javascript"],
  ["Next.js", "nextjs", "Frontend", "Nextdotjs"],
  ["Vite", "vite", "Frontend", "Vite"],
  ["HTML5", "html5", "Frontend", "Html5"],
  ["CSS3", "css3", "Frontend", "Css"],
  ["Tailwind CSS", "tailwind-css", "Frontend", "Tailwindcss"],
  ["Material UI", "material-ui", "Frontend", "Mui"],
  ["Framer Motion", "framer-motion", "Frontend", "Framer"],
  ["EJS", "ejs", "Frontend", "Ejs"],
  ["Node.js", "nodejs", "Backend", "Nodedotjs"],
  ["Express.js", "expressjs", "Backend", "Express"],
  ["REST APIs", "rest-apis", "Backend", "Postman"],
  ["Socket.IO", "socketio", "Backend", "Socketdotio"],
  ["JWT Authentication", "jwt-authentication", "Backend", "Jsonwebtokens"],
  ["MongoDB", "mongodb", "Data", "Mongodb"],
  ["Mongoose", "mongoose", "Data", "Mongoose"],
  ["PostgreSQL", "postgresql", "Data", "Postgresql"],
  ["Prisma", "prisma", "Data", "Prisma"],
  ["SQL", "sql", "Data", "Mysql"],
  ["IndexedDB", "indexeddb", "Data", "Indexeddb"],
  ["Cloudinary", "cloudinary", "Infrastructure", "Cloudinary"],
  ["Vercel", "vercel", "Infrastructure", "Vercel"],
  ["Railway", "railway", "Infrastructure", "Railway"],
  ["Render", "render", "Infrastructure", "Render"],
  ["Fly.io", "fly-io", "Infrastructure", "Fly"],
  ["Koyeb", "koyeb", "Infrastructure", "Koyeb"],
  ["Cyclic", "cyclic", "Infrastructure", "Cyclic"],
  ["Glitch", "glitch", "Infrastructure", "Glitch"],
  ["Git", "git", "Tools", "Git"],
  ["GitHub", "github", "Tools", "Github"],
  ["PWA", "pwa", "Tools", "Pwa"],
  ["OpenAI API", "openai-api", "AI & Integrations", "Openai"],
  ["Google Gemini API", "google-gemini-api", "AI & Integrations", "Google"],
  ["Axios", "axios", "Tools", "Axios"],
  ["React Icons", "react-icons", "Tools", "React"],
  ["PDFKit", "pdfkit", "Tools", "Pdfkit"],
  ["Multer", "multer", "Backend", "Multer"],
  ["bcrypt", "bcrypt", "Backend", "Bcrypt"],
] as const;

const services = [
  [
    "Custom Web Apps",
    "custom-web-apps",
    "Business-ready web applications built around workflows, users and goals.",
    "Layers3",
  ],
  [
    "SaaS Development",
    "saas-development",
    "From focused MVPs to scalable products and dashboards.",
    "Zap",
  ],
  [
    "Backend & APIs",
    "backend-apis",
    "Reliable Node.js APIs, authentication, integrations and real-time systems.",
    "Server",
  ],
  [
    "Data & Architecture",
    "data-architecture",
    "MongoDB and PostgreSQL architecture designed for maintainability and growth.",
    "Database",
  ],
] as const;

const projects = [
  {
    title: "Calculyt",
    slug: "calculyt",
    type: "Web Platform / Calculator Suite",
    shortDescription:
      "A multi-category calculator platform with interactive results, calculation logic and data visualizations.",
    description:
      "Calculyt is a calculator platform built with a focus on accurate calculation workflows, clear result presentation and reusable calculator logic. The project includes a broad calculator engine and chart-based result views.",
    problem:
      "People need focused calculators that explain results clearly instead of presenting a number without context.",
    solution:
      "A reusable calculator platform with dedicated calculation flows, validation, structured results and visual charts.",
    highlights: [
      "Reusable calculator engine",
      "Multiple calculator categories",
      "Interactive result charts",
      "Validated calculation inputs",
      "Responsive user interface",
    ],
    featured: true,
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vercel",
    ],
  },
  {
    title: "Roman2Urdu",
    slug: "roman2urdu",
    type: "Language Utility / Web App",
    shortDescription:
      "An Urdu and Roman Urdu conversion utility with word meanings and searchable language resources.",
    description:
      "Roman2Urdu provides Urdu-to-Roman conversion tools and supporting language resources, including searchable English word meanings with Urdu translations and name collections.",
    problem:
      "Users need a simple way to convert Urdu text into Roman Urdu and find useful Urdu meanings quickly.",
    solution:
      "A focused language utility with conversion tools, searchable dictionary content and organized word and name resources.",
    highlights: [
      "Urdu to Roman Urdu conversion",
      "Searchable word meanings",
      "Urdu typography support",
      "Name and vocabulary collections",
    ],
    featured: false,
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vercel",
    ],
  },
  {
    title: "CoupleNest",
    slug: "couplenest",
    type: "SaaS / Web App",
    shortDescription:
      "A relationship platform with shared memories, real-time messaging, moments and notifications.",
    description:
      "A full-stack partner-focused application for private communication, shared memories, birthdays, moments and real-time presence.",
    problem:
      "Partners want a private shared space for conversations, memories and important dates.",
    solution:
      "A responsive web application with partner connection, messaging, shared content, notifications and offline-friendly capabilities.",
    highlights: [
      "Real-time messaging and presence",
      "Shared memories and moments",
      "Partner connection flow",
      "Birthday reminders and notifications",
      "PWA and offline sync",
    ],
    featured: false,
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
    ],
  },
  {
    title: "QR Studio",
    slug: "qr-studio",
    type: "SaaS Platform",
    shortDescription:
      "A QR generation and management experience designed for businesses.",
    description:
      "A business-oriented QR platform designed around QR creation, management and an extensible foundation for analytics.",
    problem:
      "Businesses need a central place to create and manage QR assets for their products and campaigns.",
    solution:
      "A web-based QR management experience with a product dashboard and structured backend workflows.",
    highlights: [
      "QR creation and management",
      "Business dashboard experience",
      "Reusable product workflows",
      "Analytics-ready foundation",
    ],
    featured: false,
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Cloudinary",
    ],
  },
  {
    title: "Accessories Loop",
    slug: "accessories-loop",
    type: "E-commerce",
    shortDescription:
      "An e-commerce experience for mobile accessories with product catalog and admin workflows.",
    description:
      "An online store concept for mobile accessories with product management, catalog, cart and administration workflows.",
    problem:
      "A small commerce operation needs a manageable online catalog and reliable product workflows.",
    solution:
      "A full-stack commerce experience with product, category, upload and cart-related backend functionality.",
    highlights: [
      "Product catalog",
      "Category management",
      "Cart workflows",
      "Admin product management",
      "Image upload integration",
    ],
    featured: false,
    tech: [
      "Node.js",
      "Express.js",
      "EJS",
      "MongoDB",
      "Mongoose",
      "Cloudinary",
      "Multer",
    ],
  },
  {
    title: "Convertly",
    slug: "convertly",
    type: "Web Application",
    shortDescription:
      "A conversion-focused web application developed during the Avicenna Enterprise internship.",
    description:
      "Convertly is a web project from the user's internship project portfolio. Its detailed feature list and public deployment details have not yet been supplied.",
    problem: "Project-specific problem details have not yet been documented.",
    solution:
      "A web application delivered as part of the user's hands-on software development work.",
    highlights: [
      "Web application development",
      "Frontend and backend collaboration",
    ],
    featured: false,
    tech: ["React", "JavaScript", "Node.js", "Express.js"],
  },
  {
    title: "AI Note Taker",
    slug: "ai-note-taker",
    type: "AI Tool / Browser Extension",
    shortDescription: "An AI-assisted note-taking browser extension project.",
    description:
      "An AI note-taking extension project focused on capturing and organizing notes with AI-assisted workflows. Detailed feature and provider configuration can be expanded from the project repository.",
    problem:
      "Capturing and organizing useful notes during digital work can interrupt a user's workflow.",
    solution:
      "A browser-extension experience exploring AI-assisted note capture and organization.",
    highlights: [
      "Browser extension experience",
      "AI-assisted note workflow",
      "Note organization",
    ],
    featured: false,
    tech: ["JavaScript", "React", "OpenAI API"],
  },
  {
    title: "HarvestFresh",
    slug: "harvestfresh",
    type: "Web Application",
    shortDescription:
      "A fresh-produce related software project from the user's project portfolio.",
    description:
      "HarvestFresh is one of the user's portfolio projects. Detailed product scope and implementation notes have not yet been provided.",
    problem: "Project-specific problem details have not yet been documented.",
    solution:
      "A web application project included in the user's development portfolio.",
    highlights: ["Web application development"],
    featured: false,
    tech: ["React", "JavaScript", "Node.js"],
  },
  {
    title: "PlantScan",
    slug: "plantscan",
    type: "AI / Utility Application",
    shortDescription:
      "A plant-focused scanning project exploring image-based identification workflows.",
    description:
      "PlantScan is a project in the user's portfolio. The precise identification model, data sources and implementation details have not yet been supplied.",
    problem:
      "Plant-related information can be difficult to identify quickly from a visual reference.",
    solution:
      "A scanning-oriented application concept for a plant information workflow.",
    highlights: ["Scan-oriented user flow", "Plant-focused utility"],
    featured: false,
    tech: ["React", "JavaScript", "Node.js"],
  },
  {
    title: "AI Grammar Corrector",
    slug: "ai-grammar-corrector",
    type: "AI Writing Tool",
    shortDescription:
      "An AI-powered writing utility for grammar correction and clearer text.",
    description:
      "A writing utility project using AI integration to help users improve grammar and clarity in text.",
    problem:
      "Users need quick feedback to identify grammar issues and improve written text.",
    solution: "A focused text input and AI-assisted correction workflow.",
    highlights: [
      "Text correction workflow",
      "AI integration",
      "Writing utility interface",
    ],
    featured: false,
    tech: ["React", "JavaScript", "Node.js", "OpenAI API"],
  },
  {
    title: "Task Management System",
    slug: "task-management-system",
    type: "Productivity Web App",
    shortDescription:
      "A task management application for organizing work and tracking progress.",
    description:
      "A task management project focused on organizing tasks and presenting work in a structured interface.",
    problem:
      "Tasks and progress become harder to track when work is spread across disconnected notes.",
    solution:
      "A web application for organizing tasks and tracking their state.",
    highlights: ["Task organization", "Progress tracking", "CRUD workflows"],
    featured: false,
    tech: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Video Call App",
    slug: "video-call-app",
    type: "Real-time Communication",
    shortDescription:
      "A real-time video communication application using a Node.js backend and Socket.IO signaling.",
    description:
      "A video calling project with an Express backend and Socket.IO-based real-time communication signaling.",
    problem:
      "Real-time communication requires coordinated connection and event handling between participants.",
    solution:
      "A Node.js and Socket.IO backend supporting real-time communication events.",
    highlights: [
      "Real-time event signaling",
      "Express backend",
      "Socket.IO integration",
    ],
    featured: false,
    tech: ["Node.js", "Express.js", "Socket.IO", "JavaScript"],
  },
  {
    title: "Blog App",
    slug: "blog-app",
    type: "Content Web App",
    shortDescription:
      "A blog application for publishing and browsing written content.",
    description:
      "A blog application project focused on content presentation and publishing workflows.",
    problem: "Writers need a structured way to publish and organize articles.",
    solution: "A web application with blog content and browsing workflows.",
    highlights: ["Article publishing", "Content browsing"],
    featured: false,
    tech: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "NodeJS Blog",
    slug: "nodejs-blog",
    type: "Backend Web Application",
    shortDescription:
      "A Node.js blog project focused on server-side content workflows.",
    description:
      "A blog project built around Node.js backend development and content management fundamentals.",
    problem:
      "A content site needs dependable server-side routing and data handling.",
    solution: "A Node.js application for blog content workflows.",
    highlights: [
      "Node.js backend",
      "Content routes",
      "Database-backed content",
    ],
    featured: false,
    tech: ["Node.js", "Express.js", "EJS", "MongoDB", "Mongoose"],
  },
  {
    title: "LumaLink",
    slug: "lumalink",
    type: "Productivity / Collaboration",
    shortDescription: "A collaboration-oriented product concept.",
    description:
      "A productivity and collaboration concept from the user's project portfolio. Further feature details have not yet been documented.",
    problem: "Project-specific problem details have not yet been documented.",
    solution:
      "A collaboration-oriented product concept included in the portfolio.",
    highlights: ["Collaboration concept"],
    featured: false,
    tech: ["React", "Node.js", "Express.js"],
  },
] as const;

async function main() {
  const passwordHash = await bcrypt.hash("aftab.dev", 12);
  await prisma.adminUser.upsert({
    where: { email: "admin@devstak.dev" },
    update: {},
    create: {
      name: "Aftab Mumtaz",
      email: "admin@devstak.dev",
      passwordHash,
      role: "OWNER",
    },
  });
  const techIds = new Map<string, string>();
  for (let i = 0; i < techs.length; i++) {
    const [name, slug, category, iconKey] = techs[i];
    const tech = await prisma.technology.upsert({
      where: { slug },
      update: { name, category, iconKey, sortOrder: i, featured: true },
      create: { name, slug, category, iconKey, sortOrder: i, featured: true },
    });
    techIds.set(name, tech.id);
  }
  for (let i = 0; i < services.length; i++) {
    const [title, slug, description, iconKey] = services[i];
    await prisma.service.upsert({
      where: { slug },
      update: { sortOrder: i },
      create: { title, slug, description, iconKey, sortOrder: i },
    });
  }
  for (const p of projects) {
    const { tech, ...projectData } = p;
    const project = await prisma.project.upsert({
      where: { slug: projectData.slug },
      update: { ...projectData, status: "PUBLISHED" },
      create: { ...projectData, status: "PUBLISHED" },
    });
    await prisma.projectTechnology.deleteMany({
      where: { projectId: project.id },
    });
    const links = tech
      .map((name) => techIds.get(name))
      .filter((id): id is string => Boolean(id));
    if (links.length)
      await prisma.projectTechnology.createMany({
        data: links.map((technologyId) => ({
          projectId: project.id,
          technologyId,
        })),
        skipDuplicates: true,
      });
  }
  await prisma.siteSetting.upsert({
    where: { key: "brand.name" },
    update: { value: "DevStak" },
    create: { key: "brand.name", value: "DevStak" },
  });
  await prisma.siteSetting.upsert({
    where: { key: "brand.email" },
    update: { value: "hello@devstak.com" },
    create: { key: "brand.email", value: "hello@devstak.com" },
  });
  console.log(
    `DevStak seed complete: ${projects.length} published projects, ${techs.length} skills.`,
  );
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
