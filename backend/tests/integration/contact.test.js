const request = require('supertest');
const app = require('../../src/app');

describe('POST /api/contact', () => {
    it('should return 400 for invalid email', async () => {
        const response = await request(app)
            .post('/api/contact')
            .send({
                name: 'John Doe',
                email: 'invalid-email',
                phone: '+1 555 123 4567',
                message: 'This is a test message',
            });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Validation error');
    });

    it('should return 400 for short message', async () => {
        const response = await request(app)
            .post('/api/contact')
            .send({
                name: 'John Doe',
                email: 'john@example.com',
                phone: '+1 555 123 4567',
                message: 'Short',
            });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
    });

    it('should return 400 for missing fields', async () => {
        const response = await request(app)
            .post('/api/contact')
            .send({
                name: 'John Doe',
            });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
    });
});

describe('GET /api/contact/health', () => {
    it('should return health status', async () => {
        const response = await request(app).get('/api/contact/health');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe('API is running');
        expect(response.body.data).toHaveProperty('timestamp');
        expect(response.body.data).toHaveProperty('sheetsConnected');
    });
});
