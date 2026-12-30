export type Service = {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  priceNote?: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  link: string;
  image?: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  tags: string[];
  published: boolean;
};

export type SiteContent = {
  services: Service[];
  projects: Project[];
  posts: BlogPost[];
  site: SiteSettings;
};


export type LinkItem = { label: string; href: string };
export type Heading = { eyebrow: string; title: string; highlight: string; intro: string };
export type TimelineItem = { period: string; title: string; org: string; description: string };

export type SiteSettings = {
  seo: { title: string; description: string; ogTitle: string; ogDescription: string; ogImage: string; jobTitle: string };
  header: { logoBadge: string; logoText: string; nav: LinkItem[]; whatsappLabel: string };
  footer: {
    logoBadge: string; logoText: string; description: string;
    quickLinksHeading: string; quickLinks: LinkItem[]; contactHeading: string; copyright: string;
  };
  contact: {
    whatsappDisplay: string; whatsappUrl: string; whatsappMessage: string;
    email: string; linkedinLabel: string; linkedinUrl: string;
    githubLabel: string; githubUrl: string; location: string;
  };
  hero: {
    eyebrow: string; greeting: string; name: string; roles: string[]; lead: string;
    primaryButton: string; secondaryButton: string; secondaryHref: string;
    proof: string[]; photo: string; photoAlt: string; badgeA: string; badgeB: string;
    features: { icon: string; title: string; text: string }[];
  };
  recentWork: Heading & { stats: { value: string; label: string }[]; viewMoreLabel: string };
  about: {
    eyebrow: string; title: string; highlight: string; lead: string; copy: string;
    photo: string; photoAlt: string; badgeTitle: string; badgeText: string;
    miniStack: { label: string; color: string }[];
    checks: string[]; primaryButton: string; secondaryButton: string; secondaryHref: string;
    personalInfoHeading: string; personalInfo: { label: string; value: string }[];
    skillsHeading: string; skills: { name: string; percent: number; color: string }[];
    educationHeading: string; education: TimelineItem[];
    experienceHeading: string; experience: TimelineItem[];
  };
  stack: Heading & { items: { name: string; note: string; color: string; icon: string; label: string }[] };
  servicesSection: Heading & { viewMoreLabel: string; pageTitle: string; pageDescription: string };
  pricing: Heading & {
    plans: { tag: string; title: string; features: string[]; buttonLabel: string; featured: boolean; popularBadge: string }[];
    note: string;
  };
  blogSection: Heading & { viewMoreLabel: string; pageTitle: string };
  portfolioSection: Heading & { pageTitle: string; pageDescription: string };
  banner: { eyebrow: string; titleBefore: string; titleEmphasis: string; titleAfter: string; buttonLabel: string };
  contactSection: {
    eyebrow: string; title: string; text: string; buttonLabel: string;
    cards: { icon: string; title: string; text: string; linkLabel: string; href: string }[];
    mocklabTitle: string; mocklabText: string; mocklabButton: string; mocklabUrl: string;
  };
  mocklab: {
    pageTitle: string; eyebrow: string; title: string; highlight: string; intro: string;
    tracks: { name: string; description: string }[];
    bannerTitle: string; visitLabel: string; visitUrl: string; bookLabel: string; bookMessage: string;
  };
  learning: {
    pageTitle: string; pageDescription: string;
    sidebarEyebrow: string; sidebarTitle: string; sidebarIntro: string;
    topics: { name: string; badge: string; active: boolean }[];
    eyebrow: string; title: string; highlight: string; lead: string;
    archTitle: string; archIntro: string; flow: string[];
    archCards: { title: string; body: string }[]; ruleText: string;
  };
};

