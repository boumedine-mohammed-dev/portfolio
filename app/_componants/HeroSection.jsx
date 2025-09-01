'use client'
import { Typography } from '@mui/material'
import React from 'react'
import SplitText from "./SplitText";
import { IconCloud } from "@/components/magicui/icon-cloud";
import { Button } from "@/components/ui/button";
import { DownloadIcon } from 'lucide-react';
import Link from 'next/link';
function HeroSection() {
    const slugs = [
        "typescript",
        "javascript",
        "dart",
        "java",
        "react",
        "flutter",
        "android",
        "html5",
        "css3",
        "nodedotjs",
        "express",
        "nextdotjs",
        "prisma",
        "amazonaws",
        "postgresql",
        "firebase",
        "nginx",
        "vercel",
        "testinglibrary",
        "jest",
        "cypress",
        "docker",
        "git",
        "jira",
        "github",
        "gitlab",
        "visualstudiocode",
        "androidstudio",
        "sonarqube",
        "figma",
    ];
    const images = slugs.map(
        (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`,
    );
    const handleAnimationComplete = () => {
        console.log('All letters have animated!');
    };
    return (
        <section id='home'>
            <div className=" mt-75 mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
                    <div>
                        <div className="max-w-prose md:max-w-none text-center">
                            <SplitText
                                text={<><span className='text-blue-500'>Hi</span><span>,Im Boumedine Mohammed</span></>}
                                className="text-5xl text-white font-semibold text-center"
                                delay={100}
                                duration={0.6}
                                ease="power3.out"
                                splitType="chars"
                                from={{ opacity: 0, y: 40 }}
                                to={{ opacity: 1, y: 0 }}
                                threshold={0.1}
                                rootMargin="-100px"
                                textAlign="center"
                                onLetterAnimationComplete={handleAnimationComplete}
                            />
                            <SplitText
                                text={"Full-Stack Developer specializing in building modern, fast, and scalable web applications."}
                                className=" mt-5 text-2xl text-gray-500 font-semibold text-center"
                                duration={0.1}
                                ease="power3.out"
                                splitType="chars"
                                from={{ opacity: 0, y: 40 }}
                                to={{ opacity: 1, y: 0 }}
                                threshold={0.1}
                                rootMargin="-100px"
                                textAlign="center"
                                onLetterAnimationComplete={handleAnimationComplete}
                            />

                            <Link href="/image/Resume_Boumedine_Mohammed.pdf" download="Resume_Boumedine_Mohammed.pdf">
                                <Button
                                    variant="outline"
                                    className="flex justify-center m-auto mt-10 cursor-pointer bg-[#0055fe] hover:bg-blue-800 hover:text-white p-6 border-none text-white"
                                >
                                    <DownloadIcon />
                                    Resume
                                </Button>
                            </Link>


                        </div>

                    </div>

                    <div className="relative flex size-full items-center justify-center overflow-hidden">
                        <IconCloud images={images} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection