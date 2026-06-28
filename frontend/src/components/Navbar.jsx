export default function Navbar({ onLogout }) {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 border-b border-gray-800">
      <h1 className="text-2xl font-bold text-blue-400">PadhAI 🚀</h1>
      <div className="flex gap-6 items-center">
        <span className="text-sm text-gray-400">Streak: 🔥 5</span>
        <button 
          onClick={onLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}