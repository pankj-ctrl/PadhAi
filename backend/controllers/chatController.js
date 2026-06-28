const Chat = require("../models/Chat");
const { askAI } = require("../services/aiService");

/* ===========================================
   Send Message / Create Chat
=========================================== */

const sendMessage = async (req, res) => {

    try {

        const { message, chatId } = req.body;

        let chat;

        // Existing Chat
        if (chatId) {

            chat = await Chat.findOne({
                _id: chatId,
                user: req.user._id,
            });

            if (!chat) {

                return res.status(404).json({
                    success: false,
                    message: "Chat not found",
                });

            }

        }

        // New Chat
        else {

            chat = new Chat({

                user: req.user._id,

                title: message.substring(0, 40),

                messages: [],

            });

        }

        // Save User Message

        chat.messages.push({

            role: "user",

            content: message,

        });

        // Ask AI

        const aiReply = await askAI(chat.messages);

        // Save AI Message

        chat.messages.push({

            role: "assistant",

            content: aiReply,

        });

        await chat.save();

        res.status(200).json({

            success: true,

            data: {

                _id: chat._id,

                title: chat.title,

                messages: chat.messages,

            },

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/* ===========================================
   Get All Chats
=========================================== */

const getChats = async (req, res) => {

    try {

        const chats = await Chat.find({

            user: req.user._id,

        })

        .sort({

            updatedAt: -1,

        })

        .select("_id title updatedAt");

        res.status(200).json({

            success: true,

            data: chats,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/* ===========================================
   Get Single Chat
=========================================== */

const getChat = async (req, res) => {

    try {

        const chat = await Chat.findOne({

            _id: req.params.id,

            user: req.user._id,

        });

        if (!chat) {

            return res.status(404).json({

                success: false,

                message: "Chat not found",

            });

        }

        res.status(200).json({

            success: true,

            data: {

                _id: chat._id,

                title: chat.title,

                messages: chat.messages,

            },

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/* ===========================================
   Delete Chat
=========================================== */

const deleteChat = async (req, res) => {

    try {

        const chat = await Chat.findOneAndDelete({

            _id: req.params.id,

            user: req.user._id,

        });

        if (!chat) {

            return res.status(404).json({

                success: false,

                message: "Chat not found",

            });

        }

        res.status(200).json({

            success: true,

            message: "Chat deleted successfully",

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

module.exports = {

    sendMessage,

    getChats,

    getChat,

    deleteChat,

};