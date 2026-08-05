import React from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../constants/";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

// How many projects to feature on the home page before linking to the full list
const FEATURED_COUNT = 3;

const Project = () => {
  return (
    <div className="pb-4 border-t scroll-mt-18" id="projects">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 1.5 }}
        className="my-10 text-center text-4xl font-semibold"
      >
        Projects
      </motion.h2>

      <div>
        {PROJECTS.slice(0, FEATURED_COUNT).map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      {PROJECTS.length > FEATURED_COUNT && (
        <motion.div
          className="mt-6 mb-4 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/projects"
            className="group flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white/20"
          >
            See All Projects ({PROJECTS.length})
            <FiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Project;
