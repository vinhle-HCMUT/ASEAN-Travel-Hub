export function validateTourInput(data) {
    if (!data.title || data.title.trim() === '') return false;
    if (data.title.length < 3) return false;
    return true;
}

export function formatPrice(price) {
    const num = parseFloat(price);
    if (isNaN(num)) return null;
    return `$${num.toFixed(2)}`;
}

export function constructPrompt(reviewText) {
    if (!reviewText || reviewText.trim() === '') {
        return null;
    }
    
    return `Summarize the following review in one sentence and determine sentiment (Positive/Negative/Neutral). Review: "${reviewText}"`;
}