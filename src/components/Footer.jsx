import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronUp } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Education', href: '#education' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navbarHeight = 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-[#070a13] text-slate-400 py-16 px-6 relative border-t border-slate-200/5 dark:border-slate-800/60 overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-10 relative">
        
        {/* Logo Monogram */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="text-3xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500 font-display hover:scale-105 transition-transform"
        >
          MMK
        </a>

        {/* Quick Links Grid */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 max-w-2xl text-sm font-semibold tracking-wide">
          {quickLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-slate-500 hover:text-blue-500 dark:text-slate-405 dark:hover:text-blue-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Icons Row */}
        <div className="flex space-x-6">
          {[
            { icon: <FaGithub />, url: 'https://github.com', label: 'GitHub' },
            { icon: <FaLinkedin />, url: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: <FaEnvelope />, url: 'mailto:2300030416cseh1@gmail.com', label: 'Email' },
            { icon: <SiLeetcode />, url: 'https://leetcode.com', label: 'LeetCode' },
            { icon: <SiHackerrank />, url: 'https://hackerrank.com', label: 'HackerRank' },
          ].map((soc, idx) => (
            <a
              key={idx}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-slate-200/5 dark:border-slate-800 bg-white/5 dark:bg-slate-900/50 hover:text-blue-500 dark:hover:text-blue-400 hover:scale-110 transition-all text-slate-500"
              aria-label={soc.label}
            >
              <span className="text-xl">{soc.icon}</span>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-xs font-mono text-slate-500 dark:text-slate-550 border-t border-slate-205/5 dark:border-slate-800/40 w-full pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Maturi Manoj Kumar. All rights reserved.</span>
          <span>Designed with premium glassmorphism layouts.</span>
        </div>

      </div>

      {/* Floating Scroll to Top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={handleScrollTop}
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all hover:scale-110 active:scale-95"
            aria-label="Back to top"
          >
            <FaChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </footer>
  );
}
