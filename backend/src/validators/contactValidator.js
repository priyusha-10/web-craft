const { z } = require('zod');

/**
 * Contact form validation schema using Zod
 */
const contactSchema = z.object({
    name: z.string()
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters')
        .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),

    email: z.string()
        .email('Invalid email address')
        .min(5, 'Email is required'),

    phone: z.string()
        .regex(/^[\d\s\-\+\(\)]+$/, 'Invalid phone number format')
        .min(10, 'Phone number must be at least 10 digits')
        .max(20, 'Phone number is too long'),

    message: z.string()
        .min(10, 'Message must be at least 10 characters')
        .max(500, 'Message must be less than 500 characters'),
});

module.exports = {
    contactSchema,
};
