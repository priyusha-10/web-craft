import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

/**
 * Custom hook for scroll-triggered animations
 * Returns true when element is in viewport
 */
export const useScrollAnimation = (options = {}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: true,
        margin: '-100px',
        ...options,
    });

    return [ref, isInView];
};

/**
 * Custom hook for GSAP scroll animations
 */
export const useGsapAnimation = (callback, dependencies = []) => {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const ctx = callback(ref.current);

        return () => {
            if (ctx && ctx.revert) {
                ctx.revert();
            }
        };
    }, dependencies);

    return ref;
};
