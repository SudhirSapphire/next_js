"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Clock, Target } from "lucide-react";

const caseStudies = [
  {
    client: "Global Finance Corp",
    industry: "Financial Services",
    title: "Modernizing Legacy Banking Infrastructure",
    challenge: "Outdated mainframe systems causing 40% slower transaction processing and frequent downtime.",
    solution: "Complete cloud-native migration with microservices architecture, achieving 10x performance improvement.",
    results: [
      { icon: TrendingUp, value: "10x", label: "Performance Gain" },
      { icon: Clock, value: "99.99%", label: "Uptime Achieved" },
      { icon: Target, value: "$2.4M", label: "Annual Savings" },
    ],
    gradient: "from-brand-50 to-brand-50",
  },
  {
    client: "MedTech Innovations",
    industry: "Healthcare",
    title: "AI-Powered Diagnostic Platform at Scale",
    challenge: "Manual image analysis taking 45+ minutes per scan with 78% accuracy rate.",
    solution: "Custom deep learning model with automated triage, integrated into existing hospital workflows.",
    results: [
      { icon: TrendingUp, value: "97%", label: "Diagnostic Accuracy" },
      { icon: Clock, value: "3 min", label: "Analysis Time" },
      { icon: Target, value: "500K+", label: "Scans Processed" },
    ],
    gradient: "from-accent-50 to-brand-50",
  },
  {
    client: "RetailMax Global",
    industry: "E-Commerce",
    title: "Scaling to Handle 100x Traffic Spikes",
    challenge: "Website crashes during peak sales events, resulting in $500K+ lost revenue per incident.",
    solution: "Serverless architecture with auto-scaling, CDN optimization, and real-time inventory management.",
    results: [
      { icon: TrendingUp, value: "100x", label: "Traffic Handled" },
      { icon: Clock, value: "0", label: "Downtime Events" },
      { icon: Target, value: "$8M+", label: "Revenue Recovered" },
    ],
    gradient: "from-green-50 to-brand-50",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            Case Studies
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            Real Results,{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Real Impact
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            Dive deep into how we solved complex challenges and delivered measurable business outcomes.
          </p>
        </motion.div>

        <div className="space-y-8">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group p-8 lg:p-10 rounded-3xl bg-gradient-to-r ${study.gradient} border border-surface-200 hover:border-brand-300 transition-all duration-500`}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm text-brand-600 font-medium">{study.client}</span>
                    <span className="text-surface-400">|</span>
                    <span className="text-sm text-surface-500">{study.industry}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-surface-900 mb-4 group-hover:text-brand-600 transition-colors">
                    {study.title}
                  </h3>
                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="text-sm font-medium text-surface-700">Challenge:</span>
                      <p className="text-sm text-surface-600 mt-1">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-surface-700">Solution:</span>
                      <p className="text-sm text-surface-600 mt-1">{study.solution}</p>
                    </div>
                  </div>
                  <a
                    href="#case-studies"
                    className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 transition-colors"
                  >
                    Read Full Case Study <ArrowRight size={14} />
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {study.results.map((result) => (
                    <div
                      key={result.label}
                      className="text-center p-4 rounded-xl bg-white border border-surface-200"
                    >
                      <result.icon className="text-brand-600 mx-auto mb-2" size={20} />
                      <div className="text-xl font-bold text-surface-900">{result.value}</div>
                      <div className="text-xs text-surface-500 mt-1">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
