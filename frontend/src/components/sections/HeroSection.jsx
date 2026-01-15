import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import Button from '../common/Button';

const HeroSection = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        // GSAP animations for text reveals
        const ctx = gsap.context(() => {
            gsap.from(titleRef.current.children, {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power4.out',
            });

            gsap.from(subtitleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 0.5,
                ease: 'power3.out',
            });
        });

        // Animated gradient background
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx2d = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let time = 0;

        const animate = () => {
            time += 0.005;

            // Create mesh gradient effect
            const gradient = ctx2d.createRadialGradient(
                canvas.width / 2 + Math.sin(time) * 200,
                canvas.height / 2 + Math.cos(time) * 200,
                0,
                canvas.width / 2,
                canvas.height / 2,
                canvas.width / 2
            );

            gradient.addColorStop(0, `rgba(102, 126, 234, ${0.2 + Math.sin(time) * 0.1})`);
            gradient.addColorStop(0.5, `rgba(118, 75, 162, ${0.15 + Math.cos(time) * 0.1})`);
            gradient.addColorStop(1, 'rgba(10, 10, 15, 0.8)');

            ctx2d.fillStyle = gradient;
            ctx2d.fillRect(0, 0, canvas.width, canvas.height);

            requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            ctx.revert();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const scrollToNext = () => {
        const servicesSection = document.querySelector('#services');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Background */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0"
            />

            {/* Content */}
            <div className="relative z-10 container-custom px-4 md:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    >
                        <Sparkles size={16} className="text-accent" />
                        <span className="text-sm text-gray-300">Premium Web Solutions</span>
                    </motion.div>

                    {/* Title with GSAP animation */}
                    <h1
                        ref={titleRef}
                        className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight"
                    >
                        <div className="overflow-hidden">
                            <span className="inline-block">Crafting</span>
                        </div>
                        <div className="overflow-hidden">
                            <span className="inline-block gradient-text">Digital Excellence</span>
                        </div>
                    </h1>

                    {/* Subtitle */}
                    <p
                        ref={subtitleRef}
                        className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
                    >
                        We build stunning, high-performance websites that drive results and captivate your audience
                    </p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.6 }}
                    >
                        <Button
                            variant="primary"
                            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Start Your Project
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            View Our Work
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Floating elements */}
                <motion.div
                    className="absolute top-1/4 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl"
                    animate={{
                        y: [0, -30, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"
                    animate={{
                        y: [0, 30, 0],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            </div>

            {/* Scroll Indicator */}
            <motion.button
                onClick={scrollToNext}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                aria-label="Scroll to next section"
            >
                <ChevronDown size={32} />
            </motion.button>
        </section>
    );
};

export default HeroSection;
