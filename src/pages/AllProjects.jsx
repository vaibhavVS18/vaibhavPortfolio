import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PROJECTS } from "../constants/index";
import { FiArrowLeft } from "react-icons/fi";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import useSeo from "../hooks/useSeo";

const AllProjects = () => {
  const { pathname } = useLocation();

  useSeo({
    title: "Projects | Vaibhav Sharma — Full Stack & AI Developer",
    description:
      "Full stack and AI projects by Vaibhav Sharma — JustScan (Tesseract OCR entry management), CodChat (real-time collaboration), TrueSeller (MERN marketplace) and Fix My Locality.",
    path: "/projects",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="min-h-screen mt-20 pb-10">
      {/* Back to home */}
      <div className="pt-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-stone-400 transition-colors hover:text-purple-400"
        >
          <FiArrowLeft className="text-base transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-6 mb-3 text-center text-4xl font-semibold"
      >
        All Projects
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mb-10 text-center text-stone-400"
      >
        {PROJECTS.length} projects — full stack, AI/RAG, and real-time applications.
      </motion.p>

      <div>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};

export default AllProjects;
