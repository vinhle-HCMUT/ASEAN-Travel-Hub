// tests/api.test.js
import { describe, it, expect, vi } from 'vitest';
import { callAIGenerator } from '../src/api.js';

// Intercept global fetch
global.fetch = vi.fn();

describe('AI API Integration', () => {
    it('returns a description string on success', async () => {
        // 1. Setup the fake successful response
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ description: "A beautiful tropical paradise." })
        });

        // 2. Call our function
        const result = await callAIGenerator('Bali');

        // 3. Verify it handled the fake data correctly
        expect(result).toBe("A beautiful tropical paradise.");
    });

    it('throws an error if the API returns 500', async () => {
        // 1. Setup the fake failed response
        fetch.mockResolvedValueOnce({
            ok: false,
            status: 500
        });

        // 2 & 3. Verify that calling the function results in an error
        await expect(callAIGenerator('Bali')).rejects.toThrow('API Error 500');
    });
});