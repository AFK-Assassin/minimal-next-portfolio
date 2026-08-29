import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "Python",
    description:
      "Powerful language for backend engineering, RESTful APIs, and AI integrations.",
    rating: 5,
    icon: Icons.python,
  },
  {
    name: "JavaScript",
    description:
      "Core language for interactive full-stack web applications and dynamic client UI.",
    rating: 5,
    icon: Icons.javascript,
  },
  {
    name: "React",
    description:
      "Building dynamic, component-driven user interfaces with state and routing.",
    rating: 5,
    icon: Icons.react,
  },
  {
    name: "Node.js",
    description:
      "Asynchronous server-side runtime for building scalable network applications.",
    rating: 5,
    icon: Icons.nodejs,
  },
  {
    name: "Express.js",
    description:
      "Fast, minimalist web framework for building secure REST APIs and microservices.",
    rating: 5,
    icon: Icons.express,
  },
  {
    name: "Flask",
    description:
      "Lightweight Python web framework for scalable backends and RESTful API endpoints.",
    rating: 5,
    icon: Icons.flask,
  },
  {
    name: "MongoDB",
    description:
      "Document-oriented NoSQL database for flexible data modeling and fast queries.",
    rating: 5,
    icon: Icons.mongodb,
  },
  {
    name: "SQLite",
    description:
      "Self-contained, serverless relational SQL database engine.",
    rating: 4,
    icon: Icons.sqlite,
  },
  {
    name: "Tailwind CSS",
    description:
      "Utility-first CSS framework for rapid UI development and custom styling.",
    rating: 5,
    icon: Icons.tailwindcss,
  },
  {
    name: "Vite",
    description:
      "Next-generation frontend tool for lightning-fast build and development server setup.",
    rating: 5,
    icon: Icons.vite,
  },
  {
    name: "HTML 5",
    description:
      "Semantic markup language for structuring clean, accessible web content.",
    rating: 5,
    icon: Icons.html5,
  },
  {
    name: "CSS 3",
    description:
      "Modern styling, flexbox/grid layouts, and responsive CSS design.",
    rating: 5,
    icon: Icons.css3,
  },
  {
    name: "Bootstrap",
    description:
      "Popular CSS framework for building responsive, mobile-first websites.",
    rating: 4,
    icon: Icons.bootstrap,
  },
  {
    name: "Git & GitHub",
    description:
      "Version control system and code repository management for modern software.",
    rating: 5,
    icon: Icons.git,
  },
  {
    name: "Postman",
    description:
      "API platform for designing, testing, and documenting RESTful web services.",
    rating: 5,
    icon: Icons.postman,
  },
  {
    name: "VS Code",
    description:
      "Feature-packed source-code editor optimized for full-stack web development.",
    rating: 5,
    icon: Icons.vscode,
  },
  {
    name: "Netlify",
    description:
      "Platform for automated web deployment, CI/CD, and serverless hosting.",
    rating: 4,
    icon: Icons.netlify,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);

