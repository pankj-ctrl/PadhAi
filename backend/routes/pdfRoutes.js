const express = require("express");

const router = express.Router();

const upload = require("../middlewares/upload.js");

const { protect } = require("../middlewares/authMiddleware.js");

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