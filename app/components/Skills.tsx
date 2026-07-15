"use client";

import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 size={40} className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs size={40} className="text-yellow-400" /> },
  { name: "React", icon: <FaReact size={40} className="text-cyan-400" /> },
  { name: "Next.js", icon: <SiNextdotjs size={40} className="text-white" /> },
  { name: "Tailwind", icon: <SiTailwindcss size={40} className="text-cyan-500" /> },
  { name: "Bootstrap", icon: <SiBootstrap size={40} className="text-purple-500" /> },
  { name: "Node.js", icon: <FaNodeJs size={40} className="text-green-500" /> },
  { name: "Express", icon: <SiExpress size={40} className="text-gray-300" /> },
  { name: "MongoDB", icon: <SiMongodb size={40} className="text-green-400" /> },
  { name: "Git", icon: <FaGitAlt size={40} className="text-red-500" /> },
  { name: "GitHub", icon: <FaGithub size={40} className="text-white" /> },
];

export default function Skills() {
  return (
 <section id="skills" className="bg-slate-950 py-24 overflow-hidden">
  <h2 className="text-4xl text-center font-bold text-purple-400 mb-12">
    My Skills
  </h2>

  <div className="relative overflow-hidden">

    <motion.div
      animate={{ x: ["0%", "-50%"] }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
      className="flex gap-6 w-max"
    >
      {[...skills, ...skills].map((skill, index) => (
        <div
          key={index}
          className="min-w-[180px] bg-slate-900 rounded-2xl p-6 flex flex-col items-center border border-slate-700 hover:border-purple-500"
        >
          {skill.icon}

          <h3 className="mt-4 text-white font-semibold">
            {skill.name}
          </h3>
        </div>
      ))}
    </motion.div>

  </div>
</section>
  );
}