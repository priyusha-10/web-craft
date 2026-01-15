const { sheets, SPREADSHEET_ID } = require('../config/googleSheets');
const logger = require('../utils/logger');

/**
 * Service for interacting with Google Sheets
 */
class SheetsService {
    /**
     * Append contact form data to Google Sheets
     */
    async appendContactData(contactData) {
        try {
            const { name, email, phone, message } = contactData;
            const timestamp = new Date().toISOString();

            const values = [
                [timestamp, name, email, phone, message, 'New'],
            ];

            const response = await sheets.spreadsheets.values.append({
                spreadsheetId: SPREADSHEET_ID,
                range: 'Sheet1!A:F', // Adjust range based on your sheet structure
                valueInputOption: 'RAW',
                insertDataOption: 'INSERT_ROWS',
                requestBody: {
                    values,
                },
            });

            logger.info('Contact form data appended to Google Sheets', {
                updatedCells: response.data.updates.updatedCells,
            });

            return {
                success: true,
                rowsAdded: response.data.updates.updatedRows,
            };
        } catch (error) {
            logger.error('Error appending to Google Sheets', {
                error: error.message,
                stack: error.stack,
            });

            throw new Error('Failed to save contact form data');
        }
    }

    /**
     * Verify Google Sheets connection
     */
    async verifyConnection() {
        try {
            const response = await sheets.spreadsheets.get({
                spreadsheetId: SPREADSHEET_ID,
            });

            logger.info('Google Sheets connection verified', {
                title: response.data.properties.title,
            });

            return true;
        } catch (error) {
            logger.error('Google Sheets connection failed', {
                error: error.message,
            });

            return false;
        }
    }
}

module.exports = new SheetsService();
