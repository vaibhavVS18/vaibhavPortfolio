import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import logo from "../assets/logo.png";
// import { Link } from 'react-router-dom';

// Section order matches the order they render on the home page
const NAV_LINKS = [
  { label: "Experiences", id: "experiences" },
  { label: "Skills & Tech", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact me", id: "contact" },
];

const Header = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Close the mobile menu on Escape or on a click/tap outside the navbar
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);

    // These sections only exist on the home page. From a sub-route like
    // /projects or /justScan, go home first and let Home do the scrolling.
    if (pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav ref={navRef} className="theme-nav fixed top-0 left-0 w-full max-h-20 z-50 border-b border-b-gray-800 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]/80 backdrop-blur-md shadow-sm flex items-center justify-between">
      {/* Logo */}
      <motion.div className="relative flex flex-shrink-0 items-center ml-2">
        <a
          href="/"
          aria-label="Home"
          className="relative overflow-hidden border border-gray-500 rounded-full p-2 bg-transparent shadow-lg"
        >
          <img
            src={logo}
            className="relative z-10 rounded-full"
            width={50}
            height={50}
            alt="Logo"
          />

          {/* Shine animation */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full"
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
        </a>
      </motion.div>

      {/* Desktop nav links */}
      <div className="hidden lg:flex gap-6">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            className="text-gray-300 hover:text-purple-400 cursor-pointer"
            onClick={() => scrollToSection(link.id)}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Right side: social icons + mobile menu toggle */}
      <div className="flex items-center">
        <div className="m-2 flex items-center justify-center gap-2 text-xl text-gray-300 sm:m-4 sm:gap-4 sm:text-2xl">
          <a
            href="mailto:vaibhav.iiituna1111@gmail.com"
            title="Email me"
            aria-label="Email"
            className="text-[1.6rem] transition-all duration-300 hover:scale-110 hover:text-purple-400"
          >
            <MdEmail />
          </a>

          <a
            href="https://www.linkedin.com/in/vaibhav-sharma-90619a291/"
            title="Linkedin"
            target="_blank"
            aria-label="Linkedin"
            className="group relative inline-flex transition-all duration-300 hover:scale-110 hover:text-[#0A66C2]"
          >
            {/* Sits behind the icon so the knocked-out "in" reads white on hover */}
            <span className="pointer-events-none absolute inset-[7%] rounded-[15%] bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <FaLinkedin className="relative" />
          </a>

          <a
            href="https://github.com/vaibhavVS18"
            title="Github"
            target="_blank"
            aria-label="Github"
            className="theme-github transition-all duration-300 hover:scale-110 hover:text-white"
          >
            <FaGithub />
          </a>

          {/* <a href="#" target="_blank" aria-label="Instagram">
          <FaInstagram />
        </a> */}

          <a
            href="https://leetcode.com/u/VaibhavSharma_IIIT/"
            title="Leetcode"
            target="_blank"
            aria-label="Leetcode"
            className="transition-all duration-300 hover:scale-110 hover:text-[#FFA116]"
          >
            <SiLeetcode />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={theme === "light"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="theme-toggle rounded-full p-1.5 transition-all duration-300 hover:scale-110 hover:text-purple-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 cursor-pointer"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        {/* Hamburger — small screens only */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden mr-4 rounded-lg border border-gray-600 p-2 text-2xl text-gray-300 transition-colors hover:border-purple-400 hover:text-purple-400 cursor-pointer"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="theme-menu absolute top-full left-0 w-full lg:hidden border-b border-gray-800 bg-[#0b0616]/95 backdrop-blur-xl shadow-2xl"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="flex flex-col py-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="px-6 py-3 text-left text-gray-300 transition-colors hover:bg-white/5 hover:text-purple-400 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Header
