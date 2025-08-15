const createUserSchema = {
    body: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
            name: {
                type: 'string'
            },
            email: {
                type: 'string'
            },
            password: {
                type: 'string',
            }
        }
    },
    response: {
        201: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                },
            },
        },
    }
}

export async function userRouter(fastify, opts) {
    fastify.post("/api/users", { schema: createUserSchema }, async (request, reply) => {
        const { name, email, password } = request.body;

        const userCollection = fastify.mongo.db.collection('users');
        const result = await userCollection.insertOne({ name, email, password });

        reply.code(201);
        return {
            message: `User Registered ${result.In}`
        }
    })

    fastify.get('/api/users', async(request, rely) => {
        const userCollection = fastify.mongo.db.collection('users');
        const users = await userCollection.find().toArray();
        fastify.log.info("user returned")

        return users;
    })
}