import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { FaTimes } from "react-icons/fa";
import SpotlightCard from "./SpotlightCard";
import Tilt from "./Tilt";

const projects = [
  {
    id: 1,
    title: "Assets Management System",
    tech: "HTML, CSS, JavaScript, Php, MySQL",
    image: "/ass.jpeg",
    description:
      "The Assets Management System is a web-based application developed to efficiently manage and maintain a company’s hardware and software assets. It allows users to track asset allocation, monitor usage, and manage the complete lifecycle of assets from purchase to disposal. The system provides a centralized platform to reduce manual errors and improve asset visibility across the organization. This project helped me strengthen my skills in full-stack development, database management, and building scalable web applications.",
  },
  {
    id: 2,
    title: "Hand Gesture Recognition",
    tech: "Python,Opencv",
    image: "/hand.jpeg",
    description:
      "The Hand Gesture Recognition system is an AI-based application that detects and interprets human hand gestures in real-time using a webcam. It uses computer vision techniques to track hand movements and classify gestures accurately. The system enables touchless interaction and can be extended to control applications or devices. This project helped me improve my skills in computer vision, machine learning, and real-time data processing.",
  },
  {
    id: 3,
    title: "AI-Powered Smart Disaster Response and Damage Assessment System",
    tech: "React,Tailwindcss, Python, Flesk",
    image: "/Sate.jpeg",
    description:
      "The AI-Powered Smart Disaster Response and Damage Assessment System is an intelligent application that analyzes satellite imagery to detect and classify damage caused by natural disasters. It uses deep learning models to identify affected areas and categorize damage levels such as minor, major, or destroyed. The system helps in faster decision-making and efficient disaster management. This project helped me enhance my knowledge in deep learning, image processing, and building AI-driven solutions.",
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-16"
    >
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-14">
          Projects
        </h2>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.05, y: -6 }}
              onClick={() => setActiveProject(project)}
              className="cursor-pointer"
            >
              <Tilt>
                <SpotlightCard className="p-0 h-full flex flex-col group block">
                  {project.image && (
                    <div className="w-full h-48 overflow-hidden rounded-t-xl border-b border-gray-200 dark:border-white/10 relative z-10">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-grow flex flex-col justify-between relative z-10">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Click to view details
                    </p>
                  </div>
                </SpotlightCard>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="
                bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20
                max-w-3xl w-full mx-4
                p-6 sm:p-8 rounded-xl relative shadow-2xl
                max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500
              "
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-gray-200/50 dark:bg-gray-800/50 rounded-full text-gray-600 dark:text-gray-400 hover:text-purple-500 transition-colors z-10"
                aria-label="Close modal"
              >
                <FaTimes />
              </button>

              {/* Modal Content */}
              <h3 className="text-2xl md:text-3xl font-bold text-purple-500 mb-6 pr-12">
                {activeProject.title}
              </h3>

              {activeProject.image && (
                <img 
                  src={activeProject.image} 
                  alt={activeProject.title} 
                  className="w-full h-auto rounded-xl mb-6 shadow-lg border border-gray-200 dark:border-white/10"
                />
              )}

              <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">
                <span className="font-semibold text-gray-900 dark:text-gray-300">
                  Technologies:
                </span>{" "}
                {activeProject.tech}
              </p>

              <p className="text-gray-800 dark:text-gray-300 text-lg leading-8 text-justify">
                {activeProject.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
