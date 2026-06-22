import { motion } from 'framer-motion';
import { FaJava, FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaDocker, FaGitAlt, FaGithub, FaJenkins, FaDatabase } from 'react-icons/fa';
import { SiJavascript, SiC, SiSpringboot, SiMysql, SiKubernetes, SiTailwindcss } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { TbApi } from 'react-icons/tb';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", level: 90, icon: <FaJava className="text-orange-500" /> },
      { name: "SQL", level: 85, icon: <FaDatabase className="text-blue-400" /> },
      { name: "JavaScript", level: 80, icon: <SiJavascript className="text-yellow-400" /> },
      { name: "C Language", level: 75, icon: <SiC className="text-blue-500" /> }
    ]
  },
  {
    title: "Frontend Technologies",
    skills: [
      { name: "React.js", level: 85, icon: <FaReact className="text-cyan-400" /> },
      { name: "HTML5", level: 90, icon: <FaHtml5 className="text-orange-600" /> },
      { name: "CSS3", level: 85, icon: <FaCss3Alt className="text-blue-500" /> },
      { name: "Tailwind CSS", level: 90, icon: <SiTailwindcss className="text-cyan-400" /> },
      { name: "Bootstrap", level: 80, icon: <FaBootstrap className="text-purple-600" /> }
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Spring Boot", level: 85, icon: <SiSpringboot className="text-green-500" /> },
      { name: "REST APIs", level: 85, icon: <TbApi className="text-indigo-400" /> },
      { name: "MySQL", level: 80, icon: <SiMysql className="text-blue-500" /> }
    ]
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Microsoft Azure", level: 75, icon: <VscAzure className="text-blue-500" /> },
      { name: "Docker", level: 80, icon: <FaDocker className="text-blue-400" /> },
      { name: "Kubernetes", level: 70, icon: <SiKubernetes className="text-blue-500" /> },
      { name: "Git & GitHub", level: 90, icon: <FaGitAlt className="text-orange-500" /> },
      { name: "Jenkins", level: 70, icon: <FaJenkins className="text-red-500" /> }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="py-24 px-6 relative">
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
            Technical Expertise
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:shadow-lg hover:shadow-blue-500/5 transition-all group"
            >
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-200/50 dark:border-slate-800/50 pb-3 font-display">
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    {/* Skill Info */}
                    <div className="flex justify-between items-center text-sm font-medium">
                      <div className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-200">
                        <span className="text-lg">{skill.icon}</span>
                        <span>{skill.name}</span>
                      </div>
                      <span className="text-slate-500 dark:text-slate-400 font-mono text-xs">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 w-full bg-slate-200/60 dark:bg-slate-800/60 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full relative"
                      >
                        {/* Glow effect on the progress bar */}
                        <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/40 blur-[2px]" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
