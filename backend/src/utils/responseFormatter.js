/**
 * Format successful response
 */
const successResponse = (message, data = null) => {
    const response = {
        success: true,
        message,
    };

    if (data) {
        response.data = data;
    }

    return response;
};

/**
 * Format error response
 */
const errorResponse = (message, errors = null) => {
    const response = {
        success: false,
        message,
    };

    if (errors) {
        response.errors = errors;
    }

    return response;
};

/**
 * Format Zod validation errors
 */
const formatZodError = (zodError) => {
    return zodError.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
    }));
};

module.exports = {
    successResponse,
    errorResponse,
    formatZodError,
};
