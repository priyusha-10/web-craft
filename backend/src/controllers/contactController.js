const sheetsService = require('../services/sheetsService');
const logger = require('../utils/logger');
const { successResponse } = require('../utils/responseFormatter');

/**
 * Contact form controller
 */
class ContactController {
    /**
     * Handle contact form submission
     */
    async submitContact(req, res, next) {
        try {
            const { name, email, phone, message } = req.body;

            // Log submission attempt
            logger.info('Contact form submission received', {
                email,
                ip: req.ip,
            });

            // Save to Google Sheets
            await sheetsService.appendContactData({
                name,
                email,
                phone,
                message,
            });

            // Send success response
            res.status(200).json(successResponse(
                'Contact form submitted successfully',
                {
                    submittedAt: new Date().toISOString(),
                }
            ));
        } catch (error) {
            logger.error('Contact form submission failed', {
                error: error.message,
                email: req.body.email,
            });

            next(error);
        }
    }

    /**
     * Health check endpoint
     */
    async healthCheck(req, res) {
        try {
            const sheetsConnected = await sheetsService.verifyConnection();

            res.status(200).json({
                success: true,
                message: 'API is running',
                data: {
                    timestamp: new Date().toISOString(),
                    sheetsConnected,
                },
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Health check failed',
            });
        }
    }
}

module.exports = new ContactController();
