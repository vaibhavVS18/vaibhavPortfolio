import React, { useState } from "react";
import { HERO_CONTENT } from "../constants";
import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const containerVariants = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.5,
    },
  },
};

const childVariants = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const Hero = () => {
  // Collapsed on small screens only; always fully visible from lg up
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="pb-4 lg:mb-8">
      {/* hero div */}
      <div className="flex flex-wrap lg:flex-row-reverse">
        <div className="w-full lg:w-1/2">
          <div className="flex justify-center lg:p-8">
            <motion.div
              className="theme-profile-card relative bg-gradient-to-br from-black/20 to-[#291459]/30 backdrop-blur-md border border-white/50 rounded-3xl p-6 md:px-12 md:py-8 w-96 min-h-[500px] h-auto overflow-hidden flex flex-col items-center justify-center text-center"
              initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <div className="theme-profile-overlay absolute inset-0 bg-gradient-to-br from-black/10 to-transparent rounded-3xl"></div>

              {/* Glass shine animation */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 2,
                  delay: 1.2,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
              />

              <img
                src="/portfolio-image.jpg"
                alt="Profile"
                className="theme-profile-image h-40 w-40 rounded-full mb-4 object-cover object-top shadow-2xl"
              />

              <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">
                Vaibhav Sharma
              </h3>

              <p className="text-white/80 text-base mb-4 font-medium">
                AI Engineer Intern @Aragen Life Sciences | Ex-SDE Intern @SatviSolutions | Final Year @IIIT Una | Agentic AI & RAG Systems | Full Stack | DSA (C++)
              </p>

              <p className="text-white/60 text-sm mb-6 leading-relaxed max-w-xs">
                Passionate about building scalable applications and solving
                complex problems through efficient code.
              </p>

              <a
                href="https://www.linkedin.com/in/vaibhav-sharma-90619a291/"
                target="_blank"
                rel="noopener noreferrer"
                className="z-10"
              >
                <button                 className="theme-glass-button relative z-10 flex items-center gap-2 px-8 py-2.5 bg-white/20 hover:bg-white/30 border border-white/30 text-white rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer">
                  <span className="relative inline-flex">
                    {/* White fill behind the icon so the knocked-out "in" reads white */}
                    <span className="pointer-events-none absolute inset-[7%] rounded-[15%] bg-white" />
                    <FaLinkedin className="relative text-2xl text-[#0A66C2]" />
                  </span>
                  View Profile
                </button>
              </a>
            </motion.div>
          </div>
        </div>


        <div className="w-full lg:w-1/2">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-center lg:items-start mt-10"
          >
            <motion.h1
              variants={childVariants}
              className="pb-2 text-4xl tracking-tighter lg:text-8xl"
            >
              Vaibhav Sharma
            </motion.h1>
            <motion.span
              variants={childVariants}
              className="theme-hero-subtitle bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text
                        text-center lg:text-left text-lg sm:text-xl md:text-2xl lg:text-3xl
                        tracking-tight text-transparent"
            >
              AI & Software Engineer • Agentic AI & RAG • Full-Stack Development
            </motion.span>

            <motion.p
              variants={childVariants}
              className={`mt-2 max-w-lg xl:max-w-xl 2xl:max-w-2xl pt-5 text-xl leading-relaxed tracking-tighter lg:mb-2 lg:pb-5 lg:line-clamp-none ${expanded ? "" : "line-clamp-6"
                }`}
              dangerouslySetInnerHTML={{ __html: HERO_CONTENT }}
            />

            <motion.button
              variants={childVariants}
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              className="mt-2 mb-5 text-sm font-medium text-blue-400 hover:text-blue-300 lg:hidden cursor-pointer"
            >
              {expanded ? "Show less" : "Show more"}
            </motion.button>

            <motion.a
              variants={childVariants}
              href="https://drive.google.com/file/d/1hORtu_RIgzN_mxi5iIR4Bn514LIR-pDS/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="theme-resume-link bg-white rounded-full p-4 text-sm text-stone-800 mb-0 flex items-center gap-2"
            >
              <FiExternalLink />
              See my Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
