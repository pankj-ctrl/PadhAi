import { useEffect, useState } from "react";

import usePomodoro from "../hooks/usePomodoro";

import {

    saveSession,

    getTodayStats,

} from "../services/pomodoroService";

function Pomodoro() {

    const {

        seconds,

        running,

        setRunning,

        reset,

    } = usePomodoro();

    const [stats, setStats] = useState({

        totalMinutes: 0,

        totalSessions: 0,

    });

    useEffect(() => {

        loadStats();

    }, []);

    useEffect(() => {

        if (seconds === 0) {

            finishSession();

        }

    }, [seconds]);

    const loadStats = async () => {

        try {

            const res = await getTodayStats();

            setStats({

                totalMinutes: res.totalMinutes,

                totalSessions: res.totalSessions,

            });

        }

        catch (err) {

            console.log(err);

        }

    };

    const finishSession = async () => {

        try {

            await saveSession(25);

            alert("🎉 Session Completed");

            loadStats();

            reset();

        }

        catch (err) {

            console.log(err);

        }

    };

    const minutes = String(

        Math.floor(seconds / 60)

    ).padStart(2, "0");

    const secs = String(

        seconds % 60

    ).padStart(2, "0");

    return (

        <div className="max-w-3xl mx-auto p-10">

            <h1 className="text-5xl font-bold text-center text-white">

                Pomodoro

            </h1>

            <div className="mt-10 bg-[#111827] rounded-2xl p-10 text-center">

                <h2 className="text-7xl font-bold text-cyan-400">

                    {minutes}:{secs}

                </h2>

                <div className="flex justify-center gap-5 mt-10">

                    <button

                        onClick={() => setRunning(true)}

                        className="bg-green-500 px-6 py-3 rounded-xl"

                    >

                        Start

                    </button>

                    <button

                        onClick={() => setRunning(false)}

                        className="bg-yellow-500 px-6 py-3 rounded-xl"

                    >

                        Pause

                    </button>

                    <button

                        onClick={reset}

                        className="bg-red-500 px-6 py-3 rounded-xl"

                    >

                        Reset

                    </button>

                </div>

            </div>

            <div className="grid grid-cols-2 gap-5 mt-10">

                <div className="bg-[#111827] rounded-xl p-6">

                    <h2 className="text-gray-400">

                        Today's Study

                    </h2>

                    <p className="text-4xl font-bold text-white">

                        {stats.totalMinutes} min

                    </p>

                </div>

                <div className="bg-[#111827] rounded-xl p-6">

                    <h2 className="text-gray-400">

                        Sessions

                    </h2>

                    <p className="text-4xl font-bold text-white">

                        {stats.totalSessions}

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Pomodoro;