import API from "../api/axios";

// Save Session
export const saveSession = async (duration) => {

    const res = await API.post("/pomodoro/session", {
        duration,
    });

    return res.data;

};

// Get Today's Stats
export const getTodayStats = async () => {

    const res = await API.get("/pomodoro/stats");

    return res.data;

};