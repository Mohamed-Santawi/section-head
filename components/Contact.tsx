"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaWhatsapp, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In <span className="text-primary">Touch</span></h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
        <p className="text-muted-foreground text-lg">
          I am currently open to new opportunities and ready to bring my extensive experience to a forward-thinking organization. Feel free to reach out!
        </p>
      </motion.div>

      <div className="bg-secondary/30 rounded-3xl p-8 md:p-12 border border-color shadow-xl">
        <div className="grid md:grid-cols-2 gap-12">

          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-bold text-foreground">Contact Information</h3>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary text-xl shrink-0">
                <FaPhoneAlt />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone / WhatsApp</p>
                <a href="https://wa.me/201009193767" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-primary transition-colors block">
                  +20 100 919 3767
                </a>
                <a href="https://wa.me/962796028264" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-primary transition-colors block mt-1">
                  +962 796 028 264
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary text-xl shrink-0">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <a href="mailto:mosantawi@gmail.com" className="font-semibold hover:text-primary transition-colors break-all">
                  mosantawi@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary text-xl shrink-0">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <span className="font-semibold">Jordan / Egypt</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center md:items-start gap-6 border-t md:border-t-0 md:border-l border-color pt-8 md:pt-0 md:pl-12">
            <h3 className="text-2xl font-bold text-foreground mb-2">Social Profiles</h3>

            <a href="https://www.linkedin.com/in/mohamed-elsantawi-50929a9a/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full p-4 rounded-xl bg-background border border-color hover:border-primary transition-colors group">
              <FaLinkedin className="text-3xl text-[#0A66C2] group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-semibold">LinkedIn</p>
                <p className="text-xs text-muted-foreground">Professional Network</p>
              </div>
            </a>

            <a href="https://github.com/Mohamed-Santawi/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full p-4 rounded-xl bg-background border border-color hover:border-primary transition-colors group">
              <FaGithub className="text-3xl text-foreground group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-semibold">GitHub</p>
                <p className="text-xs text-muted-foreground">Code Repositories</p>
              </div>
            </a>

            <a href="https://wa.me/201009193767" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 w-full p-4 rounded-xl bg-background border border-color hover:border-primary transition-colors group">
              <FaWhatsapp className="text-3xl text-[#25D366] group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-semibold">WhatsApp</p>
                <p className="text-xs text-muted-foreground">Direct Message</p>
              </div>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}
