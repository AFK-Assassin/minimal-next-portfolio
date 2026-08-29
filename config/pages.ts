import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to my portfolio website.",
    metadata: {
      title: "Home",
      description: "Zunaid Mullick's Software Engineering portfolio website.",
    },
  },
  skills: {
    title: "Skills",
    description: "Technical skills, languages, tools, and databases.",
    metadata: {
      title: "Skills",
      description:
        "Zunaid Mullick's technical skills in Python, Flask, React, Node.js, Express, and MongoDB.",
    },
  },
  projects: {
    title: "Projects",
    description: "Full-stack web applications, AI projects, and APIs.",
    metadata: {
      title: "Projects",
      description: "Zunaid Mullick's projects in full-stack development and backend engineering.",
    },
  },
  contact: {
    title: "Contact",
    description: "Let's connect for Software Engineering and Backend opportunities.",
    metadata: {
      title: "Contact",
      description: "Contact Zunaid Mullick.",
    },
  },
  resume: {
    title: "Resume",
    description: "Zunaid Mullick's resume.",
    metadata: {
      title: "Resume",
      description: "Zunaid Mullick's software developer resume.",
    },
  },
  blogs: {
    title: "Blogs",
    description:
      "Articles and notes on web development, APIs, and AI engineering.",
    metadata: {
      title: "Blogs",
      description:
        "Zunaid Mullick's blog — thoughts on web development and backend engineering.",
    },
  },
  experience: {
    title: "Education & Journey",
    description: "Academic qualification, degree, and certifications timeline.",
    metadata: {
      title: "Education & Journey",
      description:
        "Zunaid Mullick's academic journey and professional certifications timeline.",
    },
  },
};
