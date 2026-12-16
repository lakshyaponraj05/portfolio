export const PROMPT = "lakshya@portfolio:";

export const profile = {
  avatar: "LP",
  name: "Lakshya P",
  title: "Java Developer | CSBS Student",
  email: "lakshyahosur06@gmail.com",
  github: "github.com/lakshyaponraj05",
  linkedin: "https://www.linkedin.com/in/lakshyaponraj/",
  location: "Hosur, Tamil Nadu, India",
  bio: "Computer Science and Business Systems student passionate about Java development, problem-solving, and building practical applications. I have a basic understanding of Java, OOP, SQL, and computer networking. Currently strengthening my Data Structures and Algorithms skills and exploring backend development.",
  resume: "/Lakshya(1).pdf"
};

export interface Project {
  id: string;
  name: string;
  tech: string;
  desc: string;
  details: string;
  features: string[];
  link: string;
  category: string;
}

export const projects: Project[] = [
  {
    id: "java-calculator",
    name: "Java-Based Calculator Application",
    tech: "Java · OOP · Exception Handling",
    desc: "A console-based calculator application developed using Java to perform basic arithmetic operations.",
    details: "Designed and developed a modular calculator using a Calculator class. Applied object-oriented programming principles such as encapsulation and method design to create reusable code. Implemented exception handling to manage invalid inputs and division-by-zero errors.",
    features: [
      "Addition, subtraction, multiplication and division",
      "Object-oriented programming principles",
      "Encapsulation and modular code structure",
      "Exception handling for invalid inputs",
      "Division-by-zero error handling"
    ],
    link: "github.com/lakshyaponraj05",
    category: "java",
  },
  {
    id: "student-record-management",
    name: "Student Record Management System",
    tech: "Java · MySQL · JDBC · CRUD Operations",
    desc: "A console-based application for managing student records using Java and MySQL.",
    details: "Developing a student record management system that performs Create, Read, Update, and Delete operations. Uses JDBC to establish connectivity between Java and MySQL for persistent data storage. Designed a normalized database schema with primary key constraints to maintain data integrity.",
    features: [
      "Create student records",
      "View and retrieve student information",
      "Update existing student details",
      "Delete student records",
      "Java and MySQL connectivity using JDBC",
      "Database normalization and primary key constraints"
    ],
    link: "github.com/lakshyaponraj05",
    category: "java",
  },
];

export const skills = [
  { name: "Java", percent: 65 },
  { name: "Python", percent: 40 },
  { name: "SQL / MySQL", percent: 60 },
  { name: "Object-Oriented Programming", percent: 65 },
  { name: "Data Structures & Algorithms", percent: 60 },
  { name: "JDBC", percent: 45 },
  { name: "REST APIs", percent: 40 },
  { name: "HTML", percent: 50 },
  { name: "Git & GitHub", percent: 60 },
  { name: "Computer Networking", percent: 45 }
];

export const education = [
  {
    degree: "B.Tech - Computer Science and Business Systems",
    school: "R.M.D. Engineering College",
    year: "2024 - 2028",
    desc: "Currently pursuing undergraduate studies in Computer Science and Business Systems."
  },
  {
    degree: "Higher Secondary Education",
    school: "Maharishi Vidya Mandir Senior Secondary School",
    year: "Completed 2024",
    desc: "Completed Senior Secondary Education."
  }
];

export const certifications = [
  {
    name: "Java (Basic)",
    issuer: "HackerRank"
  },
  {
    name: "Python (Basic)",
    issuer: "HackerRank"
  },
  {
    name: "Introduction to SQL",
    issuer: "DataCamp"
  },
  {
    name: "Machine Learning with Python",
    issuer: "IBM"
  }
];

export const experience = [
  {
    role: "Cybersecurity Intern",
    company: "Arich Infotech Pvt. Ltd.",
    period: "June 2026 - July 2026",
    desc: "Gained basic knowledge of Linux commands, file permissions, networking protocols, client-server communication, firewalls, network security, and server hardening."
  }
];
