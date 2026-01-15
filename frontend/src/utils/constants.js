/**
 * Application-wide constants
 */

export const APP_CONFIG = {
    name: 'WebCraft Studio',
    tagline: 'Crafting Digital Experiences',
    email: 'hello@webcraft.studio',
    phone: '+1 (555) 123-4567',
    socials: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
    },
};

export const SERVICES = [
    {
        id: 1,
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies',
        icon: 'Code2',
        features: ['React', 'Node.js', 'Responsive Design'],
    },
    {
        id: 2,
        title: 'UI/UX Design',
        description: 'Beautiful, intuitive interfaces that users love',
        icon: 'Palette',
        features: ['User Research', 'Prototyping', 'Design Systems'],
    },
    {
        id: 3,
        title: 'Mobile Apps',
        description: 'Native and cross-platform mobile applications',
        icon: 'Smartphone',
        features: ['React Native', 'iOS', 'Android'],
    },
    {
        id: 4,
        title: 'E-Commerce',
        description: 'Complete online store solutions with payment integration',
        icon: 'ShoppingCart',
        features: ['Payment Gateway', 'Inventory', 'Analytics'],
    },
    {
        id: 5,
        title: 'SEO Optimization',
        description: 'Improve your search engine rankings and visibility',
        icon: 'TrendingUp',
        features: ['On-page SEO', 'Analytics', 'Performance'],
    },
    {
        id: 6,
        title: 'Maintenance & Support',
        description: '24/7 technical support and website maintenance',
        icon: 'Headphones',
        features: ['Bug Fixes', 'Updates', 'Monitoring'],
    },
];

export const PORTFOLIO_ITEMS = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        category: 'Web Development',
        image: '/images/portfolio-1.jpg',
        description: 'A full-featured e-commerce platform with payment integration',
        technologies: ['React', 'Node.js', 'MongoDB'],
        link: '#',
    },
    {
        id: 2,
        title: 'Fitness Mobile App',
        category: 'Mobile App',
        image: '/images/portfolio-2.jpg',
        description: 'Cross-platform fitness tracking application',
        technologies: ['React Native', 'Firebase'],
        link: '#',
    },
    {
        id: 3,
        title: 'SaaS Dashboard',
        category: 'Web Development',
        image: '/images/portfolio-3.jpg',
        description: 'Analytics dashboard for SaaS businesses',
        technologies: ['React', 'Chart.js', 'Express'],
        link: '#',
    },
    {
        id: 4,
        title: 'Real Estate Website',
        category: 'Web Development',
        image: '/images/portfolio-4.jpg',
        description: 'Modern real estate listing platform',
        technologies: ['Next.js', 'Tailwind', 'Prisma'],
        link: '#',
    },
];

export const API_ENDPOINTS = {
    contact: import.meta.env.VITE_API_URL
        ? `${import.meta.env.VITE_API_URL}/api/contact`
        : 'http://localhost:5000/api/contact',
};

export const ANIMATION_VARIANTS = {
    fadeIn: {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut',
            },
        },
    },
    fadeInUp: {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    },
    scaleIn: {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: 'easeOut',
            },
        },
    },
    staggerContainer: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    },
};

export const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
];
