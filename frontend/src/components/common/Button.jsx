import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Premium button component with magnetic hover effect
 */
const Button = ({
    children,
    variant = 'primary',
    onClick,
    type = 'button',
    disabled = false,
    className = '',
    loading = false,
    magnetic = true,
    ...props
}) => {
    const buttonRef = useRef(null);

    useEffect(() => {
        if (!magnetic || disabled || loading) return;

        const button = buttonRef.current;
        if (!button) return;

        const handleMouseMove = (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const distance = Math.sqrt(x * x + y * y);
            const maxDistance = 50;

            if (distance < maxDistance) {
                const strength = (maxDistance - distance) / maxDistance;
                const moveX = x * strength * 0.3;
                const moveY = y * strength * 0.3;

                button.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        };

        const handleMouseLeave = () => {
            button.style.transform = 'translate(0px, 0px)';
        };

        button.addEventListener('mousemove', handleMouseMove);
        button.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            button.removeEventListener('mousemove', handleMouseMove);
            button.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [magnetic, disabled, loading]);

    const baseClasses = `
    relative inline-flex items-center justify-center gap-2 
    font-semibold rounded-full transition-all duration-300
    disabled:opacity-50 disabled:cursor-not-allowed
    ${className}
  `;

    const variantClasses = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        ghost: 'px-8 py-4 text-white hover:bg-white/10 transition-all duration-300',
    };

    return (
        <motion.button
            ref={buttonRef}
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`${baseClasses} ${variantClasses[variant]} magnetic`}
            whileTap={{ scale: disabled || loading ? 1 : 0.95 }}
            {...props}
        >
            {loading ? (
                <>
                    <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    <span>Loading...</span>
                </>
            ) : (
                <span className="relative z-10">{children}</span>
            )}
        </motion.button>
    );
};

export default Button;
