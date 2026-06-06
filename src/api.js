export async function callAIGenerator(destinationName) {
    const response = await fetch('https://ipmcumtktztuoyrgohil.supabase.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destinationName })
    });

    if (!response.ok) {
        throw new Error('API Error 500');
    }

    const result = await response.json();
    return result.description;
}