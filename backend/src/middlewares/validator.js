const { contactSchema } = require('../validators/contactValidator');
const { formatZodError } = require('../utils/responseFormatter');

/**
 * Middleware to validate request body against a Zod schema
 */
const validateRequest = (schema) => {
    return (req, res, next) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof Error && error.name === 'ZodError') {
                const formattedErrors = formatZodError(error);

                return res.status(400).json({
                    success: false,
                    message: 'Validation error',
                    errors: formattedErrors,
                });
            }

            next(error);
        }
    };
};

/**
 * Middleware to validate contact form
 */
const validateContact = validateRequest(contactSchema);

module.exports = {
    validateRequest,
    validateContact,
};
