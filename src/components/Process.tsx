"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, Code, Rocket, BarChart3, Handshake } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Discovery & Research",
    description: "Deep dive into your business goals, technical landscape, and user needs to define a clear project roadmap.",
  },
  {
    icon: Lightbulb,
    step: "02",
    title: "Strategy & Architecture",
    description: "Design scalable system architecture, select optimal tech stack, and create detailed implementation plans.",
  },
  {
    icon: Code,
    step: "03",
    title: "Agile Development",
    description: "Iterative development with bi-weekly sprints, continuous integration, and transparent progress reporting.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Testing & Deployment",
    description: "Rigorous QA, performance testing, security audits, and zero-downtime deployment to production.",
  },
  {
    icon: BarChart3,
    step: "05",
    title: "Monitoring & Optimization",
    description: "24/7 monitoring, performance tuning, and continuous improvement based on real-world usage data.",
  },
  {
    icon: Handshake,
    step: "06",
    title: "Ongoing Partnership",
    description: "Dedicated support, knowledge transfer, and strategic consulting to ensure long-term success.",
  },
];

export default function Process() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-surface-50 to-white" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            Our Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            How We{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Deliver Excellence
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            A battle-tested methodology refined over 500+ successful engagements.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-surface-200 hidden lg:block" />

          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative grid lg:grid-cols-2 gap-8 items-center"
              >
                <div className={`lg:col-span-1 ${i % 2 !== 0 ? "lg:col-start-2" : ""}`}>
                  <div className="group p-6 rounded-2xl bg-white border border-surface-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-500">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-100 transition-colors">
                        <step.icon className="text-brand-600" size={24} />
                      </div>
                      <div>
                        <div className="text-xs text-brand-600 font-mono mb-1">Step {step.step}</div>
                        <h3 className="text-xl font-semibold text-surface-900 mb-2 group-hover:text-brand-600 transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-sm text-surface-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-brand-500 items-center justify-center z-10">
                  <span className="text-xs font-bold text-brand-600">{step.step}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
