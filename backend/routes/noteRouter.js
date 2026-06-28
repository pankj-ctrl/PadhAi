
const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

const {
    generateNotes,
    getMyNotes,
    getSingleNote,
    deleteNote,
} = require("../controllers/noteController");

const {
    generateNoteSchema,
} = require("../validators/noteValidator");

// Generate AI Notes
router.post(
    "/generate",
    protect,
    validate(generateNoteSchema),
    generateNotes
);

// Get All Notes
router.get(
    "/",
    protect,
    getMyNotes
);

// Get Single Note
router.get(
    "/:id",
    protect,
    getSingleNote
);

// Delete Note
router.delete(
    "/:id",
    protect,
    deleteNote
);
router.put(
    "/:id",
    protect,
    validate(generateNoteSchema),
    updateNote
);
module.exports = router;

