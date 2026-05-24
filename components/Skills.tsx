"use client";

import { motion } from "framer-motion";
import { FaCode, FaDesktop, FaComments, FaLanguage } from "react-icons/fa";

export default function Skills() {
  const skillCategories = [
    {
      title: "Web Development",
      icon: <FaCode className="text-4xl text-primary mb-4" />,
      skills: ["HTML & CSS", "JavaScript & jQuery", "PHP", "SQL Database", "OOP", "Git & GitHub", "C & C++", "Data Structures", "Algorithms"]
    },
    {
      title: "Desktop Applications",
      icon: <FaDesktop className="text-4xl text-primary mb-4" />,
      skills: ["MS Word", "MS Excel", "MS PowerPoint", "Photoshop", "Outlook"]
    },
    {
      title: "Soft Skills",
      icon: <FaComments className="text-4xl text-primary mb-4" />,
      skills: ["Excellent Communication", "Working under pressure", "Decision Making", "Strategic Planning", "Negotiation Skills"]
    },
    {
      title: "Languages",
      icon: <FaLanguage className="text-4xl text-primary mb-4" />,
      skills: ["Arabic (Native)", "English (Fluent)"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Core <span className="text-primary">Skills</span></h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-background border border-color rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:border-primary/50 hover:-translate-y-1"
          >
            <div className="flex flex-col items-center text-center">
              {category.icon}
              <h3 className="text-xl font-bold mb-4 text-foreground">{category.title}</h3>
              <ul className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill, i) => (
                  <li key={i} className="px-3 py-1 bg-secondary/50 border border-color text-secondary-foreground text-sm rounded-full font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
