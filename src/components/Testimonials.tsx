"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO",
    company: "Finova Technologies",
    content: "VmCore transformed our entire technology stack in just 6 months. Their team's expertise in cloud architecture and DevOps is unmatched. We saw a 300% improvement in deployment frequency.",
    rating: 5,
    avatar: "SC",
  },
  {
    name: "Michael Rodriguez",
    role: "VP of Engineering",
    company: "HealthBridge Inc",
    content: "The AI diagnostic platform they built has been a game-changer for our hospital network. Their attention to regulatory compliance and data security gave us complete confidence.",
    rating: 5,
    avatar: "MR",
  },
  {
    name: "Emily Watson",
    role: "CEO",
    company: "RetailPulse",
    content: "Working with VmCore was the best decision we made. They didn't just build our platform; they became strategic partners in our growth journey. Revenue increased 4x post-launch.",
    rating: 5,
    avatar: "EW",
  },
  {
    name: "David Park",
    role: "Director of IT",
    company: "LogiFlow Systems",
    content: "Their cybersecurity team identified critical vulnerabilities we had missed for years. The comprehensive security overhaul they implemented has been flawless. Zero incidents since deployment.",
    rating: 5,
    avatar: "DP",
  },
  {
    name: "Lisa Thompson",
    role: "Product Manager",
    company: "EduTech Global",
    content: "The mobile app they developed for us exceeded every expectation. User engagement increased by 250% and our app store rating jumped from 3.2 to 4.8 stars within two months.",
    rating: 5,
    avatar: "LT",
  },
  {
    name: "James Mitchell",
    role: "COO",
    company: "ManufacturePro",
    content: "VmCore's IoT solution connected our 12 factories into a unified monitoring system. Real-time visibility into our operations has reduced downtime by 45% and saved millions.",
    rating: 5,
    avatar: "JM",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-50 via-white to-surface-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-100/30 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            Don't just take our word for it. Hear from the leaders who have experienced the VmCore difference.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-white border border-surface-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-100/50 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <Quote className="text-brand-500/20 mb-4" size={32} />
              <p className="text-surface-700 text-sm leading-relaxed mb-6">
                {testimonial.content}
              </p>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="text-yellow-500 fill-yellow-500" size={14} />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-surface-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-sm font-bold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-surface-900">{testimonial.name}</div>
                  <div className="text-xs text-surface-500">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
