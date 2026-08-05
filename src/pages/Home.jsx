import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import Project from "../components/Project";
import Technology from "../components/Technology";
import Contact from "../components/Contact";
import Experience from "../components/Experience";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    fetch("https://trueseller-q39b.onrender.com");
    fetch("https://codchat-jvsc.onrender.com");
  }, []);

  // A navbar link clicked from a sub-route asks us to scroll to a section once mounted
  useEffect(() => {
    const id = location.state?.scrollTo;
    if (!id) return;

    // Let the sections lay out before measuring the scroll target
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);

    return () => clearTimeout(timer);
  }, [location.state]);

  return (
    <div className="mt-20">
      <Hero />
      <Experience />
      <Technology />
      <Project />
      <Contact />
    </div>
  );
}
