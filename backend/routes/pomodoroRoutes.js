const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {

    saveSession,

    getTodayStats,

} = require("../controllers/pomodoroController");

router.post(

    "/session",

    protect,

    saveSession

);

router.get(

    "/stats",

    protect,

    getTodayStats

);

module.exports = router;