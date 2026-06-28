import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {

    const { user, loading } = useAuth();

    // Auth loading
    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-[#030712]">

                <div className="text-white text-xl">

                    Loading...

                </div>

            </div>

        );

    }

    // Not Logged In
    if (!user) {

        return <Navigate to="/login" replace />;

    }

    // Logged In
    return <Outlet />;

}

export default ProtectedRoute;