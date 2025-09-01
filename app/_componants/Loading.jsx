'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Loading({ onLoadingComplete }) {
    const [progress, setProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [particles, setParticles] = useState([]);

    // ✅ Generate random positions for particles on client only
    useEffect(() => {
        const generatedParticles = Array.from({ length: 20 }, () => ({
            left: Math.random() * 100,
            top: Math.random() * 100,
            x: Math.random() * 80 - 40,
            y: Math.random() * 80 - 40,
            delay: Math.random() * 2,
            duration: Math.random() * 3 + 2
        }));
        setParticles(generatedParticles);
    }, []);

    // ✅ Progress bar animation
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => {
                        setIsComplete(true);
                        if (onLoadingComplete) {
                            setTimeout(onLoadingComplete, 800);
                        }
                    }, 500);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 150);

        return () => clearInterval(timer);
    }, [onLoadingComplete]);

    return (
        <AnimatePresence mode="wait">
            {!isComplete && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden"
                >
                    {/* ✅ Background Particles */}
                    <div className="absolute inset-0">
                        {particles.map((p, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1 h-1 bg-white rounded-full opacity-30"
                                animate={{
                                    x: [0, p.x],
                                    y: [0, p.y],
                                    opacity: [0, 1, 0]
                                }}
                                transition={{
                                    duration: p.duration,
                                    repeat: Infinity,
                                    repeatType: "reverse",
                                    delay: p.delay
                                }}
                                style={{
                                    left: `${p.left}%`,
                                    top: `${p.top}%`
                                }}
                            />
                        ))}
                    </div>

                    {/* Main Loading Content */}
                    <div className="relative z-10 text-center">
                        {/* Logo Animation */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                duration: 1,
                                type: "spring",
                                stiffness: 100,
                                damping: 10
                            }}
                            className="mb-12"
                        >
                            <div className="w-24 h-24 mx-auto relative">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    className="w-full h-full border-4 border-transparent border-t-white border-r-white rounded-full"
                                />
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    className="absolute inset-2 border-2 border-transparent border-b-gray-400 border-l-gray-400 rounded-full"
                                />
                                <div className="absolute inset-6 bg-white rounded-full flex items-center justify-center">
                                    <motion.span
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                        className="text-black font-bold text-lg"
                                    >
                                        W
                                    </motion.span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Loading Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="mb-8"
                        >
                            <motion.h1
                                className="text-4xl md:text-5xl font-bold text-white mb-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8, duration: 1 }}
                            >
                                Loading
                                <motion.span
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{
                                        duration: 1,
                                        repeat: Infinity,
                                        repeatType: "reverse"
                                    }}
                                    className="text-gray-400"
                                >
                                    ...
                                </motion.span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2, duration: 0.6 }}
                                className="text-gray-400 text-lg"
                            >
                                Preparing your experience
                            </motion.p>
                        </motion.div>

                        {/* Progress Bar */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="w-80 mx-auto"
                        >
                            <div className="relative">
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-white via-gray-300 to-white rounded-full relative"
                                        initial={{ width: "0%" }}
                                        animate={{ width: `${Math.min(progress, 100)}%` }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50"
                                            animate={{ x: [-100, 200] }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                        />
                                    </motion.div>
                                </div>
                                {/* Percentage */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.5 }}
                                    className="text-center mt-4"
                                >
                                    <span className="text-white font-mono text-lg">
                                        {Math.round(progress)}%
                                    </span>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Loading Dots */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.8 }}
                            className="flex justify-center space-x-2 mt-8"
                        >
                            {[...Array(5)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="w-2 h-2 bg-white rounded-full"
                                    animate={{
                                        scale: [1, 1.5, 1],
                                        opacity: [0.5, 1, 0.5]
                                    }}
                                    transition={{
                                        duration: 1,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                        ease: "easeInOut"
                                    }}
                                />
                            ))}
                        </motion.div>
                    </div>

                    {/* Bottom Version Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 0.3, x: 0 }}
                        transition={{ delay: 2, duration: 1 }}
                        className="absolute bottom-8 right-8 text-gray-600 text-sm font-mono"
                    >
                        v1.0.0
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// ✅ Main App Component
function App() {
    const [showLoading, setShowLoading] = useState(true);
    const [showContent, setShowContent] = useState(false);

    const handleLoadingComplete = () => {
        setShowLoading(false);
        setTimeout(() => setShowContent(true), 300);
    };

    return (
        <div className="min-h-screen">
            <AnimatePresence>
                {showLoading && (
                    <Loading onLoadingComplete={handleLoadingComplete} />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showContent && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="min-h-screen bg-gray-100 flex items-center justify-center"
                    >
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">
                                Welcome to MY Website!
                            </h1>
                            <p className="text-gray-600">
                                Loading complete. Your content is now ready.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
