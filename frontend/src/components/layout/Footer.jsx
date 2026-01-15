import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import { APP_CONFIG } from '../../utils/constants';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Github, href: APP_CONFIG.socials.github, label: 'GitHub' },
        { icon: Linkedin, href: APP_CONFIG.socials.linkedin, label: 'LinkedIn' },
        { icon: Twitter, href: APP_CONFIG.socials.twitter, label: 'Twitter' },
        { icon: Mail, href: `mailto:${APP_CONFIG.email}`, label: 'Email' },
    ];

    return (
        <footer className="bg-dark-200 border-t border-white/5">
            <div className="container-custom px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-display font-bold gradient-text mb-2">
                            {APP_CONFIG.name}
                        </h3>
                        <p className="text-gray-400 mb-4">
                            {APP_CONFIG.tagline}
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 glass-hover rounded-lg"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} className="text-gray-400 hover:text-accent transition-colors" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {['Home', 'Services', 'Portfolio', 'Contact'].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>
                                <a href={`mailto:${APP_CONFIG.email}`} className="hover:text-white transition-colors">
                                    {APP_CONFIG.email}
                                </a>
                            </li>
                            <li>
                                <a href={`tel:${APP_CONFIG.phone}`} className="hover:text-white transition-colors">
                                    {APP_CONFIG.phone}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                    <p className="flex items-center gap-1">
                        © {currentYear} {APP_CONFIG.name}. Made with{' '}
                        <Heart size={16} className="text-red-500 animate-pulse" /> by WebCraft Studio
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
