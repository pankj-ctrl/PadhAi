const Note = require('../models/Note');
const OpenAI = require('openai');

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

// Get All Notes

const getMyNotes = async (req, res) => {

    try {

        const notes = await Note.find({
            user: req.user._id,
        }).sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            data: notes,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// Get Single Note

const getSingleNote = async (req, res) => {

    try {

        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!note) {

            return res.status(404).json({
                success: false,
                message: "Note not found",
            });

        }

        res.status(200).json({
            success: true,
            data: note,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// Delete Note

const deleteNote = async (req, res) => {

    try {

        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id,
        });

        if (!note) {

            return res.status(404).json({
                success: false,
                message: "Note not found",
            });

        }

        res.status(200).json({
            success: true,
            message: "Note deleted successfully",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};



const generateNotes = async (req, res) => {
    try {
        // Ab hum sirf topicName le rahe hain body se
        const { topicName } = req.body;

        // Prompt update kar diya taaki AI khud content soche
        const prompt = `
You are PadhAI AI, an expert teacher who creates beautiful, easy-to-read study notes.

The topic is:

"${topicName}"

===========================
GENERAL RULES
===========================

1. Use VERY SIMPLE English.
2. Explain like teaching a first-year college student.
3. Never use difficult vocabulary unless necessary.
4. Every difficult word must be explained simply.
5. Use markdown.
6. Use proper headings.
7. Use bullet points.
8. Keep paragraphs short (2-3 lines).
9. Use emojis only for headings (not everywhere).
10. Return ONLY valid JSON.
11. Never wrap JSON inside markdown.
12. Do not write \`\`\`json.

===========================
IF TOPIC IS PROGRAMMING
(Java, C, C++, Python, JavaScript,
React, Node, DBMS, SQL,
Operating System,
Computer Networks,
OOP,
DSA,
Software Engineering)

THEN ALSO INCLUDE

✔ Syntax
✔ Code Example
✔ Code Explanation
✔ Output
✔ Common Errors
✔ Best Practices
✔ Interview Questions
✔ Memory Tricks

Example

### Example

\`\`\`cpp
#include<iostream>
using namespace std;

int main(){

cout<<"Hello";

}
\`\`\`

Explain every line in SIMPLE English.

===========================
IF TOPIC IS SCIENCE

(Physics

Chemistry

Biology)

THEN INCLUDE

✔ Formula

✔ Units

✔ Diagram (ASCII)

✔ Derivation (if needed)

✔ Real Life Example

✔ Shortcut Tricks

✔ PYQ Tips

===========================
IF TOPIC IS MATHEMATICS

Include

✔ Formula

✔ Important Identity

✔ Step by Step Example

✔ Shortcut

✔ Common Mistakes

===========================
IF TOPIC IS THEORY

History

Geography

Economics

Polity

Management

Commerce

etc.

Include

✔ Timeline

✔ Table

✔ Comparison

✔ Real Life Example

✔ Exam Tips

===========================
SHORT NOTES FORMAT

# Topic Name

## 📖 Introduction

Explain simply.

---

## ⭐ Key Concepts

### Concept

Definition

Explanation

Real Life Example

---

## 📊 Important Table

Create comparison table whenever possible.

---

## ✅ Advantages

- Point

---

## ❌ Disadvantages

- Point

---

## 🌍 Applications

- Point

---

## 💻 Code Example

(Programming topics only)

---

## 📐 Formula

(Math & Science only)

---

## 💡 Memory Trick

Easy trick.

---

## ⚠ Common Mistakes

- Point

---

## 🎯 Interview Questions

Question

Answer

---

## 📝 Exam Tips

- Important point

---

## 📌 Summary

5 important points.

===========================
FLASHCARDS

Generate 10 flashcards.

Question should be short.

Answer should be 1-3 lines.

===========================
CHIT NOTES

Generate exactly 10 revision bullets.

Each under 15 words.

===========================

Return ONLY this JSON

{

"shortNotes":"markdown",

"flashcards":[

{

"question":"",

"answer":""

}

],

"chitNotes":[

"..."

]

}
`;

        // Model name wahi OpenRouter wala (OpenAI free tier)
        const completion = await openai.chat.completions.create({
            model: "openai/gpt-oss-120b:free",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 2000
        });


        const content = completion.choices[0].message.content
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const aiOutput = JSON.parse(content);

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

const updateNote = async (req, res) => {

    try {

        const note = await Note.findOneAndUpdate(

            {
                _id: req.params.id,
                user: req.user._id,
            },

            req.body,

            {
                new: true,
            }

        );

        if (!note) {

            return res.status(404).json({
                success: false,
                message: "Note not found",
            });

        }

        res.status(200).json({

            success: true,

            data: note,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

module.exports = { generateNotes, getMyNotes, getSingleNote, deleteNote, updateNote, };