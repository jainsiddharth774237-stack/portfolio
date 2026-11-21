export const personalInfo = {
  name: "Siddharth Jain",
  shortName: "Siddharth",
  title: "Front-End Developer | Junior Web Developer",
  tagline: "Crafting High-Performance, Animated & Modern Web Experiences",
  location: "Kota, Rajasthan, India",
  phone: "+91 8209755480",
  email: "jainsiddharth77423758@gmail.com",
  status: "Available for Junior & Entry-Level Developer Roles",
  about: `BCA student and aspiring Front-End Developer with hands-on learning in HTML5, CSS3, JavaScript, React.js, and Tailwind CSS. Familiar with building interactive interfaces using GSAP and UI component libraries, and with Figma for interface design. Also understand foundational backend concepts, including server setup, API integration, and database connectivity. Seeking an entry-level Front-End Developer or Junior Web Developer opportunity to contribute, learn, and grow in a professional development team.`,
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "mailto:jainsiddharth77423758@gmail.com",
    whatsapp: "https://wa.me/918209755480"
  }
};

export const stats = [
  { label: "Hands-on Projects", value: "6+", highlight: "Web Apps" },
  { label: "Tech Stack", value: "8+", highlight: "Modern Tools" },
  { label: "College Year", value: "2nd Year", highlight: "BCA (Sem III)" },
  { label: "Design to Code", value: "100%", highlight: "Figma to React" }
];

export const skillCategories = [
  {
    category: "Frontend Development",
    icon: "Layout",
    description: "Building responsive, modern, and accessible client-side applications.",
    skills: [
      { name: "React.js", level: "Intermediate", tag: "Core Library", icon: "Atom" },
      { name: "JavaScript (ES6+)", level: "Proficient", tag: "Language", icon: "FileCode" },
      { name: "Tailwind CSS", level: "Proficient", tag: "Utility CSS", icon: "Palette" },
      { name: "HTML5", level: "Advanced", tag: "Markup", icon: "Code2" },
      { name: "CSS3 (Flex/Grid)", level: "Proficient", tag: "Modern Layouts", icon: "Paintbrush" },
      { name: "Vite & Tooling", level: "Proficient", tag: "Build Setup", icon: "Cpu" }
    ]
  },
  {
    category: "Animation & Modern UI",
    icon: "Sparkles",
    description: "Creating engaging micro-interactions and smooth scroll animations.",
    skills: [
      { name: "GSAP (GreenSock)", level: "Interactive", tag: "Motion Engine", icon: "Wand2" },
      { name: "ScrollTrigger Motion", level: "Interactive", tag: "GSAP Plugin", icon: "Wand2" },
      { name: "UI Component Libraries", level: "Familiar", tag: "Design Systems", icon: "Layers" },
      { name: "Responsive UI/UX", level: "Advanced", tag: "Cross-Device", icon: "Smartphone" },
      { name: "Micro-interactions", level: "Interactive", tag: "User Delight", icon: "Zap" },
      { name: "CSS Keyframe Motion", level: "Proficient", tag: "Transitions", icon: "Sparkles" }
    ]
  },
  {
    category: "Design & Prototyping",
    icon: "Figma",
    description: "Translating wireframes and vector mockups into pixel-perfect code.",
    skills: [
      { name: "Figma", level: "Proficient", tag: "UI/UX Design", icon: "Figma" },
      { name: "Wireframing", level: "Intermediate", tag: "Information Architecture", icon: "PenTool" },
      { name: "Design-to-Code", level: "Proficient", tag: "Precision Workflow", icon: "MonitorCheck" }
    ]
  },
  {
    category: "Backend Foundations",
    icon: "Server",
    description: "Understanding fullstack connectivity, data flow, and server setups.",
    skills: [
      { name: "API Integration", level: "Hands-on", tag: "REST & Third-party", icon: "Network" },
      { name: "Server Setup", level: "Foundational", tag: "Node & Express", icon: "Cpu" },
      { name: "Database Connectivity", level: "Foundational", tag: "MongoDB / Data Stores", icon: "Database" }
    ]
  }
];

