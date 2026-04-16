"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "FinTech Trading Platform",
    category: "Web Application",
    description: "Real-time trading platform processing 10M+ transactions daily with sub-millisecond latency.",
    image: "bg-gradient-to-br from-brand-100 to-brand-50",
    tags: ["React", "Go", "WebSocket", "Redis"],
    metrics: "10M+ daily transactions",
  },
  {
    title: "Healthcare AI Diagnostics",
    category: "AI / Machine Learning",
    description: "FDA-approved AI system for early detection of anomalies in medical imaging with 97% accuracy.",
    image: "bg-gradient-to-br from-accent-100 to-brand-50",
    tags: ["PyTorch", "DICOM", "AWS", "React"],
    metrics: "97% accuracy rate",
  },
  {
    title: "E-Commerce Marketplace",
    category: "Full Stack",
    description: "Multi-vendor marketplace handling $50M+ GMV with advanced recommendation engine.",
    image: "bg-gradient-to-br from-green-100 to-brand-50",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    metrics: "$50M+ GMV",
  },
  {
    title: "Smart City IoT Platform",
    category: "IoT / Cloud",
    description: "Connected infrastructure managing 50K+ sensors across 12 cities for real-time urban monitoring.",
    image: "bg-gradient-to-br from-orange-100 to-brand-50",
    tags: ["MQTT", "Kafka", "Grafana", "K8s"],
    metrics: "50K+ sensors",
  },
  {
    title: "Enterprise CRM Suite",
    category: "SaaS Product",
    description: "Custom CRM with AI-powered lead scoring, automated workflows, and advanced analytics dashboard.",
    image: "bg-gradient-to-br from-purple-100 to-brand-50",
    tags: ["Vue.js", "Python", "MongoDB", "ML"],
    metrics: "300% ROI increase",
  },
  {
    title: "Supply Chain Optimizer",
    category: "Data Engineering",
    description: "Predictive supply chain platform reducing logistics costs by 35% through ML-driven route optimization.",
    image: "bg-gradient-to-br from-cyan-100 to-brand-50",
    tags: ["Spark", "Airflow", "React", "GCP"],
    metrics: "35% cost reduction",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-surface-50 to-white" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            Featured Projects
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            Work That{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Speaks Volumes
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            Explore our portfolio of transformative projects that have redefined industries and delivered measurable results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white border border-surface-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-500 cursor-pointer"
              whileHover={{ y: -5 }}
            >
              <div className={`h-48 ${project.image} relative flex items-center justify-center`}>
                <div className="absolute inset-0 bg-surface-900/5 group-hover:bg-surface-900/3 transition-colors" />
                <div className="relative z-10 text-center">
                  <div className="text-3xl font-bold text-surface-900/80 mb-1">{project.metrics}</div>
                  <div className="text-sm text-surface-900/60">{project.category}</div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center">
                    <ExternalLink size={16} className="text-surface-900" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-surface-900 mb-2 group-hover:text-brand-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-surface-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-surface-100 rounded-full text-surface-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 border border-surface-300 rounded-full text-sm font-medium text-surface-700 hover:border-brand-400 hover:bg-brand-50 transition-all duration-300"
          >
            View All Projects <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
