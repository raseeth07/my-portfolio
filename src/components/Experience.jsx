import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 px-6 md:px-16"
    >
      <Reveal>
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-14"
        >
          Experience
        </motion.h2>

        <div className="space-y-14 relative pl-8 border-l-2 border-purple-500/30">

          {/* INTERNSHIP EXPERIENCE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative bg-white/10 dark:bg-gray-900/10 backdrop-blur-lg border border-white/20 p-8 rounded-xl shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
          >
            <div className="absolute -left-[41px] top-8 w-5 h-5 bg-purple-500 rounded-full border-4 border-gray-100 dark:border-gray-900" />
            <h3 className="text-2xl font-semibold text-purple-500 mb-4">
              Internship Experience
            </h3>

            <p className="text-gray-800 dark:text-gray-300 text-lg leading-8 text-justify">
              I completed a 3-month internship at Jazoinfotech, where I gained
              strong hands-on experience in HTML, CSS, JavaScript, React,
              Tailwind CSS, PHP, and Laravel. I worked on real-time projects and
              contributed as a Frontend Developer for a hotel website, focusing
              on responsive design and modern UI development. This experience
              helped me understand real-world development workflows, teamwork,
              and professional coding practices.
            </p>
          </motion.div>

          {/* COURSE & CERTIFICATION */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative bg-white/10 dark:bg-gray-900/10 backdrop-blur-lg border border-white/20 p-8 rounded-xl shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
          >
            <div className="absolute -left-[41px] top-8 w-5 h-5 bg-purple-500 rounded-full border-4 border-gray-100 dark:border-gray-900" />
            <h3 className="text-2xl font-semibold text-purple-500 mb-4">
              Course & Certification
            </h3>

            <p className="text-gray-800 dark:text-gray-300 text-lg leading-8 text-justify">
              I completed a 1-month Full Stack Development course at Novitech,
              where I gained practical knowledge of both frontend and backend
              technologies. During this training, I worked on application-level
              concepts and strengthened my understanding of full-stack
              development. I successfully earned a certification upon course
              completion.
            </p>
          </motion.div>

        </div>
      </Reveal>
    </section>
  );
}
