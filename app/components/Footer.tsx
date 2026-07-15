"use client";

import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Kouser Parveen
            </h2>

            <p className="text-gray-400 mt-2">
              Frontend Developer | React & Next.js Developer
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5">

            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-purple-600 transition"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 transition"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:your@email.com"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-500 transition"
            >
              <FaEnvelope size={20} />
            </a>

          </div>

        </div>

        <hr className="border-slate-800 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">

          <p>
            © 2026 Kouser Parveen. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 mt-3 md:mt-0">
            Made with <FaHeart className="text-red-500" /> using Next.js
          </p>

        </div>

      </div>
    </footer>
  );
}