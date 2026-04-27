import { useTypewriter, Cursor } from "react-simple-typewriter";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import ShinyButton from "./ShinyButton";
import { Facss3, FaHtml5, FaJs, FaReact, FaNodeJs } from "react-icons/fa"; // Simplified imports for background icons matching installed version

export default function Home() {
  const [text] = useTypewriter({
    words: [
      "React Developer",
      "Full Stack Developer",
      "MCA Student",
      "Tech Enthusiast",
    ],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <Reveal>
        <div className="flex flex-col-reverse md:flex-row items-center gap-16">

          {/* LEFT SIDE – TEXT */}
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Raseeth</span>
            </h1>

            <p className="mt-4 text-2xl md:text-3xl bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent font-semibold h-10">
              {text}
              <Cursor cursorStyle="|" />
            </p>

            {/* Shiny Button */}
            <div className="mt-8 relative z-10 w-fit">
              <ShinyButton href="/resume.pdf" text="📄 Download CV" />
            </div>
          </div>

          {/* RIGHT SIDE – IMAGE (BIG & FULL IMAGE) */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[30rem]"
            >
              <motion.img
                src="/profile.png"
                alt="Raseeth"
                className="w-full h-full object-cover rounded-3xl drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                animate={{ y: [0, -20, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </div>

        </div>
        <div className="flex flex-col-reverse md:flex-row gap-12 md:gap-16 items-center"></div>
      </Reveal>
    </section>
  );
}

