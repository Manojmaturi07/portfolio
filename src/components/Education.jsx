import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBookOpen, FaUniversity, FaRocket, FaCalendarAlt } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';

// Spotlight Card component that tracks mouse coordinates for Vercel/Stripe-like radial hover glow
function SpotlightCard({ children, className = "", delay = 0 }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`w-full max-w-lg glass p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 hover-glow text-left flex flex-col justify-between relative group overflow-hidden ${className}`}
    >
      {/* Spotlight overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(14, 165, 233, 0.08), transparent 80%)`
        }}
      />
      {/* Light border reflection overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.08), transparent 60%)`
        }}
      />
      <div className="relative z-10 w-full flex flex-col justify-between h-full">
        {children}
      </div>
    </motion.div>
  );
}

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

function CircularProgress({ value, max, decimals = 0, size = 68, strokeWidth = 5, color = "stroke-blue-500 dark:stroke-blue-400" }) {
  const percentage = (value / max) * 100;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background circle */}
        <circle
          className="stroke-slate-200 dark:stroke-slate-800/80"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Foreground animated circle */}
        <motion.circle
          className={color}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: strokeDashoffset }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeLinecap="round"
        />
      </svg>
      {/* Center text */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-xs font-extrabold font-mono text-slate-800 dark:text-white leading-none">
          <Counter to={value} decimals={decimals} />
        </span>
        <span className="text-[8px] text-slate-400 font-semibold leading-none mt-0.5">
          /{max}
        </span>
      </div>
    </div>
  );
}

const academicMilestones = [
  {
    type: "school",
    icon: <FaGraduationCap />,
    year: "2020 – 2021",
    qualification: "Secondary School Education (10th Class)",
    institution: "Dr. KKR Gowtham School, Machilipatnam",
    description: "Successfully completed secondary education with excellent academic performance. Developed strong foundations in Mathematics, Science, Logical Reasoning, and Problem Solving skills that became the basis for my engineering journey.",
    scoreLabel: "Score",
    scoreVal: 587,
    scoreMax: 600,
    decimals: 0,
    coursework: ["Mathematics", "Science", "Logical Reasoning", "Problem Solving"],
    highlights: [
      "Secondary Score: 587/600",
      "Academic Excellence Honor",
      "Analytical Thinking Basis",
      "Pre-Engineering Focus"
    ],
    gaugeColor: "stroke-sky-500"
  },
  {
    type: "college",
    icon: <FaBookOpen />,
    year: "2021 – 2023",
    qualification: "Intermediate Education",
    institution: "Star Junior College, Machilipatnam",
    description: "Completed Intermediate education with distinction. Strengthened knowledge in Mathematics, Physics, and Advanced Computer Science while preparing for higher university studies.",
    scoreLabel: "Score",
    scoreVal: 955,
    scoreMax: 1000,
    decimals: 0,
    coursework: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
    highlights: [
      "Intermediate: 955/1000",
      "MPC Stream Distinction",
      "Math & Physics Expertise",
      "Engineering Entrance Prep"
    ],
    gaugeColor: "stroke-indigo-500"
  },
  {
    type: "university",
    icon: <FaUniversity />,
    year: "2023 – 2027",
    qualification: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science and Engineering",
    institution: "KL University, Vijayawada",
    description: "Currently pursuing Computer Science with specialization in backend architectures. Deep focus on Spring Boot REST interfaces, database optimizations, Kubernetes cluster orchestration, and container deployments.",
    scoreLabel: "Current CGPA",
    scoreVal: 9.0,
    scoreMax: 10.0,
    decimals: 1,
    coursework: ["Data Structures & Algorithms", "DBMS & SQL", "Spring Boot", "Cloud Native (Azure)"],
    highlights: [
      "Current CGPA: 9.0/10.0",
      "Java & Spring Frameworks",
      "Cloud Architectures & Azure",
      "React Frontend Deployments"
    ],
    gaugeColor: "stroke-blue-500"
  }
];

