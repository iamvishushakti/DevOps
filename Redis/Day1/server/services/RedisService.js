
const Redis = require("ioredis");

const redis = new Redis(process.env.REDIS_URL);

// Check Redis Connection
async function ping() {
    try {
        const status = await redis.ping();
        console.log("Redis Message:", status);
        return status;
    } catch (error) {
        console.error("Redis Ping Error:", error.message);
        throw error;
    }
}

// Get Data From Redis
async function get(key) {
    try {
        const data = await redis.get(key);

        if (data === null) {
            return null;
        }

        return JSON.parse(data);

    } catch (error) {
        console.error("Redis Get Error:", error.message);
        throw error;
    }
}

// Set Data In Redis
async function set(key, value, expire = 2000) {
    try {
        const data = JSON.stringify(value);

        const result = await redis.set(
            key,
            data,
            "EX",
            expire
        );

        return result;

    } catch (error) {
        console.error("Redis Set Error:", error.message);
        throw error;
    }
}

module.exports = { ping, get, set };
