"use client";

import { motion } from "framer-motion";

export default function EdgeShape() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-[600px] h-[260px] bg-black rounded-tl-[40px] overflow-hidden"
        >
            {/* Blue gradient edge */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#00112a] via-transparent to-black opacity-70" />

            {/* Thin blue highlight */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-blue-600/30 to-transparent rounded-tl-[40px] blur-xl opacity-40" />

            {/* Optional subtle shadow */}
            <div className="absolute inset-0 rounded-tl-[40px] shadow-[0_0_40px_rgba(0,0,0,0.8)]" />
        </motion.div>
    );
}
