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
  coverImage?: string;
  gallery?: string[];
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: string;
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
    repositoryUrl: "https://github.com/avicenna-enterprise/roman2urdu.git",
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
    repositoryUrl: "https://github.com/avicenna-enterprise/qr-studio.git",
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

  {
    slug: "convertly", name: "Convertly", category: "Web application",
    summary: "A web project developed during the Avicenna Enterprise Solutions internship.",
    overview: "Convertly is one of the projects contributed to during the Avicenna Enterprise Solutions internship. Detailed feature and implementation notes can be added from its repository.",
    problem: "Project-specific problem details are pending verification.", approach: ["Contributed as part of the internship project work."],
    features: ["Internship project contribution; detailed scope to be confirmed."], stack: [], repositoryUrl: "https://github.com/avicenna-enterprise/covertly-web.git", status: "Project showcase", accent: "from-cyan-500/20 via-sky-500/5 to-transparent",
  },
  {
    slug: "ai-note-taker", name: "AI Note Taker", category: "AI productivity tool",
    summary: "An AI note-taking project developed during the Avicenna Enterprise Solutions internship.",
    overview: "AI Note Taker is an internship project. Detailed workflows and implementation specifics are pending repository review.",
    problem: "Project-specific problem details are pending verification.", approach: ["Contributed as part of the internship project work."],
    features: ["AI note-taking project; detailed scope to be confirmed."], stack: [], repositoryUrl: "https://github.com/avicenna-enterprise/note_taker_ai_extension.git", status: "Project showcase", accent: "from-indigo-500/20 via-blue-500/5 to-transparent",
  },
  {
    slug: "harvestfresh", name: "HarvestFresh", category: "Web application",
    summary: "A project developed during the Avicenna Enterprise Solutions internship.",
    overview: "HarvestFresh is included in the internship project portfolio. Product scope and technical details are pending confirmation.",
    problem: "Project-specific problem details are pending verification.", approach: ["Contributed as part of the internship project work."],
    features: ["Detailed feature list to be confirmed."], stack: [], status: "Project showcase", accent: "from-lime-500/20 via-green-500/5 to-transparent",
  },
  {
    slug: "ai-grammar-corrector", name: "AI Grammar Corrector", category: "AI writing tool",
    summary: "An AI-assisted writing project focused on grammar correction.",
    overview: "A project exploring AI-assisted grammar improvement. Detailed implementation is pending verification.",
    problem: "Project-specific problem details are pending verification.", approach: ["Explore an AI-assisted text-improvement workflow."],
    features: ["Grammar-correction project; detailed scope to be confirmed."], stack: ["JavaScript", "AI integration"], status: "Project showcase", accent: "from-pink-500/20 via-rose-500/5 to-transparent",
  },
  {
    slug: "task-management-system", name: "Task Management System", category: "Productivity application",
    summary: "A task management project for organizing work and tracking tasks.",
    overview: "A task management application project. Additional workflow details are pending confirmation.",
    problem: "Project-specific problem details are pending verification.", approach: ["Structure task-oriented application workflows."],
    features: ["Task management project; detailed scope to be confirmed."], stack: ["Node.js", "Express.js", "MongoDB", "React"], status: "Project showcase", accent: "from-orange-500/20 via-amber-500/5 to-transparent",
  },
  {
    slug: "video-call-app", name: "Video Call App", category: "Real-time application",
    summary: "A real-time video calling project using an Express backend and Socket.IO.",
    overview: "A video-call application project using an Express backend and Socket.IO for real-time communication workflows.",
    problem: "Real-time communication requires coordinated client and server events.", approach: ["Use an Express backend.", "Integrate Socket.IO for real-time events."],
    features: ["Video-call application workflow", "Real-time Socket.IO integration"], stack: ["Node.js", "Express.js", "Socket.IO", "JavaScript"], status: "Project showcase", accent: "from-blue-500/20 via-cyan-500/5 to-transparent",
  },
  {
    slug: "blog-app", name: "Blog App", category: "Content application",
    summary: "A blog application project for publishing and browsing written content.",
    overview: "A blog application project included in the development portfolio. Further capabilities can be added from its repository.",
    problem: "Project-specific problem details are pending verification.", approach: ["Build a web application around blog content."],
    features: ["Blog application project; detailed scope to be confirmed."], stack: ["Node.js", "Express.js", "MongoDB", "React"], status: "Project showcase", accent: "from-violet-500/20 via-fuchsia-500/5 to-transparent",
  },
  {
    slug: "nodejs-blog", name: "NodeJS Blog", category: "Backend application",
    summary: "A blog project centered on Node.js server-side development.",
    overview: "A Node.js blog project. Detailed feature claims are intentionally limited pending review of the original repository.",
    problem: "Project-specific problem details are pending verification.", approach: ["Develop a blog-oriented application with Node.js."],
    features: ["Node.js blog project; detailed scope to be confirmed."], stack: ["Node.js", "Express.js", "JavaScript"], status: "Project showcase", accent: "from-slate-500/20 via-zinc-500/5 to-transparent",
  },
  {
    slug: "post-scheduler", name: "POST Scheduler", category: "Social media tool",
    summary: "A social media scheduling project from the internship project inventory.",
    overview: "POST Scheduler is associated with the social-media-handler repository. Further workflow details are pending source review.",
    problem: "Detailed product problem statement is pending verification.", approach: ["Project contribution recorded in the internship project inventory."],
    features: ["Social media scheduling project; detailed scope to be confirmed."], stack: [], repositoryUrl: "https://github.com/avicenna-enterprise/social-media-handler.git", status: "Project showcase", accent: "from-fuchsia-500/20 via-pink-500/5 to-transparent",
  },
  {
    slug: "video-downloader", name: "Video Downloader", category: "Media utility",
    summary: "A video downloader web project from the internship project inventory.",
    overview: "Video Downloader is associated with the download-manager-webapp repository. Supported sources and implementation details are pending review.",
    problem: "Detailed product problem statement is pending verification.", approach: ["Project contribution recorded in the internship project inventory."],
    features: ["Video downloader project; detailed scope to be confirmed."], stack: [], repositoryUrl: "https://github.com/avicenna-enterprise/download-manager-webapp.git", status: "Project showcase", accent: "from-sky-500/20 via-cyan-500/5 to-transparent",
  },
  {
    slug: "custom-hauling", name: "Custom Hauling", category: "Business application",
    summary: "A custom hauling business web project from the internship project inventory.",
    overview: "Custom Hauling is associated with the custom_hauling repository. Its exact business workflows are pending source review.",
    problem: "Detailed product problem statement is pending verification.", approach: ["Project contribution recorded in the internship project inventory."],
    features: ["Custom hauling project; detailed scope to be confirmed."], stack: [], repositoryUrl: "https://github.com/avicenna-enterprise/custom_hauling.git", status: "Project showcase", accent: "from-amber-500/20 via-orange-500/5 to-transparent",
  },
  {
    slug: "searchnow", name: "GitHub Profile Finder (SearchNow)", category: "Developer utility",
    summary: "A GitHub profile search project from the internship project inventory.",
    overview: "SearchNow is associated with the github-profile-finder repository. Its detailed feature set can be expanded after source review.",
    problem: "Detailed product problem statement is pending verification.", approach: ["Project contribution recorded in the internship project inventory."],
    features: ["GitHub profile finder project; detailed scope to be confirmed."], stack: [], repositoryUrl: "https://github.com/avicenna-enterprise/github-profile-finder.git", status: "Project showcase", accent: "from-violet-500/20 via-purple-500/5 to-transparent",
  },
  {
    slug: "lumalink", name: "LumaLink", category: "Web application",
    summary: "A project from the portfolio; its detailed case study is being prepared.",
    overview: "LumaLink is included in the project inventory. A verified description, feature list and technology stack are pending.",
    problem: "Project-specific problem details are pending verification.", approach: ["Add project details from the original repository or brief."],
    features: ["Project details to be confirmed."], stack: [], status: "Project showcase", accent: "from-purple-500/20 via-indigo-500/5 to-transparent",
  }
];
