import codchatLogo from "../assets/projects/codchatLogo.png";
import truesellerLogo from "../assets/projects/truesellerLogo.png";
import justscanLogo from "../assets/projects/JustScanLogo1.png"
import yesLogo from "../assets/projects/yesLogo.png"
import satviLogo from "../assets/projects/satvi-symbol.png"
import aragenLogo from "../assets/projects/aragen-logo.jpg"
import fixMyLocalityLogo from "../assets/projects/fix_my_locality.png"

// Hero section about you
export const HERO_CONTENT = `I am <span class="text-blue-200 tracking-tight font-medium">Vaibhav Sharma</span>, a final-year engineering student at IIIT Una and an <span class="text-blue-200 tracking-tight font-medium">AI Engineer Intern at Aragen Life Sciences</span>. I build intelligent, full-stack applications using agentic AI, RAG systems, and modern web technologies.

Previously, I worked as an <span class="text-blue-200 tracking-tight font-medium">SDE Intern at Satvi Solutions</span>, developing a Hybrid GraphRAG platform with Next.js, FastAPI, Neo4j, PostgreSQL, and LLM embeddings. I also served as <span class="text-blue-200 tracking-tight font-medium">Full-Stack Developer and Tech Lead at YesCity</span>, leading production development and code reviews.

With <span class="text-blue-200 tracking-tight font-medium">1500+ DSA problems solved in C++</span>, I bring strong problem-solving skills and a product-first mindset to building reliable, scalable AI-driven applications.`;

//    //  work experiences 
// export const EXPERIENCES = [
//   {
//     title: "YesCity – Travel Assistance Platform",
//     year: "2025 - Present",
//     image: yesLogo,
//     role: "Full-Stack Intern → Now Leading Tech Team",
//     company: "YesCity",
//     description: `Started as a two-month Full-Stack Intern and now leading the development of YesCity — a platform that helps users discover city-specific activities, foods, and accommodations to enhance travel comfort. 
//     Worked on both frontend and backend (primarily backend) using Next.js 13+ App Router with custom API routes and MongoDB. 
//     Implemented secure user authentication using Firebase (OTP-based login), JWT tokens, and cookies for session handling. 
//     Integrated a RAG-based chatbot for personalized travel responses and real-time features such as group chat (Connect) and one-to-one chat (BuddyConnect) using Pusher. 
//     Additionally, built YesCity’s internal Analytics Dashboard using Next.js and MongoDB to monitor user interactions (clicks, category views, and engagement timelines) — helping the marketing team make data-driven decisions. 
//     Currently managing the tech team, assigning tasks, reviewing pull requests, and ensuring scalable, clean architecture.`,
//     technologies: [
//       "Next.js 13+ (App Router)",
//       "MongoDB",
//       "Firebase Authentication",
//       "JWT",
//       "Cookies",
//       "Pusher",
//       "React",
//       "Tailwind CSS"
//     ],
//     link: "https://www.linkedin.com/company/yes-city-ltd/posts/",
//     certificate: ""
//   }
// ];


