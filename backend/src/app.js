const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { apiRateLimiter } = require('./middlewares/rateLimiter');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');
const contactRoutes = require('./routes/contactRoutes');
const logger = require('./utils/logger');

const app = express();

/**
 * Security Middleware
 */
app.use(helmet());

/**
 * CORS Configuration
 */
const corsOptions = {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

/**
 * Body Parser Middleware
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Request Logging Middleware
 */
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.path}`, {
        ip: req.ip,
        userAgent: req.get('user-agent'),
    });
    next();
});

/**
 * Rate Limiting
 */
app.use('/api/', apiRateLimiter);

/**
 * Routes
 */
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Portfolio API Server',
        version: '1.0.0',
    });
});

app.use('/api/contact', contactRoutes);

/**
 * 404 Handler
 */
app.use(notFoundHandler);

/**
 * Error Handler
 */
app.use(errorHandler);

module.exports = app;
