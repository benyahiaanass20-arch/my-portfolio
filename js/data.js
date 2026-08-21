/* ═══════════════════════════════════════════
   DATA — Projects & Personal Info
   Source of truth: Anas Ben Yahia CV + Behance
   Last updated: 2026
═══════════════════════════════════════════ */

window.PORTFOLIO_DATA = {

  personal: {
    name: 'Anas Ben Yahia',
    title: 'UX/UI Designer',
    email: 'benyahiaanass20@gmail.com',
    phone: '0620890437',
    location: 'Ouled Teima (Houara), Morocco',
    behance: 'https://www.behance.net/anasbenyahia',
    linkedin: 'https://www.linkedin.com/in/anas-ben-yahia-94b233350/',
    cv: 'Anas Ben Yahia_UXUI Designer_CV.pdf',
    bio: 'UX/UI Designer focused on turning complex problems into clear, intuitive digital experiences — through user research, information architecture and interface design.',
    about: [
      "I'm Anas Ben Yahia, a UX/UI Designer with a Diploma in Digital Design (UX specialization) from the Cités des Métiers et des Compétences Souss-Massa.",
      "My work sits at the intersection of user research and interface craft — I believe that every design decision should be grounded in a clear understanding of the people it serves.",
      "Outside of design, I find inspiration in photography, digital painting and reading — disciplines that feed directly into how I think about composition, color and storytelling."
    ],
    languages: [
      { lang: 'Arabic', level: 'Native' },
      { lang: 'French', level: 'Intermediate' },
      { lang: 'English', level: 'Intermediate' }
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'Notion'],
    interests: ['Photography', 'Digital Painting & Art', 'Reading']
  },

  /* ──────────────── PROJECTS ──────────────── */
  projects: [
    {
      id: 'educloud',
      index: '01',
      title: 'Educloud',
      category: 'UX/UI Design · Web Platform',
      domain: 'Education',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Web',
      tags: ['UX Research', 'UI Design', 'Web', 'Education'],
      problemShort: 'Moroccan students struggle with fragmented educational resources — no single platform for school information, exams and courses.',
      description: 'A digital platform designed to help Moroccan students access school information, corrected exams and online course content — streamlining the academic information journey.',
      image: 'assets/images/projects/educloud.jpg',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      featured: true,
      statusLabel: 'Completed',
      caseStudy: {
        intro: 'Educloud is a digital platform designed to facilitate access to educational resources for Moroccan students — centralizing school information, corrected exams and online learning content in a single intuitive interface.',
        challenge: 'Moroccan students face fragmented information sources when searching for school admissions details, past exam papers and online courses. There was no single, reliable platform addressing this multi-dimensional need.',
        goals: [
          'Centralize fragmented educational resources into one accessible platform',
          'Create an intuitive navigation system for diverse content types',
          'Design for a student audience across multiple education levels'
        ],
        research: {
          description: 'The design process started with an analysis of user needs and the competitive landscape to identify gaps in existing educational platforms serving Moroccan students.',
          methods: ['User Needs Analysis', 'Competitive Analysis'],
          insights: [
            'Students relied on scattered social media groups and forums for educational information',
            'Existing platforms lacked proper categorization by education level and subject',
            'Trust and content accuracy were key concerns for the target audience'
          ]
        },
        process: ['Research', 'Define', 'Ideate', 'Prototype', 'Refine'],
        designDecisions: [
          'Organized content by education level first, then by subject — matching how students naturally search',
          'Designed a community features section to replace the scattered social media information sharing',
          'Used a clean, distraction-free interface to support focused learning'
        ],
        outcome: 'A clean, accessible web interface connecting Moroccan students to the educational resources they need — school listings, corrected exam archives and structured online courses.',
        screens: [
          { src: 'assets/images/projects/educloud.jpg', alt: 'Educloud — platform interface showing specialized communities section', caption: 'Educloud · Platform overview' }
        ]
      }
    },
    {
      id: 'barber-booking',
      index: '02',
      title: '1B Barber',
      category: 'UX/UI Design · Web App',
      domain: 'Service Booking',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Web',
      tags: ['UI Design', 'Web App', 'Product Design', 'RTL / Arabic'],
      problemShort: 'The Moroccan barber market relies on phone bookings — no premium digital experience exists for Arabic-speaking users.',
      description: 'A premium barber appointment booking platform for the Moroccan market — designed with a bold black and amber identity, Arabic-first RTL layout and a streamlined booking experience.',
      image: 'assets/images/projects/barber.png',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      featured: true,
      statusLabel: 'Completed',
      caseStudy: {
        intro: '1B is a barber booking platform targeting the Moroccan market. The design combines a bold identity — black backgrounds with amber/yellow accents — with a fully Arabic RTL interface built for mobile-first booking flows.',
        challenge: 'The Moroccan barber market is fragmented and phone-booking reliant. 1B aims to create a premium digital booking experience that communicates trust and professionalism while remaining accessible to everyday users.',
        goals: [
          'Create a premium booking experience for the Moroccan barber market',
          'Design a fully Arabic RTL interface that feels native, not translated',
          'Build trust through visual design language appropriate for the local market'
        ],
        research: {
          description: 'Design research focused on Arabic RTL layout patterns, local booking behavior and what visual language communicates quality in the Moroccan service industry.',
          methods: ['User Needs Analysis', 'Competitive Analysis'],
          insights: [
            'Arabic RTL layouts require careful attention to reading flow and icon mirroring',
            'The amber/gold color palette communicates premium quality in the Moroccan market context',
            'Search-by-neighborhood was the most natural entry point for users finding barbers'
          ]
        },
        process: ['Research', 'Define', 'Explore', 'Design', 'Refine'],
        designDecisions: [
          'Used a bold black and amber color palette to communicate premium quality in the Moroccan context',
          'Built an Arabic-first RTL layout rather than mirroring a Western LTR design',
          'Designed a search-first flow connecting users to barbers by city and neighborhood'
        ],
        outcome: 'A visually striking web platform with an Arabic-first interface — bold typography, clear call-to-actions and a search-first flow connecting users to barbers by city and neighborhood.',
        screens: [
          { src: 'assets/images/projects/barber.png', alt: '1B Barber — web interface showing hero section with Arabic typography and search functionality', caption: '1B Barber · Hero & booking entry' }
        ]
      }
    },
    {
      id: 'smartchef',
      index: '03',
      title: 'SmartChef',
      category: 'UX/UI Design · Mobile App',
      domain: 'Food & Cooking',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'iOS · Mobile',
      tags: ['UI Design', 'Mobile App', 'Product Design'],
      problemShort: "People don't know what to cook with available ingredients — existing recipe apps require users to already know what they want.",
      description: 'A smart cooking companion app that uses ingredient scanning to generate personalized recipes — designed with a clean, accessible interface that simplifies the journey from fridge to meal.',
      image: 'assets/images/projects/smartchef.png',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      featured: true,
      statusLabel: 'Completed',
      caseStudy: {
        intro: 'SmartChef is a mobile cooking companion that allows users to scan the ingredients they have available and receive personalized recipe suggestions. The design focus was on making the scan-to-meal flow frictionless and visually clear.',
        challenge: "People often don't know what to cook with what they have. Existing recipe apps require users to know what they want to make — SmartChef flips this: start with your ingredients, discover your meal.",
        goals: [
          'Reverse the traditional recipe discovery flow — ingredients first, meal second',
          'Design a frictionless scan-to-recipe experience',
          'Create a clean interface that feels approachable for everyday cooking'
        ],
        research: {
          description: 'Design research focused on cooking behavior, ingredient identification patterns and what makes a recipe discovery interface genuinely useful.',
          methods: ['User Needs Analysis', 'Competitive Analysis', 'UX Audit']
        },
        process: ['Research', 'Define', 'Ideate', 'Design', 'Prototype'],
        designDecisions: [
          'Designed an ingredient-first flow rather than the traditional recipe-search approach',
          'Used a white, nature-inspired interface with green accents to communicate freshness',
          'Created an ingredient confirmation step to ensure accuracy before recipe generation'
        ],
        outcome: 'A clean, ingredient-first iOS mobile application with a scan flow, ingredient confirmation screen and recipe surfacing — designed in Figma with a white, nature-inspired interface using green as a primary accent.',
        screens: [
          { src: 'assets/images/projects/smartchef.png', alt: 'SmartChef — iPhone mockup showing ingredient scanning and confirmation screens', caption: 'SmartChef · Ingredient scan flow' }
        ]
      }
    },
    {
      id: 'logiflow',
      index: '04',
      title: 'Logiflow',
      category: 'Product Design · SaaS',
      domain: 'Truck Management / Logistics',
      year: '2026',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Web · Mobile',
      tags: ['SaaS', 'Logistics', 'Product Design', 'Enterprise'],
      problemShort: 'Logistics businesses need a centralized platform to manage fleet, drivers and operations efficiently.',
      description: 'A truck management platform designed to help logistics and transport businesses manage their fleet, drivers, operations and workflows more efficiently.',
      status: 'Coming Soon',
      hasImage: false,
      featured: true,
      context: 'A comprehensive fleet operations management platform targeting the Moroccan logistics market — designed to centralize dispatch, driver management, vehicle tracking and operational workflows into a single enterprise-grade interface.'
    },
    {
      id: 'kids-learn',
      index: '05',
      title: 'Kids Learn',
      category: 'UX/UI Design · Mobile App',
      domain: 'Education',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Mobile · Tablet',
      tags: ['UI Design', 'Mobile App', 'Education', 'Multi-platform'],
      problemShort: 'Educational apps for children struggle to balance visual excitement with genuine usability and parental trust.',
      description: 'An interactive educational platform for children — designed to deliver learning through play across multiple devices with an intuitive, visually engaging interface.',
      image: 'assets/images/projects/kids-learn.jpg',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      featured: false,
      statusLabel: 'Completed',
      caseStudy: {
        intro: 'Kids Learn is an interactive, multi-device educational platform designed for children. The design challenge was to make learning genuinely engaging and intuitive for a young audience, using visual communication, gamified interactions and a dark, playful interface.',
        challenge: 'Educational apps for children often fail to balance visual excitement with genuine usability. The goal was to create an experience that children can navigate independently while parents trust the content and structure.',
        research: {
          description: "The design was informed by an understanding of children's learning behaviors, multi-device interaction patterns and age-appropriate interface principles.",
          methods: ['User Needs Analysis', 'Multi-platform Design Research']
        },
        process: ['Research', 'Define', 'Explore', 'Design', 'Prototype'],
        outcome: "A cohesive UI/UX design system for a children's learning platform — built in Figma with interactive prototypes demonstrating core learning flows: Stories, Language, Math, Games and Art & Design modules.",
        screens: [
          { src: 'assets/images/projects/kids-learn.jpg', alt: 'Kids Learn — tablet interface showing subject categories with illustrated characters', caption: 'Kids Learn · Home screen — subject navigation' }
        ]
      }
    },
    {
      id: 'pfe-internship',
      index: '06',
      title: 'PFE — Design System & Web Experience',
      category: 'UX/UI Design · Internship',
      domain: 'Professional / Web',
      year: '2026',
      role: 'UX/UI Design Intern',
      tools: ['Figma', 'Illustrator'],
      platform: 'Web',
      tags: ['Design System', 'UX Research', 'Visual Identity', 'Professional'],
      problemShort: 'Design a complete digital product under real professional constraints — user needs, business requirements and tight deadlines.',
      description: 'End-to-end UX/UI design project completed during my final internship — including user research, 40+ web screens and a foundational design system.',
      image: null,
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: false,
      featured: false,
      statusLabel: 'PFE Internship',
      caseStudy: {
        intro: "During my PFE (Projet de Fin d'Études) internship at Developpeur-Informatique.ma, I led the complete UX/UI design of a web product — from initial user research to high-fidelity screens and design system documentation.",
        challenge: 'The brief required designing a complete digital product under real professional constraints — balancing user needs, business requirements and tight deadlines.',
        research: {
          description: 'The project began with a structured user needs analysis to understand the target audience before any interface work.',
          methods: ['User Needs Analysis', 'Competitive Analysis']
        },
        process: ['Research', 'Define', 'Ideate', 'Design', 'System'],
        outcome: 'Delivered 40+ web screens, a visual identity and a mini design system — providing the development team with a comprehensive, ready-to-implement design foundation.',
        screens: []
      }
    }
  ]

};
