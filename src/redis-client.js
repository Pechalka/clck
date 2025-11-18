const redis = require('redis');

console.log('REDIS_URL other ', process.env.REDIS_URL);

class RedisClient {
    constructor() {
        this.client = null;
        this.isConnected = false;
    }

    async connect() {
        if (this.isConnected) {
            console.log('Redis already connected');
            return this.client;
        }

        this.client = redis.createClient({
            url: process.env.REDIS_URL || 'redis://localhost:6379'
        });

        this.client.on('error', (err) => console.log('Redis Client Error', err));
        this.client.on('connect', () => console.log('Redis connected'));
        this.client.on('disconnect', () => {
            console.log('Redis disconnected');
            this.isConnected = false;
        });

        await this.client.connect();
        this.isConnected = true;
        
        return this.client;
    }

    getClient() {
        if (!this.client || !this.isConnected) {
            throw new Error('Redis client not connected. Call connect() first.');
        }
        return this.client;
    }

    async disconnect() {
        if (this.client && this.isConnected) {
            await this.client.disconnect();
            this.isConnected = false;
        }
    }
}

// Singleton instance
module.exports = new RedisClient();