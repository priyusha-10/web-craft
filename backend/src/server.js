require('dotenv').config();
const app = require('./app');
const logger = require('./utils/logger');
const sheetsService = require('./services/sheetsService');

const PORT = process.env.PORT || 5000;

/**
 * Start the server
 */
const startServer = async () => {
    try {
        // Verify Google Sheets connection on startup
        logger.info('Verifying Google Sheets connection...');
        const sheetsConnected = await sheetsService.verifyConnection();

        if (!sheetsConnected) {
            logger.warn('Google Sheets connection could not be verified. The app will still start, but form submissions may fail.');
        }

        // Start Express server
        app.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`, {
                environment: process.env.NODE_ENV || 'development',
                port: PORT,
            });
        });
    } catch (error) {
        logger.error('Failed to start server', {
            error: error.message,
            stack: error.stack,
        });
        process.exit(1);
    }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Promise Rejection', {
        error: err.message,
        stack: err.stack,
    });
    process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception', {
        error: err.message,
        stack: err.stack,
    });
    process.exit(1);
});

startServer();
