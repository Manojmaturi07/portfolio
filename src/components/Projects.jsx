import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCalendarAlt, FaShieldAlt, FaChartBar, FaBrain, FaUsersCog, FaServer } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    title: "Healthcare Appointment System",
    category: "Full Stack",
    shortDesc: "A secure online clinic scheduling platform with role-based dashboard control.",
    fullDesc: "This clinical management solution bridges patient scheduling and doctor availability in one portal. It includes role-based access controls for doctors, patients, and administrators, secure authentication layers, and real-time appointment confirmations.",
    techStack: ["React", "Spring Boot", "MySQL", "Hibernate", "JWT"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    image: "/healthcare_project.png",
    icon: <FaCalendarAlt className="text-3xl text-blue-500" />,
    features: [
      "Online appointment booking & real-time scheduling",
      "Robust Spring Security + JWT authentication",
      "Dynamic admin dashboards and doctor slot managers",
      "Role-based authorization and HIPAA-compliant data design"
    ],
    accentGradient: "from-blue-500 to-sky-400"
  },
  {
    id: 2,
    title: "Customer Chat Sentiment Analyzer",
    category: "AI & Analytics",
    shortDesc: "An AI-powered client-support audit tool that runs text classifiers on live chats.",
    fullDesc: "Designed to help customer success departments inspect communication logs. This tool analyzes user chat transcripts, computes real-time sentiment classifications, detects critical escalation situations, and charts trends in an analytical dashboard.",
    techStack: ["React", "Python", "Flask", "MongoDB", "NLTK"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    image: "/sentiment_project.png",
    icon: <FaBrain className="text-3xl text-purple-500" />,
    features: [
      "Text classification using custom NLP pipelines",
      "Immediate alert notifications for frustrated clients",
      "Interactive data charts displaying satisfaction ratings",
      "Asynchronous transcript queues for high volumes"
    ],
    accentGradient: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "Home Services Booking Platform",
    category: "Full Stack",
    shortDesc: "A modular localized service exchange dashboard linking contractors and customers.",
    fullDesc: "A responsive portal that lets customers discover local contractors (plumbers, electricians, cleaners) and schedule appointments. Admins manage directory services, transaction records, and user complaints in a premium management console.",
    techStack: ["React", "Spring Boot", "MySQL", "REST APIs", "Tailwind CSS"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    image: "/services_project.png",
    icon: <FaUsersCog className="text-3xl text-emerald-500" />,
    features: [
      "Location-aware contractor listing and filter filters",
      "Comprehensive reservation tracking and cancellations",
      "Dynamic feedback boards and provider rating modules",
      "Full admin reporting panel with export features"
    ],
    accentGradient: "from-emerald-500 to-teal-400"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Full Stack", "AI & Analytics"];

  const filteredProjects = filter === "All"
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 relative bg-slate-50/50 dark:bg-slate-950/20">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center space-x-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-850"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="glass rounded-2xl border border-slate-200 dark:border-slate-800/80 overflow-hidden flex flex-col justify-between hover-glow cursor-pointer group"
              >
                <div>
                  {/* Stylish Project Image Container */}
                  <div className="h-48 relative overflow-hidden">
                    {/* Dark gradient overlay to secure badge visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
                    
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Tech stack badge list */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 z-20">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-blue-600/80 text-white dark:bg-blue-650/80 dark:text-blue-150 border border-blue-500/10 text-[10px] font-mono tracking-wider uppercase backdrop-blur-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-6">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-blue-500 dark:text-blue-400 mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                      {project.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex justify-between items-center border-t border-slate-200/50 dark:border-slate-800/50 mt-auto">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:underline flex items-center space-x-1">
                    <span>Learn More</span>
                    <span>&rarr;</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 30, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="bg-white dark:bg-[#0f172a] rounded-3xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header Image Background */}
                <div className="p-8 text-white relative h-56 flex items-end overflow-hidden">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/75 z-10" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-xl bg-black/20 hover:bg-black/40 text-white transition-all hover:scale-105 active:scale-95 z-20"
                  >
                    <FaTimes className="w-5 h-5" />
                  </button>

                  <div className="relative z-20">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 border border-white/10 text-white inline-block mb-3">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 font-display">
                      {selectedProject.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                      {selectedProject.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                  
                  {/* Project description */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Project Overview</h4>
                    <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
                      {selectedProject.fullDesc}
                    </p>
                  </div>

                  {/* Core Features */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2.5">Key Contributions & Features</h4>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-350">
                      {selectedProject.features.map((feat, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-blue-500 mt-1">&bull;</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack tags */}
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2.5">Tech Stack Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 text-xs font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-8 py-5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-end space-x-4">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold tracking-wide transition-all"
                  >
                    <FaGithub />
                    <span>View Repository</span>
                  </a>
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wide shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all"
                  >
                    <FaExternalLinkAlt />
                    <span>Live Showcase</span>
                  </a>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
