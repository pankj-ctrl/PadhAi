const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const { protect } = require("../middleware/authMiddleware");

const {
    uploadPDF,
} = require("../controllers/pdfController");

router.post(

    "/upload",

    protect,

    upload.single("pdf"),

    uploadPDF

);

module.exports = router;