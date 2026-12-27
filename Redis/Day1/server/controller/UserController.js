
const RedisService = require("../services/RedisService");

// Get All Users with Redis Cache
async function getUser(page) {
    try {
        const cacheKey = `getUser:${page}`;

        let data = await RedisService.get(cacheKey);

        if (data) {
            return {
                readData: "redis",
                data
            };
        }

        data = await getUserByAPI(page);

        if (data) {
            await RedisService.set(cacheKey, data, 2000);
        }

        return {
            readData: "api",
            data
        };

    } catch (error) {
        throw new Error(error.message);
    }
}

// Get Single User with Redis Cache
async function getSingleUser(uid) {
    try {
        const cacheKey = `getSingleUser:${uid}`;

        let data = await RedisService.get(cacheKey);

        if (data) {
            return {
                readData: "redis",
                data
            };
        }

        data = await getSingleUserByAPI(uid);

        if (data) {
            await RedisService.set(cacheKey, data, 2000);
        }

        return {
            readData: "api",
            data
        };

    } catch (error) {
        throw new Error(error.message);
    }
}

// Get Users from API
function getUserByAPI(page) {
    const limit = 100;
    const skip = (page - 1) * limit;

    return fetch(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
    ).then(res => res.json());
}

// Get Single User from API
function getSingleUserByAPI(uid) {
    return fetch(
        `https://dummyjson.com/users/${uid}`
    ).then(res => res.json());
}

module.exports = {
    getUser,
    getSingleUser
};
