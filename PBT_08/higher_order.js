function pipe(...fns) {
    return initialValue => fns.reduce((value, fn) => fn(value), initialValue);
}

function memoize(fn) {
    const cache = {};

    return (...args) => {
        const key = JSON.stringify(args);

        if (key in cache) return cache[key];

        const result = fn(...args);
        cache[key] = result;

        return result;
    };
}

function debounce(fn, delay) {
    let timerId;

    return (...args) => {
        clearTimeout(timerId);

        timerId = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}

async function retry(fn, maxAttempts = 3) {
    let lastError;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;

            if (attempt === maxAttempts) {
                throw lastError;
            }
        }
    }
}