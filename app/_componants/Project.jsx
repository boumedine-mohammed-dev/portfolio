'use client';

import React, { useRef } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import {
    SiNextdotjs,
    SiReact,
    SiTailwindcss,
    SiMongodb,
    SiCloudinary,
    SiNodedotjs,
    SiPython,
    SiPostgresql,
    SiExpress,
    SiStrapi,
    SiGithub,
    SiStripe,
    SiFirebase,
    SiRedux,
} from 'react-icons/si';
import { FiExternalLink } from 'react-icons/fi';

export default function ProjectsScroll() {
    const projects = [
        {
            id: 1,
            url: '/image/Ecommerce.png',
            title: "E-Commerce Platform",
            description:
                "An advanced e-commerce platform for women’s clothing with product management, cart, payments, and a modern UI.",
            link: "https://ecommerce-web-kohl.vercel.app",
            tech: [
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "Redux", Icon: SiRedux, color: "#764ABC" },
                // Material UI / Formik icons can be missing in some icon sets; use text fallback instead
                { name: "Material UI" },
                { name: "Formik" },
                { name: "Strapi", Icon: SiStrapi, color: "#8E75FF" },
                { name: "Cloudinary", Icon: SiCloudinary, color: "#4285F4" },
                { name: "Stripe", Icon: SiStripe, color: "#635BFF" },
                { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
            ],
        },
        {
            id: 2,
            url: '/image/CoursAi.png',
            title: "AI Education Platform",
            description:
                "A next-generation AI-powered education platform that provides personalized courses and video lessons.",
            link: "https://cours-ai-sand.vercel.app",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                // Clerk, Gemini, Stability, Neon, Drizzle may not have stable icons in react-icons.
                // We'll display them as text badges to avoid import errors.
                { name: "Clerk" },
                { name: "Gemini (AI)" },
                { name: "Stability AI" },
                { name: "Neon" },
                { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
                { name: "Drizzle ORM" },
            ],
        },
        {
            id: 3,
            url: '/image/Doctor.png',
            title: "Doctor Appointments",
            description:
                "A modern booking system where users can find doctors and book appointments easily and securely.",
            link: "https://doctor-appointment-8rsl.vercel.app",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "ShadCN UI" },
                { name: "Kinde" },
                { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
            ],
        },
        {
            id: 4,
            url: '/image/Search.png',
            title: "Player Finder Platform",
            description:
                "A platform to find and connect with players, featuring secure authentication and cloud storage.",
            link: "https://search-players-theta.vercel.app",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "Cloudinary", Icon: SiCloudinary, color: "#4285F4" },
                { name: "NextAuth" },
                { name: "ShadCN UI" },
                { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
            ],
        },
    ];
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };
    const fadeInUp = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    return (
        <div id='projects' className=" py-8 sm:py-12">
            {/* Section Header */}
            <motion.div
                className="flex flex-col justify-center items-center w-fit mx-auto gap-[8px]
                  shadow-[0px_4px_10px_#00000033] border border-[#ffffff15] 
                  rounded-[12px] p-[14px] sm:p-[18px] md:p-[22px] 
                  bg-[linear-gradient(0deg,#0055fe20_0%,_#99999925_100%)]"
                whileHover={{ scale: 1.05 }}
            >
                <div className="w-[80%] max-w-[150px] h-[2px] 
                        bg-[linear-gradient(90deg,#0055ff00_0%,#0055ff_50%,_#0055ff00_100%)] 
                        mx-auto mb-[10px]"></div>

                <div className="flex flex-row justify-center items-center w-[250px]">
                    <div
                        className="w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] md:w-[8px] md:h-[8px] 
                          border border-[#ffffffa0] rounded-full mr-[8px]"></div>
                    <span className="text-[16px] sm:text-[18px] md:text-[30px] font-dm-sans font-medium 
                           leading-[24px] text-center text-white">
                        My Projects
                    </span>
                </div>
            </motion.div>
            <motion.div
                className="flex flex-col justify-center items-center w-fit mx-auto gap-[8px]"
                variants={fadeInUp}
                whileHover={{ scale: 1.08 }}
            >
                <motion.div className=" mt-10 mb-6" variants={itemVariants}>
                    <h2 className=" text-center text-[33px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-white mb-4">
                        Recent <span className='text-[#0055fe]'>Project</span> Highlights
                    </h2>
                </motion.div>
                <motion.p className=" text-center text-[14px] md:text-[16px] text-[#ffffff99] max-w-[600px] mx-auto" variants={itemVariants}>
                    Latest Work I Completed That Demonstrates My Expertise in Building Modern Web Applications and Delivering an Exceptional User Experience
                </motion.p>
            </motion.div>


            {/* Horizontal Scroll Section */}
            <div className="max-w-[1200px] mx-auto mt-10">
                <HorizontalScrollCarousel cards={projects} />
            </div>
            <motion.div
                className="w-full h-[1px] bg-[linear-gradient(90deg,#ffffff05_0%,#ffffff19_50%,_#ffffff05_100%)] mx-auto mt-[80px]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true }}
            />

        </div>
    );
}

function HorizontalScrollCarousel({ cards }) {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });
    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

    return (
        <section ref={targetRef} className="relative h-[220vh]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-8 px-6">
                    {cards.map((card) => (
                        <motion.div
                            key={card.id}
                            className="group relative h-[520px] w-[520px] flex-shrink-0 overflow-hidden 
                 rounded-2xl shadow-xl border border-[#ffffff10]"
                            whileHover={{ scale: 1.04 }}
                            transition={{ duration: 0.35 }}
                        >
                            {/* Background Image */}
                            <div
                                style={{
                                    backgroundImage: `url(${card.url})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                                className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Dark Overlay */}
                            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                            {/* Content */}
                            <div className="absolute bottom-0 z-20 w-full p-6">
                                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 drop-shadow-md">
                                    {card.title}
                                </h3>
                                <p className="text-gray-300 text-sm sm:text-base mb-4 line-clamp-3">
                                    {card.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {card.tech.map((t, i) => {
                                        // Safe rendering: only render Icon if provided
                                        if (t.Icon) {
                                            const Icon = t.Icon;
                                            return (
                                                <div
                                                    key={i}
                                                    className="flex items-center gap-2 bg-black/30 border border-white/10 
                         px-3 py-1 rounded-full backdrop-blur-sm"
                                                >
                                                    <Icon size={18} color={t.color || "#fff"} />
                                                    <span className="text-xs sm:text-sm text-white">{t.name}</span>
                                                </div>
                                            );
                                        } else {
                                            // Text fallback badge for technologies with no icon
                                            return (
                                                <div
                                                    key={i}
                                                    className="text-xs sm:text-sm text-white bg-black/30 border border-white/10 
                         px-3 py-1 rounded-full backdrop-blur-sm"
                                                >
                                                    {t.name}
                                                </div>
                                            );
                                        }
                                    })}
                                </div>

                                {/* Preview Button */}
                                <a
                                    href={card.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-[#0055ff] hover:bg-[#0040d6] 
                           text-white px-4 py-2 rounded-lg transition duration-300"
                                >
                                    <FiExternalLink size={18} />
                                    Preview
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
