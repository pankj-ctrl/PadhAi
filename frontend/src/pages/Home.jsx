import { Link } from "react-router-dom";
import {
    Brain,
    Bot,
    BookOpen,
    Timer,
    Sparkles,
    ArrowRight,
    Menu,
} from "lucide-react";

function Home() {

    return (

        <div
            className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/homebg.png')",
            }}
        >

            {/* Dark Overlay */}

            <div className="min-h-screen bg-black/70 backdrop-blur-sm">

                {/* Navbar */}

                <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">

                    <div className="flex items-center gap-3">

                        <Brain
                            className="text-cyan-400"
                            size={38}
                        />

                        <h1 className="text-3xl font-bold text-white">

                            PadhAI

                        </h1>

                    </div>

                    <div className="hidden lg:flex gap-10 text-white">

                        <a
                            href="#features"
                            className="hover:text-cyan-400 transition"
                        >
                            Features
                        </a>

                        <a
                            href="#about"
                            className="hover:text-cyan-400 transition"
                        >
                            About
                        </a>

                        <a
                            href="#pricing"
                            className="hover:text-cyan-400 transition"
                        >
                            Pricing
                        </a>

                        <a
                            href="#contact"
                            className="hover:text-cyan-400 transition"
                        >
                            Contact
                        </a>

                    </div>

                    <div className="hidden lg:flex gap-4">

                        <Link
                            to="/login"
                            className="px-6 py-2 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
                        >
                            Login
                        </Link>

                        <Link
                            to="/Signup"
                            className="px-6 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white"
                        >
                            Get Started
                        </Link>

                    </div>

                    <button className="lg:hidden text-white">

                        <Menu size={30} />

                    </button>

                </nav>

                {/* Hero */}

                <section className="max-w-7xl mx-auto px-6 pt-24 pb-20">

                    <div className="grid lg:grid-cols-2 gap-14 items-center">

                        {/* Left */}

                        <div>

                            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500 rounded-full px-5 py-2">

                                <Sparkles
                                    className="text-cyan-400"
                                    size={18}
                                />

                                <span className="text-cyan-300">

                                    AI Powered Study Platform

                                </span>

                            </div>

                            <h1 className="text-6xl font-black text-white mt-8 leading-tight">

                                Study Smarter

                                <br />

                                with

                                <span className="text-cyan-400">

                                    {" "}AI

                                </span>

                            </h1>

                            <p className="text-gray-300 text-xl mt-8 leading-9">

                                Generate Notes,

                                Learn with AI Teacher,

                                Practice Flashcards,

                                Stay Focused with Pomodoro,

                                and crack your exams faster.

                            </p>

                            <div className="flex gap-5 mt-10">

                                <Link

                                    to="/register"

                                    className="bg-cyan-500 hover:bg-cyan-600 rounded-xl px-8 py-4 text-lg font-semibold flex items-center gap-3"

                                >

                                    Get Started

                                    <ArrowRight size={20}/>

                                </Link>

                                <Link

                                    to="/login"

                                    className="border border-gray-500 rounded-xl px-8 py-4 text-white hover:bg-white hover:text-black transition"

                                >

                                    Login

                                </Link>

                            </div>

                            {/* Stats */}

                            <div className="grid grid-cols-3 gap-6 mt-16">

                                <div>

                                    <h2 className="text-4xl font-bold text-cyan-400">

                                        10K+

                                    </h2>

                                    <p className="text-gray-400">

                                        Students

                                    </p>

                                </div>

                                <div>

                                    <h2 className="text-4xl font-bold text-cyan-400">

                                        50K+

                                    </h2>

                                    <p className="text-gray-400">

                                        AI Notes

                                    </p>

                                </div>

                                <div>

                                    <h2 className="text-4xl font-bold text-cyan-400">

                                        99%

                                    </h2>

                                    <p className="text-gray-400">

                                        Satisfaction

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Right */}

                        <div>

                            <div className="bg-[#111827]/80 backdrop-blur-xl rounded-3xl p-10 border border-cyan-500/20 shadow-2xl">

                                <div className="space-y-6">

                                    <div className="flex items-center gap-5">

                                        <Brain
                                            className="text-cyan-400"
                                            size={34}
                                        />

                                        <div>

                                            <h2 className="text-white text-xl font-bold">

                                                AI Notes

                                            </h2>

                                            <p className="text-gray-400">

                                                Generate Smart Notes

                                            </p>

                                        </div>

                                    </div>

                                    <div className="flex items-center gap-5">

                                        <Bot
                                            className="text-green-400"
                                            size={34}
                                        />

                                        <div>

                                            <h2 className="text-white text-xl font-bold">

                                                AI Teacher

                                            </h2>

                                            <p className="text-gray-400">

                                                Ask Anything

                                            </p>

                                        </div>

                                    </div>

                                    <div className="flex items-center gap-5">

                                        <BookOpen
                                            className="text-yellow-400"
                                            size={34}
                                        />

                                        <div>

                                            <h2 className="text-white text-xl font-bold">

                                                Flashcards

                                            </h2>

                                            <p className="text-gray-400">

                                                Revise Faster

                                            </p>

                                        </div>

                                    </div>

                                    <div className="flex items-center gap-5">

                                        <Timer
                                            className="text-orange-400"
                                            size={34}
                                        />

                                        <div>

                                            <h2 className="text-white text-xl font-bold">

                                                Pomodoro

                                            </h2>

                                            <p className="text-gray-400">

                                                Stay Focused

                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </div>

        </div>

    );

}

export default Home;