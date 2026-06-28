import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {

    BookOpen,

    Brain,

    Flame,

    Bot,

    Timer,

    Trophy,

    Sparkles,

    ArrowRight,

} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import { getMyNotes } from "../services/noteService";

function Dashboard() {

    const { user } = useAuth();

    const [notes, setNotes] = useState([]);

    useEffect(() => {

        fetchNotes();

    }, []);

    const fetchNotes = async () => {

        try {

            const res = await getMyNotes();

            setNotes(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="space-y-10">

            {/* Welcome */}

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl font-bold text-white">

                        Welcome Back,

                        <span className="text-cyan-400">

                            {" "}

                            {user?.name}

                        </span>

                        👋

                    </h1>

                    <p className="text-gray-400 mt-3">

                        Continue your AI powered learning journey.

                    </p>

                </div>

                <div className="hidden lg:flex items-center gap-2 bg-cyan-500/10 border border-cyan-500 rounded-xl px-5 py-3">

                    <Sparkles

                        className="text-cyan-400"

                        size={20}

                    />

                    <span className="text-cyan-400">

                        AI Study Platform

                    </span>

                </div>

            </div>

            {/* Hero */}

            <div className="rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-700 p-8">

                <div className="flex justify-between items-center">

                    <div>

                        <h2 className="text-3xl font-bold text-white">

                            Learn Faster with AI 🚀

                        </h2>

                        <p className="text-cyan-100 mt-3 max-w-xl">

                            Generate Notes,

                            Ask AI Teacher,

                            Study with Pomodoro,

                            and boost your productivity.

                        </p>

                    </div>

                    <Brain

                        size={90}

                        className="hidden lg:block text-white/40"

                    />

                </div>

            </div>

            {/* Stats */}

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                <div className="bg-[#111827] rounded-2xl border border-gray-800 hover:border-orange-500 transition p-6">

                    <Flame

                        className="text-orange-500"

                        size={34}

                    />

                    <p className="mt-4 text-gray-400">

                        Daily Streak

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-white">

                        {user?.streak}

                    </h2>

                </div>

                <div className="bg-[#111827] rounded-2xl border border-gray-800 hover:border-yellow-500 transition p-6">

                    <Trophy

                        className="text-yellow-400"

                        size={34}

                    />

                    <p className="mt-4 text-gray-400">

                        XP

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-white">

                        {user?.xp}

                    </h2>

                </div>

                <div className="bg-[#111827] rounded-2xl border border-gray-800 hover:border-green-500 transition p-6">

                    <BookOpen

                        className="text-green-400"

                        size={34}

                    />

                    <p className="mt-4 text-gray-400">

                        Total Notes

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-white">

                        {notes.length}

                    </h2>

                </div>

                <div className="bg-[#111827] rounded-2xl border border-gray-800 hover:border-cyan-500 transition p-6">

                    <Bot

                        className="text-cyan-400"

                        size={34}

                    />

                    <p className="mt-4 text-gray-400">

                        AI Status

                    </p>

                    <h2 className="text-2xl font-bold mt-2 text-cyan-400">

                        Online

                    </h2>

                </div>

            </div>
                        {/* Quick Actions */}

            <div>

                <div className="flex items-center justify-between mb-6">

                    <h2 className="text-2xl font-bold text-white">

                        Quick Actions

                    </h2>

                    <span className="text-gray-500 text-sm">

                        Learn Faster 🚀

                    </span>

                </div>

                <div className="grid lg:grid-cols-3 gap-6">

                    {/* Generate Notes */}

                    <Link

                        to="/dashboard/generate"

                        className="group bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-cyan-500 transition"

                    >

                        <Brain

                            size={45}

                            className="text-cyan-400 group-hover:scale-110 transition"

                        />

                        <h3 className="mt-5 text-xl font-semibold text-white">

                            Generate Notes

                        </h3>

                        <p className="text-gray-400 mt-2">

                            Generate smart AI powered notes instantly.

                        </p>

                    </Link>

                    {/* AI Teacher */}

                    <Link

                        to="/dashboard/chat"

                        className="group bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-green-500 transition"

                    >

                        <Bot

                            size={45}

                            className="text-green-400 group-hover:scale-110 transition"

                        />

                        <h3 className="mt-5 text-xl font-semibold text-white">

                            AI Teacher

                        </h3>

                        <p className="text-gray-400 mt-2">

                            Ask questions and learn with AI.

                        </p>

                    </Link>

                    {/* Pomodoro */}

                    <Link

                        to="/dashboard/pomodoro"

                        className="group bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-orange-500 transition"

                    >

                        <Timer

                            size={45}

                            className="text-orange-400 group-hover:scale-110 transition"

                        />

                        <h3 className="mt-5 text-xl font-semibold text-white">

                            Pomodoro Timer

                        </h3>

                        <p className="text-gray-400 mt-2">

                            Stay focused with 25-minute sessions.

                        </p>

                    </Link>

                </div>

            </div>

            {/* Recent Notes */}

            <div className="mt-12">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold text-white">

                        Recent Notes

                    </h2>

                    <Link

                        to="/dashboard/notes"

                        className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300"

                    >

                        View All

                        <ArrowRight size={18} />

                    </Link>

                </div>

                {

                    notes.length === 0 ?

                    (

                        <div className="bg-[#111827] rounded-2xl border border-dashed border-gray-700 p-12 text-center">

                            <Brain

                                className="mx-auto text-cyan-400"

                                size={55}

                            />

                            <h2 className="text-2xl font-semibold text-white mt-6">

                                No Notes Yet

                            </h2>

                            <p className="text-gray-400 mt-3">

                                Generate your first AI Notes and start learning.

                            </p>

                            <Link

                                to="/dashboard/generate"

                                className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl text-white font-semibold"

                            >

                                Generate Notes

                            </Link>

                        </div>

                    )

                    :

                    (

                        <div className="grid gap-5">

                            {

                                notes.slice(0,5).map((note)=>(

                                    <Link

                                        key={note._id}

                                        to={`/dashboard/notes/${note._id}`}

                                        className="bg-[#111827] border border-gray-800 hover:border-cyan-500 rounded-xl p-5 transition"

                                    >

                                        <div className="flex justify-between">

                                            <div>

                                                <h3 className="text-xl font-semibold text-white">

                                                    {note.topicName}

                                                </h3>

                                                <p className="text-gray-500 mt-2">

                                                    {

                                                        new Date(

                                                            note.createdAt

                                                        ).toLocaleDateString()

                                                    }

                                                </p>

                                            </div>

                                            <ArrowRight

                                                className="text-cyan-400"

                                            />

                                        </div>

                                    </Link>

                                ))

                            }

                        </div>

                    )

                }

            </div>
                        {/* Analytics */}

            <div className="grid lg:grid-cols-2 gap-6 mt-12">

                {/* Study Goal */}

                <div className="bg-[#111827] rounded-2xl border border-gray-800 p-6">

                    <div className="flex justify-between items-center">

                        <h2 className="text-2xl font-bold text-white">

                            Today's Goal

                        </h2>

                        <span className="text-cyan-400">

                            70%

                        </span>

                    </div>

                    <div className="mt-6">

                        <div className="w-full bg-gray-700 rounded-full h-3">

                            <div

                                className="bg-cyan-500 h-3 rounded-full"

                                style={{ width: "70%" }}

                            ></div>

                        </div>

                    </div>

                    <p className="text-gray-400 mt-5">

                        Complete one Pomodoro session and generate one AI note
                        to reach today's goal.

                    </p>

                </div>

                {/* Weekly Progress */}

                <div className="bg-[#111827] rounded-2xl border border-gray-800 p-6">

                    <h2 className="text-2xl font-bold text-white">

                        Weekly Progress

                    </h2>

                    <div className="space-y-5 mt-6">

                        <div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">

                                    Study Time

                                </span>

                                <span>

                                    12 hrs

                                </span>

                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-2 mt-2">

                                <div

                                    className="bg-green-500 h-2 rounded-full"

                                    style={{ width: "60%" }}

                                ></div>

                            </div>

                        </div>

                        <div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">

                                    AI Notes

                                </span>

                                <span>

                                    {notes.length}

                                </span>

                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-2 mt-2">

                                <div

                                    className="bg-cyan-500 h-2 rounded-full"

                                    style={{ width: "80%" }}

                                ></div>

                            </div>

                        </div>

                        <div>

                            <div className="flex justify-between">

                                <span className="text-gray-400">

                                    XP Progress

                                </span>

                                <span>

                                    {user?.xp} XP

                                </span>

                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-2 mt-2">

                                <div

                                    className="bg-yellow-400 h-2 rounded-full"

                                    style={{

                                        width: `${Math.min(user?.xp || 0, 100)}%`

                                    }}

                                ></div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Premium Card */}

            <div className="mt-12 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-700 p-8">

                <div className="flex flex-col lg:flex-row justify-between items-center">

                    <div>

                        <h2 className="text-4xl font-bold text-white">

                            🚀 Upgrade to PadhAI Pro

                        </h2>

                        <p className="text-purple-100 mt-4 max-w-2xl">

                            Unlock Unlimited AI Teacher,
                            PDF Chat,
                            Mind Maps,
                            Advanced Analytics,
                            AI Interview,
                            and many more premium features.

                        </p>

                    </div>

                    <button

                        className="mt-8 lg:mt-0 bg-white text-purple-700 font-bold px-8 py-4 rounded-xl hover:scale-105 transition"

                    >

                        Upgrade Now

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;