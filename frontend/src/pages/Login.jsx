import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        const success = await login(
            formData.email,
            formData.password
        );

        setLoading(false);

        if (success) {
            navigate("/dashboard");
        }
    };

    return (
        <div className="min-h-screen bg-[#030712] flex items-center justify-center px-5">

            <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 p-8">

                <h1 className="text-4xl font-bold text-center text-white">
                    Welcome Back 👋
                </h1>

                <p className="text-gray-400 text-center mt-3">
                    Login to continue your journey.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-5"
                >

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg bg-[#111827] text-white outline-none border border-gray-700 focus:border-cyan-500"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full p-3 rounded-lg bg-[#111827] text-white outline-none border border-gray-700 focus:border-cyan-500"
                    />

                    <button
                        disabled={loading}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 transition py-3 rounded-lg font-semibold text-white"
                    >
                        {loading ? "Please Wait..." : "Login"}
                    </button>

                </form>

                <p className="text-center text-gray-400 mt-6">

                    Don't have an account?

                    <Link
                        to="/signup"
                        className="text-cyan-400 ml-2"
                    >
                        Signup
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Login;

