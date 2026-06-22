import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function Counter({ from = 0, to, duration = 1.5, suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(from);
  const [hasAnimated, setHasAnimated] = useState(false);

  const startCounter = () => {
    if (hasAnimated) return;
    setHasAnimated(true);
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const currentValue = progress * (to - from) + from;
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(to);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <motion.span
      onViewportEnter={startCounter}
      viewport={{ once: true, amount: 0.5 }}
    >
      {count.toFixed(decimals)}
      {suffix}
    </motion.span>
  );
}

export default function About() {
  const stats = [
    { label: "CGPA", value: 9.0, decimals: 1, suffix: " / 10" },
    { label: "Certifications", value: 3, decimals: 0, suffix: "" },
    { label: "Projects Developed", value: 3, decimals: 0, suffix: "" },
    { label: "Technologies Used", value: 15, decimals: 0, suffix: "+" }
  ];

  return (
    <section id="about" className="py-24 px-6 relative bg-slate-50/50 dark:bg-slate-950/20">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-slate-600 dark:text-slate-400"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white font-display">
              Fostering innovation with clean code and modern clouds.
            </h3>
            
            <p className="leading-relaxed">
              I am currently pursuing my <strong>Bachelor of Technology (B.Tech) in Computer Science and Engineering</strong> at <strong>KL University</strong>. My academic journey is fueled by a profound passion for programming and scalable backend architectures.
            </p>

            <p className="leading-relaxed">
              With a strong baseline in **Java**, I have specialized in building robust RESTful APIs using **Spring Boot**, designing structured **MySQL** databases, and deploying modular containerized software via **Docker** and **Kubernetes** into **Microsoft Azure**.
            </p>

            <p className="leading-relaxed">
              I take pride in writing testable, readable source code, adhering to clean architecture practices, and constantly exploring cloud native advancements. When I am not coding, I challenge myself with data structure and algorithm puzzles on LeetCode and HackerRank.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 flex flex-col justify-center items-center text-center hover-glow relative overflow-hidden group"
              >
                {/* Background pulse glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Metric value with animation */}
                <span className="text-3xl md:text-4xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500 mb-2">
                  <Counter to={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </span>

                {/* Metric label */}
                <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