export const projects = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot Web Application",
    subtitle: "Multilingual Intelligence Powered by Claude API",
    category: "AI & Fullstack",
    featured: true,
    badge: "Featured AI Project",
    techStack: ["Next.js", "Claude API", "Tailwind CSS", "React", "REST API"],
    description: "Built a web-based AI chatbot that allows users to ask questions in different languages. Integrated the Claude API to send user prompts and display AI-generated responses in real-time.",
    bullets: [
      "Built a web-based AI chatbot that allows users to ask questions in different languages.",
      "Integrated the Claude API to send user prompts and display AI-generated responses.",
      "Engineered markdown formatting, copy-to-clipboard code blocks, and conversation history.",
      "Implemented responsive mobile and desktop layout with sleek glowing UI components."
    ],
    pathNote: "Local code path available upon request. Ask Siddharth for direct code access or repository.",
    accentColor: "from-purple-500 to-indigo-600",
    gradientBorder: "rgba(168, 85, 247, 0.4)"
  },
  {
    id: "social-media-app",
    title: "Platform-Independent Social Media App",
    subtitle: "Cross-Platform Social Network (AI Vibe Coding)",
    category: "AI & Fullstack",
    featured: true,
    badge: "In Active Development",
    techStack: ["AI Vibe Coding", "React.js", "Tailwind CSS", "Fullstack", "Modern UI"],
    description: "Currently working on a fully working platform-independent social media application created using AI Vibe Coding methodology. Designed for universal device compatibility with fluid feed animations.",
    bullets: [
      "Architected responsive feed UI with user profiles, post creation, and like/comment interactions.",
      "Leveraged AI Vibe Coding workflow to rapidly prototype, iterate, and integrate complex fullstack features.",
      "Optimized for universal browser and mobile screen responsiveness with glassmorphic cards.",
      "Continuous feature updates in active development."
    ],
    pathNote: "Active development project. Project repository or local directory path available upon request.",
    accentColor: "from-blue-500 to-cyan-500",
    gradientBorder: "rgba(56, 189, 248, 0.4)"
  },
  {
    id: "fullstack-notes-app",
    title: "Fullstack Notes Application",
    subtitle: "Complete CRUD Application with Database Connectivity",
    category: "AI & Fullstack",
    featured: false,
    badge: "Fullstack CRUD",
    techStack: ["React.js", "Node.js", "Express", "Database", "Tailwind CSS"],
    description: "A complete notes management web application allowing users to create, read, update, and delete notes with tag filtering, search functionality, and persistent storage.",
    bullets: [
      "Engineered full CRUD workflows with responsive frontend feedback.",
      "Implemented real-time search and category filtering for note organization.",
      "Integrated backend endpoints with database connectivity for persistent storage.",
      "Designed clean, distraction-free writing UI with modern card layout."
    ],
    pathNote: "Fullstack Notes codebase is available upon request. Ask Siddharth for the exact repository path.",
    accentColor: "from-emerald-500 to-teal-600",
    gradientBorder: "rgba(16, 185, 129, 0.4)"
  },
  {
    id: "happybox-clone",
    title: "Happybox Website Clone",
    subtitle: "High-Fidelity E-Commerce Landing Experience",
    category: "Frontend & Clones",
    featured: false,
    badge: "UI Clone & Motion",
    techStack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "GSAP Animations"],
    description: "Pixel-perfect clone of the Happybox website featuring interactive product showcases, smooth transitions, responsive gift packaging grids, and modern typography.",
    bullets: [
      "Recreated intricate landing page sections with pixel-level precision.",
      "Implemented smooth GSAP scroll effects and interactive product image hovers.",
      "Built fully mobile-first responsive layout tested across multiple viewports.",
      "Extracted and refined color themes, SVG iconography, and responsive design systems."
    ],
    pathNote: "Clone source files and assets are ready to share. Ask Siddharth for the project path.",
    accentColor: "from-amber-500 to-rose-500",
    gradientBorder: "rgba(245, 158, 11, 0.4)"
  },
  {
    id: "otp-system",
    title: "OTP Generation & Verification System",
    subtitle: "Interactive Security Tool Built for Fun & Practice",
    category: "Frontend & Clones",
    featured: false,
    badge: "Fun & Security Tool",
    techStack: ["JavaScript", "React", "Tailwind CSS", "Micro-interactions"],
    description: "An interactive OTP generator and verification simulator featuring timed countdowns, auto-focus PIN inputs, resend mechanisms, and visual success/failure feedback states.",
    bullets: [
      "Built auto-advancing 6-digit input boxes with keyboard navigation and paste support.",
      "Configured 60-second expiration countdown timer with dynamic resend throttling.",
      "Simulated secure random code generation and instant validation verification.",
      "Crafted playful micro-animations for success validation states."
    ],
    pathNote: "Interactive OTP tool code is available upon request.",
    accentColor: "from-indigo-500 to-purple-600",
    gradientBorder: "rgba(99, 102, 241, 0.4)"
  },
  {
    id: "mini-projects",
    title: "Curated Mini Projects Suite",
    subtitle: "Interactive Web Utilities & Experimental Demos",
    category: "Frontend & Clones",
    featured: false,
    badge: "Collection",
    techStack: ["HTML5", "CSS3", "JavaScript", "React", "GSAP"],
    description: "A diverse collection of mini web applications and UI experiments exploring DOM manipulation, browser APIs, state management, and modern CSS layouts.",
    bullets: [
      "Collection includes interactive calculators, weather cards, to-do boards, and animated widgets.",
      "Demonstrates rapid problem-solving and foundational JavaScript algorithms.",
      "All projects structured with modular, clean, and well-commented code.",
      "Continually expanding as part of daily learning and hands-on coding practice."
    ],
    pathNote: "Collection directories and code paths available upon request.",
    accentColor: "from-pink-500 to-violet-600",
    gradientBorder: "rgba(236, 72, 153, 0.4)"
  }
];

