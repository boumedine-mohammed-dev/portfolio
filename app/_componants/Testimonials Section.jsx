"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Marquee } from "@/components/magicui/marquee";

const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.15,
            duration: 0.7,
            ease: "easeOut",
        },
    }),
};

const Stars = ({ rating }) => (
    <div className="flex text-yellow-400 text-lg mt-2">
        {"★".repeat(rating)}
        <span className="text-gray-600">{"★".repeat(5 - rating)}</span>
    </div>
);

const ReviewCard = ({ testimonial, i, imageId }) => {
    return (

        <motion.div
            className="relative bg-gradient-to-b from-gray-900 to-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl hover:shadow-blue-500/40 hover:scale-[1.03] transition-all duration-300 w-[380px] mx-auto group"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={i}
        >
            {/* Blue glowing border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/30 via-transparent to-blue-500/30 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />

            <div className="flex items-center mb-5 relative z-10">
                <Image
                    src={imageId[0]?.secure_url || "/image/BM_DEV_Logo.png"}
                    alt={testimonial.name}
                    width={90}
                    height={90}
                    className="rounded-xl object-cover border border-gray-700 w-[90px] h-[90px]"
                />
                <div className="ml-5">
                    <h3 className="text-xl font-semibold text-white">
                        {testimonial.name}
                    </h3>
                    <p className="text-gray-400 text-sm">
                        {testimonial.thankMessage}|{testimonial.company}
                    </p>
                </div>
            </div>

            <p className="text-gray-300 text-base leading-relaxed mb-3 relative z-10">
                {testimonial.opinion || "merci"}
            </p>

            <Stars rating={Number(testimonial.rating)} />
        </motion.div>
    );
}

export default function TestimonialsMarquee({ data, images = [] }) {
    const firstRow = data.slice(0, Math.ceil(data.length / 2));
    const secondRow = data.slice(Math.ceil(data.length / 2));
    const fadeInUp = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };
    return (
        <div id="testimonials">
            <section className=" py-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        className="flex flex-col justify-center items-center w-fit mx-auto gap-[8px]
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

                        <div className="flex flex-row justify-center items-center w-[200px]">
                            <div className="w-[6px] h-[6px] sm:w-[7px] sm:h-[7px] md:w-[8px] md:h-[8px] 
                                        border border-[#ffffffa0] rounded-full mr-[8px]">
                            </div>
                            <span className="text-[16px] sm:text-[18px] md:text-[30px] font-dm-sans font-medium 
                                         leading-[24px] text-center text-white">
                                Testimonials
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
                                Feedback <span className='text-[#0055fe]'>From</span> Clients And Partners
                            </h2>
                        </motion.div>
                        <motion.p className=" text-center text-[14px] md:text-[16px] text-[#ffffff99] max-w-[600px] mx-auto" variants={itemVariants}>
                            Testimonials from Clients and Colleagues Reflecting My Expertise and Professionalism in Digital Projects
                        </motion.p>
                    </motion.div>


                    {/* Marquee section */}
                    <div className=" mt-75 relative flex flex-col items-center justify-center overflow-hidden">
                        <Marquee pauseOnHover className="[--duration:30s] gap-10">
                            {firstRow.map((testimonial, i) => (
                                <ReviewCard key={i} testimonial={testimonial} i={i} imageId={images.filter((f) => {
                                    return f.public_id == testimonial.upload
                                })} />
                            ))}
                        </Marquee>

                        <Marquee reverse pauseOnHover className="[--duration:30s] gap-10">
                            {secondRow.map((testimonial, i) => (
                                <ReviewCard key={i} testimonial={testimonial} i={i} imageId={images.filter((f) => {
                                    console.log(f.secure_url)
                                    return f.public_id == testimonial.upload
                                })} />
                            ))}
                        </Marquee>

                        {/* Gradient edges */}
                        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black"></div>
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black"></div>
                    </div>
                </div>
            </section>
        </div>
    );
}
