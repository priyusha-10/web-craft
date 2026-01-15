import { describe, it, expect } from 'vitest';
import { contactFormSchema } from '../../src/utils/validation';

describe('Contact Form Validation', () => {
    it('validates correct data', () => {
        const validData = {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 555 123 4567',
            message: 'This is a test message with sufficient length.',
        };

        expect(() => contactFormSchema.parse(validData)).not.toThrow();
    });

    it('rejects name with less than 2 characters', () => {
        const invalidData = {
            name: 'J',
            email: 'john@example.com',
            phone: '+1 555 123 4567',
            message: 'Test message',
        };

        expect(() => contactFormSchema.parse(invalidData)).toThrow();
    });

    it('rejects invalid email', () => {
        const invalidData = {
            name: 'John Doe',
            email: 'invalid-email',
            phone: '+1 555 123 4567',
            message: 'Test message',
        };

        expect(() => contactFormSchema.parse(invalidData)).toThrow();
    });

    it('rejects message shorter than 10 characters', () => {
        const invalidData = {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 555 123 4567',
            message: 'Short',
        };

        expect(() => contactFormSchema.parse(invalidData)).toThrow();
    });

    it('rejects message longer than 500 characters', () => {
        const invalidData = {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 555 123 4567',
            message: 'a'.repeat(501),
        };

        expect(() => contactFormSchema.parse(invalidData)).toThrow();
    });
});
