import React from 'react';
import { motion } from 'framer-motion';

/**
 * Card component with glassmorphism effect
 */
const Card = ({
    children,
    className = '',
    hoverable = true,
    glowOnHover = false,
    onClick,
    ...props
}) => {
    const baseClasses = `
    glass rounded-2xl p-8
    ${hoverable ? 'glass-hover cursor-pointer' : ''}
    ${glowOnHover ? 'hover:animate-glow' : ''}
    ${className}
  `;

    return (
        <motion.div
            className={baseClasses}
            onClick={onClick}
            whileHover={hoverable ? { y: -8 } : {}}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
