import { motion } from 'framer-motion';
import { FaBriefcase, FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';

const experiences = [
  {
    role: "Full Stack Development Intern",
    company: "Software Solutions Corp",
    duration: "May 2025 - July 2025",
    location: "Remote / Hybrid",
    description: "Contributed to building enterprise-level web applications. Worked closely with senior developers to design robust APIs and create intuitive client interfaces.",
    highlights: [
      {
        icon: <FaCode className="text-blue-500" />,
        title: "Technical Skills Development",
        desc: "Strengthened practical expertise in React.js component architectures, Spring Boot validation filters, and relational database normalization."
      },
      {
        icon: <FaRocket className="text-emerald-500" />,
        title: "Project Contributions",
        desc: "Co-authored REST endpoints for client onboarding flows and implemented responsive search filters using Tailwind, cutting search load times by 20%."
      },
      {
        icon: <FaLightbulb className="text-amber-500" />,
        title: "Learning Journey",
        desc: "Gained exposure to industry standard Git workflows (rebase, squash commits), agile sprint cycles (Jira), and peer pull request review conventions."
      }
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4"
          >
            Professional Experience
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        {/* Experience List */}
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-6 md:p-10 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-md flex flex-col md:flex-row gap-8 relative group hover-glow"
            >
              {/* Left Column: Role Details */}
              <div className="md:w-1/3 flex flex-col">
                <div className="p-3.5 rounded-2xl bg-blue-550/10 dark:bg-blue-500/10 border border-blue-550/20 dark:border-blue-500/20 w-fit text-blue-600 dark:text-blue-400 mb-4">
                  <FaBriefcase className="w-6 h-6 animate-pulse" />
                </div>
                <span className="text-xs font-mono font-bold tracking-widest text-blue-500 dark:text-blue-400 block mb-1">
                  {exp.duration}
                </span>
                <h3 className="text-xl font-extrabold text-slate-800 dark:text-white mb-1 font-display">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  {exp.company} &bull; <span className="font-medium text-xs">{exp.location}</span>
                </p>
              </div>

              {/* Right Column: Descriptions & Learning Nodes */}
              <div className="md:w-2/3 space-y-6">
                <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
                  {exp.description}
                </p>

                {/* Sub features */}
                <div className="space-y-4">
                  {exp.highlights.map((high, index) => (
                    <div key={index} className="flex space-x-3.5 items-start">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl mt-0.5 border border-slate-200/20 dark:border-slate-700/25 flex items-center justify-center flex-shrink-0">
                        {high.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-850 dark:text-white font-display mb-0.5">
                          {high.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {high.desc}
                        </p>
                      </div>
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
