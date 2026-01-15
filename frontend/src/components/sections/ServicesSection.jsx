import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Card from '../common/Card';
import { SERVICES, ANIMATION_VARIANTS } from '../../utils/constants';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const ServicesSection = () => {
    const [ref, isInView] = useScrollAnimation();

    return (
        <section id="services" className="section bg-dark-200" ref={ref}>
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={ANIMATION_VARIANTS.fadeInUp}
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
                        Our <span className="gradient-text">Services</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Comprehensive solutions to bring your digital vision to life
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={ANIMATION_VARIANTS.staggerContainer}
                >
                    {SERVICES.map((service, index) => {
                        const IconComponent = Icons[service.icon];

                        return (
                            <motion.div
                                key={service.id}
                                variants={ANIMATION_VARIANTS.fadeInUp}
                            >
                                <Card hoverable glowOnHover>
                                    {/* Icon */}
                                    <motion.div
                                        className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-4"
                                        whileHover={{ rotate: 360, scale: 1.1 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        {IconComponent && <IconComponent size={28} className="text-white" />}
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className="text-2xl font-display font-semibold mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 mb-4">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <div className="flex flex-wrap gap-2">
                                        {service.features.map((feature) => (
                                            <span
                                                key={feature}
                                                className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300"
                                            >
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
