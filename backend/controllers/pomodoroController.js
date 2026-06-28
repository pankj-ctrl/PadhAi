const StudySession = require("../models/StudySession");
const User = require("../models/User");

/* =======================================
   Save Study Session
======================================= */

const saveSession = async (req, res) => {

    try {

        const { duration } = req.body;

        const session = await StudySession.create({

            user: req.user._id,

            duration,

            completed: true,

        });

        // XP Increase

        await User.findByIdAndUpdate(

            req.user._id,

            {

                $inc: {

                    xp: Math.floor(duration / 5),

                },

            }

        );

        res.status(201).json({

            success: true,

            data: session,

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message,

        });

    }

};

/* =======================================
   Today's Stats
======================================= */

const getTodayStats = async (req, res) => {

    try {

        const start = new Date();

        start.setHours(0, 0, 0, 0);

        const sessions = await StudySession.find({

            user: req.user._id,

            createdAt: {

                $gte: start,

            },

        });

        const totalMinutes = sessions.reduce(

            (sum, item) => sum + item.duration,

            0

        );

        res.status(200).json({

            success: true,

            totalSessions: sessions.length,

            totalMinutes,

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message,

        });

    }

};

module.exports = {

    saveSession,

    getTodayStats,

};