import Navbar from "./Navbar";

function Hero() {
  return (
    <div
      className="h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/homebg.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <Navbar />

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">

        <h1 className="text-6xl font-bold text-white leading-tight">
          Study Smarter with
          <span className="text-cyan-400"> AI</span>
        </h1>

        <p className="text-gray-300 text-xl mt-6 max-w-2xl">
          Generate Notes, Flashcards, Mind Maps, Pomodoro Timer,
          AI Doubt Solver and everything you need to crack exams.
        </p>

        <div className="mt-10 flex gap-6">

          <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-full text-white font-semibold">
            Get Started
          </button>

          <button className="border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
            Watch Demo
          </button>

        </div>

      </div>
    </div>
  );
}

export default Hero;
