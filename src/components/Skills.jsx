import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import Tilt from "./Tilt";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaPhp,
  FaLaravel,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiSqlite,
} from "react-icons/si";

const itemHover = {
  whileHover: { scale: 1.25 },
  transition: { type: "spring", stiffness: 250 },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 py-20 px-6 md:px-16"
    >
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-14">
          Skills
        </h2>

        {/* 3 COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">

          {/* FRONTEND */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <Tilt className="h-full">
              <SpotlightCard className="p-8 h-full">
                <h3 className="text-3xl font-semibold text-center text-purple-500 mb-8">
                  Frontend
                </h3>

                <div className="grid grid-cols-2 gap-10 text-center">
                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaHtml5 className="text-7xl text-orange-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">HTML</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaCss3Alt className="text-7xl text-blue-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">CSS</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaJs className="text-7xl text-yellow-400 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">JavaScript</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaReact className="text-7xl text-cyan-400 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">React</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer col-span-2">
                    <SiTailwindcss className="text-7xl text-sky-400 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">Tailwind CSS</p>
                  </motion.div>
                </div>
              </SpotlightCard>
            </Tilt>
          </motion.div>

          {/* BACKEND */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <Tilt className="h-full">
              <SpotlightCard className="p-8 h-full">
                <h3 className="text-3xl font-semibold text-center text-purple-500 mb-8">
                  Backend
                </h3>

                <div className="grid grid-cols-2 gap-10 text-center">
                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaPython className="text-7xl text-yellow-400 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">Python</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaPhp className="text-7xl text-indigo-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">PHP</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaLaravel className="text-7xl text-red-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">Laravel</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <FaNodeJs className="text-7xl text-green-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">Node.js</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer col-span-2">
                    <SiDjango className="text-7xl text-green-600 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">Django</p>
                  </motion.div>
                </div>
              </SpotlightCard>
            </Tilt>
          </motion.div>

          {/* DATABASE */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <Tilt className="h-full">
              <SpotlightCard className="p-8 h-full">
                <h3 className="text-3xl font-semibold text-center text-purple-500 mb-8">
                  Database
                </h3>

                <div className="grid grid-cols-2 gap-10 text-center">
                  <motion.div {...itemHover} className="cursor-pointer">
                    <SiMongodb className="text-7xl text-green-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">MongoDB</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer">
                    <SiMysql className="text-7xl text-blue-500 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">MySQL</p>
                  </motion.div>

                  <motion.div {...itemHover} className="cursor-pointer col-span-2">
                    <SiSqlite className="text-7xl text-gray-600 mx-auto" />
                    <p className="text-gray-800 dark:text-gray-300">SQLite</p>
                  </motion.div>
                </div>
              </SpotlightCard>
            </Tilt>
          </motion.div>

        </div>
      </Reveal>
    </section>
  );
}
