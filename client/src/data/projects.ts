export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  overview: string;
  problem: string;
  approach: string[];
  features: string[];
  stack: string[];
  status: string;
  accent: string;
  liveUrl?: string;
  repositoryUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "couplenest",
    name: "CoupleNest",
    category: "Full-stack application",
    summary: "A shared digital space for couples to preserve memories and stay connected.",
    overview:
      "CoupleNest is a relationship-focused web application concept built around shared memories, moments and communication. Its product direction combines personal content with useful everyday features.",
    problem:
      "Couples often spread photos, important dates and conversations across several disconnected apps. CoupleNest explores bringing those experiences into one focused space.",
    approach: [
      "Organize the experience around shared memories, moments and important dates.",
      "Use a typed React application and a dedicated Node.js API.",
      "Plan real-time communication and offline-friendly experiences as part of the product architecture.",
    ],
    features: [
      "Shared memories and moments",
      "Partner connection flow",
      "Messaging and presence functionality",
      "Important date and reminder concepts",
      "Progressive web app and offline-sync work",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    status: "In development",
    accent: "from-violet-500/25 via-purple-500/5 to-transparent",
  },
  {
    slug: "calculyt",
    name: "Calculyt",
    category: "Calculator platform",
    summary: "A modern calculator platform designed to make financial results easier to understand.",
    overview:
      "Calculyt is a Next.js calculator platform focused on a broad collection of practical calculators. The interface direction emphasizes clear inputs, structured results and visual explanations.",
    problem:
      "Calculator tools can become difficult to use when results are presented without context or a clear visual breakdown.",
    approach: [
      "Build the platform with Next.js and TypeScript.",
      "Organize calculators into discoverable categories.",
      "Use visual result summaries and charts where they genuinely improve understanding.",
    ],
    features: [
      "Category-based calculator discovery",
      "Structured input and result layouts",
      "Visual result presentation",
      "Responsive calculator experience",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "In development",
    accent: "from-sky-500/25 via-indigo-500/5 to-transparent",
  },
  {
    slug: "roman2urdu",
    name: "Roman2Urdu",
    category: "Language utility",
    summary: "A practical language tool for converting and looking up everyday Roman Urdu words.",
    overview:
      "Roman2Urdu is a language utility project focused on making everyday Roman Urdu words easier to search and work with.",
    problem:
      "People often write Urdu using the Latin alphabet, but finding consistent Urdu-script equivalents can be inconvenient.",
    approach: [
      "Keep the interface centered around a quick search workflow.",
      "Make matching results easy to scan.",
      "Provide a clear not-found state when a search has no matching entry.",
    ],
    features: [
      "Word search and matching results",
      "Vocabulary lookup",
      "Clear no-match feedback",
      "Responsive full-page layout",
    ],
    stack: ["React", "JavaScript", "CSS"],
    status: "Project showcase",
    accent: "from-fuchsia-500/25 via-purple-500/5 to-transparent",
  },
  {
    slug: "accessories-loop",
    name: "Accessories Loop",
    category: "E-commerce",
    summary: "An online store concept for mobile accessories and everyday tech essentials.",
    overview:
      "Accessories Loop is an e-commerce project centered on mobile accessories such as earbuds, handfree devices, stands and related products.",
    problem:
      "A focused accessories store needs a straightforward way to browse products and manage catalog information.",
    approach: [
      "Separate product and category management from the customer shopping experience.",
      "Structure backend routes around catalog and cart operations.",
      "Use cloud media storage for product imagery where configured.",
    ],
    features: [
      "Product and category management",
      "Product browsing",
      "Cart-related API work",
      "Admin-oriented catalog workflows",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "React"],
    status: "Project showcase",
    accent: "from-emerald-500/20 via-teal-500/5 to-transparent",
  },
  {
    slug: "qr-studio",
    name: "QR Studio",
    category: "SaaS concept",
    summary: "A QR-code platform concept with user, package and administration workflows.",
    overview:
      "QR Studio is a SaaS-oriented QR code generator concept. Its planned product scope includes user-facing QR workflows alongside package, offer and analytics management.",
    problem:
      "A useful QR platform needs more than code generation: it also needs a clear account experience and manageable product operations.",
    approach: [
      "Separate user-facing features from administrative workflows.",
      "Plan package and offer management as first-class product capabilities.",
      "Design analytics as a supporting layer for understanding usage.",
    ],
    features: [
      "QR code generation project",
      "User and admin workflow planning",
      "Package and offer concepts",
      "Analytics feature planning",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    status: "In development",
    accent: "from-amber-500/20 via-orange-500/5 to-transparent",
  },
  {
    slug: "plantscan",
    name: "PlantScan",
    category: "AI-assisted application",
    summary: "An application concept exploring AI-assisted plant disease identification.",
    overview:
      "PlantScan explores how an image-based workflow can help users investigate possible plant health issues.",
    problem:
      "Identifying plant issues can be difficult without accessible guidance and a simple way to inspect symptoms.",
    approach: [
      "Build an approachable image-submission experience.",
      "Connect the user workflow to an AI-assisted analysis capability.",
      "Present results in a way that is understandable to non-technical users.",
    ],
    features: [
      "Plant image analysis concept",
      "AI-assisted disease identification workflow",
      "Result-focused user experience",
    ],
    stack: ["React", "Node.js", "AI integration"],
    status: "Project showcase",
    accent: "from-lime-500/20 via-green-500/5 to-transparent",
  },
];
