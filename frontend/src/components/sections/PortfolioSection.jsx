import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PORTFOLIO_ITEMS, ANIMATION_VARIANTS } from '../../utils/constants';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const PortfolioSection = () => {
    const [ref, isInView] = useScrollAnimation();
    const [filter, setFilter] = useState('All');

    const categories = ['All', ...new Set(PORTFOLIO_ITEMS.map(item => item.category))];

    const filteredItems = filter === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter(item => item.category === filter);

    return (
        <section id="portfolio" className="section" ref={ref}>
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={ANIMATION_VARIANTS.fadeInUp}
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
                        Our <span className="gradient-text">Portfolio</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Showcasing our best work and successful projects
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    className="flex flex-wrap justify-center gap-4 mb-12"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={ANIMATION_VARIANTS.fadeIn}
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${filter === category
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                    : 'glass-hover text-gray-400'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Portfolio Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                    layout
                >
                    <AnimatePresence mode="wait">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="portfolio-card"
                            >
                                {/* Image */}
                                <div className="aspect-video bg-gradient-to-br from-blue-600/20 to-purple-600/20 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                        onError={(e) => {
                                            // Fallback for missing images
                                            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23667eea" width="400" height="300"/%3E%3Ctext fill="%23ffffff" font-family="sans-serif" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + item.title + '%3C/text%3E%3C/svg%3E';
                                        }}
                                    />
                                </div>

                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                                    <h3 className="text-2xl font-display font-bold mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-300 mb-4">
                                        {item.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {item.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 text-xs bg-white/10 backdrop-blur-sm border border-white/20 rounded-full"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Link */}
                                    <a
                                        href={item.link}
                                        className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all duration-300"
                                    >
                                        View Project <ExternalLink size={16} />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default PortfolioSection;
