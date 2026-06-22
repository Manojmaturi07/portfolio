import { motion } from 'framer-motion';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { FaAward, FaFire, FaCertificate } from 'react-icons/fa';

export default function CodingStats() {
  const leetcodeStats = {
    totalSolved: 280,
    totalQuestions: 1500,
    breakdown: [
      { type: "Easy", solved: 140, total: 500, color: "text-emerald-500 bg-emerald-500/10", barColor: "bg-emerald-500" },
      { type: "Medium", solved: 110, total: 700, color: "text-amber-500 bg-amber-500/10", barColor: "bg-amber-500" },
      { type: "Hard", solved: 30, total: 300, color: "text-rose-500 bg-rose-500/10", barColor: "bg-rose-500" }
    ],
    ranking: "Top 8%"
  };

  const hackerrankStats = {
    badges: [
      { name: "Problem Solving", stars: 5, color: "from-amber-400 to-yellow-500" },
      { name: "Java Language", stars: 5, color: "from-orange-500 to-red-500" },
      { name: "SQL databases", stars: 5, color: "from-blue-500 to-indigo-500" }
    ],
    certs: [
      "Problem Solving (Basic)",
      "Java (Basic)",
      "SQL (Intermediate)"
    ]
  };

  return (
    <section id="coding-profiles" className="py-20 px-6 relative">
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
            Coding Accomplishments
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* LeetCode Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 hover-glow flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-yellow-500/10 text-yellow-500 rounded-xl text-xl">
                    <SiLeetcode />
                  </div>
                  <span className="font-extrabold text-slate-800 dark:text-white font-display text-lg">LeetCode Metrics</span>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 font-mono text-slate-500 dark:text-slate-400 font-semibold border border-slate-200/50 dark:border-slate-700/50">
                  {leetcodeStats.ranking}
                </span>
              </div>

              {/* Total Solved Circle */}
              <div className="flex items-center space-x-8 mb-8">
                <div className="relative w-28 h-28 flex items-center justify-center rounded-full border-[8px] border-slate-100 dark:border-slate-800/60 shadow-inner">
                  <div className="absolute inset-[-8px] rounded-full border-[8px] border-yellow-500/35 clip-half" />
                  <div className="text-center">
                    <span className="text-3xl font-extrabold text-slate-855 dark:text-white font-mono block leading-none mb-0.5">
                      {leetcodeStats.totalSolved}
                    </span>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Solved</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  {leetcodeStats.breakdown.map((item) => (
                    <div key={item.type} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-600 dark:text-slate-350">{item.type}</span>
                        <span className="text-slate-500 dark:text-slate-405 font-mono">
                          {item.solved} / {item.total}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${item.barColor}`} style={{ width: `${(item.solved / item.total) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sub Link */}
            <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-450 flex items-center space-x-1.5">
                <FaFire className="text-orange-500" />
                <span>Max Streak: 45 Days</span>
              </span>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-500 hover:underline"
              >
                Profile &rarr;
              </a>
            </div>
          </motion.div>

          {/* HackerRank Profile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="glass p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 hover-glow flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl text-xl">
                    <SiHackerrank />
                  </div>
                  <span className="font-extrabold text-slate-800 dark:text-white font-display text-lg">HackerRank Milestones</span>
                </div>
              </div>

              {/* Badges List */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {hackerrankStats.badges.map((badge) => (
                  <div
                    key={badge.name}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-inner relative group"
                  >
                    <div className={`text-2xl mb-2 text-transparent bg-clip-text bg-gradient-to-r ${badge.color}`}>
                      <FaAward />
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200 leading-tight block mb-1">
                      {badge.name}
                    </span>
                    <span className="text-[9px] font-mono text-yellow-500 font-bold tracking-wider">
                      {"★".repeat(badge.stars)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Skill Certifications */}
              <div className="space-y-2 border-t border-slate-200/50 dark:border-slate-800/50 pt-4 mb-4">
                <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                  <FaCertificate className="text-emerald-500" />
                  <span>Skill Assessments Passed</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {hackerrankStats.certs.map((cert) => (
                    <span
                      key={cert}
                      className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 text-[10px] font-semibold"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sub Link */}
            <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-end text-xs">
              <a
                href="https://hackerrank.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-500 hover:underline"
              >
                Profile &rarr;
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
