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
};

export const seedContent: SiteContent = {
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
