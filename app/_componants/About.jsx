'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function About() {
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

    const slideInLeft = {
        hidden: { x: -100, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const slideInRight = {
        hidden: { x: 100, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <motion.section
            ref={aboutRef}
            className="w-full max-w-full overflow-x-hidden  py-[40px] sm:py-[60px] md:py-[100px]"
            initial="hidden"
            animate={aboutInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
        >
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-4">

                {/* Top Line */}
                <motion.div
                    className="w-full h-[1px] overflow-hidden bg-[linear-gradient(90deg,#ffffff05_0%,#ffffff19_50%,_#ffffff05_100%)] mx-auto mb-[60px]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                />

                {/* About Badge */}
                <motion.div
                    className="flex flex-col justify-center items-center w-full max-w-[250px] mx-auto gap-[8px]
                               shadow-[0px_4px_10px_#00000033] border border-[#ffffff15] 
                               rounded-[12px] p-[14px] sm:p-[18px] md:p-[22px] 
                               bg-[linear-gradient(0deg,#0055fe20_0%,_#99999925_100%)]"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05 }}
                >
                    <div className="w-[80%] max-w-[150px] h-[2px] 
                                    bg-[linear-gradient(90deg,#0055ff00_0%,#0055ff_50%,_#0055ff00_100%)] 
                                    mx-auto mb-[10px]">
                    </div>

                    <div className="flex flex-row justify-center items-center w-full max-w-[250px]">
                        <div className="w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] md:w-[8px] md:h-[8px] 
                                        border border-[#ffffffa0] rounded-full mr-[8px]">
                        </div>
                        <span id='about' className="text-[16px] sm:text-[18px] md:text-[30px] font-dm-sans font-medium 
                                         leading-[24px] text-center text-white">
                            About
                        </span>
                    </div>

                </motion.div>
                <motion.div
                    className="flex flex-col justify-center items-center w-fit mx-auto gap-[8px]
                                
                               "
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05 }}
                >
                    <motion.div className=" mt-10 mb-6" variants={itemVariants}>
                        <h2 className=" text-center text-[32px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-white mb-4">
                            Meet <span className='text-[#0055fe]'>The</span> Developer
                        </h2>
                    </motion.div>
                    <motion.p className=" text-center text-[14px] md:text-[16px] text-[#ffffff99] max-w-[600px] mx-auto" variants={itemVariants}>
                        Learn more about who I am, what I do, and how I bring ideas to life
                    </motion.p>
                </motion.div>


                {/* Content Section */}
                <div className="flex flex-col lg:flex-row justify-between items-center 
                                w-full gap-[40px] sm:gap-[60px] md:gap-[80px] 
                                mt-[40px] sm:mt-[60px] md:mt-[100px]">

                    {/* Left Image */}
                    <motion.div
                        className="relative w-full lg:w-[45%] flex justify-center overflow-hidden"
                        variants={slideInLeft}
                    >
                        <motion.div
                            className="relative w-full max-w-full sm:max-w-[528px] h-auto"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            <motion.div
                                className="flex flex-col gap-[8px] justify-start items-center 
                                           w-full shadow-[0px_4px_2px_#888888ff] bg-[#080808] 
                                           border border-[#ffffff0c] rounded-[20px] p-[10px]"
                                whileHover={{
                                    boxShadow: "0px 10px 40px rgba(0, 85, 254, 0.2)"
                                }}
                            >
                                <div className="flex flex-col justify-start items-center 
                                                w-full border border-[#ffffff19] 
                                                rounded-[15px] mt-[10px]">
                                    <motion.img
                                        src="/image/about.jpg"
                                        alt="About Image"
                                        className="w-full h-auto max-w-full object-cover rounded-[14px]"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </div>
                                <motion.div
                                    className="w-[81px] sm:w-[121px] md:w-[162px] h-[1px] 
                                               bg-[linear-gradient(90deg,#0055ff00_0%,#0055ff_50%,_#0055ff00_100%)]"
                                    animate={{
                                        opacity: [0.5, 1, 0.5]
                                    }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Right Content */}
                    <motion.div
                        className="flex flex-col justify-start items-start w-full lg:w-[50%]"
                        variants={slideInRight}
                    >
                        {/* Headings */}
                        <motion.div
                            className="flex flex-col justify-start items-start gap-[10px]"
                            variants={fadeInUp}
                        >
                            <h2 className="mt-6 sm:mt-10 text-[28px] sm:text-[42px] md:text-[54px] font-dm-sans 
                                           leading-[36px] sm:leading-[54px] md:leading-[72px] 
                                           text-white">
                                Why <span className="text-[#0055fe]">Hire</span> Me?
                            </h2>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            className="text-[14px] sm:text-[16px] md:text-[18px] font-dm-sans font-normal 
                                       leading-[22px] sm:leading-[26px] md:leading-[30px] 
                                       text-[#ffffff99] mt-[20px] max-w-full"
                            variants={fadeInUp}
                        >
                            I am a passionate Web Developer specialized in creating modern,
                            dynamic, and interactive web applications. Skilled in Next.js, React.js, JavaScript, TypeScript, Node.js,
                            and Express.js, I focus on delivering high-performance and scalable solutions.
                            I also leverage Framer Motion to craft smooth, engaging animations and enhance the overall user experience.
                            Constantly learning and improving,
                            I enjoy solving challenges and collaborating with teams to build impactful digital products.
                        </motion.p>
                    </motion.div>
                </div>

                {/* Bottom Line */}
                <motion.div
                    className="w-full h-[1px] overflow-hidden bg-[linear-gradient(90deg,#ffffff05_0%,#ffffff19_50%,_#ffffff05_100%)] mx-auto mt-[60px]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                />
            </div>
        </motion.section>
    );
}

export default About;
