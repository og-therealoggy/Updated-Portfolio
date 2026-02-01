import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || "",
  token: process.env.UPSTASH_REDIS_REST_TOKEN || "",
});

export const getCachedData = async (key: string) => {
  try {
    const data = await redis.get(key);
    return data;
  } catch (error) {
    console.error(`Error getting cache for ${key}:`, error);
    return null;
  }
};

export const setCachedData = async (
  key: string,
  value: unknown,
  ttl: number = 3600,
) => {
  try {
    await redis.setex(key, ttl, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting cache for ${key}:`, error);
  }
};

export const deleteCachedData = async (key: string) => {
  try {
    await redis.del(key);
  } catch (error) {
    console.error(`Error deleting cache for ${key}:`, error);
  }
};

export const clearCache = async (pattern: string) => {
  try {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } catch (error) {
    console.error(`Error clearing cache with pattern ${pattern}:`, error);
  }
};

export default redis;
