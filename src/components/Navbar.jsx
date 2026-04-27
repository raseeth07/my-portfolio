import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./Magnetic";
import {
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  /* 🔹 Navbar blur on scroll */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* 🔹 Active nav highlight on scroll (scroll-spy) */
  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id));

    const onScroll = () => {
      const scrollPos = window.scrollY + 120;
      sections.forEach((sec) => {
        if (
          sec &&
          scrollPos >= sec.offsetTop &&
          scrollPos < sec.offsetTop + sec.offsetHeight
        ) {
          setActive(sec.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-4 left-1/2 transform -translate-x-1/2 w-[95%] md:w-[85%] z-50 transition-all duration-300 rounded-full
        ${scrolled
          ? "bg-white/70 dark:bg-gray-900/70 backdrop-blur-md shadow-lg border border-white/20"
          : "bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-transparent"}
      `}
    >
      <div className="flex justify-between items-center px-6 md:px-10 py-4">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Raseeth
        </h1>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex gap-6 font-medium text-gray-700 dark:text-gray-300">
          {links.map((link) => (
            <li key={link.id} className="relative z-10">
              <Magnetic>
                <div className="relative">
                  {active === link.id && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute inset-0 -z-10 bg-purple-500 rounded-full opacity-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <a
                    href={`#${link.id}`}
                    className={`block px-4 py-2 rounded-full transition-all duration-300 ${active === link.id
                      ? "text-purple-500 font-bold"
                      : "hover:text-purple-400"
                      }`}
                  >
                    {link.label}
                  </a>
                </div>
              </Magnetic>
            </li>
          ))}
        </ul>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-4 text-xl text-gray-700 dark:text-gray-300">
          {/* Dark / Light */}
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Socials */}
          <a href="https://github.com/raseeth07" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/abdulraseeth"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg rounded-2xl mx-4 mt-2 px-6 py-6 space-y-4 shadow-xl border border-white/20"
          >
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => {
                    setActive(link.id);
                    setMenuOpen(false);
                  }}
                  className={`block text-lg transition ${active === link.id
                    ? "text-purple-400"
                    : "text-gray-800 dark:text-gray-300 hover:text-purple-400"
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
