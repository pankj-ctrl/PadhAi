const Note = require('../models/Note');
const OpenAI = require('openai');

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

const generateNotes = async (req, res) => {
    try {
        // Ab hum sirf topicName le rahe hain body se
        const { topicName } = req.body;

        // Prompt update kar diya taaki AI khud content soche
        const prompt = `Act as an expert university-level computer science tutor. I will provide you with a topic. You need to generate an optimized study package for this topic: "${topicName}".
        
        You MUST respond with ONLY a raw JSON object (no markdown formatting, no \`\`\`json tags) containing exactly these three keys:
        1. "shortNotes": A markdown string containing conceptual depth compressed into powerful bullet points and analogies.
        2. "flashcards": An array of objects, each containing "question" and "answer" string keys for active recall.
        3. "chitNotes": An array of 10 high-yield, short bullet point strings for quick exam revision.`;

        // Model name wahi OpenRouter wala (OpenAI free tier)
        const completion = await openai.chat.completions.create({
            model: "openai/gpt-oss-120b:free", 
            messages: [{ role: "user", content: prompt }],
            max_tokens: 2000
        });

        const aiOutput = JSON.parse(completion.choices[0].message.content);

        // Database me save karna
        const newNote = new Note({
            user: req.user._id,
            topicName,
            shortNotes: aiOutput.shortNotes,
            flashcards: aiOutput.flashcards,
            chitNotes: aiOutput.chitNotes
        });

        await newNote.save();

        res.status(201).json({
            success: true,
            message: "Notes generated successfully!",
            data: newNote
        });

    } catch (error) {
        console.error("AI Generation Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error ya AI format issue", 
            error: error.message 
        });
    }
};

module.exports = { generateNotes };