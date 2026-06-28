const express = require('express');
const router = express.Router();
const { generateNotes } = require('../controllers/noteController');
const { generateNoteSchema } = require('../validators/noteValidator');
const validate = require('../middlewares/validate');
const { protect } = require('../middlewares/authMiddleware'); // Middleware import kiya

// 'protect' add kar diya route me
router.post('/generate', protect, validate(generateNoteSchema), generateNotes);

module.exports = router;