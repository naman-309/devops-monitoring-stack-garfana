export const doSomeHeavTask = async () => {
    console.log("hello dev this is heavy task running...");

    // Random delay between 100ms and 3000ms (3 seconds)
    const ms = Math.floor(Math.random() * 2900) + 100;

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // 30% chance of throwing a random error on repeated calls
            const shouldThrowError = Math.random() < 0.3;

            if (shouldThrowError) {
                const errors = [
                    "Database connection failed",
                    "Internal Server Error",
                    "Service Unavailable",
                    "Access Denied"
                ];
                const randomError = errors[Math.floor(Math.random() * errors.length)];
                reject(new Error(randomError));
            } else {
                resolve(ms);
            }
        }, ms);
    });
};
