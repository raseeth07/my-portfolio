import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-lg border-t border-white/20 py-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
                © {new Date().getFullYear()} <span className="text-purple-400 font-bold">Raseeth</span>. All rights reserved.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">
                Built with React, Tailwind CSS & Framer Motion
            </p>
        </footer>
    );
}
