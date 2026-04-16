"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Twitter } from "lucide-react";

const team = [
  {
    name: "Alex Vornov",
    role: "Founder & CEO",
    bio: "15+ years in enterprise technology. Former VP of Engineering at a Fortune 100 company.",
    avatar: "AV",
    gradient: "from-brand-500 to-brand-700",
  },
  {
    name: "Priya Sharma",
    role: "CTO",
    bio: "Architect of 200+ cloud-native solutions. AWS & GCP certified with deep expertise in distributed systems.",
    avatar: "PS",
    gradient: "from-accent-500 to-brand-600",
  },
  {
    name: "Marcus Webb",
    role: "Head of AI/ML",
    bio: "PhD in Computer Science. Published researcher in NLP and computer vision with 50+ patents.",
    avatar: "MW",
    gradient: "from-green-500 to-accent-600",
  },
  {
    name: "Elena Kowalski",
    role: "VP of Client Success",
    bio: "Built and managed relationships with 100+ enterprise clients across 20 industries.",
    avatar: "EK",
    gradient: "from-orange-500 to-brand-600",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-50 via-white to-surface-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            Our Team
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            Meet the{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Experts
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            World-class engineers, architects, and strategists dedicated to your success.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center p-6 rounded-2xl bg-white border border-surface-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.gradient} mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300`}>
                {member.avatar}
              </div>
              <h3 className="text-lg font-semibold text-surface-900 mb-1 group-hover:text-brand-600 transition-colors">
                {member.name}
              </h3>
              <p className="text-sm text-brand-600 mb-3">{member.role}</p>
              <p className="text-xs text-surface-500 mb-4 leading-relaxed">{member.bio}</p>
              <div className="flex items-center justify-center gap-3">
                <a href="#" className="text-surface-400 hover:text-brand-600 transition-colors">
                  <Linkedin size={16} />
                </a>
                <a href="#" className="text-surface-400 hover:text-brand-600 transition-colors">
                  <Twitter size={16} />
                </a>
                <a href="#" className="text-surface-400 hover:text-brand-600 transition-colors">
                  <Github size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
