const { z } = require("zod");

const chatSchema = z.object({
    message: z
        .string()
        .min(3, "Message must be at least 3 characters"),
});

module.exports = {
    chatSchema,
};