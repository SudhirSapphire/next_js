"use client";

import { motion } from "framer-motion";

const clients = [
  { name: "TechCorp", logo: "TC" },
  { name: "InnovateLab", logo: "IL" },
  { name: "DataFlow", logo: "DF" },
  { name: "CloudSync", logo: "CS" },
  { name: "NexGen", logo: "NG" },
  { name: "QuantumAI", logo: "QA" },
  { name: "CyberShield", logo: "CS" },
  { name: "PixelForge", logo: "PF" },
];

export default function ClientLogos() {
  return (
    <section id="clients" className="py-16 border-y border-surface-200 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm text-surface-500 uppercase tracking-widest mb-10"
        >
          Trusted by industry leaders worldwide
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center justify-center group cursor-pointer"
              whileHover={{ scale: 1.1 }}
            >
              <div className="w-16 h-16 rounded-xl bg-white border border-surface-200 flex items-center justify-center group-hover:border-brand-300 group-hover:bg-brand-50 transition-all duration-300">
                <span className="text-lg font-bold text-surface-400 group-hover:text-brand-600 transition-colors">
                  {client.logo}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
