import React, { useEffect, useState } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./index.css";
import JustScan from "./pages/JustScan";
import AllProjects from "./pages/AllProjects";

function App() {
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <BrowserRouter>
      <div data-theme={theme} className="theme-root overflow-x-hidden text-stone-300">
        {/* Background */}
        <div className="theme-backdrop fixed inset-0 -z-10">
          <div className="theme-background absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
        </div>

        <div className="container mx-auto px-8">
          <Header theme={theme} onToggleTheme={toggleTheme} />

          {/* Routing */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/justScan" element={<JustScan />} />

          </Routes>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
