import { motion } from 'framer-motion';
import { FaGithub, FaCodeBranch, FaHistory, FaGlobe } from 'react-icons/fa';

export default function GitHubStats() {
  // Generate a mock contributions array representing 24 weeks (7 days each)
  const weeks = 24;
  const daysPerWeek = 7;
  const contributionGrid = Array.from({ length: weeks * daysPerWeek }, () => {
    // Generate random values: 0 (no commits), 1 (light green), 2 (medium), 3 (dark green)
    const rand = Math.random();
    if (rand < 0.25) return 0;
    if (rand < 0.6) return 1;
    if (rand < 0.85) return 2;
    return 3;
  });

  const getIntensityClass = (value) => {
    switch (value) {
      case 1: return 'bg-emerald-500/30 dark:bg-emerald-950/40 border border-emerald-500/20';
      case 2: return 'bg-emerald-500/60 dark:bg-emerald-700/60 border border-emerald-500/30';
      case 3: return 'bg-emerald-500 dark:bg-emerald-500 border border-emerald-450';
      default: return 'bg-slate-200/40 dark:bg-slate-900/60 border border-slate-200/10 dark:border-slate-800/10';
    }
  };

  const languages = [
    { name: "Java", pct: 50, color: "bg-orange-500" },
    { name: "JavaScript", pct: 25, color: "bg-yellow-400" },
    { name: "SQL", pct: 15, color: "bg-blue-400" },
    { name: "HTML/CSS", pct: 10, color: "bg-cyan-400" }
  ];

  return (
    <section id="github-activity" className="py-16 px-6 relative bg-slate-50/50 dark:bg-slate-950/20">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4"
          >
            GitHub Activity
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Stats Summary Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            
            {/* Repos card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 flex items-center space-x-4 hover-glow"
            >
              <div className="p-4 rounded-xl bg-blue-500/10 text-blue-500 text-2xl flex-shrink-0">
                <FaCodeBranch />
              </div>
              <div>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Repositories</span>
                <span className="text-2xl font-extrabold text-slate-855 dark:text-white font-mono">24+</span>
              </div>
            </motion.div>

            {/* Commits card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 flex items-center space-x-4 hover-glow"
            >
              <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-500 text-2xl flex-shrink-0">
                <FaHistory />
              </div>
              <div>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Total Commits</span>
                <span className="text-2xl font-extrabold text-slate-855 dark:text-white font-mono">850+</span>
              </div>
            </motion.div>

            {/* Languages Bar Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover-glow"
            >
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-450 mb-4">
                Languages Breakdown
              </h3>
              
              {/* Stacked Percentage Bar */}
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-850 rounded-full overflow-hidden flex mb-5">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className={`h-full ${lang.color}`}
                    style={{ width: `${lang.pct}%` }}
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>

              {/* Legends list */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center space-x-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${lang.color} flex-shrink-0`} />
                    <span className="text-slate-600 dark:text-slate-350">{lang.name}</span>
                    <span className="font-mono font-semibold text-slate-500 dark:text-slate-450">({lang.pct}%)</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Grid Chart Column */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 glass p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 flex flex-col justify-between hover-glow"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-2.5">
                  <FaGithub className="text-2xl text-slate-700 dark:text-slate-300" />
                  <span className="font-extrabold text-slate-855 dark:text-white font-display text-lg">Contribution Matrix</span>
                </div>
                <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                  <FaGlobe />
                  <span>Public contributions in the last year</span>
                </span>
              </div>

              {/* Grid Scroll container */}
              <div className="overflow-x-auto w-full pb-4">
                <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[500px] justify-start">
                  {contributionGrid.map((value, index) => (
                    <div
                      key={index}
                      className={`w-3.5 h-3.5 rounded-sm transition-all duration-200 ${getIntensityClass(value)}`}
                      title={`${value > 0 ? value + ' commits' : 'no commits'} on this day`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Grid Legends */}
            <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-4 border-t border-slate-200/50 dark:border-slate-800/50 pt-4">
              <span>Learn more at git repositories</span>
              <div className="flex items-center space-x-1.5">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-sm bg-slate-200/40 dark:bg-slate-900 border border-slate-200/10 dark:border-slate-800/10" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/30 dark:bg-emerald-950/40 border border-emerald-500/20" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/60 dark:bg-emerald-700/60 border border-emerald-500/30" />
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500 border border-emerald-450" />
                <span>More</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
