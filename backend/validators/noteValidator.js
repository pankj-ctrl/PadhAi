const { z } = require('zod');

const generateNoteSchema = z.object({
    topicName: z.string({
        required_error: "Topic name is required",
    }).min(3, "Topic name must be at least 3 characters"),
    
});

module.exports = { generateNoteSchema };