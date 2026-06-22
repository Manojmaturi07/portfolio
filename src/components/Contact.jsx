import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaCheckCircle, FaSpinner } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.message.trim()) {
      tempErrors.message = "Message content is required";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters long";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate server submission API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      // Auto clear success notice after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 relative bg-slate-50/50 dark:bg-slate-950/20">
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
            Get In Touch
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Info Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-3 font-display">
                  Let's discuss new opportunities.
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  I am always eager to join high-impact engineering teams, solve interesting algorithmic challenges, or collaborate on cloud systems. Feel free to shoot a message!
                </p>
              </div>

              {/* Direct channels */}
              <div className="space-y-5">
                {[
                  { icon: <FaEnvelope />, title: "Send an Email", val: "2300030416cseh1@gmail.com", link: "mailto:2300030416cseh1@gmail.com" },
                  { icon: <FaPhone />, title: "Call Me", val: "+91 88974 48963", link: "tel:+918897448963" },
                  { icon: <FaMapMarkerAlt />, title: "My Location", val: "KL University, Andhra Pradesh, India", link: null }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-500 text-lg flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider mb-0.5">{item.title}</span>
                      {item.link ? (
                        <a href={item.link} className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                          {item.val}
                        </a>
                      ) : (
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{item.val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social handles bar */}
            <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-8 mt-8">
              <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider block mb-4">Connect Socially</span>
              <div className="flex space-x-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-650 dark:text-slate-350 border border-slate-200/20 dark:border-slate-800 text-xs font-semibold tracking-wide transition-all shadow-sm"
                >
                  <FaLinkedin className="text-blue-600" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-650 dark:text-slate-350 border border-slate-200/20 dark:border-slate-800 text-xs font-semibold tracking-wide transition-all shadow-sm"
                >
                  <FaGithub className="text-slate-800 dark:text-white" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Form Interactive Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 hover-glow"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3.5 rounded-xl bg-white/40 dark:bg-slate-900/40 border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-slate-900 ${
                    errors.name
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-blue-500"
                  }`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-xs font-bold text-rose-500 mt-1">{errors.name}</p>}
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3.5 rounded-xl bg-white/40 dark:bg-slate-900/40 border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-slate-900 ${
                    errors.email
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-blue-500"
                  }`}
                  placeholder="johndoe@example.com"
                />
                {errors.email && <p className="text-xs font-bold text-rose-500 mt-1">{errors.email}</p>}
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3.5 rounded-xl bg-white/40 dark:bg-slate-900/40 border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-slate-900 ${
                    errors.message
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-slate-200 dark:border-slate-800 focus:border-blue-500 dark:focus:border-blue-500"
                  }`}
                  placeholder="Tell me about your project context..."
                />
                {errors.message && <p className="text-xs font-bold text-rose-500 mt-1">{errors.message}</p>}
              </div>

              {/* Status Banners */}
              <AnimatePresence mode="wait">
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800/40 text-green-700 dark:text-green-400 text-xs font-semibold flex items-center space-x-2.5"
                  >
                    <FaCheckCircle className="text-lg flex-shrink-0" />
                    <span>Thank you! Your message was submitted successfully. I will respond shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-550 text-white font-bold tracking-wide text-sm shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 disabled:bg-blue-600/60 active:scale-95 transition-all flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-lg" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