export const educationHistory = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "MIT, Kota",
    affiliation: "Affiliated with Rajasthan Technical University (RTU)",
    duration: "Currently pursuing (2nd Year, Semester III)",
    status: "Active / In Progress",
    description: "Focusing on Computer Science fundamentals, Software Development, Data Structures, Database Management, and Web Technologies.",
    highlight: "2nd Year • Semester III"
  },
  {
    degree: "Senior Secondary (Class XII) - Science (PCM)",
    institution: "Senior Secondary Board",
    duration: "Completed in 2025",
    status: "Completed • 70% Score",
    description: "Physics, Chemistry, and Mathematics curriculum building strong analytical, logical reasoning, and problem-solving foundations.",
    highlight: "70% Score (PCM)"
  }
];

export const trainingHistory = [
  {
    title: "Web Development Course",
    provider: "Digital MyClass",
    location: "Kota, Rajasthan",
    status: "Course Completed (Certificate is Pending)",
    period: "Professional Training",
    description: "Intensive hands-on training program covering modern web development workflows: HTML5, CSS3, JavaScript, React.js, Tailwind CSS, API integrations, and practical project development.",
    skillsCovered: ["HTML5 / CSS3", "JavaScript ES6+", "React.js", "Tailwind CSS", "API Integration", "Figma Design Integration"]
  },
  {
    title: "AI Vibe Coding & Fullstack Prototyping",
    provider: "Hands-on Applied Development",
    location: "Kota, Rajasthan",
    status: "Active Practical Specialization",
    period: "Modern Engineering Workflows",
    description: "Advanced practice in AI-assisted developer workflows (AI Vibe Coding), exploring Next.js, Claude API integrations, real-time application states, and platform-independent social feeds.",
    skillsCovered: ["AI Vibe Coding", "Claude API Integration", "Next.js & React", "Fullstack Architecture", "Micro-interactions"]
  }
];
