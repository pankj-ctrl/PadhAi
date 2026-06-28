const OpenAI=require("openai");

const openai=new OpenAI({

    baseURL:"https://openrouter.ai/api/v1",

    apiKey:process.env.OPENROUTER_API_KEY

});

const askAI=async(messages)=>{

    const completion=

    await openai.chat.completions.create({

        model:"openai/gpt-oss-120b:free",

        messages

    });

    return completion.choices[0].message.content;

}

module.exports={askAI};