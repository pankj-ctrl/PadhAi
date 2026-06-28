const express = require("express");

const router = express.Router();

const { protect } = require("../middlewares/authMiddleware.js");

const validate = require("../middlewares/validate.js");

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