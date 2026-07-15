"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useState } from "react";

const projects = [
  {
    title: "Event Management System",
    description:
      "A modern event management website where users can explore and manage events.",
    tech: "Next.js • Tailwind CSS • React",
    image: "/projects/event.jpg", // Apni images ka path sahi karein
    github: "https://github.com/yourusername/event-management",
    demo: "https://your-demo.vercel.app",
  },
  {
    title: "Hotel Management System",
    description:
      "Hotel booking and room management application with admin features.",
    tech: "React • Node.js • MongoDB",
    image: "/projects/hotel.jpg",
    github: "https://github.com/yourusername/hotel-management",
    demo: "https://hotel-demo.vercel.app",
  },
  {
    title: "Fitness Tracker",
    description:
      "Track workouts, calories, and health progress with a clean dashboard.",
    tech: "React • Express • MongoDB",
    image: "/projects/fitness.jpg",
    github: "https://github.com/yourusername/fitness-tracker",
    demo: "https://fitness-demo.vercel.app",
  },
  {
    title: "Ice Cream Shop",
    description:
      "Responsive e-commerce website for an ice cream shop with modern UI.",
    tech: "React • Bootstrap",
    image: "/projects/icecream.jpg",
    github: "https://github.com/yourusername/icecream-shop",
    demo: "https://icecream-demo.vercel.app",
  },
  {
    title: "Courier Tracking System",
    description:
      "A courier tracking system where users track parcels, manage shipments, and view delivery status through an admin dashboard.",
    tech: "Next.js • Node.js • MongoDB",
    image: "/projects/courier.jpg",
    github: "https://github.com/yourusername/courier-tracking",
    demo: "https://courier-demo.vercel.app",
  },
  {
    title: "Personal Portfolio",
    description:
      "A responsive portfolio website showcasing my skills, projects, experience, and contact information with modern UI and animations.",
    tech: "Next.js • Tailwind CSS • Framer Motion",
    image: "/projects/portfolio.jpg",
    github: "https://github.com/yourusername/portfolio",
    demo: "https://portfolio-demo.vercel.app",

    
  },
];

export default function Projects() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  return (
    <section
      id="projects"
  className="group relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/70 backdrop-blur-xl shadow-2xl"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 pb-2">
            My Projects
          </h2>
          <p className="text-xl text-gray-400 mt-4 max-w-2xl mx-auto">
            Here are some of the real-world applications I have built to solve business problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl shadow-black/20 hover:border-purple-500/30 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient Overlay on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90"></div>
                
                {/* Tech Stack Tags floating on image */}
                <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
                  {project.tech.split(" • ").map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-white/10 backdrop-blur-md text-cyan-300 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-50 group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mt-4 text-base leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 mt-10 pt-6 border-t border-slate-800">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2.5 bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-700 transition-colors duration-300 text-sm shadow-md"
                  >
                    <FaGithub className="text-lg" />
                    Code
                  </a>
                  
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2.5 bg-gradient-to-r from-purple-600 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-500 hover:to-purple-600 transition-all duration-300 text-sm shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50"
                  >
                    <FaExternalLinkAlt className="text-base" />
                    Live Demo
                  </a>
                </div>
              </div>
              
              {/* Hover Border Effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-purple-500/20 pointer-events-none transition-colors duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}