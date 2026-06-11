const { createClient } = require('redis');

const client = createClient({
  url: process.env.REDIS_URL
});

client.on('error', (err) => console.error('[Redis]:', err.message));

const connectRedis = async () => {
  try {
    await client.connect();
    console.log('[Redis]: Connected');
  } catch (err) {
    console.error('[Redis]: Connection failed:', err.message);
  }
};

connectRedis();

module.exports = client;