const futureVision = {
  title: "Future Vision",
  icon: <FaRocket />,
  description: "Aspiring Software Engineer passionate about building scalable software solutions, cloud-native applications, and innovative technologies that create meaningful real-world impact. Continuously learning and enhancing technical skills to contribute effectively to leading technology organizations.",
  goals: [
    "Become a Full Stack Software Engineer",
    "Master Cloud & Azure Kubernetes",
    "Contribute to Large-Scale Applications",
    "Work with Innovative Engineering Teams",
    "Build Impactful Technology Solutions"
  ]
};

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 relative bg-grid-glow overflow-hidden">
      
      {/* Decorative Blur Backings */}
      <div className="absolute top-1/4 left-[-150px] w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/3 right-[-150px] w-96 h-96 bg-indigo-500/10 rounded-full blur-[110px] -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Title block */}
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4"
          >
            Academic Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-550 dark:text-slate-400 text-sm max-w-xl mx-auto mb-6 leading-relaxed"
          >
            My educational journey reflects my commitment to continuous learning, academic excellence, and professional growth in Computer Science and Engineering.
          </motion.p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        {/* Timeline body */}
        <div className="relative max-w-5xl mx-auto pb-8">
          
          {/* Vertical central timeline (Desktop) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-[2px] bg-slate-200/50 dark:bg-slate-800/80 hidden md:block">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-blue-500 via-indigo-500 to-sky-500 origin-top"
            />
          </div>

          {/* Vertical timeline line (Mobile) */}
          <div className="absolute left-6 top-4 bottom-4 w-[2px] bg-slate-200/50 dark:bg-slate-800/80 md:hidden">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-blue-500 via-indigo-500 to-sky-500 origin-top"
            />
          </div>

          {/* Milestones grid */}
          <div className="space-y-16 md:space-y-24 relative">
            {academicMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="flex flex-col md:flex-row items-stretch relative">
                  
                  {/* Glowing Node Icon */}
                  <div className="absolute left-[13px] md:left-1/2 transform -translate-x-1/2 top-6 z-10 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 20, delay: idx * 0.15 }}
                      className="p-3 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-555 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)] border-[4px] border-white dark:border-[#0b0f19] text-lg"
                    >
                      {milestone.icon}
                    </motion.div>
                  </div>

                  {/* Left block (Even cards on Left, Odd spacers on Left) */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-0 md:pr-14 flex justify-start md:justify-end ${isEven ? 'order-1' : 'order-1 md:order-2'}`}>
                    {isEven && (
                      <SpotlightCard delay={0}>
                        <div className="w-full">
                          {/* Year badge */}
                          <div className="flex justify-between items-start mb-4">
                            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100/60 dark:border-blue-900/30">
                              <FaCalendarAlt />
                              <span>{milestone.year}</span>
                            </span>
                          </div>

                          <h3 className="text-xl md:text-2xl font-extrabold text-slate-850 dark:text-white mb-1 font-display leading-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                            {milestone.qualification}
                          </h3>
                          {milestone.branch && (
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-405 block mb-1">
                              {milestone.branch}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 block mb-4">
                            {milestone.institution}
                          </span>
                          <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-5">
                            {milestone.description}
                          </p>

                          {/* Applied coursework pills */}
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {milestone.coursework.map((course) => (
                              <span key={course} className="px-2 py-0.5 rounded bg-slate-105/50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/40 text-[10px] font-semibold tracking-wide">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Interactive highlights & Radial Gauge block */}
                        <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-5 mt-auto flex items-center justify-between gap-4 w-full">
                          <div className="space-y-1.5 max-w-[70%]">
                            {milestone.highlights.slice(0, 3).map((high, index) => (
                              <div key={index} className="flex items-center space-x-2 text-xs text-slate-550 dark:text-slate-400">
                                <FiCheckCircle className="text-blue-500 flex-shrink-0 text-sm" />
                                <span className="truncate">{high}</span>
                              </div>
                            ))}
                          </div>
                          
                          {/* Premium circular gauge */}
                          <CircularProgress value={milestone.scoreVal} max={milestone.scoreMax} decimals={milestone.decimals} color={milestone.gaugeColor} />
                        </div>
                      </SpotlightCard>
                    )}
                  </div>

                  {/* Right block (Even spacers on Right, Odd cards on Right) */}
                  <div className={`w-full md:w-1/2 pl-14 md:pl-14 flex justify-start ${isEven ? 'order-2' : 'order-2 md:order-1'}`}>
                    {!isEven && (
                      <SpotlightCard delay={0.15}>
                        <div className="w-full">
                          {/* Year badge */}
                          <div className="flex justify-between items-start mb-4">
                            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-indigo-650 dark:text-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100/60 dark:border-indigo-900/30">
                              <FaCalendarAlt />
                              <span>{milestone.year}</span>
                            </span>
                          </div>

                          <h3 className="text-xl md:text-2xl font-extrabold text-slate-855 dark:text-white mb-1 font-display leading-tight group-hover:text-indigo-550 dark:group-hover:text-indigo-400 transition-colors">
                            {milestone.qualification}
                          </h3>
                          {milestone.branch && (
                            <span className="text-xs font-bold text-slate-550 dark:text-slate-400 block mb-1">
                              {milestone.branch}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-slate-450 dark:text-slate-500 block mb-4">
                            {milestone.institution}
                          </span>
                          <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed mb-5">
                            {milestone.description}
                          </p>

                          {/* Applied coursework pills */}
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {milestone.coursework.map((course) => (
                              <span key={course} className="px-2 py-0.5 rounded bg-slate-105/50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/40 text-[10px] font-semibold tracking-wide">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Highlights & Gauge */}
                        <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-5 mt-auto flex items-center justify-between gap-4 w-full">
                          <div className="space-y-1.5 max-w-[70%]">
                            {milestone.highlights.slice(0, 3).map((high, index) => (
                              <div key={index} className="flex items-center space-x-2 text-xs text-slate-550 dark:text-slate-400">
                                <FiCheckCircle className="text-indigo-500 flex-shrink-0 text-sm" />
                                <span className="truncate">{high}</span>
                              </div>
                            ))}
                          </div>
                          
                          <CircularProgress value={milestone.scoreVal} max={milestone.scoreMax} decimals={milestone.decimals} color={milestone.gaugeColor} />
                        </div>
                      </SpotlightCard>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

          {/* Future Vision - Glow border wrapped card */}
          <div className="mt-20 md:mt-28 flex justify-center w-full relative">
            {/* Connection line from last item */}
            <div className="absolute top-[-80px] left-[26px] md:left-1/2 transform -translate-x-1/2 h-[80px] w-[2px] bg-gradient-to-b from-sky-500 to-indigo-500" />
            
            <div className="absolute left-[13px] md:left-1/2 transform -translate-x-1/2 top-[-2px] z-20 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="p-3 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-650 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)] border-[4px] border-white dark:border-[#0b0f19] text-lg"
              >
                {futureVision.icon}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="w-full max-w-2xl mt-6 ml-14 md:ml-0 animated-gradient-border group"
            >
              <div className="p-6 md:p-8 pl-12 md:pl-8 text-left flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-mono font-bold tracking-widest text-indigo-500 dark:text-indigo-400 block mb-1">
                    Next Steps
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-4 font-display group-hover:text-indigo-550 dark:group-hover:text-indigo-400 transition-colors">
                    {futureVision.title}
                  </h3>
                  <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed mb-6">
                    {futureVision.description}
                  </p>
                </div>

                {/* Goals grid list */}
                <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-5 mt-4">
                  <h4 className="text-xs uppercase font-extrabold text-slate-400 tracking-wider mb-4">Professional Goals</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm text-slate-650 dark:text-slate-400">
                    {futureVision.goals.map((goal, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0 animate-pulse" />
                        <span>{goal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
