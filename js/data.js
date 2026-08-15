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
    linkedin: null, // URL not provided yet — placeholder
    bio: 'UX/UI Designer focused on creating intuitive digital experiences through user research, interface design and interactive prototyping.',
    about: [
      "I'm Anas Ben Yahia, a UX/UI Designer currently pursuing my Diploma in Digital Design at the Cités des Métiers et des Compétences Souss-Massa, specializing in UX Design.",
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
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Web',
      tags: ['UX Research', 'UI Design', 'Web', 'Academic'],
      description: 'A digital platform designed to help Moroccan students access school information, corrected exams and online course content — streamlining the academic information journey.',
      // Image provided by user — actual Behance mockup
      image: 'assets/images/projects/educloud.jpg',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      caseStudy: {
        intro: 'Educloud is a digital platform designed to facilitate access to educational resources for Moroccan students — centralizing school information, corrected exams and online learning content in a single intuitive interface.',
        challenge: 'Moroccan students face fragmented information sources when searching for school admissions details, past exam papers and online courses. There was no single, reliable platform addressing this multi-dimensional need.',
        research: {
          description: 'The design process started with an analysis of user needs and the competitive landscape to identify gaps in existing educational platforms.',
          methods: ['User Needs Analysis', 'Competitive Analysis']
        },
        process: ['Research', 'Define', 'Ideate', 'Prototype', 'Refine'],
        outcome: 'A clean, accessible web interface connecting Moroccan students to the educational resources they need — school listings, corrected exam archives and structured online courses.',
        screens: [
          { src: 'assets/images/projects/educloud.jpg', alt: 'Educloud — platform interface showing specialized communities section', caption: 'Educloud · Platform overview' }
        ]
      }
    },
    {
      id: 'kids-learn',
      index: '02',
      title: 'Kids Learn',
      category: 'UX/UI Design · Mobile App',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Mobile · Tablet',
      tags: ['UI Design', 'Mobile App', 'Education', 'Academic'],
      description: 'An interactive educational platform for children — designed to deliver learning through play across multiple devices with an intuitive, visually engaging interface.',
      image: 'assets/images/projects/kids-learn.jpg',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      caseStudy: {
        intro: 'Kids Learn is an interactive, multi-device educational platform designed for children. The design challenge was to make learning genuinely engaging and intuitive for a young audience, using visual communication, gamified interactions and a dark, playful interface.',
        challenge: 'Educational apps for children often fail to balance visual excitement with genuine usability. The goal was to create an experience that children can navigate independently while parents trust the content and structure.',
        research: {
          description: 'The design was informed by an understanding of children\'s learning behaviors, multi-device interaction patterns and age-appropriate interface principles.',
          methods: ['User Needs Analysis', 'Multi-platform Design Research']
        },
        process: ['Research', 'Define', 'Explore', 'Design', 'Prototype'],
        outcome: 'A cohesive UI/UX design system for a children\'s learning platform — built in Figma with interactive prototypes demonstrating core learning flows: Stories, Language, Math, Games and Art & Design modules.',
        screens: [
          { src: 'assets/images/projects/kids-learn.jpg', alt: 'Kids Learn — tablet interface showing subject categories with illustrated characters', caption: 'Kids Learn · Home screen — subject navigation' }
        ]
      }
    },
    {
      id: 'smartchef',
      index: '03',
      title: 'SmartChef',
      category: 'UX/UI Design · Mobile App',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'iOS · Mobile',
      tags: ['UI Design', 'Mobile App', 'Product Design'],
      description: 'A smart cooking companion app that uses ingredient scanning to generate personalized recipes — designed with a clean, accessible interface that simplifies the journey from fridge to meal.',
      image: 'assets/images/projects/smartchef.png',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      caseStudy: {
        intro: 'SmartChef is a mobile cooking companion that allows users to scan the ingredients they have available and receive personalized recipe suggestions. The design focus was on making the scan-to-meal flow frictionless and visually clear.',
        challenge: 'People often don\'t know what to cook with what they have. Existing recipe apps require users to know what they want to make — SmartChef flips this: start with your ingredients, discover your meal.',
        research: {
          description: 'Design research focused on cooking behavior, ingredient identification patterns and what makes a recipe discovery interface genuinely useful.',
          methods: ['User Needs Analysis', 'Competitive Analysis', 'UX Audit']
        },
        process: ['Research', 'Define', 'Ideate', 'Design', 'Prototype'],
        outcome: 'A clean, ingredient-first iOS mobile application with a scan flow, ingredient confirmation screen and recipe surfacing — designed in Figma with a white, nature-inspired interface using green as a primary accent.',
        screens: [
          { src: 'assets/images/projects/smartchef.jpg', alt: 'SmartChef — iPhone mockup showing ingredient scanning and confirmation screens', caption: 'SmartChef · Ingredient scan flow' }
        ]
      }
    },
    {
      id: 'barber-booking',
      index: '04',
      title: '1B Barber',
      category: 'UX/UI Design · Web App',
      year: '2025',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Web',
      tags: ['UI Design', 'Web App', 'Product Design', 'Arabic'],
      description: 'A premium barber appointment booking platform for the Moroccan market — designed with a bold black and amber identity, Arabic-first RTL layout and a streamlined booking experience.',
      image: 'assets/images/projects/barber.png',
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: true,
      caseStudy: {
        intro: '1B is a barber booking platform targeting the Moroccan market. The design combines a bold identity — black backgrounds with amber/yellow accents — with a fully Arabic RTL interface built for mobile-first booking flows.',
        challenge: 'The Moroccan barber market is fragmented and phone-booking reliant. 1B aims to create a premium digital booking experience that communicates trust and professionalism while remaining accessible to everyday users.',
        research: {
          description: 'Design research focused on Arabic RTL layout patterns, local booking behavior and what visual language communicates quality in the Moroccan service industry.',
          methods: ['User Needs Analysis', 'Competitive Analysis']
        },
        process: ['Research', 'Define', 'Explore', 'Design', 'Refine'],
        outcome: 'A visually striking web platform with an Arabic-first interface — bold typography, clear call-to-actions ("Book Your Barber") and a search-first flow connecting users to barbers by city and neighborhood.',
        screens: [
          { src: 'assets/images/projects/barber.jpg', alt: '1B Barber — web interface showing hero section with Arabic typography and search functionality', caption: '1B Barber · Hero & booking entry' }
        ]
      }
    },
    {
      id: 'logiflow',
      index: '05',
      title: 'Logiflow',
      category: 'Truck Management / Logistics SaaS',
      year: '2026',
      role: 'UX/UI Designer',
      tools: ['Figma'],
      platform: 'Web · Mobile',
      tags: ['SaaS', 'Logistics', 'Product Design'],
      description: 'A truck management platform designed to help logistics and transport businesses manage their fleet, operations and workflows more efficiently.',
      status: 'Coming Soon',
      hasImage: false
    },
    {
      id: 'pfe-internship',
      index: '06',
      title: 'PFE — Design System & Web Experience',
      category: 'UX/UI Design · Internship',
      year: '2026',
      role: 'UX/UI Design Intern',
      tools: ['Figma', 'Illustrator'],
      platform: 'Web',
      tags: ['Design System', 'UX Research', 'Visual Identity', 'Internship'],
      description: 'End-to-end UX/UI design project completed during my final internship — including user research, 40+ web screens and a foundational design system.',
      image: null,
      behanceUrl: 'https://www.behance.net/anasbenyahia',
      hasImage: false,
      caseStudy: {
        intro: 'During my PFE (Projet de Fin d\'Études) internship at Developpeur-Informatique.ma, I led the complete UX/UI design of a web product — from initial user research to high-fidelity screens and design system documentation.',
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
