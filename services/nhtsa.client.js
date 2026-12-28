const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000;

function createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
}

async function getModels(make) {
    if (typeof make !== 'string' ||
        !/^[a-zA-Z0-9 .-]{1,60}$/.test(make.trim())) {
        throw createError('Invalid car make', 400);
    }

    make = make.trim();
    const key = make.toLowerCase();

    const cached = cache.get(key);

    if (cached && Date.now() - cached.time < CACHE_TTL) {
        console.log('NHTSA cache hit:', make);
        return cached.data;
    }

    const baseUrl = process.env.NHTSA_BASE_URL;

    if (!baseUrl) {
        throw createError('External API is not configured', 502);
    }

    const url = `${baseUrl.replace(/\/$/, '')}/GetModelsForMake/${encodeURIComponent(make)}?format=json`;

    let data;

    try {
        console.log('Calling NHTSA API:', make);

        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            throw createError('External API failed', 502);
        }

        data = await response.json();

    } catch (error) {
        if (error.name === 'TimeoutError' ||
            error.name === 'AbortError') {
            throw createError('External API timeout', 504);
        }

        throw createError('External API unavailable', 502);
    }

    if (!data || !Array.isArray(data.Results)) {
        throw createError('Invalid external API response', 502);
    }

    if (data.Results.length === 0) {
        throw createError('Car make not found', 404);
    }

    const models = [...new Set(
        data.Results
            .map(item => item.Model_Name)
            .filter(name => typeof name === 'string' && name.trim())
    )].sort();

    if (models.length === 0) {
        throw createError('Invalid external API response', 502);
    }

    const result = {
        make: data.Results[0].Make_Name || make,
        modelCount: models.length,
        models: models
    };

    cache.set(key, {
        time: Date.now(),
        data: result
    });

    return result;
}

module.exports = {
    getModels
};