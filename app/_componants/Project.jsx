'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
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

const ONE_SECOND = 1000;
const AUTO_DELAY = ONE_SECOND * 10;
const DRAG_BUFFER = 50;
const SPRING_OPTIONS = {
    type: "spring",
    mass: 3,
    stiffness: 400,
    damping: 50,
};

const ProjectCard = ({ card, isActive }) => {
    return (
        <motion.div
            className="group relative h-[400px] w-[350px] md:h-[520px] md:w-[520px] flex-shrink-0 overflow-hidden 
                       rounded-2xl shadow-xl border border-[#ffffff10] mx-auto"
            whileHover={{ scale: 1.04 }}
            animate={{
                scale: isActive ? 0.95 : 0.85,
            }}
            transition={SPRING_OPTIONS}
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
            <div className="absolute bottom-0 z-20 w-full p-3 sm:p-4 lg:p-6">
                <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-white mb-1 sm:mb-2 drop-shadow-md">
                    {card.title}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm lg:text-base mb-2 sm:mb-3 lg:mb-4 line-clamp-2 sm:line-clamp-3">
                    {card.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-3 lg:mb-4">
                    {card.tech.map((t, i) => {
                        // Safe rendering: only render Icon if provided
                        if (t.Icon) {
                            const Icon = t.Icon;
                            return (
                                <div
                                    key={i}
                                    className="flex items-center gap-1 sm:gap-2 bg-black/30 border border-white/10 
                                               px-2 py-1 sm:px-3 rounded-full backdrop-blur-sm"
                                >
                                    <Icon size={14} className="sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px]" color={t.color || "#fff"} />
                                    <span className="text-[10px] sm:text-xs lg:text-sm text-white">{t.name}</span>
                                </div>
                            );
                        } else {
                            // Text fallback badge for technologies with no icon
                            return (
                                <div
                                    key={i}
                                    className="text-[10px] sm:text-xs lg:text-sm text-white bg-black/30 border border-white/10 
                                               px-2 py-1 sm:px-3 rounded-full backdrop-blur-sm"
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
                    className="flex items-center gap-1 sm:gap-2 bg-[#0055ff] hover:bg-[#0040d6] 
                               text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg transition duration-300 text-xs sm:text-sm lg:text-base w-fit"
                >
                    <FiExternalLink size={14} className="sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px]" />
                    Preview
                </a>
            </div>
        </motion.div>
    );
};

const ProjectsCards = ({ projects, cardIndex }) => {
    return (
        <>
            {projects.map((card, idx) => {
                return (
                    <motion.div
                        key={card.id}
                        className="aspect-auto w-screen shrink-0 flex items-center justify-center px-4"
                    >
                        <ProjectCard
                            card={card}
                            isActive={cardIndex === idx}
                        />
                    </motion.div>
                );
            })}
        </>
    );
};

const Dots = ({ cardIndex, setCardIndex, projects }) => {
    return (
        <div className="mt-4 flex w-full justify-center gap-2">
            {projects.map((_, idx) => {
                return (
                    <button
                        key={idx}
                        onClick={() => setCardIndex(idx)}
                        className={`h-3 w-3 rounded-full transition-colors ${idx === cardIndex ? "bg-[#0055ff]" : "bg-gray-500"
                            }`}
                    />
                );
            })}
        </div>
    );
};

const GradientEdges = () => {
    return (
        <>
            <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-r from-black/50 to-black/0" />
            <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-l from-black/50 to-black/0" />
        </>
    );
};

export default function ProjectsScroll() {
    const [cardIndex, setCardIndex] = useState(0);
    const dragX = useMotionValue(0);

    const projects = [
        {
            id: 5,
            url: '/image/budz.png',
            title: "Budz DZ Restaurant Website (Rebuilt)",
            description:
                "Rebuilt and modernized the Budz DZ restaurant website using a custom MERN stack. This version focuses on speed, scalability, and modern UI, replacing the original WordPress build.",
            link: "https://budz-dz.com",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "TailwindCSS", Icon: SiTailwindcss, color: "#06B6D4" },
                { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
                { name: "Express", Icon: SiExpress, color: "#000000" },
                { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
                { name: "Cloudinary", Icon: SiCloudinary, color: "#4285F4" },
                { name: "GitHub", Icon: SiGithub, color: "#181717" },
            ],
        },
        {
            id: 6,
            url: '/image/Sports.png', // Screenshot path
            title: "Galactical Pharm – Sports Nutrition Brand (Rebuilt)",
            description:
                "A modern rebuild of Galactical Pharm's e-commerce platform, showcasing premium supplements with a fast Next.js frontend, secure payments, and scalable backend.",
            link: "https://galacticalpharm.com",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "TailwindCSS", Icon: SiTailwindcss, color: "#06B6D4" },
                { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
                { name: "Express", Icon: SiExpress, color: "#000000" },
                { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
                { name: "Stripe", Icon: SiStripe, color: "#008CDD" },
                { name: "GitHub", Icon: SiGithub, color: "#181717" },
            ],
        },

        {
            id: 7,
            url: '/image/kawtherbenouis.png', // Screenshot path
            title: "Kawther Benouis – Personal Writing Platform (Rebuilt)",
            description:
                "A redesigned platform for Kawther Benouis, showcasing thoughtful articles, journals, and premium subscription content. Built with a modern React/Next.js stack for speed and a clean reading experience.",
            link: "https://kawtherbenouis.com",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "TailwindCSS", Icon: SiTailwindcss, color: "#06B6D4" },
                { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
                { name: "Express", Icon: SiExpress, color: "#000000" },
                { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
                { name: "Stripe", Icon: SiStripe, color: "#008CDD" },
                { name: "GitHub", Icon: SiGithub, color: "#181717" },
            ],
        },

        {
            id: 8,
            url: '/image/auto.png', // Screenshot path
            title: "RZ Auto – Mobile Car Detailing Service (Rebuilt)",
            description:
                "A sleek, responsive website for RZ Auto, a mobile car detailing company in France. Rebuilt for speed, SEO, and modern UI/UX with booking and service showcase sections.",
            link: "https://rz-auto.fr",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "TailwindCSS", Icon: SiTailwindcss, color: "#06B6D4" },
                { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
                { name: "Express", Icon: SiExpress, color: "#000000" },
                { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
                { name: "GitHub", Icon: SiGithub, color: "#181717" },
            ],
        },
        {
            id: 9,
            url: '/image/lavue.png', // Screenshot path
            title: "LaVue Lengnau – Modern Terrace Villas (Rebuilt)",
            description:
                "A luxury real estate project website rebuilt with a modern tech stack to showcase 14 terrace villas in Lengnau, Bern. Features include dynamic property pages, SEO optimization, and a high-performance backend.",
            link: "https://lavue-lengnau.ch",
            tech: [
                { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "TailwindCSS", Icon: SiTailwindcss, color: "#06B6D4" },
                { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
                { name: "Express", Icon: SiExpress, color: "#000000" },
                { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
                { name: "GitHub", Icon: SiGithub, color: "#181717" },
            ],
        },

        {
            id: 1,
            url: '/image/Ecommerce.png',
            title: "E-Commerce Platform",
            description:
                "An advanced e-commerce platform for women's clothing with product management, cart, payments, and a modern UI.",
            link: "https://ecommerce-web-kohl.vercel.app",
            tech: [
                { name: "React", Icon: SiReact, color: "#61DAFB" },
                { name: "Redux", Icon: SiRedux, color: "#764ABC" },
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


    const onDragEnd = () => {
        const x = dragX.get();
        if (x <= -DRAG_BUFFER && cardIndex < projects.length - 1) {
            setCardIndex((pv) => pv + 1);
        } else if (x >= DRAG_BUFFER && cardIndex > 0) {
            setCardIndex((pv) => pv - 1);
        }
    };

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
        <div id='projects' className="py-8 sm:py-12">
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
                <motion.div className="mt-10 mb-6" variants={itemVariants}>
                    <h2 className="text-center text-[33px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-white mb-4">
                        Recent <span className='text-[#0055fe]'>Project</span> Highlights
                    </h2>
                </motion.div>
                <motion.p className="text-center text-[14px] md:text-[16px] text-[#ffffff99] max-w-[600px] mx-auto" variants={itemVariants}>
                    Latest Work I Completed That Demonstrates My Expertise in Building Modern Web Applications and Delivering an Exceptional User Experience
                </motion.p>
            </motion.div>

            {/* Swipe Carousel Section */}
            <div className="w-full mx-auto mt-16 relative overflow-hidden py-8">
                <motion.div
                    drag="x"
                    dragConstraints={{
                        left: 0,
                        right: 0,
                    }}
                    style={{
                        x: dragX,
                    }}
                    animate={{
                        translateX: `-${cardIndex * 100}%`,
                    }}
                    transition={SPRING_OPTIONS}
                    onDragEnd={onDragEnd}
                    className="flex cursor-grab items-center active:cursor-grabbing"
                >
                    <ProjectsCards projects={projects} cardIndex={cardIndex} />
                </motion.div>

                <Dots cardIndex={cardIndex} setCardIndex={setCardIndex} projects={projects} />
                <GradientEdges />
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