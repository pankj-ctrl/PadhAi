
import Sidebar from "../components/layouts/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {

    return (

        <div className="flex bg-[#030712] text-white">

            <Sidebar />

            <div className="flex-1">

                <Topbar />

                <main className="p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );
}

export default DashboardLayout;

