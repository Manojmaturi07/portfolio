import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaJava, FaReact } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank, SiSpringboot } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { HiDownload, HiArrowRight } from 'react-icons/hi';

const roles = [
  "Full Stack Developer",
  "Java Developer",
  "Cloud Enthusiast",
  "Software Engineer"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect logic
  useEffect(() => {
    const currentWord = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      // Finished typing, pause
      typingSpeed = 2000;
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      // Finished deleting, move to next word
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 500;
    }

    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? currentWord.substring(0, charIndex - 1)
          : currentWord.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => (prev + (isDeleting ? -1 : 1)));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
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
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden bg-grid-glow"
    >
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/15 rounded-full blur-[100px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[120px] -z-10" />

      {/* Floating Technology Icons (Background elements) */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {/* Java */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] left-[2%] xl:left-[8%] p-2.5 xl:p-3.5 rounded-2xl glass text-orange-500 shadow-lg text-2xl xl:text-3xl"
        >
          <FaJava />
        </motion.div>
        {/* Spring Boot */}
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -7, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[78%] left-[2%] xl:left-[6%] p-2.5 xl:p-3.5 rounded-2xl glass text-green-500 shadow-lg text-2xl xl:text-3xl"
        >
          <SiSpringboot />
        </motion.div>
        {/* React */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-[12%] right-[2%] xl:right-[8%] p-2.5 xl:p-3.5 rounded-2xl glass text-cyan-400 shadow-lg text-2xl xl:text-3xl"
        >
          <FaReact className="animate-spin-slow" style={{ animationDuration: '10s' }} />
        </motion.div>
        {/* Azure */}
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-[82%] right-[2%] xl:right-[6%] p-2.5 xl:p-3.5 rounded-2xl glass text-blue-500 shadow-lg text-2xl xl:text-3xl"
        >
          <VscAzure />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Information */}
        <div className="lg:col-span-7 flex flex-col text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/30 inline-block mb-6">
              Welcome to my space
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-4"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-500">Maturi Manoj Kumar</span>
          </motion.h1>

          {/* Typing Effect Container */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 dark:text-slate-200 h-10 mb-6 flex items-center justify-center lg:justify-start"
          >
            <span>I'm a&nbsp;</span>
            <span className="text-blue-600 dark:text-blue-400 font-display relative">
              {typedText}
              <span className="absolute right-[-4px] top-[10%] bottom-[10%] w-[2px] bg-blue-600 dark:bg-blue-400 animate-pulse" />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
          >
            Passionate Computer Science student with expertise in Java, Spring Boot, React, SQL, and Cloud Technologies. Enthusiastic about building scalable web applications and solving real-world problems through technology.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
          >
            <a
              href="/resume.pdf"
              download="Maturi_Manoj_Kumar_Resume.pdf"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <HiDownload className="w-5 h-5" />
              <span>Download Resume</span>
            </a>

            <button
              onClick={() => handleScrollTo('#projects')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold tracking-wide border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-200 transition-all flex items-center justify-center space-x-2"
            >
              <span>View Projects</span>
              <HiArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start space-x-4"
          >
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
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 hover:scale-110 active:scale-90 transition-all shadow-sm"
                aria-label={soc.label}
              >
                <span className="text-xl">{soc.icon}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Visual Avatar */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
          >
            {/* Animated Rotating Outer Ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-blue-500/30 dark:border-blue-500/40 animate-spin" style={{ animationDuration: '30s' }} />

            {/* Glowing Gradient Border Backing */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-sky-500 p-[3px] shadow-[0_0_50px_rgba(59,130,246,0.25)] animate-float">
              {/* Inner Box / Canvas */}
              <div className="w-full h-full rounded-full bg-[#0f172a] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Visual Avatar Grid */}
                <div className="absolute inset-0 bg-grid-glow opacity-30" />
                
                {/* User Profile Photo */}
                <img
                  src="/profile.jpg"
                  alt="Maturi Manoj Kumar"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute bottom-10 px-4 py-1.5 rounded-full glass text-[10px] uppercase tracking-widest font-semibold text-blue-400">
                  KL University
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
