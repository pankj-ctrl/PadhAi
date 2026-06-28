const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    topicName: { 
        type: String, 
        required: true 
    },
    originalContent: { 
        type: String, 
        required: false 
    },
    shortNotes: { 
        type: String 
    },
    flashcards: [{
        question: String,
        answer: String
    }],
    chitNotes: [{
        type: String
    }]
}, { timestamps: true });

noteSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 });

module.exports = mongoose.model('Note', noteSchema);