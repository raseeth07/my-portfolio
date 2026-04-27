import { motion } from "framer-motion";

const ShinyButton = ({ text = "Download CV", onClick, href, className = "" }) => {
    return (
        <motion.a
            href={href}
            onClick={onClick}
            download
            initial={{ "--x": "100%", scale: 1 }}
            animate={{ "--x": "-100%" }}
            whileTap={{ scale: 0.97 }}
            transition={{
                repeat: Infinity,
                repeatType: "loop",
                repeatDelay: 1,
                type: "spring",
                stiffness: 20,
                damping: 15,
                mass: 2,
                scale: {
                    type: "spring",
                    stiffness: 10,
                    damping: 5,
                    mass: 0.1,
                },
            }}
            className={`
        relative inline-block overflow-hidden rounded-md px-8 py-3 
        bg-[linear-gradient(110deg,#9333ea,45%,#c084fc,55%,#9333ea)] 
        bg-[length:200%_100%] 
        font-medium text-white transition-colors 
        focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-gray-50 
        ${className}
      `}
            style={{
                backgroundPosition: "var(--x) 0",
            }}
        >
            {/* We need to use CSS keyframes for the continuous shine or frame-motion's animate prop. 
            However, Tailwind's arbitrary values combined with motion values is tricky.
            Let's use a simpler approach: Standard Tailwind animate-shimmer.
        */}
            <span className="relative z-10 block text-center font-bold tracking-wide">
                {text}
            </span>
            {/* Overlay to handle the click/hover state better? No, the background handles it. */}
        </motion.a>
    );
};

export default ShinyButton;
