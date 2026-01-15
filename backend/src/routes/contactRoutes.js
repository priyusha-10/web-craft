const express = require('express');
const contactController = require('../controllers/contactController');
const { validateContact } = require('../middlewares/validator');
const { contactRateLimiter } = require('../middlewares/rateLimiter');

const router = express.Router();

/**
 * @route   POST /api/contact
 * @desc    Submit contact form
 * @access  Public
 */
router.post(
    '/',
    contactRateLimiter,
    validateContact,
    contactController.submitContact
);

/**
 * @route   GET /api/contact/health
 * @desc    Health check
 * @access  Public
 */
router.get('/health', contactController.healthCheck);

module.exports = router;
