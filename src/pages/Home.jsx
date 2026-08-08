import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import Project from "../components/Project";
import Technology from "../components/Technology";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import useSeo from "../hooks/useSeo";

export default function Home() {
  const location = useLocation();

  useSeo({
    title: "Vaibhav Sharma | Full Stack & AI/RAG Developer | IIIT Una",
    description:
      "Vaibhav Sharma — Full Stack & AI/RAG developer from IIIT Una. SDE (Full Stack) at Satvi Solutions, ex-Tech Lead at YesCity. Building GraphRAG systems with Neo4j, Next.js and FastAPI. 1500+ DSA problems in C++.",
    path: "/",
  });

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
