import { Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-20 px-8">

        <h1 className="text-3xl font-bold text-white">
          Padh<span className="text-cyan-400">AI</span>
        </h1>

        <ul className="hidden md:flex gap-10 text-white">
          <li className="hover:text-cyan-400 cursor-pointer">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer">Features</li>
          <li className="hover:text-cyan-400 cursor-pointer">Pricing</li>
          <li className="hover:text-cyan-400 cursor-pointer">About</li>
        </ul>

        <div className="hidden md:flex gap-4">
          <button className="text-white">
            Login
          </button>

          <button className="bg-cyan-500 px-6 py-2 rounded-full text-white hover:bg-cyan-600 transition">
            Get Started
          </button>
        </div>

        <button className="md:hidden text-white">
          <Menu size={30}/>
        </button>

      </div>
    </nav>
  )
}

export default Navbar;