// Your work experiences
export const EXPERIENCES = [

  {
    title: "Aragen Life Sciences – Agentic AI Retrosynthesis",
    year: "Oct 2026 - Present",
    image: aragenLogo,
    role: "AI Engineer Intern",
    company: "Aragen Life Sciences",
    description: `• Developing an Agentic AI retrosynthesis application with human-in-the-loop workflows and contextual memory.
• Using the MCP layer to wrap tools for AI agent-based chatbots, with RAG and query capabilities.
• Training machine learning models for chemical synthesis using XGBoost, ensemble learning, and advanced algorithms.`,
    technologies: [
      "Agentic AI",
      "MCP",
      "RAG",
      "LLMs",
      "Python",
      "XGBoost",
      "Machine Learning"
    ],
    link: "https://www.aragen.com",
    certificate: "",
    offerLetter: ""
  },
  {
    title: "Satvi Solutions – (GraphRAG, LLM-based ClapScore for ratings & comparison)",
    year: "Jan 2026 - Sep 2026 (9 months)",
    image: satviLogo,
    role: "SDE (Full Stack Development) Intern",
    company: "Satvi Solutions",
    description: `• Architected a Hybrid GraphRAG pipeline with a Neo4j knowledge graph modeling 1K+ subcategory nodes and edges for ClapScore, an entity intelligence and comparison platform.
• Implemented a RAG retrieval pipeline with LLM embeddings and OpenSearch, cutting response times from 16s to ~1–3s.
• Modeled cross-entity graph relationships in Neo4j using LLM embeddings for semantic subcategory clustering.
• Deployed via Docker on Azure, using PostgreSQL for storage and Redis for low-latency caching.
• Built 20+ REST API routes with a FastAPI (Python) backend, and the frontend with Next.js and Tailwind CSS.
• Implemented OTP authentication with Google OAuth and Microsoft OAuth for secure sign-in.`,
    technologies: [
      "GraphRAG",
      "Neo4j",
      "OpenSearch",
      "LLM Embeddings",
      "FastAPI",
      "Python",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Azure",
      "Tailwind CSS"
    ],
    link: "https://satvisolutions.com",
    certificate: "",
    offerLetter: "https://drive.google.com/file/d/1Y0i2qmKDYhvP0qWPAr12MikBqfbK0kZC/view?usp=sharing"
  },
  {
    title: "YesCity – Travel Assistance Platform",
    year: "Jul - Dec 2025 (6 months)",
    image: yesLogo,
    role: "FullStack Developer → Tech Lead",
    company: "YesCity",
    description: `• Integrated a RAG-based AI chatbot that improved personalized response accuracy by ~40%.
• Promoted from FullStack Developer to Tech Lead within 3 months — reviewed PRs, merged other interns' code, and handled production builds.
• Architected a scalable RESTful backend with Next.js 13+ App Router, MongoDB, Redis, and Cloudinary.
• Implemented secure authentication with Firebase OTP login, JWT session cookies, and Google OAuth.
• Led end-to-end development of the travel platform, serving 1500+ users across 30+ cities.
• Developed real-time group chat (Connect) and P2P BuddyConnect messaging using Pusher WebSockets.
• Built an internal Analytics Dashboard to track user engagement and support data-driven marketing decisions.`,
    technologies: [
      "RAG Chatbot",
      "Next.js 13+",
      "Pusher WebSockets",
      "MongoDB",
      "Redis",
      "Firebase Auth",
      "Google OAuth",
      "Cloudinary",
      "JWT",
      "Tailwind CSS"
    ],
    link: "https://www.linkedin.com/company/yes-city-ltd/posts/",
    certificate: "https://drive.google.com/file/d/1bYx8FIvP1ls3U2XDInoBc8UHlIb3Zbi-/view?usp=sharing"
  }

];

// Your projects
export const PROJECTS = [
  {
    title: "JustScan – Smart Entry Management System",
    image: justscanLogo,
    description:
      "An online ID based entry management system that replaces handwritten entry system. It uses validation of ID card and OCR for instant scanning using Tesseract.js and integrates intelligent organization setup from ID card photos. Automated entry/exit logging, real-time dashboards, attendance reminders via email, and comprehensive student management.",
    technologies: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Tesseract.js", "Passport.js", "Nodemailer"],
    link: "https://justscanpro.vercel.app",
    githubLink: "https://github.com/vaibhavVS18/JustScan"
  },
  {
    title: "CodChat – Real-time Project Collaboration Platform",
    image: codchatLogo,
    description:
      "CodChat is a real-time collaborative platform for developers to work together on projects. Users can create project rooms, add collaborators, and chat instantly while coding. CodChat integrates AI assistance directly into the chat, helping developers solve problems, generate code, and debug without leaving the discussion.It improves team programming and collaboration.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT", "OpenAI API"],
    link: "https://cod-chat-nine.vercel.app/",
    githubLink: "https://github.com/vaibhavVS18/CodChat"
  },

  {
    title: "TrueSeller – Connecting Local Sellers to Online Buyers",
    image: truesellerLogo,
    description:
      "A MERN-based platform to help local shopkeepers sell their products online easily without any technical skills. Shop owners can register, add their shop details, upload products with images and prices, and sell across India. Buyers can explore local products from different states, order with home delivery, and choose Cash on Delivery or online payment options.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "Cloudinary"],
    link: "https://trueseller.vercel.app/",
    githubLink: "https://github.com/vaibhavVS18/TrueSeller"

  },
  {
    title: "Fix My Locality – Civic Issue Management Platform",
    image: fixMyLocalityLogo,
    description:
      "A comprehensive civic issue reporting and management platform connecting citizens, workers, and administrators. It features secure phone-based OTP authentication, GPS-enabled complaint reporting with photo evidence, real-time status tracking, and role-based dashboards for workers and admins. The platform streamlines civic problem resolution with an efficient assignment and tracking system.",
    technologies: [
      "React 19",
      "Tailwind CSS 4",
      "Node.js",
      "Express.js 5",
      "MongoDB",
      "Twilio OTP",
      "Google GenAI"
    ],
    link: "https://fix-my-locality.vercel.app",
    githubLink: "https://github.com/Yaswantsoni1128/fix-my-locality",
    isGroup: true
  }
];

// Contact section - empty for privacy
export const CONTACT = {
  address: "",
  phoneNo: "",
  email: "",
};