export const defaultSite: SiteSettings = {
  seo: {
    title: "Haseeb Zahid — Website Builder & Software Developer",
    description: "I build complete e-commerce stores with admin panels and business web apps in ASP.NET Core, Angular, React and Next.js. Preview first, direct with me, no agency.",
    ogTitle: "Haseeb Zahid — Website Builder & Software Developer",
    ogDescription: "Complete stores and business web apps. Preview first, direct with me.",
    ogImage: "/og-image.jpg",
    jobTitle: "Website Builder & Software Developer",
  },
  header: {
    logoBadge: "H", logoText: "aseeb Zahid",
    nav: [
      { label: "Home", href: "/#home" }, { label: "About", href: "/#about" },
      { label: "Services", href: "/services" }, { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" }, { label: "Learning", href: "/learning" },
      { label: "MockLab", href: "/mock-lab" }, { label: "Contact", href: "/#contact" },
    ],
    whatsappLabel: "WhatsApp",
  },
  footer: {
    logoBadge: "H", logoText: "aseeb Zahid",
    description: "Website builder & software developer. I build complete stores and business web apps — preview first, direct with me.",
    quickLinksHeading: "Quick Links",
    quickLinks: [
      { label: "About", href: "/#about" }, { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" }, { label: "Blog", href: "/blog" },
      { label: "MockLab", href: "/mock-lab" },
    ],
    contactHeading: "Contact",
    copyright: "© {year} Haseeb Zahid. All rights reserved.",
  },
  contact: {
    whatsappDisplay: "+92 304 4756078",
    whatsappUrl: "https://wa.me/923044756078",
    whatsappMessage: "Hi Haseeb, I need a website for my business.",
    email: "haseebzahid908@gmail.com",
    linkedinLabel: "LinkedIn", linkedinUrl: "https://www.linkedin.com/in/haseeb-zahid-dev/",
    githubLabel: "GitHub", githubUrl: "https://github.com/hzahid123",
    location: "Lahore, Pakistan — remote worldwide",
  },
  hero: {
    eyebrow: "Welcome", greeting: "Hi, I'm", name: "Haseeb Zahid",
    roles: ["Website Builder", "Software Developer", "E-Commerce Specialist", "ASP.NET Core Developer"],
    lead: "I build complete web solutions from database to interface — online stores with admin panels, business web apps and APIs in ASP.NET Core, Angular, React and Next.js. You see a preview first, and you deal directly with me. No agency, no middleman.",
    primaryButton: "Hire Me on WhatsApp", secondaryButton: "View Live Work", secondaryHref: "/portfolio",
    proof: ["Preview before launch", "Direct with the developer", "Deployed & handed over"],
    photo: "/haseeb.jpg", photoAlt: "Haseeb Zahid",
    badgeA: "Available for projects", badgeB: "BSCS · UET Lahore",
    features: [
      { icon: "layers", title: "Complete Web Solutions", text: "Database, APIs, admin panel and a beautiful interface — every layer handled by one developer." },
      { icon: "monitor", title: "Interfaces People Enjoy", text: "Responsive, fast and professional designs that look right on every phone and screen." },
      { icon: "shopping", title: "Stores That Sell", text: "E-commerce with cash on delivery, discounts, reviews, order tracking and SEO-ready pages." },
    ],
  },
  recentWork: {
    eyebrow: "Recent Work", title: "Look at my portfolio and", highlight: "give me your feedback", intro: "",
    stats: [
      { value: "{projects}+", label: "Projects built" },
      { value: "3", label: "Live websites" },
      { value: "100%", label: "Preview first" },
    ],
    viewMoreLabel: "View More Projects",
  },
  about: {
    eyebrow: "About Me", title: "I develop websites that", highlight: "help businesses grow",
    lead: "Hey there! I'm Haseeb Zahid, a software developer from Lahore with a BSCS from UET. I love bringing ideas to life through code — from the database behind the scenes to the interface your customers actually touch.",
    copy: "I have built and launched a complete e-commerce store with its own admin panel that takes real orders, an AI news website with a private writing admin, and business applications with ASP.NET Core and Angular. My specialty is taking your vision and turning it into a working product people enjoy using — and going the extra mile so it feels personal, fast and genuinely useful.",
    photo: "/haseeb.jpg", photoAlt: "Haseeb Zahid",
    badgeTitle: "Full-Stack", badgeText: "Website Builder",
    miniStack: [
      { label: "C#", color: "#512BD4" }, { label: "A", color: "#DD0031" },
      { label: "⚛", color: "#149ECA" }, { label: "N", color: "#111111" },
      { label: "TS", color: "#3178C6" },
    ],
    checks: ["Professional Website Builder", "ASP.NET Core & Angular Developer", "E-Commerce Store Specialist", "Next.js & React Developer"],
    primaryButton: "Let's Build Yours", secondaryButton: "Explore Services", secondaryHref: "/services",
    personalInfoHeading: "Personal Information",
    personalInfo: [
      { label: "Name", value: "Haseeb Zahid" }, { label: "Based in", value: "Lahore, Pakistan" },
      { label: "Education", value: "BSCS, UET Lahore" }, { label: "Email", value: "haseebzahid908@gmail.com" },
      { label: "WhatsApp", value: "+92 304 4756078" }, { label: "LinkedIn", value: "haseeb-zahid-dev" },
      { label: "GitHub", value: "hzahid123" }, { label: "Freelance", value: "Available" },
    ],
    skillsHeading: "My Skills",
    skills: [
      { name: "ASP.NET Core / C#", percent: 92, color: "#512BD4" },
      { name: "Angular / React / Next.js", percent: 90, color: "#DD0031" },
      { name: "E-Commerce & Admin Panels", percent: 94, color: "#0b4f8c" },
      { name: "SQL Server / EF Core", percent: 88, color: "#CC2927" },
      { name: "TypeScript & APIs", percent: 90, color: "#3178C6" },
      { name: "Docker / Azure / Deployment", percent: 84, color: "#0078D4" },
    ],
    educationHeading: "Education",
    education: [
      { period: "2020 — 2025", title: "BSCS in Computer Science", org: "University of Engineering & Technology, Lahore", description: "Graduated with a Bachelor's in Computer Science from UET Lahore — software engineering, data structures, algorithms, databases and modern web development." },
      { period: "Continuous", title: "Modern Web Development", org: "ASP.NET Core · Angular · React · Next.js", description: "Always learning the current stack: APIs, cloud deployment, e-commerce systems and performance-focused frontends." },
    ],
    experienceHeading: "Experience",
    experience: [
      { period: "Sep 2025 — Present", title: "Independent Website Builder & Developer", org: "Personal services — direct with clients", description: "Building complete stores and business web apps directly for clients, including my own live e-commerce store with admin, orders and WhatsApp notifications." },
      { period: "Jan — Jun 2025", title: "Software Developer", org: "Informatics Lab", description: "Full-stack development with ASP.NET Core, Angular and SQL Server — backend APIs, frontend interfaces and the complete development lifecycle." },
    ],
  },
  stack: {
    eyebrow: "My Tech Stack", title: "Tools I build", highlight: "with every day",
    intro: "One developer, the complete stack — backend, frontend, database, cloud and deployment.",
    items: [
      { name: "C#", note: "Backend language", color: "#512BD4", icon: "label", label: "C#" },
      { name: "ASP.NET Core", note: "APIs & web apps", color: "#512BD4", icon: "dotnet", label: "" },
      { name: "Angular", note: "Enterprise frontend", color: "#DD0031", icon: "angular", label: "" },
      { name: "React", note: "Interactive UI", color: "#149ECA", icon: "react", label: "" },
      { name: "Next.js", note: "Stores & websites", color: "#111111", icon: "nextjs", label: "" },
      { name: "TypeScript", note: "Type-safe code", color: "#3178C6", icon: "typescript", label: "" },
      { name: "JavaScript", note: "Web fundamentals", color: "#D9A400", icon: "javascript", label: "" },
      { name: "SQL Server", note: "Database design", color: "#CC2927", icon: "database", label: "" },
      { name: "PostgreSQL", note: "Production data", color: "#4169E1", icon: "postgresql", label: "" },
      { name: "Tailwind CSS", note: "Modern styling", color: "#06B6D4", icon: "tailwind", label: "" },
      { name: "HTML5", note: "Semantic markup", color: "#E34F26", icon: "html5", label: "" },
      { name: "CSS3", note: "Responsive design", color: "#663399", icon: "css", label: "" },
      { name: "Docker", note: "Deployment", color: "#2496ED", icon: "docker", label: "" },
      { name: "Azure", note: "Cloud hosting", color: "#0078D4", icon: "cloud", label: "" },
      { name: "WordPress", note: "Rescue & migration", color: "#21759B", icon: "wordpress", label: "" },
      { name: "Git", note: "Version control", color: "#F05032", icon: "git", label: "" },
      { name: "GitHub", note: "Code & collaboration", color: "#181717", icon: "github", label: "" },
      { name: "Vercel", note: "Fast deployment", color: "#111111", icon: "vercel", label: "" },
    ],
  },
  servicesSection: {
    eyebrow: "My Services", title: "What I can build", highlight: "for you",
    intro: "Complete solutions, not half-finished pages — from the first preview to launch and support.",
    viewMoreLabel: "View More Services",
    pageTitle: "Services — Haseeb Zahid",
    pageDescription: "E-commerce stores with admin panels, business web apps and APIs, WordPress rescue, Daraz support and monthly care.",
  },
  pricing: {
    eyebrow: "Pricing", title: "The best packages to", highlight: "get your best",
    intro: "Clear scope before we start. 40% to begin, 40% on preview approval, 20% on launch.",
    plans: [
      { tag: "Launch Store", title: "Start selling online", featured: false, popularBadge: "", buttonLabel: "Order on WhatsApp",
        features: ["Complete storefront + admin panel", "Products, orders & customers", "Cash on delivery & shipping rules", "Mobile-first professional design", "Deployed & handed over"] },
      { tag: "Growth Store", title: "Store + growth tools", featured: true, popularBadge: "Popular", buttonLabel: "Order on WhatsApp",
        features: ["Everything in Launch Store", "Discount codes & moderated reviews", "Order tracking & WhatsApp alerts", "SEO-ready pages & sitemap", "Blog & content pages", "Launch support"] },
    ],
    note: "Need a custom business app or API instead? Message me — custom quote after a short discussion.",
  },
  blogSection: {
    eyebrow: "My Blog", title: "Notes on building", highlight: "websites that sell", intro: "",
    viewMoreLabel: "View More Articles", pageTitle: "Blog — Haseeb Zahid",
  },
  portfolioSection: {
    eyebrow: "Recent Work", title: "My", highlight: "Portfolio",
    intro: "Real projects, live on the internet — click and see them working.",
    pageTitle: "Portfolio — Haseeb Zahid",
    pageDescription: "Live projects by Haseeb Zahid: e-commerce store, AI news site, MockLab and more.",
  },
  banner: { eyebrow: "Have a project in mind?", titleBefore: "I'm", titleEmphasis: "available", titleAfter: "for freelance work", buttonLabel: "Hire Me Now" },
  contactSection: {
    eyebrow: "Contact", title: "Let's talk?",
    text: "It's all about the people behind a brand and the customers experiencing it. Tell me about your project on WhatsApp — I reply personally, we plan the preview first, and you approve before anything goes live.",
    buttonLabel: "Start on WhatsApp",
    cards: [
      { icon: "whatsapp", title: "WhatsApp", text: "+92 304 4756078", linkLabel: "Chat now →", href: "https://wa.me/923044756078" },
      { icon: "email", title: "My Email", text: "haseebzahid908@gmail.com", linkLabel: "Send email →", href: "mailto:haseebzahid908@gmail.com" },
      { icon: "location", title: "Based in", text: "Lahore, Pakistan — remote worldwide", linkLabel: "LinkedIn →", href: "https://www.linkedin.com/in/haseeb-zahid-dev/" },
    ],
    mocklabTitle: "Side work — MockLab",
    mocklabText: "Alongside development, I take mock interviews for developers, PKR 2,000 per session with written feedback.",
    mocklabButton: "Visit MockLab", mocklabUrl: "https://mocklab-haseeb.vercel.app",
  },
  mocklab: {
    pageTitle: "MockLab — Mock Interviews by Haseeb Zahid",
    eyebrow: "Side Work", title: "MockLab —", highlight: "Mock Interviews",
    intro: "My side work alongside development: realistic mock interviews for fresh graduates and job switchers, PKR 2,000 per session including written feedback and a study roadmap.",
    tracks: [
      { name: "Frontend", description: "HTML, CSS, JavaScript, Angular and React interview questions with live problem solving." },
      { name: "Backend", description: "C#, ASP.NET Core, APIs and architecture questions asked in real .NET interviews." },
      { name: "DSA", description: "Data structures and algorithms practice with complexity discussion." },
      { name: "OOP", description: "Object-oriented concepts, SOLID principles and design patterns." },
      { name: "Database", description: "SQL queries, joins, indexing and database design questions." },
      { name: "Behavioral", description: "HR and behavioral rounds: how to present your experience with confidence." },
    ],
    bannerTitle: "Book your mock interview — PKR 2,000 / session",
    visitLabel: "Visit MockLab Website", visitUrl: "https://mocklab-haseeb.vercel.app",
    bookLabel: "Book on WhatsApp", bookMessage: "Hi Haseeb, I want to book a mock interview.",
  },
  learning: {
    pageTitle: "Learning — Git, Live & Visual | Haseeb Zahid",
    pageDescription: "Learn Git by doing: run commands in a live simulator and watch the commit graph, branches, HEAD and staging area react. Architecture explained simply.",
    sidebarEyebrow: "Learning", sidebarTitle: "Learn by doing",
    sidebarIntro: "One topic at a time, live and visual. New topics are added here as they are built.",
    topics: [
      { name: "Git", badge: "Live", active: true }, { name: "OOP", badge: "Soon", active: false },
      { name: "DSA", badge: "Soon", active: false }, { name: "ASP.NET Core", badge: "Soon", active: false },
      { name: "Angular", badge: "Soon", active: false }, { name: "SQL Server", badge: "Soon", active: false },
      { name: "System Design", badge: "Soon", active: false },
    ],
    eyebrow: "Topic 01 · Version Control", title: "Git — run it,", highlight: "watch it move",
    lead: "This is a simulated live Git. Type real commands or click them, and watch the commit graph, branches, HEAD and the staging area react — exactly the mental model you need in real projects. Start: Edit a file → git add . → git commit, then make a branch and merge it.",
    archTitle: "How Git works inside — the architecture",
    archIntro: "Git is not saving differences between files. Every commit is a full snapshot of your project, stored as small objects addressed by hash. Branches cost almost nothing because they are just pointers to commits — that is why Git branching feels instant.",
    flow: ["Working Tree", "git add", "Index", "git commit", "Repository (HEAD)", "git push", "Remote"],
    archCards: [
      { title: "Working Tree", body: "Your actual files on disk. Editing happens here. Git does not save anything until you stage and commit." },
      { title: "Index (Staging Area)", body: "A draft of your next commit. git add copies file versions here, so you choose exactly what goes into each snapshot." },
      { title: "HEAD", body: "A pointer to where you are now — usually the current branch. Commit, checkout and reset all move HEAD or the branch it points to." },
      { title: "Blob", body: "The content of one file, stored by its hash. Same content anywhere in history is stored only once." },
      { title: "Tree", body: "A folder snapshot: names pointing to blobs and other trees. Every commit points to one root tree." },
      { title: "Commit", body: "A snapshot with author, message, timestamp, a tree, and parent commit(s). Merge commits have two parents." },
      { title: "Branch & Tag", body: "A branch is a movable pointer to a commit. A tag is a fixed label, used for releases like v1.0.0." },
      { title: ".git folder", body: "The whole repository: objects/ (blobs, trees, commits), refs/ (branches and tags), HEAD, and config. Delete it and history is gone." },
    ],
    ruleText: "Rule of thumb: revert for shared history, reset for your own unpushed commits, rebase to tidy your own branch, merge to join finished work. When unsure, run git status — it tells you where you are and what to do next.",
  },
};

export const seedContent: SiteContent = {
  site: defaultSite,
  services: [
    {
      id: "svc-ecommerce",
      title: "E-Commerce Store + Admin",
      description:
        "A complete online store with its own admin panel: products, orders, customers, discount codes, reviews and order tracking — built, deployed and handed over ready to sell.",
      features: ["Storefront + admin panel", "Cash on delivery & shipping rules", "Discount codes & reviews", "SEO-ready pages & sitemap"],
      icon: "🛒",
      priceNote: "Launch & Growth packages",
    },
    {
      id: "svc-webapps",
      title: "Business Web Apps & APIs",
      description:
        "Custom business applications and REST APIs in C# / ASP.NET Core with Angular, React or Next.js frontends and SQL Server databases.",
      features: ["ASP.NET Core APIs", "Angular / React / Next.js", "SQL Server & EF Core", "Docker & Azure deployment"],
      icon: "⚙️",
      priceNote: "Custom quote",
    },
    {
      id: "svc-wordpress",
      title: "WordPress Rescue & Migration",
      description:
        "Slow, broken or outdated WordPress site? I fix it, speed it up, or migrate it to a modern Next.js site with your SEO and links preserved.",
      features: ["Speed & security fixes", "Migration to Next.js", "Redirects preserved", "Preview before launch"],
      icon: "🛟",
      priceNote: "Custom quote",
    },
    {
      id: "svc-daraz",
      title: "Daraz Seller Support",
      description:
        "Listing SEO, pricing checks and store setup help for Daraz Pakistan sellers who want more orders from the same products.",
      features: ["Listing titles & SEO", "Competitor price checks", "New product drafts", "Store health review"],
      icon: "📦",
      priceNote: "Custom quote",
    },
    {
      id: "svc-care",
      title: "Monthly Care & Remote Development",
      description:
        "Ongoing updates, fixes and new features for your website or app, with clear daily progress reports — you always know what is done and what is next.",
      features: ["Updates & bug fixes", "New features monthly", "Daily progress reports", "Direct WhatsApp contact"],
      icon: "🤝",
      priceNote: "Monthly plan",
    },
  ],
  projects: [
    {
      id: "prj-bloom",
      title: "Bloom Baby — Live E-Commerce Store",
      category: "E-Commerce",
      description:
        "A complete newborn essentials store for Pakistani parents: storefront, admin panel, cash on delivery, Lahore express delivery, discount codes, moderated reviews and WhatsApp order notifications. Live and taking orders.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Vercel"],
      link: "https://bloombaby.space",
    },
    {
      id: "prj-aisignal",
      title: "AI Signal — AI News Website",
      category: "Content / Blog",
      description:
        "An AI and tech news site with a private admin for writing articles manually and an automated daily news pipeline, deployed on Cloudflare Pages.",
      tech: ["Astro", "TypeScript", "Cloudflare"],
      link: "https://ai-signal-public.pages.dev",
    },
    {
      id: "prj-mocklab",
      title: "MockLab — Mock Interview Platform",
      category: "Side Project",
      description:
        "My side work: mock interview practice for developers — Frontend, Backend, DSA, OOP, Database and Behavioral tracks with written feedback after every session.",
      tech: ["React", "Vite", "TypeScript"],
      link: "https://mocklab-haseeb.vercel.app",
    },
    {
      id: "prj-quran",
      title: "Noor-ul-Quran Academy",
      category: "Education",
      description: "Website for an online Quran academy, built for clear course information and easy student enquiries.",
      tech: ["Web", "SEO"],
      link: "https://github.com/hzahid123/noor-ul-quran-academy",
    },
    {
      id: "prj-shopnow",
      title: "ShopNow — E-Commerce App",
      category: "E-Commerce",
      description: "E-commerce application built with Angular and ASP.NET Core, covering products, cart and checkout flows.",
      tech: ["Angular", "ASP.NET Core", "SQL Server"],
      link: "https://github.com/hzahid123/ShopNowAngular",
    },
  ],
  posts: [
    {
      id: "post-welcome",
      slug: "welcome-to-my-portfolio",
      title: "Welcome to My Portfolio",
      excerpt: "I build complete websites and business web apps — here is what I do and how I work.",
      body: "I am Haseeb Zahid, a website builder and software developer based in Lahore, Pakistan.\n\nI build complete web solutions: e-commerce stores with admin panels, business web apps and APIs in ASP.NET Core, and modern frontends in Angular, React and Next.js.\n\nMy way of working is simple: you see a preview first, then I deploy. You deal directly with me — no agency, no middleman.\n\nIf you need a website or an online store, message me on WhatsApp and tell me about your project.",
      date: "2026-12-28",
      tags: ["Introduction"],
      published: true,
    },
    {
      id: "post-store",
      slug: "what-a-complete-online-store-needs",
      title: "What a Complete Online Store Needs",
      excerpt: "A store is more than product pages: admin, orders, delivery rules, discounts and trust signals.",
      body: "Many online stores fail not because of design, but because the basics behind the scenes are missing.\n\nA complete store needs an admin panel you can actually use, order management, clear delivery charges, cash on delivery, discount codes, customer reviews and order tracking.\n\nThat is exactly how I built Bloom Baby, my own live store: storefront and admin in one system, deployed and taking real orders.\n\nPlanning a store of your own? I can build the same complete system for your business.",
      date: "2026-12-28",
      tags: ["E-Commerce", "Business"],
      published: true,
    },
  ],
};
