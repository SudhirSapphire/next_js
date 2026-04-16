"use client";

import { motion } from "framer-motion";
import { Award, Users, Globe2, Trophy } from "lucide-react";

const stats = [
  { icon: Award, value: "50+", label: "Industry Awards" },
  { icon: Users, value: "200+", label: "Expert Engineers" },
  { icon: Globe2, value: "30+", label: "Countries Served" },
  { icon: Trophy, value: "99.9%", label: "Uptime Guarantee" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
              About VmCore
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-6 leading-tight">
              Engineering the{" "}
              <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
                Future of Technology
              </span>
            </h2>
            <p className="text-surface-600 text-lg mb-6 leading-relaxed">
              Founded in 2012, VmCore has grown from a boutique development shop into a global technology powerhouse. We combine deep technical expertise with strategic thinking to deliver solutions that matter.
            </p>
            <p className="text-surface-600 mb-8 leading-relaxed">
              Our team of 200+ engineers, architects, and consultants work across 30+ countries, partnering with startups and Fortune 500 companies alike. We believe in building long-term relationships, not just shipping code.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="text-brand-600" size={20} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-surface-900">{stat.value}</div>
                    <div className="text-sm text-surface-500">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-50 to-surface-100 border border-surface-200 p-8 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="space-y-4">
                  <div className="h-32 rounded-2xl bg-white border border-surface-200 flex items-center justify-center">
                    <span className="text-4xl font-bold text-brand-400/50">01</span>
                  </div>
                  <div className="h-48 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center">
                    <span className="text-4xl font-bold text-brand-400/50">02</span>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-48 rounded-2xl bg-accent-500/5 border border-accent-200 flex items-center justify-center">
                    <span className="text-4xl font-bold text-accent-400/50">03</span>
                  </div>
                  <div className="h-32 rounded-2xl bg-white border border-surface-200 flex items-center justify-center">
                    <span className="text-4xl font-bold text-accent-400/50">04</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-200/50 rounded-2xl blur-xl" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-200/50 rounded-2xl blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
