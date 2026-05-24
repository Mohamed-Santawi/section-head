"use client";

import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate } from "react-icons/fa";

export default function Education() {
  const education = [
    {
      degree: "B.Sc. Chemical Engineering",
      institution: "Port Said University",
      date: "June 2010",
      gpa: "GPA: 2.56 (Good)",
      icon: <FaGraduationCap className="text-3xl text-primary" />
    },
    {
      degree: "High School",
      institution: "Experimental Language School",
      date: "2005",
      icon: <FaGraduationCap className="text-3xl text-primary" />
    }
  ];

  const certifications = [
    {
      title: "Cement Industry Professional Diploma (CIPD)",
      institution: "American University in Cairo (AUC)",
      icon: <FaCertificate className="text-3xl text-primary" />
    },
    {
      title: "ASEC Cement Manufacture Course (ACMC)",
      institution: "Arab Swiss Engineering Company (ASEC)",
      icon: <FaCertificate className="text-3xl text-primary" />
    }
  ];

  return (
    <section id="education" className="py-20 px-6 max-w-6xl mx-auto bg-secondary/20 rounded-3xl my-12 border border-color">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Education & <span className="text-primary">Qualifications</span></h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <FaGraduationCap className="text-primary" /> Education
          </h3>
          <div className="flex flex-col gap-6">
            {education.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-background p-6 rounded-2xl border border-color shadow-sm flex items-start gap-4 hover:border-primary/50 transition-colors"
              >
                <div className="p-3 bg-secondary rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold">{item.degree}</h4>
                  <p className="text-muted-foreground mt-1">{item.institution}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md">{item.date}</span>
                    {item.gpa && <span className="text-muted-foreground">{item.gpa}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
            <FaCertificate className="text-primary" /> Certifications
          </h3>
          <div className="flex flex-col gap-6">
            {certifications.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-background p-6 rounded-2xl border border-color shadow-sm flex items-start gap-4 hover:border-primary/50 transition-colors"
              >
                <div className="p-3 bg-secondary rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="text-muted-foreground mt-1">{item.institution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
