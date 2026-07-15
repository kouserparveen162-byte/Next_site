"use client";

import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-purple-400"
        >
          Contact Me
        </motion.h2>

        <p className="text-center text-gray-400 mt-4 mb-14">
          Have a project in mind? Let's work together.
        </p>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-slate-900 p-8 rounded-2xl shadow-lg"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full mb-5 p-4 rounded-lg bg-slate-800 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full mb-5 p-4 rounded-lg bg-slate-800 outline-none"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full mb-5 p-4 rounded-lg bg-slate-800 outline-none"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full mb-5 p-4 rounded-lg bg-slate-800 outline-none"
            ></textarea>

            <button
              className="bg-purple-600 px-8 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              Send Message
            </button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center gap-6"
          >

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400 text-2xl" />
              <span>youremail@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-cyan-400 text-2xl" />
              <span>+92 300 1234567</span>
            </div>

            <div className="flex items-center gap-4">
              <FaGithub className="text-cyan-400 text-2xl" />
              <span>github.com/yourusername</span>
            </div>

            <div className="flex items-center gap-4">
              <FaLinkedin className="text-cyan-400 text-2xl" />
              <span>linkedin.com/in/yourusername</span>
            </div>

          </motion.div>

        </div>

      </div>
    </section>

    
  );
}

<div className="bg-red-500 text-white p-10">
  Footer Test
</div>