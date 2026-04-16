"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-white to-brand-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-100/30 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-sm text-brand-600 mb-4">
              Get In Touch
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-6 leading-tight">
              Ready to{" "}
              <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
                Transform
              </span>{" "}
              Your Business?
            </h2>
            <p className="text-surface-600 text-lg mb-8 leading-relaxed">
              Let's discuss your project and explore how VmCore can accelerate your digital transformation journey. Our team is ready to turn your vision into reality.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-brand-600" size={20} />
                </div>
                <div>
                  <div className="text-sm text-surface-500">Email us</div>
                  <div className="text-surface-900 font-medium">hello@vmcore.io</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-brand-600" size={20} />
                </div>
                <div>
                  <div className="text-sm text-surface-500">Call us</div>
                  <div className="text-surface-900 font-medium">+1 (555) 123-4567</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-brand-600" size={20} />
                </div>
                <div>
                  <div className="text-sm text-surface-500">Visit us</div>
                  <div className="text-surface-900 font-medium">San Francisco, CA</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form className="p-8 rounded-3xl bg-white border border-surface-200 shadow-lg shadow-surface-200/50">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-surface-600 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:outline-none focus:border-brand-400 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm text-surface-600 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:outline-none focus:border-brand-400 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm text-surface-600 mb-2">Work Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:outline-none focus:border-brand-400 transition-colors"
                  placeholder="john@company.com"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm text-surface-600 mb-2">Company</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:outline-none focus:border-brand-400 transition-colors"
                  placeholder="Your Company"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm text-surface-600 mb-2">Project Details</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:outline-none focus:border-brand-400 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <motion.button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-brand-500/25 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message <ArrowRight size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
