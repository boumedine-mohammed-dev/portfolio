'use client';
import React, { useState, useEffect } from 'react';

const NavBar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const menuItems = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Testimonials', href: '#testimonials' },
        { label: 'Contact', href: '#contact' },
    ];

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${scrolled
                ? 'bg-black/20 backdrop-blur-xl border-b border-white/10 shadow-2xl'
                : 'bg-black/10 backdrop-blur-md'
                }`}
            style={{
                background: scrolled
                    ? 'rgba(0, 0, 0, 0.3)'
                    : 'linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 100%)'
            }}
        >
            <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">

                    {/* Logo Section */}
                    <div className="flex-shrink-0 z-10">
                        <img
                            src="/image/BM_DEV_Logo.png"
                            alt="Logo"
                            className="h-10 lg:h-20 w-auto transition-all duration-300 hover:opacity-80 hover:scale-105"
                        />
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        {menuItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                className="relative px-4 py-2 text-white/90 font-medium text-sm xl:text-base transition-all duration-300 hover:text-white hover:bg-white/10 rounded-full group"
                            >
                                {item.label}
                                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-gradient-to-r from-blue-400 to-blue-900 scale-x-0 transition-transform duration-300 group-hover:scale-x-100 rounded-full"></span>
                            </a>
                        ))}
                    </nav>

                    {/* CTA Button (Desktop) */}
                    <div className="hidden lg:block">
                        <button className="relative px-8 py-3 bg-blue-600 text-white font-semibold text-sm rounded-full border border-white/20 transition-all duration-300 hover:from-blue-700 hover:to-blue-900 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500/50 group overflow-hidden">
                            <span className="relative z-10"> <a href='#contact'>Get In Touch</a></span>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out"></div>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-3 text-white rounded-xl transition-all duration-300 hover:bg-white/15 active:scale-95"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className="relative w-6 h-6 flex flex-col justify-center items-center">
                            <span className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'}`}></span>
                            <span className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                            <span className={`block w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'}`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Navigation Menu */}
                <div className={`lg:hidden transition-all duration-500 ease-out overflow-hidden ${menuOpen
                    ? 'max-h-150 opacity-100 pb-6'
                    : 'max-h-0 opacity-0'
                    }`}>
                    <div className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 mt-4 overflow-hidden">
                        <nav className="p-4 space-y-1">
                            {menuItems.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.href}
                                    className="block px-6 py-4 text-white/90 font-medium text-base rounded-xl transition-all duration-300 hover:bg-white/10 hover:text-white transform hover:scale-[0.98] active:scale-95"
                                    onClick={() => setMenuOpen(false)}
                                    style={{
                                        animationDelay: `${index * 50}ms`
                                    }}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="px-4 pt-4">
                                <button className="w-full px-8 py-4 bg-blue-600  text-white font-semibold text-base rounded-xl border border-white/20 transition-all duration-300 hover:bg-blue-700 hover:shadow-xl hover:scale-105 active:scale-95">
                                    <a href='#contact'>Get In Touch</a>
                                </button>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default NavBar;