import Fastify from 'fastify';
import fastifyMongo from '@fastify/mongodb'
import { userRouter } from './src/routes/user.js';

const fastify = new Fastify({
    logger: true,
});

fastify.register(fastifyMongo, {
    forceClose: true,
    url: process.env.MONGO_URL,
})

fastify.register(userRouter);

fastify.get("/", (request, reply) => {
    return {
        message: "Welcome to Auth-Service",
    };
});

const start = async () => {
    const PORT = process.env.PORT || 4000;
    try {
        await fastify.listen({
            port: PORT,
        })
        console.log(`Server running on ${PORT}`)
    } catch (error) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
