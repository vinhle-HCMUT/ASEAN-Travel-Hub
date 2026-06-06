import { describe, it, expect } from 'vitest';
import { validateTourInput, formatPrice, constructPrompt } from '../src/utils.js';

describe('Utility Functions', () => {
    it('validateTourInput: rejects empty or short titles', () => {
        expect(validateTourInput({ title: '' })).toBe(false);
        expect(validateTourInput({ title: 'Ha' })).toBe(false); // Less than 3 chars
    });

    it('validateTourInput: accepts valid titles', () => {
        expect(validateTourInput({ title: 'Ha Long Bay Cruise' })).toBe(true);
    });

    it('formatPrice: formats numbers to currency strings', () => {
        expect(formatPrice(150)).toBe('$150.00');
        expect(formatPrice(99.9)).toBe('$99.90');
    });

    it('constructPrompt: generates the correct string template', () => {
        const sampleReview = "The tour was amazing and the guide was very friendly.";
        const expectedPrompt = `Summarize the following review in one sentence and determine sentiment (Positive/Negative/Neutral). Review: "The tour was amazing and the guide was very friendly."`;
        
        expect(constructPrompt(sampleReview)).toBe(expectedPrompt);
    });

    it('constructPrompt: returns null for empty or whitespace-only inputs', () => {
        expect(constructPrompt('')).toBeNull();
        expect(constructPrompt('   ')).toBeNull();
        expect(constructPrompt(null)).toBeNull();
    });
});