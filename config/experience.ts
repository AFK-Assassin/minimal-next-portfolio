import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "makaut-btech",
    position: "B.Tech in Computer Science and Engineering",
    company: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    location: "Kolkata, India",
    startDate: new Date("2021-09-01"),
    endDate: new Date("2025-06-01"),
    description: [
      "Graduated with B.Tech degree in Computer Science and Engineering (CGPA: 7.38/10).",
      "Specialized in core software engineering concepts: Data Structures & Algorithms, Database Systems, Web Technologies, and AI Applications.",
      "Developed full-stack capstone projects using Python, React, Flask, Node.js, Express.js, and MongoDB/SQLite.",
    ],
    achievements: [
      "Achieved a cumulative CGPA of 7.38 / 10 in Computer Science and Engineering.",
      "Completed comprehensive coursework in Data Structures, Algorithms, DBMS, Operating Systems, and Software Engineering.",
      "Built multiple production-ready web applications incorporating secure RESTful APIs, MVC architecture, and JWT authentication.",
      "Earned certifications in Google AI Essentials, Google Prompt Engineering, and IBM Data Science.",
    ],
    skills: ["Python", "Javascript", "React", "Node.js", "MongoDB", "SQLite"],
    logo: "/profile-img.png",
  },
  {
    id: "st-thomas-high-school",
    position: "Higher Secondary (ISC)",
    company: "St. Thomas High School",
    location: "Kolkata, India",
    startDate: new Date("2019-06-01"),
    endDate: new Date("2021-05-01"),
    description: [
      "Completed Higher Secondary (ISC) education with focus on Science, Mathematics, and Computer Science.",
      "Achieved 76.5% overall score in ISC examinations.",
    ],
    achievements: [
      "Secured 76.5% marks in Higher Secondary (ISC) examinations.",
      "Built strong foundational knowledge in Mathematics, Physics, Chemistry, and Computer Science.",
    ],
    skills: ["HTML 5", "CSS 3", "Javascript"],
    logo: "/profile-img.png",
  },
  {
    id: "certifications",
    position: "Professional Certifications",
    company: "Google & IBM",
    location: "Online",
    startDate: new Date("2024-01-01"),
    endDate: "Present",
    description: [
      "Google AI Essentials – Google (2026)",
      "Start Prompting Like a Pro – Google (2026)",
      "What is Data Science? – IBM (2024)",
    ],
    achievements: [
      "Google AI Essentials – Google (2026)",
      "Start Prompting Like a Pro – Google (2026)",
      "What is Data Science? – IBM (2024)",
    ],
    skills: ["Python", "LLM Applications", "API Integration"],
    logo: "/profile-img.png",
  },
];
