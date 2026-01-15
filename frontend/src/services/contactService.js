import axios from 'axios';
import { API_ENDPOINTS } from '../utils/constants';

/**
 * Submit contact form data to the backend API
 */
export const submitContactForm = async (formData) => {
    try {
        const response = await axios.post(API_ENDPOINTS.contact, formData, {
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 10000, // 10 seconds timeout
        });

        return {
            success: true,
            data: response.data,
        };
    } catch (error) {
        // Handle different error scenarios
        if (error.response) {
            // Server responded with error status
            return {
                success: false,
                message: error.response.data.message || 'Server error occurred',
                errors: error.response.data.errors || [],
            };
        } else if (error.request) {
            // Request was made but no response received
            return {
                success: false,
                message: 'No response from server. Please check your connection.',
            };
        } else {
            // Something else happened
            return {
                success: false,
                message: error.message || 'An unexpected error occurred',
            };
        }
    }
};
