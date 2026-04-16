"use client";

import { motion } from "framer-motion";
import { Linkedin, Twitter, Github, Mail } from "lucide-react";

const footerLinks = {
  services: [
    "Custom Software",
    "Cloud Infrastructure",
    "Cybersecurity",
    "AI & Machine Learning",
    "Mobile Development",
    "Data Engineering",
  ],
  company: [
    "About Us",
    "Careers",
    "Blog",
    "Press",
    "Partners",
    "Contact",
  ],
  resources: [
    "Case Studies",
    "Documentation",
    "Whitepapers",
    "Webinars",
    "Newsletter",
    "Support",
  ],
  legal: [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy",
    "GDPR",
    "Security",
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="col-span-2">
            <motion.a
              href="#home"
              className="text-2xl font-display font-bold bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent"
            >
              VmCore
            </motion.a>
            <p className="mt-4 text-sm text-surface-500 leading-relaxed max-w-xs">
              Enterprise-grade IT solutions that transform businesses. From cloud infrastructure to AI-powered automation, we architect the future.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-surface-200 flex items-center justify-center text-surface-400 hover:text-brand-600 hover:border-brand-300 transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-surface-200 flex items-center justify-center text-surface-400 hover:text-brand-600 hover:border-brand-300 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-surface-200 flex items-center justify-center text-surface-400 hover:text-brand-600 hover:border-brand-300 transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-surface-200 flex items-center justify-center text-surface-400 hover:text-brand-600 hover:border-brand-300 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-900 mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a href="#services" className="text-sm text-surface-500 hover:text-brand-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-900 mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#about" className="text-sm text-surface-500 hover:text-brand-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-900 mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link}>
                  <a href="#case-studies" className="text-sm text-surface-500 hover:text-brand-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-surface-900 mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-surface-500 hover:text-brand-600 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-surface-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-surface-400">
            &copy; {new Date().getFullYear()} VmCore. All rights reserved.
          </p>
          <p className="text-sm text-surface-400">
            Engineered with precision. Delivered with excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
