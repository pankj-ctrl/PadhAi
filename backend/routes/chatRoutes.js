const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const validate = require("../middleware/validate");

const { chatSchema } = require("../validators/chatValidator");

const {

    sendMessage,

    getChats,

    getChat,

    deleteChat,

} = require("../controllers/chatController");

// Send Message
router.post(
    "/",
    protect,
    validate(chatSchema),
    sendMessage
);

// Chat History
router.get(
    "/",
    protect,
    getChats
);

// Single Chat
router.get(
    "/:id",
    protect,
    getChat
);

// Delete
router.delete(
    "/:id",
    protect,
    deleteChat
);

module.exports = router;