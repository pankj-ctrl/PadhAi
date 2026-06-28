import {
    LayoutDashboard,
    FileText,
    Brain,
    Timer,
    User,
    LogOut,
    BarChart3,
    Settings,
    Bot,
    Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {

    const { logout } = useAuth();

    const links = [

        {
            title: "Dashboard",
            icon: <LayoutDashboard size={20} />,
            path: "/dashboard",
        },

        {
            title: "Generate Notes",
            icon: <Brain size={20} />,
            path: "/dashboard/generate",
        },

        {
            title: "My Notes",
            icon: <FileText size={20} />,
            path: "/dashboard/notes",
        },

        {
            title: "AI Teacher",
            icon: <Bot size={20} />,
            path: "/dashboard/chat",
        },

        {
            title: "Pomodoro",
            icon: <Timer size={20} />,
            path: "/dashboard/pomodoro",
        },

        {
            title: "Profile",
            icon: <User size={20} />,
            path: "/dashboard/profile",
        },

    ];

    return (

        <aside className="w-72 bg-[#0F172A] border-r border-gray-800 h-screen flex flex-col">

            {/* Logo */}

            <div className="px-6 py-8 border-b border-gray-800">

                <div className="flex items-center gap-3">

                    <div className="bg-cyan-500 p-3 rounded-xl">

                        <Brain size={28} className="text-white" />

                    </div>

                    <div>

                        <h1 className="text-3xl font-bold text-white">

                            PadhAI

                        </h1>

                        <div className="flex items-center gap-2 mt-1">

                            <Sparkles size={14} className="text-cyan-400"/>

                            <span className="text-xs text-cyan-400">

                                AI Study Platform

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* Menu */}

            <div className="flex-1 overflow-y-auto px-5 py-6">

                <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">

                    Main Menu

                </p>

                {

                    links.map((item)=>(

                        <NavLink

                            key={item.title}

                            to={item.path}

                            className={({isActive})=>

                                `

                                flex

                                items-center

                                gap-4

                                px-4

                                py-3

                                rounded-xl

                                mb-3

                                transition-all

                                duration-300

                                font-medium

                                ${

                                    isActive

                                    ?

                                    "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"

                                    :

                                    "text-gray-300 hover:bg-gray-800 hover:text-white"

                                }

                                `

                            }

                        >

                            {item.icon}

                            <span>

                                {item.title}

                            </span>

                        </NavLink>

                    ))

                }

                {/* Coming Soon */}

                <div className="mt-10">

                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">

                        Coming Soon

                    </p>

                    <div className="flex items-center gap-4 px-4 py-3 text-gray-500 rounded-xl">

                        <BarChart3 size={20}/>

                        Analytics

                    </div>

                    <div className="flex items-center gap-4 px-4 py-3 text-gray-500 rounded-xl">

                        <Settings size={20}/>

                        Settings

                    </div>

                </div>

            </div>

            {/* Footer */}

            <div className="border-t border-gray-800 p-5">

                <button

                    onClick={logout}

                    className="w-full flex items-center justify-center gap-3 rounded-xl bg-red-500 py-3 text-white font-semibold hover:bg-red-600 transition"

                >

                    <LogOut size={20}/>

                    Logout

                </button>

                <p className="text-center text-xs text-gray-500 mt-4">

                    PadhAI v1.0.0

                </p>

            </div>

        </aside>

    );

}

export default Sidebar;