"use client";

import { motion } from "framer-motion";
import {
  Code,
  Cloud,
  Shield,
  Brain,
  Smartphone,
  Globe,
  Database,
  Cpu,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Bespoke enterprise applications engineered for scalability, performance, and seamless integration with your existing infrastructure.",
    tags: ["React", "Node.js", "Python", ".NET"],
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure & DevOps",
    description: "End-to-end cloud migration, architecture design, and CI/CD pipeline automation across AWS, Azure, and GCP platforms.",
    tags: ["AWS", "Azure", "GCP", "Kubernetes"],
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description: "Comprehensive security audits, penetration testing, compliance frameworks, and 24/7 threat monitoring to protect your assets.",
    tags: ["Zero Trust", "SOC 2", "GDPR", "SIEM"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent automation, predictive analytics, natural language processing, and computer vision solutions that drive actionable insights.",
    tags: ["TensorFlow", "PyTorch", "LLMs", "RPA"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications with pixel-perfect design, offline-first architecture, and app store optimization.",
    tags: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    icon: Globe,
    title: "Digital Transformation",
    description: "Strategic consulting and implementation services to modernize legacy systems, optimize workflows, and unlock new revenue streams.",
    tags: ["Strategy", "ERP", "CRM", "Analytics"],
  },
  {
    icon: Database,
    title: "Data Engineering & Analytics",
    description: "Robust data pipelines, warehousing solutions, real-time dashboards, and business intelligence platforms for data-driven decisions.",
    tags: ["Snowflake", "Spark", "Tableau", "dbt"],
  },
  {
    icon: Cpu,
    title: "IoT & Edge Computing",
    description: "Connected device ecosystems, edge processing, real-time telemetry, and industrial automation for smart operations.",
    tags: ["MQTT", "Edge AI", "Sensors", "SCADA"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-surface-50 to-white" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            Comprehensive IT{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            From concept to deployment, we deliver end-to-end technology services that transform businesses and accelerate growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-white border border-surface-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-500 cursor-pointer"
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                <service.icon className="text-brand-600" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-surface-900 mb-2 group-hover:text-brand-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-surface-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-surface-100 rounded-md text-surface-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-sm text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
