import React from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Button from '../components/common/Button';

const NotFoundPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <motion.h1
                    className="text-9xl font-display font-bold gradient-text mb-4"
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                    404
                </motion.h1>
                <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Button
                    variant="primary"
                    onClick={() => window.location.href = '/'}
                >
                    <Home size={20} />
                    Back to Home
                </Button>
            </motion.div>
        </div>
    );
};

export default NotFoundPage;
