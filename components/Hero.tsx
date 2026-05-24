"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaLinkedin, FaWhatsapp, FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="hero" className="min-h-[90vh] flex flex-col md:flex-row items-center justify-center pt-20 pb-10 px-6 max-w-6xl mx-auto gap-12">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex flex-col gap-6 text-center md:text-left"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Mohamed Abdelfattah <br />
          <span className="text-primary">Elsantawy</span>
        </h1>
        <h2 className="text-2xl md:text-3xl text-foreground font-medium">
          Production Section Head
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          Results-driven Production Section Head with 14+ years of progressive experience in cement manufacturing, pyro processing, and industrial operations. Proven track record in leading cross-functional teams, optimizing plant performance, and driving operational excellence across multi-site environments. Committed to delivering sustainable production outcomes while upholding the highest standards of quality, safety, and continuous improvement.
        </p>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-4">
          <a href="#contact" className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:bg-accent hover:shadow-xl transition-all duration-300">
            Contact Me
          </a>
          <a href="/Production_Section_Head.pdf" download className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg shadow flex items-center gap-2 hover:bg-muted transition-all duration-300 border border-color">
            <FaDownload /> Download CV
          </a>
          <a href="https://www.linkedin.com/in/mohamed-elsantawi-50929a9a/" target="_blank" rel="noopener noreferrer" className="p-3 text-2xl text-secondary-foreground hover:text-primary transition-colors border border-color rounded-lg bg-secondary hover:bg-muted">
            <FaLinkedin />
          </a>
          <a href="https://wa.me/201009193767" target="_blank" rel="noopener noreferrer" className="p-3 text-2xl text-secondary-foreground hover:text-primary transition-colors border border-color rounded-lg bg-secondary hover:bg-muted">
            <FaWhatsapp />
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex-1 flex justify-center"
      >
        <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 p-2 shadow-2xl flex items-center justify-center">
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary bg-secondary/20">
            <Image
              src="/index-removebg-preview.png"
              alt="Mohamed Elsantawy"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
