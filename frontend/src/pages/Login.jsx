import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center px-4">

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 text-center mt-2">
          Login to continue your study journey.
        </p>

        <form className="mt-8 space-y-5">

          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg bg-[#111827] border border-gray-700 px-4 py-3 text-white outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-lg bg-[#111827] border border-gray-700 px-4 py-3 text-white outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              className="text-cyan-400 hover:text-cyan-300 text-sm"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 transition py-3 rounded-lg text-white font-semibold"
          >
            Login
          </button>

        </form>

        <div className="mt-6 text-center text-gray-400">
          Don't have an account?
          <Link
            to="/signup"
            className="text-cyan-400 ml-2 hover:underline"
          >
            Sign Up
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Login;

