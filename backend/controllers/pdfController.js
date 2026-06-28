const fs = require("fs");
const pdf = require("pdf-parse");
const OpenAI = require("openai");

const openai = new OpenAI({

    baseURL: "https://openrouter.ai/api/v1",

    apiKey: process.env.OPENROUTER_API_KEY,

});

const uploadPDF = async (req, res) => {

    try {

        const dataBuffer =
            fs.readFileSync(req.file.path);

        const pdfData =
            await pdf(dataBuffer);

        const prompt = `

Summarize the following PDF into short notes.

${pdfData.text}

`;

        const completion =
            await openai.chat.completions.create({

                model:
                    "openai/gpt-oss-120b:free",

                messages: [

                    {

                        role: "user",

                        content: prompt,

                    },

                ],

            });

        fs.unlinkSync(req.file.path);

        res.json({

            success: true,

            summary:
                completion.choices[0].message.content,

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message,

        });

    }

};

module.exports = {

    uploadPDF,

};