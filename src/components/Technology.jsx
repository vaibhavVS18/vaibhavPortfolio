import React from "react";
import { RiReactjsLine, RiTailwindCssFill } from "react-icons/ri";
import { TbBrandNextjs, TbBrandMongodb, TbTopologyStar3, TbBrain, TbPlugConnected } from "react-icons/tb";
import { FaNodeJs, FaJava, FaGitAlt, FaStar, FaDatabase } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import {
  SiFirebase,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiExpress,
  SiFastapi,
  SiSocketdotio,
  SiLangchain,
  SiOpenai,
  SiNeo4J,
  SiOpensearch,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiAmazonwebservices,
  SiCplusplus,
  SiLeetcode,
  SiCodechef,
  SiCodingninjas
} from "react-icons/si";
import { motion } from "framer-motion";

const iconVariants = (duration, delay = 0) => ({
  animate: {
    y: [0, -20, 10, 0],
    rotate: [0, 10, -10, 0],
    scale: [1, 1.15, 1, 1.1],
    transition: {
      duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "loop",
      delay,
    },
  },
});

const Technology = () => {
  const techStack = [
    // Languages
    { name: "C++", icon: <SiCplusplus className="text-5xl md:text-7xl text-blue-400" /> },
    { name: "Python", icon: <SiPython className="text-5xl md:text-7xl text-yellow-300" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-5xl md:text-7xl text-yellow-300" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-5xl md:text-7xl text-blue-500" /> },
    { name: "Java", icon: <FaJava className="text-5xl md:text-7xl text-red-500" /> },
    { name: "SQL", icon: <FaDatabase className="text-5xl md:text-7xl text-stone-300" /> },

    // Core specialization — AI / RAG + primary framework
    { name: "LLM Embeddings", icon: <TbBrain className="text-5xl md:text-7xl text-pink-400" /> },
    { name: "GraphRAG", icon: <TbTopologyStar3 className="text-5xl md:text-7xl text-violet-400" /> },
    { name: "RAG", icon: <TbTopologyStar3 className="text-5xl md:text-7xl text-indigo-400" /> },
    { name: "MCP", icon: <TbPlugConnected className="text-5xl md:text-7xl text-emerald-400" /> },
    { name: "Next.js", icon: <TbBrandNextjs className="text-5xl md:text-7xl text-white" /> },
    { name: "Neo4j", icon: <SiNeo4J className="text-5xl md:text-7xl text-sky-500" /> },
    { name: "OpenSearch", icon: <SiOpensearch className="text-5xl md:text-7xl text-cyan-400" /> },
    { name: "LangChain", icon: <SiLangchain className="text-5xl md:text-7xl text-emerald-400" /> },
    { name: "OpenAI", icon: <SiOpenai className="text-5xl md:text-7xl text-gray-100" /> },

    // Databases & Storage
    { name: "MongoDB", icon: <TbBrandMongodb className="text-5xl md:text-7xl text-green-600" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-5xl md:text-7xl text-sky-600" /> },
    { name: "Redis", icon: <SiRedis className="text-5xl md:text-7xl text-red-500" /> },
    { name: "Firebase", icon: <SiFirebase className="text-5xl md:text-7xl text-yellow-400" /> },

    // Frameworks & Backend
    { name: "React", icon: <RiReactjsLine className="text-5xl md:text-7xl text-cyan-400" /> },
    { name: "FastAPI", icon: <SiFastapi className="text-5xl md:text-7xl text-teal-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-5xl md:text-7xl text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-5xl md:text-7xl text-gray-300" /> },
    { name: "Socket.io", icon: <SiSocketdotio className="text-5xl md:text-7xl text-gray-200" /> },
    { name: "TailwindCSS", icon: <RiTailwindCssFill className="text-5xl md:text-7xl text-sky-400" /> },

    // Cloud & DevOps
    { name: "Git", icon: <FaGitAlt className="text-5xl md:text-7xl text-orange-600" /> },
    { name: "Docker", icon: <SiDocker className="text-5xl md:text-7xl text-blue-400" /> },
    { name: "Azure", icon: <VscAzure className="text-5xl md:text-7xl text-sky-500" /> },
    { name: "AWS", icon: <SiAmazonwebservices className="text-5xl md:text-7xl text-orange-400" /> },
  ];

  return (
    <div id="skills" className="pb-24 border-t scroll-mt-18">

      {/* MAIN HEADING */}
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 1.5 }}
        className="mt-15 mb-11 md:mb-15 text-center text-3xl md:text-4xl font-semibold"
      >
        Skills & Technologies
      </motion.h2>

      {/* Technical Skills */}
      <div className="mb-18">
        <h3 className="mb-8 text-center text-2xl md:text-3xl font-semibold">
          Technical Skills
        </h3>

        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {[
            {
              heading: "Languages",
              skills: "C/C++ (DSA), SQL, Python, JavaScript, TypeScript",
            },
            {
              heading: "Frameworks & Libraries",
              skills: "Next.js, React.js, AI Agents, MCP, RAG, LLM Embeddings, FastAPI, Tailwind CSS",
            },
            {
              heading: "Databases & Storage",
              skills: "MongoDB, Neo4j, PostgreSQL, Redis, Cloudinary, OpenSearch",
            },
            {
              heading: "Cloud & DevOps",
              skills: "Git, GitHub, Vercel, Docker, AWS, Microsoft Azure",
            },
            {
              heading: "APIs & Integrations",
              skills: "REST APIs, Google OAuth, Firebase, Tesseract OCR, Pusher, WebSockets",
            },
            {
              heading: "CS Fundamentals",
              skills: "Data Structures & Algorithms, OOP, System Design, ML & Deep Learning, DBMS, OS",
            },
          ].map(({ heading, skills }) => (
            <div
              key={heading}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4"
            >
              <h4 className="mb-2 text-sm md:text-base font-semibold text-blue-300">
                {heading}
              </h4>
              <p className="text-sm leading-relaxed text-gray-300">{skills}</p>
            </div>
          ))}
        </div>
      </div>

      {/* DSA SECTION */}
      <div
        className="mb-18 flex flex-col items-center text-center text-gray-300"
      >
        <div className="flex items-center gap-3 mb-4">
          <SiCplusplus className="text-3xl md:text-6xl text-blue-400" />
          <h3 className="text-base md:text-3xl font-semibold text-white">
            Data Structures & Algorithms (C++)
          </h3>
        </div>

        <p className="max-w-3xl text-sm sm:text-base text-gray-400 mb-4">
          • <span className="text-gray-200 font-medium">1500+ DSA Problems Solved in C++</span> across <span className="theme-leetcode-highlight text-yellow-400 font-medium">LeetCode</span>, <span className="theme-platform-name text-yellow-400 font-medium">CodeChef</span> & <span className="theme-platform-name">Coding Ninjas</span>
          <br />• <span className="text-gray-200 font-medium">2 <FaStar className="inline-block align-[-0.125em] text-yellow-400" /> Coder</span> on <span className="theme-platform-name text-yellow-400 font-medium">CodeChef</span> Contests
          <br />• <span className="text-gray-200 font-medium">Level 7 (200+ Problems Solved in 2024)</span> on <span className="theme-platform-name text-yellow-400 font-medium">Coding Ninjas</span> Platform
          <br />• Strong understanding of <span className="text-gray-200">Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, and STL</span>
        </p>

        <div className="flex flex-col md:flex-row gap-5 md:gap-6 justify-center items-center mt-4">
          <a
            href="https://leetcode.com/u/VaibhavSharma_IIIT/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-stone-500 rounded-full hover:bg-stone-800 hover:border-purple-400 transition-all duration-300 group"
          >
            <SiLeetcode className="text-2xl text-orange-400 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-stone-300 group-hover:text-purple-400">
              View LeetCode Profile
            </span>
          </a>

          <a
            href="https://www.codechef.com/users/vaibhav1818"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-stone-500 rounded-full hover:bg-stone-800 hover:border-purple-400 transition-all duration-300 group"
          >
            <SiCodechef className="text-2xl text-amber-600 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-stone-300 group-hover:text-purple-400">
              View CodeChef Profile
            </span>
          </a>

          <a
            href="https://www.naukri.com/code360/profile/d95b90e0-c06d-4850-a706-a8f87c85e988"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-stone-500 rounded-full hover:bg-stone-800 hover:border-purple-400 transition-all duration-300 group"
          >
            <SiCodingninjas className="text-lg text-orange-300 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium text-stone-300 group-hover:text-purple-400">
              View Coding Ninjas Profile
            </span>
          </a>
        </div>
      </div>

      {/* TECHNOLOGIES SECTION */}
      <h3
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 50 }}
        transition={{ duration: 1.2 }}
        className="text-center text-3xl font-semibold mb-12"
      >
        Technologies
      </h3>

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-10 justify-items-center">
        {techStack.map((tech, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300"
            variants={iconVariants(2 + index * 0.1, index * 0.1)}
            animate="animate"
          >
            {tech.icon}
            <p className="text-sm text-gray-300">{tech.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Technology;
