import React from 'react';
import { motion } from 'framer-motion';

/**
 * Loading spinner component
 */
const Loader = ({ size = 'md', className = '' }) => {
    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
    };

    return (
        <div className={`flex items-center justify-center ${className}`}>
            <motion.div
                className={`${sizeClasses[size]} relative`}
                animate={{ rotate: 360 }}
                transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            >
                <div className="absolute inset-0 rounded-full border-4 border-accent/20" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-accent" />
            </motion.div>
        </div>
    );
};

/**
 * Full page loader
 */
export const PageLoader = () => (
    <div className="fixed inset-0 bg-dark-300 flex items-center justify-center z-50">
        <div className="text-center">
            <Loader size="lg" />
            <motion.p
                className="mt-4 text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Loading...
            </motion.p>
        </div>
    </div>
);

export default Loader;
