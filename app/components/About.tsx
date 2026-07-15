"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-72 h-72 mx-auto rounded-3xl bg-gradient-to-r from-purple-600 to-cyan-500 p-1">
            <div className="w-full h-full rounded-3xl bg-slate-800 flex items-center justify-center text-7xl">
              👩‍💻
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-purple-400 mb-6">
            About Me
          </h2>

          <p className="text-gray-300 leading-8">
            I'm Kouser Parveen, a Frontend Developer passionate about
            building responsive and modern web applications using React,
            Next.js, Tailwind CSS, and JavaScript.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold">Education</h3>
              <p className="text-gray-400">Diploma in Software Engineering</p>
            </div>

            <div>
              <h3 className="font-semibold">Experience</h3>
              <p className="text-gray-400">Frontend Projects & Internship</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}