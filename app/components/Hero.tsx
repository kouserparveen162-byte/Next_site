
"use client";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">

        {/* Left Side */}
        <div>
          <h3 className="text-2xl text-gray-300">
            Hello, I'm
          </h3>

          <h1 className="text-6xl font-bold mt-4 text-purple-500">
            Kouser Parveen
          </h1>

          <div className="text-3xl mt-5 text-cyan-400 font-semibold">
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Next.js Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-gray-400 leading-8">
            I build modern, responsive and fast web applications using
            React.js, Next.js, Tailwind CSS and JavaScript.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-purple-600 px-7 py-3 rounded-full hover:bg-purple-700 transition">
              Download CV
            </button>

            <button className="border border-cyan-400 px-7 py-3 rounded-full hover:bg-cyan-400 hover:text-black transition">
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 flex items-center justify-center shadow-2xl">
            <div className="w-72 h-72 rounded-full bg-slate-900 flex items-center justify-center">
              <span className="text-7xl">👩‍💻</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}