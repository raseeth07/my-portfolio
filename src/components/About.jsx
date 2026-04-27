import { motion } from "framer-motion";
import Reveal from "./Reveal";


export default function About() {
  return (
    <section
      id="about"
      className="py-16 px-6 md:px-16"   // 👈 min-h-screen removed, padding reduced
    >
      <Reveal>
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-6"
        >
          About Me
        </motion.h2>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-800 dark:text-gray-300 text-justify leading-8"
        >
          I am Mohamed Abdul Raseeth, an enthusiastic MCA student currently
          pursuing my postgraduate studies at PET Engineering College with a
          strong passion for technology and software development. I completed
          my undergraduate degree in B.Sc. Computer Science from Sadakathullah
          Appa College, where I gained a solid foundation in programming and
          computer science concepts. I have strong knowledge in Python and Web
          Development, and I enjoy building efficient, user-friendly, and
          practical applications. Over time, I have developed various academic
          and personal projects using Python and modern web technologies, which
          enhanced my problem-solving and logical thinking skills. I am
          particularly interested in turning ideas into real-world solutions
          through clean and structured code. My project experience has helped
          me understand application workflows, backend logic, and basic
          database integration. I am a quick learner who constantly explores
          new tools and frameworks to stay updated with industry trends. I
          believe in continuous learning and improving my technical expertise
          every day. Along with technical skills, I value teamwork,
          communication, and professionalism. My career goal is to grow as a
          skilled software developer and contribute meaningfully to innovative
          and impactful technology projects.
        </motion.p>
      </Reveal>
    </section>
  );
}
