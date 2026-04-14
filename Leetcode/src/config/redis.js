// const { createClient } = require('redis');

// const redisClient = createClient({
//     username: 'default',
//     password: process.env.REDIS_PASS,
//     socket: {
//         host: 'redis-12058.crce206.ap-south-1-1.ec2.redns.redis-cloud.com',
//         port: 12058
//     }
// });

// module.exports = redisClient;
const  { createClient } = require('redis')

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-10230.crce217.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 10230
    }
});

module.exports = redisClient;
