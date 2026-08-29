import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "muscle-fit-academy",
    companyName: "Muscle Fit Academy",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Scalable fitness academy management platform featuring user subscriptions, gym workout plans, JWT authentication, and interactive admin management dashboard.",
    githubLink: "https://github.com/AFK-Assassin/Muscle-fit-academy",
    techStack: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Javascript",
    ],
    startDate: new Date("2026-04-01"),
    endDate: new Date("2026-08-01"),
    companyLogoImg: "/Muscle-fit-academy.png",
    pagesInfoArr: [
      {
        title: "Academy Portal & Subscription Management",
        description:
          "User membership portal, tier subscription handling, gym workout routines, and secure transaction tracking.",
        imgArr: ["/Muscle-fit-academy.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Architected a scalable full-stack fitness academy management platform engineered to manage user memberships, workout routines, and gym class schedules effortlessly.",
        "Built secure RESTful APIs using Express.js and MongoDB under MVC architecture, enforcing JWT authentication and granular role-based access control.",
      ],
      bullets: [
        "Architected scalable fitness membership platform with JWT authentication and role-based access control.",
        "Developed RESTful APIs for membership plans, workout schedules, and subscription tracking using Express.js and MongoDB.",
        "Built dynamic React frontend using Vite with responsive component architecture and state management.",
      ],
    },
  },
  {
    id: "ai-code-reviewer",
    companyName: "AI Code Reviewer",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Full-stack AI-powered code review platform integrating Google's Gemini API for automated bug detection, refactoring advice, and code quality scoring.",
    githubLink: "https://github.com/AFK-Assassin/Code-Reviewer",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "Gemini API",
      "Prism.js",
      "Javascript",
    ],
    startDate: new Date("2026-05-01"),
    endDate: new Date("2026-06-01"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "Code Review Interface",
        description:
          "Interactive web-based code editor powered by Prism.js with real-time AI suggestions, bug analysis, and syntax highlighting.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Engineered a modern web application that automates code reviews by extracting code context and querying Google's Gemini API for instantaneous feedback.",
        "Features an interactive web-based code editor with Prism.js real-time syntax highlighting, streaming AI suggestions, bug detection, and code refactoring advice.",
      ],
      bullets: [
        "Engineered a full-stack AI-powered code review platform integrating Google’s Gemini API for automated bug detection and refactoring suggestions.",
        "Built an interactive code editor with Prism.js for real-time syntax highlighting, improving code readability and developer experience.",
        "Developed RESTful APIs using Express.js to process code submissions and deliver structured AI feedback efficiently.",
      ],
    },
  },
  {
    id: "resume-builder",
    companyName: "Interactive ATS Resume Builder",
    type: "Personal",
    category: ["Frontend", "Web Dev", "UI/UX"],
    shortDescription:
      "Dynamic web app enabling job seekers to generate, customize, and export professional ATS-ready resume templates with live rendering.",
    githubLink: "https://github.com/AFK-Assassin/Resume_Builder",
    techStack: [
      "React",
      "Javascript",
      "HTML 5",
      "CSS 3",
      "Tailwind CSS",
    ],
    startDate: new Date("2026-06-01"),
    endDate: new Date("2026-07-01"),
    companyLogoImg: "/resume-builder.png",
    pagesInfoArr: [
      {
        title: "Live Builder & PDF Exporter",
        description:
          "Real-time resume visual preview, custom field layout controls, and high-precision ATS-friendly PDF export.",
        imgArr: ["/resume-builder.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Designed and built an interactive resume builder web application that streamlines CV creation with real-time template customization and section control.",
        "Implemented dynamic state management and instant PDF export formatting, ensuring optimized layout structure for Applicant Tracking Systems (ATS).",
      ],
      bullets: [
        "Created dynamic form controls and live resume rendering using React and Tailwind CSS.",
        "Implemented real-time preview updating and customizable color themes/typography formatting.",
        "Built one-click PDF export functionality maintaining exact print-margin accuracy and ATS readability.",
      ],
    },
  },
  {
    id: "rentooz-rental-marketplace",
    companyName: "Rentooz – Rental Marketplace",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Full-stack peer-to-peer item rental and donation marketplace built with React, Flask, and SQLite featuring 6+ RESTful CRUD APIs and admin dashboard.",
    githubLink: "https://github.com/AFK-Assassin/Rentooz",
    techStack: [
      "React",
      "Flask",
      "Typescript",
      "Python",
      "SQLite",
      "JWT",
      "RESTful APIs",
    ],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-04-01"),
    companyLogoImg: "/rentooz.png",
    pagesInfoArr: [
      {
        title: "Marketplace & Admin Dashboard",
        description:
          "Centralized platform for item listings, peer-to-peer rental transactions, user authentication, and admin booking controls.",
        imgArr: ["/rentooz.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Rentooz is a complete item and property rental marketplace connecting owners, renters, and donors through a responsive React frontend and a Python Flask backend.",
        "Implements secure JWT authentication, SQLite relational database persistence, and an administrative control panel to manage user accounts, listings, and bookings.",
      ],
      bullets: [
        "Developed full-stack rental marketplace using React and Flask with secure JWT-based authentication and role-based access control.",
        "Designed and implemented 6+ RESTful CRUD APIs for user authentication, item listings, donation requests, and booking management.",
        "Built admin management dashboard to oversee users, rental items, and donation claims through a centralized control panel.",
      ],
    },
  },
  {
    id: "jarvis-voice-assistant",
    companyName: "Jarvis AI Voice Assistant",
    type: "Personal",
    category: ["Backend", "Web Dev"],
    shortDescription:
      "Python-based voice assistant that opens websites, plays music, reads news, and answers complex queries using speech recognition and Gemini API.",
    githubLink: "https://github.com/AFK-Assassin/Jarvis-Python-Voice-Assistant",
    techStack: [
      "Python",
      "Gemini API",
      "LLM Applications",
      "API Integration",
    ],
    startDate: new Date("2025-03-01"),
    endDate: new Date("2025-04-01"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "Voice Automation Interface",
        description:
          "Hands-free voice recognition, text-to-speech feedback, web automation, and conversational AI response engine.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built an intelligent Python voice assistant triggered by the wake word 'Jarvis', offering seamless hands-free desktop automation and conversational AI responses.",
        "Integrated SpeechRecognition for voice input, gTTS and Pygame for speech output, and OpenAI/Gemini APIs for natural language processing.",
      ],
      bullets: [
        "Developed hands-free voice control agent utilizing wake-word detection, SpeechRecognition, and gTTS audio playback.",
        "Integrated Gemini API for intelligent response generation, real-time news retrieval, and web query answering.",
        "Automated desktop tasks including browser website navigation, system command execution, and media control.",
      ],
    },
  },
  {
    id: "social-feed-api",
    companyName: "Social Feed REST API",
    type: "Personal",
    category: ["Backend"],
    shortDescription:
      "High-performance RESTful backend API powering real-time social media activity feeds, user posts, token authentication, and data pagination.",
    githubLink: "https://github.com/AFK-Assassin/feed-api-nodejs",
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "RESTful APIs",
      "JWT Authentication",
      "Javascript",
    ],
    startDate: new Date("2026-04-01"),
    endDate: new Date("2026-04-15"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "API Architecture & Feed Management",
        description:
          "Modular Express routing, MongoDB aggregation pipelines, cursor pagination, and token auth security.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Engineered a robust Node.js and Express backend API designed for handling user activity streams, post creation, image attachments, and comment interactions.",
        "Incorporated MongoDB database schemas with indexing for optimized feed pagination, JWT authentication middleware, and input validation security.",
      ],
      bullets: [
        "Built modular REST API endpoints for user feed aggregation, post CRUD operations, and comment threading.",
        "Secured routes with JWT token authentication, request payload validation, and password encryption using bcrypt.",
        "Optimized MongoDB query performance with cursor-based pagination and efficient indexing.",
      ],
    },
  },
  {
    id: "flask-blog-cms",
    companyName: "Flask Dynamic Blog & CMS",
    type: "Personal",
    category: ["Full Stack", "Backend", "Web Dev"],
    shortDescription:
      "Dynamic blog platform built with Flask and Flask-SQLAlchemy featuring user authentication, session security, and full CRUD blog management.",
    githubLink: "https://github.com/AFK-Assassin/faltu_blogs",
    techStack: [
      "Python",
      "Flask",
      "SQL",
      "SQLite",
      "HTML 5",
      "CSS 3",
      "Bootstrap",
    ],
    startDate: new Date("2025-04-01"),
    endDate: new Date("2025-04-25"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "Blog Platform & CMS Dashboard",
        description:
          "Article editor, reader publishing interface, user account security, and relational database persistence.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Developed a full-stack blogging platform and CMS using Flask and Flask-SQLAlchemy to provide content creators with account management and article publishing tools.",
        "Leverages secure bcrypt password hashing, session handling, database relationship mapping, and responsive Bootstrap templates.",
      ],
      bullets: [
        "Implemented user registration, login authentication, and secure session management using Flask-Login and Flask-SQLAlchemy.",
        "Created dynamic CRUD features allowing users to write, format, edit, publish, and delete blog posts.",
        "Styled responsive client-facing interfaces and admin control pages using HTML5, CSS3, and Bootstrap.",
      ],
    },
  },
  {
    id: "company-directories",
    companyName: "Enterprise Directory Portal",
    type: "Personal",
    category: ["Full Stack", "Web Dev"],
    shortDescription:
      "Organizational directory portal for managing company personnel, team structures, department rosters, and search filtering.",
    githubLink: "https://github.com/AFK-Assassin/Company-directories",
    techStack: [
      "Javascript",
      "Node.js",
      "Express.js",
      "HTML 5",
      "CSS 3",
    ],
    startDate: new Date("2025-11-01"),
    endDate: new Date("2025-11-15"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "Directory View & Search Engine",
        description:
          "Department directory search, employee records management, organizational hierarchy visualization.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Built a company directory management portal designed to streamline organizational record management, employee searches, and department hierarchy tracking.",
        "Features Express.js backend routing, client-side dynamic search filtering, and clean UI components for department management.",
      ],
      bullets: [
        "Developed REST endpoints to query, insert, and update employee and organizational department records.",
        "Built real-time search and filter controls to quickly navigate employee lists by department, role, or contact info.",
        "Designed intuitive responsive directory views with department breakdown statistics.",
      ],
    },
  },
  {
    id: "flask-qr-generator",
    companyName: "Flask QR Code Generator",
    type: "Personal",
    category: ["Backend", "Web Dev"],
    shortDescription:
      "Lightweight web application providing instant custom QR code generation, live previewing, and downloadable image output.",
    githubLink: "https://github.com/AFK-Assassin/flaskQR",
    techStack: [
      "Python",
      "Flask",
      "HTML 5",
      "CSS 3",
    ],
    startDate: new Date("2025-04-15"),
    endDate: new Date("2025-04-20"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "QR Generator Interface",
        description:
          "Dynamic QR matrix rendering, format size selection, live preview canvas, and PNG download options.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Created a web utility powered by Python Flask that converts plain text, website URLs, and contact info into custom QR codes instantly.",
        "Features live code rendering, customizable matrix colors/scaling, and one-click image download options for web and print use.",
      ],
      bullets: [
        "Developed Flask backend handlers to generate dynamic QR matrix images on-the-fly.",
        "Built clean web UI for user inputs, live preview generation, and size/format selection.",
        "Added downloadable PNG image export capability for instant offline utilization.",
      ],
    },
  },
  {
    id: "python-mini-projects",
    companyName: "Python & Flask Utilities Suite",
    type: "Personal",
    category: ["Backend", "Web Dev"],
    shortDescription:
      "Curated collection of practical Python web applications and micro-services highlighting web automation, APIs, and backend algorithms.",
    githubLink: "https://github.com/AFK-Assassin/mini_projects",
    techStack: [
      "Python",
      "Flask",
      "Bootstrap",
      "HTML 5",
      "CSS 3",
    ],
    startDate: new Date("2025-05-01"),
    endDate: new Date("2025-05-15"),
    companyLogoImg: "/github-placeholder.svg",
    pagesInfoArr: [
      {
        title: "Utilities Suite Overview",
        description:
          "Hands-on web apps, data processing utilities, web scrapers, and Flask micro-services showcase.",
        imgArr: ["/github-placeholder.svg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Assembled a comprehensive suite of hands-on Python and Flask web applications designed to master full-stack backend development and API integration.",
        "Includes mini web tools, automation scripts, web scrapers, and interactive UI utilities built using Flask and Bootstrap.",
      ],
      bullets: [
        "Developed multiple lightweight web micro-apps utilizing Flask routing, Jinja2 templating, and Bootstrap layout grids.",
        "Built modular Python automation scripts for data extraction, web parsing, and utility processing.",
        "Demonstrated clean code structure, separation of concerns, and full-stack Python deployment patterns.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);


