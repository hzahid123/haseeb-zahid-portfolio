// src/app/pages/apps/portfolio/portfolioData.ts
export interface Portfolio {
  id: number;
  title: string;
  description: string;
  imgSrc: string;
  imgoverview: string;
  icon: string;
  btndiscription: string;
  category: string;
  link: string;
  content?: {
    title: string;
    paragraphs: string[];
    data: string[];
    heading: string;
    datapoint: string[];
    headingpoint: string;

    technologies: {
      title: string;
      description: string;
      icon: string;
    }[];
    cta?: {
      text: string;
      link: string;
    };
    portfolioImages?: {
      desktop1: string;
      desktop2?: string;
      mobile?: string;
    };
  };
}

export const portfolios: Portfolio[] = [
  {
    id: 1,
    title: 'Jugaro E-Commerce Platform',
    btndiscription: 'Download Detail PDF',
    description: 'A comprehensive e-commerce platform built with Angular and .NET Core, featuring real-time inventory and secure payment processing.',
    imgSrc: 'assets/images/portfolio/jugaro2.jpg',
   
    imgoverview: 'assets/images/portfolio/jugaro.jpg',
    icon: 'shopping-cart',
    category: 'Web Development',
    link: '/apps/portfolio/detail/1',
    content: {
      title: 'Next-Generation E-Commerce Platform',
      paragraphs: [
        'Jugaro.com is a comprehensive e-commerce platform engineered using Angular for dynamic frontend and .NET Core for robust backend services. This powerful combination delivers enterprise-grade performance with consumer-friendly interfaces, handling thousands of products without performance degradation.',
        'The platform features advanced product catalog with multi-category organization, smart shopping cart with persistent functionality, secure payment processing with PCI DSS compliance, and real-time inventory tracking. Complete order lifecycle management with automated notifications ensures seamless customer experience from placement to delivery.'
      ],
      headingpoint: 'Technical Specifications',
      datapoint: [
        'Technology Stack: Angular, .NET Core, SQL Server',
        'Performance: 3.2s avg page load, 99.9% uptime',
        'Security: SSL/TLS encryption, JWT authentication',
        'Scalability: 10,000+ concurrent users supported'
      ],
      heading: 'Scalable Architecture & Modern Commerce',
      data: [
        'Built with microservices architecture featuring Entity Framework ORM, repository pattern, and async operations for improved performance. Frontend utilizes component-based architecture with RxJS observables for real-time updates, lazy loading for faster page loads, and NgRx for state management. Includes comprehensive admin dashboard with sales analytics and marketing tools with discount management and email integration.'
      ],
      technologies: [
        {
          title: 'Angular',
          description: 'Component-based architecture with RxJS observables for reactive programming and real-time data updates.',
          icon: 'brand-angular'
        },
        {
          title: '.NET Core',
          description: 'Microservices architecture with Entity Framework ORM and repository pattern for clean data access.',
          icon: 'server'
        },
        {
          title: 'SQL Server',
          description: 'Robust database with optimized queries and efficient data management for product and order processing.',
          icon: 'database'
        },
        {
          title: 'Azure Cloud',
          description: 'Cloud hosting with Redis caching, CDN integration, and load balancing for high availability.',
          icon: 'cloud'
        }
      ],
      cta: {
        text: 'Build Your E-Commerce Platform',
        link: '/contact'
      },
      // portfolioImages: {
      //   desktop1: '/assets/images/portfolio/jugaro-desktop1.png',
      //   desktop2: '/assets/images/portfolio/jugaro-desktop2.png',
      //   mobile: '/assets/images/portfolio/jugaro-mobile.png'
      // }
    }
  },
  {
    id: 2,
    title: 'Mcwins Study Abroad Platform',
    btndiscription: 'Download Detail PDF',
    description: 'An AI-powered education platform with React and Node.js, featuring intelligent course matching and automated workflows.',
    imgSrc: 'assets/images/portfolio/abroad1.jpg',
    imgoverview: 'assets/images/portfolio/abroad2.jpg',
    icon: 'school',
    category: 'Web Development',
    link: '/apps/portfolio/detail/2',
    content: {
      title: 'Transforming International Education Consulting',
      paragraphs: [
        'Mcwins Study Abroad Platform is a comprehensive web and mobile application built with React.js, Node.js, and Python AI/ML. Supporting 1,000+ students across 12 user roles, this platform revolutionizes study abroad consulting with transparency and automation at its core.',
        'The system features AI-powered course finder scraping 6-7 university portals with eligibility percentages, automated SOP generation matching student proficiency levels, multi-channel communication with transparent logging, and application tracking managing 25 different statuses. Document management includes AI-powered verification, OCR validation, and fraud detection capabilities.'
      ],
      headingpoint: 'Platform Capabilities',
      datapoint: [
        'Technology: React.js, Node.js, Python/AI ML, PostgreSQL',
        'Scale: 1,000+ students, 12 user roles, 14 modules',
        'AI Features: Course matching, SOP generation, fraud detection',
        'Integration: WebRTC, payment processing, partner referral system'
      ],
      heading: 'AI-Driven Education Technology & Automation',
      data: [
        'Comprehensive platform with specialized modules for students, counselors, admission team, visa officers, and B2B partners. Features 24/7 AI chatbot support, country-specific visa guidance, partner commission tracking with automated payout calculations, and comprehensive analytics dashboard. Real-time communication via WebRTC for video meetings and integrated call, chat functionality with transparent interaction logging.'
      ],
      technologies: [
        {
          title: 'React.js',
          description: 'Modern component-based frontend framework for building responsive web and mobile applications.',
          icon: 'brand-react'
        },
        {
          title: 'Node.js & Python',
          description: 'Scalable backend with Node.js for APIs and Python for AI/ML-powered course matching and document verification.',
          icon: 'brand-nodejs'
        },
        {
          title: 'PostgreSQL & AWS',
          description: 'Robust database with AWS cloud infrastructure supporting 1,000+ concurrent users with load balancing.',
          icon: 'database'
        },
        {
          title: 'AI/ML Integration',
          description: 'Machine learning for intelligent course matching, automated SOP generation, and document fraud detection.',
          icon: 'robot'
        }
      ],
      cta: {
        text: 'Build Education Platform',
        link: '/contact'
      },
      // portfolioImages: {
      //   desktop1: '/assets/images/portfolio/mcwins-desktop1.png',
      //   desktop2: '/assets/images/portfolio/mcwins-desktop2.png',
      //   mobile: '/assets/images/portfolio/mcwins-mobile.png'
      // }
    }
  },
  {
    id: 3,
    title: 'Desktop POS & Banking Applications',
    btndiscription: 'Download Detail PDF',
    description: 'Robust desktop business applications built with .NET Framework and Windows Forms, featuring offline capability and hardware integration.',
    imgSrc: 'assets/images/portfolio/desktop.jpg',
    imgoverview: 'assets/images/portfolio/desk2.jpg',
    icon: 'device-desktop',
    category: 'Desktop Development',
    link: '/apps/portfolio/detail/3',
    content: {
      title: 'Enterprise Desktop Business Applications',
      paragraphs: [
        'Specialized in developing high-performance desktop business applications using .NET Framework and Windows Forms technology. These mission-critical applications provide Point of Sale systems with lightning-fast transaction processing, inventory management, and hardware integration for barcode scanners, receipt printers, and cash drawers.',
        'Fintech banking applications feature secure account management, transaction processing with real-time balance updates, loan management with amortization schedules, regulatory compliance with audit trails, and multi-factor authentication. Full offline capability ensures business continuity without constant internet connectivity.'
      ],
      headingpoint: 'Core Features',
      datapoint: [
        'Technology: .NET Framework, Windows Forms, SQL Server',
        'Performance: 99.9% system uptime, instant transaction processing',
        'Integration: Barcode scanners, printers, payment terminals',
        'Security: Bank-level encryption, role-based access control'
      ],
      heading: 'Performance-Critical Desktop Solutions',
      data: [
        'POS systems include comprehensive retail management with real-time stock tracking, customer database with loyalty programs, sales reporting with employee performance metrics, multi-store support with centralized inventory, and employee management with time tracking. Banking applications provide KYC compliance, identity verification, core banking integration, and payment gateway connectivity with complete regulatory adherence.'
      ],
      technologies: [
        {
          title: '.NET Framework',
          description: 'Native Windows applications with optimized code for instant response times and reliable offline operation.',
          icon: 'code'
        },
        {
          title: 'Windows Forms',
          description: 'Mature desktop UI framework for building intuitive interfaces that minimize training time and reduce errors.',
          icon: 'window'
        },
        {
          title: 'SQL Server',
          description: 'Robust database integration with optimized queries, transaction management, and data integrity enforcement.',
          icon: 'database'
        },
        {
          title: 'Hardware Integration',
          description: 'Seamless connectivity with POS hardware including printers, scanners, card readers, and cash drawers.',
          icon: 'device-desktop-analytics'
        }
      ],
      cta: {
        text: 'Build Desktop Solution',
        link: '/contact'
      },
      // portfolioImages: {
      //   desktop1: '/assets/images/portfolio/desktop-pos1.png',
      //   desktop2: '/assets/images/portfolio/desktop-banking.png',
      //   mobile: '/assets/images/portfolio/desktop-mobile.png'
      // }
    }
  },
  {
    id: 4,
    title: 'Owner Builder Homes Platform',
    btndiscription: 'Download Detail PDF',
    description: 'An AI-powered construction management platform with intelligent guidance, vendor management, and automated workflows.',
    imgSrc: 'assets/images/portfolio/homeob.jpg',
    imgoverview: 'assets/images/portfolio/homeob2.jpg',
    icon: 'building',
    category: 'Web Development',
    link: '/apps/portfolio/detail/4',
    content: {
      title: 'AI-Powered Construction Management Platform',
      paragraphs: [
        'Owner Builder Homes Software empowers Texas homeowners to become their own general contractors, saving $3,000-$10,000 in fees. With 30+ years of experience and 400+ successful projects, this platform combines cutting-edge AI technology with construction expertise through STEVE, an AI advisor providing narrated instructions and real-time support.',
        'The system features smart financing management with lender application and budget alignment, comprehensive project management with customizable timelines and milestone tracking, vetted vendor network with bidding system and insurance verification, and digital document management with DocuSign integration for contracts, plans, and permits.'
      ],
      headingpoint: 'Platform Features',
      datapoint: [
        'Technology: Cloud Infrastructure (AWS/Azure), NLP, Text-to-Speech',
        'AI Guidance: STEVE - 24/7 AI advisor with narrated instructions',
        'Cost Savings: $3K-10K saved by eliminating contractor fees',
        'Security: HTTPS encryption, PCI DSS payment compliance'
      ],
      heading: 'Democratizing Home Construction Through Technology',
      data: [
        'Comprehensive resource database with flooring, appliances, landscaping, and fixtures catalogs. Multi-role access for clients, vendors, and administrators with complete project oversight. Third-party inspection management with online forms and automated scheduling. Partner referral integration with complete B2B agent management, commission tracking, and automated payout calculations.'
      ],
      technologies: [
        {
          title: 'AI & NLP',
          description: 'Natural language processing engine with text-to-speech for intelligent, narrated construction guidance.',
          icon: 'robot'
        },
        {
          title: 'Cloud Platform',
          description: 'Scalable AWS/Azure infrastructure with load balancing ensuring reliability during peak usage.',
          icon: 'cloud'
        },
        {
          title: 'DocuSign Integration',
          description: 'Digital contract management with secure electronic signatures for all construction agreements.',
          icon: 'file-certificate'
        },
        {
          title: 'Payment Processing',
          description: 'PCI DSS compliant payment gateway for secure deposit and final payment transactions.',
          icon: 'credit-card'
        }
      ],
      cta: {
        text: 'Build Construction Platform',
        link: '/contact'
      },
      // portfolioImages: {
      //   desktop1: '/assets/images/portfolio/obh-desktop1.png',
      //   desktop2: '/assets/images/portfolio/obh-desktop2.png',
      //   mobile: '/assets/images/portfolio/obh-mobile.png'
      // }
    }
  },
  {
    id: 5,
    title: 'Nutritionist Health & Wellness Website',
    btndiscription: 'Download Detail PDF',
    description: 'A professional health platform built with Angular and .NET, featuring five interactive health calculators and educational tools.',
    imgSrc: 'assets/images/portfolio/nutri.jpg',
    imgoverview: 'assets/images/portfolio/nutri2.jpg',

    icon: 'salad',
    category: 'Web Development',
    link: '/apps/portfolio/detail/5',
    content: {
      title: 'Professional Health & Wellness Platform',
      paragraphs: [
        'This comprehensive nutritionist website fuses healthcare expertise with modern web technology using Angular and .NET. The platform provides nutritionists with professional online presence while empowering clients with five interactive health calculation tools including specialized features for diabetes patients requiring precise carbohydrate tracking.',
        'Interactive tools include Carbohydrate Calculator with food database and portion adjustments, Calorie Calculator with BMR and TDEE calculations, BMI Calculator with health category classification, and Diabetes Carb Manager for personalized carb targets with insulin-to-carb ratio tracking. Real-time calculations with mobile-responsive design ensure accessibility throughout the day.'
      ],
      headingpoint: 'Health Tools & Features',
      datapoint: [
        'Technology: Angular, .NET Core API, TypeScript, SQL Server',
        'Calculators: 5 interactive tools with real-time calculations',
        'Features: Professional profile, service offerings, educational content',
        'Mobile: Touch-optimized interfaces for on-the-go tracking'
      ],
      heading: 'Interactive Health Tools & Patient Education',
      data: [
        'Website features comprehensive nutritionist bio with credentials and specializations, detailed service offerings with consultation booking, educational blog with nutrition tips and recipes, client testimonials with success stories, resource library with downloadable guides, and newsletter signup with automated welcome series. Backend includes accurate nutritional formulas, food database with comprehensive information, and anonymous usage analytics.'
      ],
      technologies: [
        {
          title: 'Angular Framework',
          description: 'Component-based design with reactive forms for real-time calculation updates and instant result display.',
          icon: 'brand-angular'
        },
        {
          title: '.NET Core API',
          description: 'Accurate calculation APIs with nutritional formulas, validation logic, and caching for food data.',
          icon: 'api'
        },
        {
          title: 'Chart.js Integration',
          description: 'Visual data representation for BMI ranges, calorie tracking, and carbohydrate intake patterns.',
          icon: 'chart-bar'
        },
        {
          title: 'Bootstrap 5',
          description: 'Mobile-first responsive design ensuring perfect functionality on smartphones and tablets.',
          icon: 'layout'
        }
      ],
      cta: {
        text: 'Build Health Platform',
        link: '/contact'
      },
      // portfolioImages: {
      //   desktop1: '/assets/images/portfolio/nutritionist-desktop1.png',
      //   desktop2: '/assets/images/portfolio/nutritionist-desktop2.png',
      //   mobile: '/assets/images/portfolio/nutritionist-mobile.png'
      // }
    }
  },
  {
    id: 6,
    title: 'WordPress Business Solutions',
    btndiscription: 'Download Detail PDF',
    description: 'Professional WordPress development services delivering scalable business websites, e-commerce stores, and portfolio showcases.',
imgSrc: 'assets/images/portfolio/word1.jpg',
    imgoverview: 'assets/images/portfolio/word2.jpg',
    icon: 'brand-wordpress',
    category: 'Web Development',
    link: '/apps/portfolio/detail/6',
    content: {
      title: 'Professional WordPress Development Services',
      paragraphs: [
        'Haseeb Zahid delivers comprehensive WordPress solutions for businesses of all sizes, from corporate business websites to full-featured e-commerce stores. With 50+ projects delivered and 100% client satisfaction, we leverage WordPress flexibility and technical expertise to create digital solutions that drive results within 3-6 weeks launch timeframes.',
        'Services include custom theme development with unique brand-tailored designs, WooCommerce e-commerce with payment gateway integration and inventory management, stunning portfolio websites with custom gallery layouts, and blog platforms with multi-author support. All solutions feature SEO optimization, mobile responsiveness, and security hardening with SSL and firewall configuration.'
      ],
      headingpoint: 'WordPress Expertise',
      datapoint: [
        'Technology: WordPress CMS, PHP, MySQL, WooCommerce',
        'Delivery: 60-70% cost savings, 3-6 weeks to launch',
        'Features: Custom themes, plugin integration, SEO ready',
        'Security: SSL, Wordfence, automated backups, malware scanning'
      ],
      heading: 'Scalable & Cost-Effective Web Solutions',
      data: [
        'Technical implementation includes child theme architecture for update compatibility, WordPress coding standards compliance, custom post types for structured content, Advanced Custom Fields for flexible management, and Git version control. Performance optimization with WP Rocket caching, image compression, code minification, and CDN integration. Third-party integrations with CRM, email marketing, analytics, and payment gateways.'
      ],
      technologies: [
        {
          title: 'WordPress CMS',
          description: 'Intuitive content management allowing non-technical users to update content independently without coding.',
          icon: 'brand-wordpress'
        },
        {
          title: 'WooCommerce',
          description: 'Complete e-commerce solution with payment gateways, product management, shipping, and customer accounts.',
          icon: 'shopping-cart'
        },
        {
          title: 'Custom Development',
          description: 'Bespoke theme and plugin development using PHP, JavaScript, and WordPress APIs for unique requirements.',
          icon: 'code'
        },
        {
          title: 'Performance & SEO',
          description: 'Speed optimization with caching, Yoast SEO integration, and 90+ PageSpeed scores for visibility.',
          icon: 'bolt'
        }
      ],
      cta: {
        text: 'Start WordPress Project',
        link: '/contact'
      },
      // portfolioImages: {
      //   desktop1: '/assets/images/portfolio/wordpress-desktop1.png',
      //   desktop2: '/assets/images/portfolio/wordpress-desktop2.png',
      //   mobile: '/assets/images/portfolio/wordpress-mobile.png'
      // }
    }
  }
];