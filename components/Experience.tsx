"use client";

import { motion } from "framer-motion";
import { FaIndustry, FaCheckCircle } from "react-icons/fa";
import Image from "next/image";

export default function Experience() {
  const experiences = [
    {
      title: "Production Department",
      company: "ASEC (Arab Swiss Engineering Company)",
      date: "September 2012 – Present",
      description: [
        "Operational Experience across Egypt & Jordan: Sinai Grey Cement | Misr Qena Cement | Alminya ASEC Cement | Assiut BIMIC Cement | Qatrana Cement (Jordan)",
        "Good knowledge of cement product characteristics and quality control methods and instruments.",
        "Operated and monitored Cement Tube Mills, Vertical Raw Mills (Atox – Fuller and Gebr. Pfeiffer), Coal Mill, and Rotary Kilns (FLS and KHD) across multiple production lines."
      ]
    },
    {
      title: "Production Section Head",
      company: "Qatrana Cement Company, Jordan",
      date: "August 2024 – Present",
      description: [
        "Oversee the full production section including all operational shifts, ensuring daily and monthly cement production targets are consistently achieved.",
        "Lead, develop, and evaluate a team of shift leaders, CCR engineers, field operators, and technicians, fostering a culture of accountability and continuous improvement.",
        "Set and monitor section-wide KPIs covering clinker output, specific heat consumption, kiln run factor, equipment availability, and quality benchmarks.",
        "Drive process optimization initiatives across the pyro processing line, raw mill, coal mill, and cement mill to maximize throughput and minimize energy consumption.",
        "Collaborate with maintenance, quality, and HSE departments to align production goals and ensure seamless cross-functional coordination.",
        "Review and approve shift reports, root cause analyses (RCAs), and corrective action plans; escalate critical issues to plant management with data-driven recommendations.",
        "Lead SOP review and development cycles, ensuring operating procedures reflect current best practices and are fully understood by all shift teams.",
        "Manage raw material and fuel inventory in coordination with procurement, ensuring uninterrupted production supply chain.",
        "Champion HSE compliance across the section; conduct safety audits, hazard assessments, and enforce strict adherence to safety protocols at all levels.",
        "Prepare and present monthly production performance reports to senior management, highlighting achievements, deviations, and improvement roadmaps."
      ]
    },
    {
      title: "Shift Leader Engineer",
      company: "Qatrana Cement Company, Jordan",
      date: "August 2020 – August 2024",
      description: [
        "Oversee all cement production stages across a double-string KHD pyrocyclone system (5-stage preheater, low-NOx calciner, 69m long dry kiln) with a rated capacity of 5,600 tpd, ensuring stable and efficient operation across full shift cycles.",
        "Lead, direct, and coach a shift team of 20 members (CCR engineers, field operators, and technicians) through daily KPI review sessions, aligning the team on production targets, quality parameters, and energy consumption benchmarks.",
        "Maintain and optimize specific heat consumption at 740 kcal/kg clinker, monitoring kiln thermal profile, fuel feed rates, and preheater exit gas temperatures to minimize energy waste.",
        "Develop and enforce adherence to Standard Operating Procedures (SOPs) in collaboration with CCR engineers, reducing process deviations, unplanned stoppages, and quality rejections.",
        "Monitor and control kiln operational parameters (feed rate, speed, draft, flame shape, burning zone temperature) to ensure consistent clinker quality and coating stability.",
        "Coordinate with the maintenance team during shift hours to prioritize and execute corrective actions on critical equipment, minimizing downtime and ensuring rapid return to full production.",
        "Conduct shift handover meetings with full documentation of equipment status, process deviations, pending actions, and safety observations to ensure seamless continuity between shifts.",
        "Perform root cause analysis (RCA) on process upsets, kiln stoppages, and quality deviations; implement immediate corrective measures and report findings to plant management.",
        "Ensure full compliance with company HSE requirements, conducting toolbox talks, safety briefings, and hazard assessments at each shift commencement and during critical operational tasks.",
        "Monitor raw mill, coal mill, and cement mill operations to ensure consistent feed quality and material availability for uninterrupted kiln operation.",
        "Track and report shift production data including clinker output, specific heat consumption, kiln run factor, and equipment availability to support management decision-making.",
        "Identify and escalate risks related to process stability, equipment reliability, and personnel safety, ensuring timely intervention before issues escalate to unplanned shutdowns."
      ]
    },
    {
      title: "Senior Kiln Operator",
      company: "Qatrana Cement Company, Jordan",
      date: "November 2015 – August 2020",
      description: [
        "Operate and control the full pyroprocessing line from the CCR, including double-string 5-stage preheater, low-NOx calciner, 69m long dry kiln, and clinker cooler, maintaining stable and efficient process conditions across the shift.",
        "Monitor all critical kiln parameters in real time via ABB PLC system — including kiln feed rate, kiln speed, fuel flow, burning zone temperature, preheater exit gas temperature, draft, and oxygen levels — and make prompt corrective adjustments to maintain process stability.",
        "Control and optimize clinker cooler operation, adjusting airflow distribution and grate speed to achieve target cooler exit temperature and maximize heat recuperation back to the kiln.",
        "Manage fuel firing systems (primary and secondary fuel — petcoke/HFO/coal) and adjust fuel-to-air ratios to maintain optimal flame shape, burning zone conditions, and NOx emissions within permitted limits.",
        "Detect early signs of process upsets including snowman formation, ring building, kiln shell hot spots, blockages in preheater cyclones, and false air ingress; take immediate corrective action and notify the shift leader.",
        "Coordinate with field operators to execute inspections, valve adjustments, and equipment checks as directed from the CCR, ensuring alignment between control room readings and actual field conditions.",
        "Monitor raw meal chemistry data and clinker quality indicators (LSF, SM, AM, free lime) provided by the laboratory, adjusting kiln parameters as needed to maintain target clinker quality.",
        "Maintain accurate and detailed shift logs recording all process parameter trends, equipment alarms, process deviations, corrective actions taken, and any abnormal events during the shift.",
        "Participate in kiln start-up and shutdown procedures, following established SOPs and safety protocols to ensure safe and controlled transitions."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative"
      >
        <div className="relative w-full max-w-4xl mx-auto h-64 md:h-80 rounded-3xl overflow-hidden mb-12 shadow-2xl border border-color">
          <Image src="/experience-banner-v2.png" alt="Rotary Kiln" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          <div className="absolute bottom-6 left-0 right-0 z-10 flex flex-col items-center">
             <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">Professional <span className="text-primary">Experience</span></h2>
             <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-lg"></div>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-secondary/30 rounded-2xl p-8 border border-color shadow-lg hover:shadow-xl transition-all group hover:border-primary/50"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 border-b border-color pb-6 gap-4">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-primary/10 rounded-xl text-primary text-3xl group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm shrink-0">
                  <FaIndustry />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                  <h4 className="text-lg text-primary font-semibold">{exp.company}</h4>
                </div>
              </div>
              <div className="mt-2 md:mt-0 px-5 py-2 bg-background text-primary rounded-full font-bold text-sm w-fit border border-primary/40 shadow-sm shrink-0">
                {exp.date}
              </div>
            </div>
            
            <ul className="flex flex-col gap-3 mt-6">
              {exp.description.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <FaCheckCircle className="text-primary mt-1.5 shrink-0 text-sm" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
