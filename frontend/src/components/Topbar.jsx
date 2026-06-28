import { Search, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Topbar() {

    const { user } = useAuth();

    return (

        <header className="h-20 bg-[#111827] border-b border-gray-800 flex items-center justify-between px-8">

            <div className="flex items-center gap-3 bg-[#1F2937] rounded-xl px-4 py-2 w-96">

                <Search size={18} />

                <input
                    placeholder="Search Notes..."
                    className="bg-transparent outline-none w-full"
                />

            </div>

            <div className="flex items-center gap-6">

                <Bell size={22} />

                <div className="text-right">

                    <h2>{user?.name}</h2>

                    <p className="text-gray-400 text-sm">
                        {user?.email}
                    </p>

                </div>

                <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center font-bold">

                    {user?.name?.charAt(0)}

                </div>

            </div>

        </header>

    );
}

export default Topbar;

