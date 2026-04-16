"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What industries does VmCore specialize in?",
    answer: "We have deep expertise across financial services, healthcare, e-commerce, manufacturing, logistics, education, and government sectors. Our cross-industry experience allows us to bring best practices and innovative solutions from one domain to another.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. A typical MVP takes 8-12 weeks, while enterprise-scale transformations can range from 6-18 months. We provide detailed timelines during the discovery phase and maintain transparent communication throughout.",
  },
  {
    question: "What is your engagement model?",
    answer: "We offer flexible engagement models including dedicated teams, project-based delivery, staff augmentation, and strategic consulting. We tailor our approach to match your specific needs, budget, and timeline.",
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Absolutely. We offer comprehensive post-launch support including 24/7 monitoring, SLA-guaranteed response times, regular maintenance, feature enhancements, and strategic consulting to ensure your solution continues to deliver value.",
  },
  {
    question: "How do you ensure data security and compliance?",
    answer: "Security is embedded in our development lifecycle. We follow OWASP guidelines, conduct regular penetration testing, maintain SOC 2 Type II compliance, and ensure adherence to GDPR, HIPAA, PCI-DSS, and other relevant frameworks based on your industry.",
  },
  {
    question: "Can you work with our existing team?",
    answer: "Yes, we seamlessly integrate with in-house teams through dedicated communication channels, shared project management tools, and regular sync meetings. Our engineers adapt to your workflows, coding standards, and development practices.",
  },
  {
    question: "What technologies do you work with?",
    answer: "We are technology-agnostic and select the best tools for each project. Our core expertise spans React, Next.js, Vue, Angular, Node.js, Python, Go, Java, .NET, AWS, Azure, GCP, Kubernetes, TensorFlow, PyTorch, and many more.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-surface-50 to-white" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-surface-600 text-lg">
            Everything you need to know about working with VmCore.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-surface-200 overflow-hidden hover:border-surface-300 transition-colors bg-white"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-base font-medium text-surface-900 pr-4">{faq.question}</span>
                {openIndex === i ? (
                  <ChevronUp className="text-brand-600 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-surface-400 flex-shrink-0" size={20} />
                )}
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === i ? "auto" : 0,
                  opacity: openIndex === i ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 text-surface-600 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
