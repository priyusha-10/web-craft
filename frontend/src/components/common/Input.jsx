import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Input component with premium styling
 */
const Input = forwardRef(({
    label,
    error,
    type = 'text',
    className = '',
    multiline = false,
    rows = 4,
    icon: Icon,
    ...props
}, ref) => {
    const inputClasses = `
    input-field
    ${error ? 'input-error' : ''}
    ${Icon ? 'pl-12' : ''}
    ${className}
  `;

    const InputComponent = multiline ? 'textarea' : 'input';

    return (
        <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}

            <div className="relative">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <Icon size={20} />
                    </div>
                )}

                <InputComponent
                    ref={ref}
                    type={type}
                    className={inputClasses}
                    rows={multiline ? rows : undefined}
                    {...props}
                />
            </div>

            {error && (
                <motion.p
                    className="mt-2 text-sm text-red-400 flex items-center gap-1"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2 }}
                >
                    <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                        />
                    </svg>
                    {error}
                </motion.p>
            )}
        </motion.div>
    );
});

Input.displayName = 'Input';

export default Input;
