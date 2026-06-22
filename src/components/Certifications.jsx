import { motion } from 'framer-motion';
import { VscAzure } from 'react-icons/vsc';
import { FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import { GoVerified } from 'react-icons/go';

const certificationsData = [
  {
    id: 1,
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    date: "March 28, 2026",
    credentialId: "MwLz-sF7K",
    verifyUrl: "/azure_cert.pdf",
    logo: <VscAzure className="text-blue-500 text-4xl" />,
    gradient: "from-blue-500/10 to-indigo-500/10"
  },
  {
    id: 2,
    name: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    date: "April 18, 2026",
    credentialId: "SN-CSA-2026",
    verifyUrl: "/servicenow_cert.pdf",
    logo: <FaAward className="text-emerald-500 text-4xl" />,
    gradient: "from-emerald-500/10 to-teal-500/10"
  },
  {
    id: 3,
    name: "Certified Advanced Automation Professional",
    issuer: "Automation Anywhere",
    date: "April 4, 2026",
    credentialId: "AAADVC2024A360 - 179039319",
    verifyUrl: "/automation_anywhere_cert.png",
    logo: <FaAward className="text-orange-500 text-4xl" />,
    gradient: "from-orange-500/10 to-amber-500/10"
  }
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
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
    <section id="certifications" className="py-24 px-6 relative">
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
            Professional Certifications
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        {/* Grid List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              className="glass rounded-2xl border border-slate-200 dark:border-slate-800/80 overflow-hidden hover-glow flex flex-col justify-between group"
            >
              <div className="p-6 md:p-8">
                {/* Logo and Verification Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${cert.gradient} border border-slate-200/20 dark:border-slate-700/20 flex items-center justify-center`}>
                    {cert.logo}
                  </div>
                  <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900/30">
                    <GoVerified className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Details */}
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 leading-snug group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors font-display">
                  {cert.name}
                </h3>
                
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4">
                  {cert.issuer}
                </p>

                <div className="space-y-1.5 border-t border-slate-200/50 dark:border-slate-800/50 pt-4 mt-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <div className="flex justify-between">
                    <span>Issue Date:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{cert.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Credential ID:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{cert.credentialId}</span>
                  </div>
                </div>
              </div>

              {/* View credential footer */}
              <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200/60 dark:border-slate-800/80 mt-auto">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs font-bold tracking-wide transition-all shadow-sm"
                >
                  <span>Verify Credential</span>
                  <FaExternalLinkAlt className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
