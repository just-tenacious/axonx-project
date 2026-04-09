import { createClient } from 'redis';

const redisClient = createClient({
  url: process.env.REDIS_URI || 'redis://localhost:6379',
  socket: {
    reconnectStrategy: false // Stop retrying if Redis is not installed
  }
});

let isRedisRunning = true;

redisClient.on('error', () => {
    isRedisRunning = false;
});
redisClient.on('connect', () => console.log('Redis Client Connected'));

export const connectRedis = async () => {
  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
    }
  } catch (error) {
    console.warn('Redis is not running. Caching will gracefully be disabled.');
  }
};

export default redisClient;
