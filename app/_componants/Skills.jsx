'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
    SiNextdotjs, SiReact, SiJavascript, SiTypescript, SiRedux, SiTailwindcss,
    SiNodedotjs, SiExpress, SiStrapi, SiFirebase, SiCloudinary, SiPython,
    SiMongodb, SiPostgresql, SiGit, SiGithub, SiSocketdotio,
    SiPostman, SiVercel
} from "react-icons/si";

function Skills() {
    const aboutRef = useRef(null);
    const aboutInView = useInView(aboutRef, { threshold: 0.1 });


    const fadeInUp = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const cardAnimation = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: 'easeOut' }
        }
    };

    const ZustandIcon = SiReact;
    const frontendSkills = [
        { name: 'Next.js', Icon: SiNextdotjs, color: '#000000' },
        { name: 'React.js', Icon: SiReact, color: '#61DAFB' },
        { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
        { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
        { name: 'Redux', Icon: SiRedux, color: '#764ABC' },
        { name: 'TailwindCSS', Icon: SiTailwindcss, color: '#38BDF8' },
        { name: 'Zustand', Icon: ZustandIcon, color: '#FFB300' }, // custom
    ];

    const backendSkills = [
        { name: 'Node.js', Icon: SiNodedotjs, color: '#3C873A' },
        { name: 'Express.js', Icon: SiExpress, color: '#000000' },
        { name: 'Strapi', Icon: SiStrapi, color: '#8E75FF' },
        { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
        { name: 'Cloudinary', Icon: SiCloudinary, color: '#4285F4' },
        { name: 'Python', Icon: SiPython, color: '#3776AB' },
        { name: 'Socket.io', Icon: SiSocketdotio, color: '#010101' },

    ];

    const databaseSkills = [
        { name: 'MongoDB', Icon: SiMongodb, color: '#4FAA41' },
        { name: 'PostgreSQL', Icon: SiPostgresql, color: '#336791' },
        { name: 'Git', Icon: SiGit, color: '#F05032' },
        { name: 'GitHub', Icon: SiGithub, color: '#ffffff' },
        { name: 'Vercel', Icon: SiVercel, color: '#000000' },
        { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
    ];


    const SkillsCard = ({ title, skills, borderColor }) => (
        <motion.div
            className="w-full rounded-[24px] p-8 border shadow-[0px_6px_20px_#00000099]
                 bg-[#0a0a0a] flex flex-col items-center gap-8"
            style={{ borderColor }}
            variants={cardAnimation}
            whileHover={{ scale: 1.05 }}
        >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">  {title} </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                {skills.map(({ name, Icon, color }, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col items-center gap-3 cursor-default hover:scale-110 transition-all duration-300"
                    >
                        <Icon size={50} color={color} />
                        <span className="text-lg sm:text-xl font-semibold text-white">{name}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <motion.section
            id='skills'
            ref={aboutRef}
            className="w-full  py-[80px] sm:py-[100px] md:py-[120px]"
            initial="hidden"
            animate={aboutInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
        >
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="flex flex-col justify-center items-center w-fit mx-auto gap-[8px]
                     shadow-[0px_4px_15px_#00000066] border border-[#ffffff15]
                     rounded-[16px] p-[18px] sm:p-[22px] md:p-[26px]
                     bg-[linear-gradient(0deg,#0055fe20_0%,_#99999925_100%)]"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.08 }}
                >
                    <div
                        className="w-[80%] max-w-[180px] h-[3px]
                       bg-[linear-gradient(90deg,#0055ff00_0%,#0055ff_50%,_#0055ff00_100%)]
                       mx-auto mb-[12px]"
                    />
                    <div className="flex flex-row justify-center items-center w-[300px]">
                        <div className="w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] md:w-[10px] md:h-[10px]
                            border border-[#ffffffa0] rounded-full mr-[10px]" />
                        <span className="text-[20px] sm:text-[24px] md:text-[36px] font-dm-sans font-bold
                             leading-[28px] text-center text-white">
                            Skills
                        </span>
                    </div>
                </motion.div>
                <motion.div
                    className="flex flex-col justify-center items-center w-fit mx-auto gap-[8px]"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.08 }}
                >
                    <motion.div className=" mt-10 mb-6" variants={itemVariants}>
                        <h2 className=" text-center text-[32px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-white mb-4">
                            My <span className='text-[#0055fe]'>Technical</span> Skills and Expertise
                        </h2>
                    </motion.div>
                    <motion.p className=" text-center text-[14px] md:text-[16px] text-[#ffffff99] max-w-[600px] mx-auto" variants={itemVariants}>
                        I specialize in building modern, high-performance web applications using the latest technologies. My skill set includes
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-[70px]">
                    <SkillsCard title="Frontend Skills" skills={frontendSkills} borderColor="#38BDF8" />
                    <SkillsCard title="Backend Skills" skills={backendSkills} borderColor="#8E75FF" />
                    <SkillsCard title="Database & Tools
                    " skills={databaseSkills} borderColor="#4FAA41" />
                </div>
                <motion.div
                    className="w-full h-[1px] bg-[linear-gradient(90deg,#ffffff05_0%,#ffffff19_50%,_#ffffff05_100%)] 
                                               mx-auto mt-[80px]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                />

            </div>
        </motion.section>
    );
}

export default Skills;
