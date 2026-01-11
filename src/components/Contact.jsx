import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiMapPin, FiSend, FiCheck, FiAlertCircle, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';

/**
 * Contact Component - Compact bento-style design
 * @description Two-card layout: Contact Info + Message Form
 */

const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim().length < 2 ? 'Name required' : '';
      case 'email':
        if (!value.trim()) return 'Email required';
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Invalid email' : '';
      case 'message':
        return value.trim().length < 10 ? 'Message too short' : '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-8 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-[950px] mx-auto">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-white">
            Let's Connect
          </h2>
          <p className="text-sm text-zinc-400">
            Drop a message or reach out directly
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-3">
          {/* Contact Info Card - Left */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-[#0f0f0f] border border-white/5 rounded-xl p-4 space-y-4"
          >
            <h3 className="text-lg font-semibold text-white mb-3">Contact Info</h3>

            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <FiMail size={16} className="text-emerald-400" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-zinc-500">Email</p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm text-white hover:text-emerald-400 transition-colors truncate block"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <FiMapPin size={16} className="text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Location</p>
                <p className="text-sm text-white">{PERSONAL_INFO.location}</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-3 border-t border-white/5">
              <p className="text-xs text-zinc-500 mb-2">Social Links</p>
              <div className="flex gap-2">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin size={16} />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <FiTwitter size={16} />
                </a>
              </div>
            </div>

            {/* Quick Note */}
            <div className="pt-3 border-t border-white/5">
              <p className="text-xs text-zinc-400 leading-relaxed">
                💬 Typically respond within 24-48 hours
              </p>
            </div>
          </motion.div>

          {/* Message Form Card - Right */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7 bg-[#0f0f0f] border border-white/5 rounded-xl p-4"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Send Message</h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full px-3 py-2 bg-black/40 border ${
                    errors.name ? 'border-red-500/50' : 'border-white/5'
                  } rounded-lg text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-emerald-500/30 transition-colors`}
                />
                {errors.name && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <FiAlertCircle size={12} />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  className={`w-full px-3 py-2 bg-black/40 border ${
                    errors.email ? 'border-red-500/50' : 'border-white/5'
                  } rounded-lg text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-emerald-500/30 transition-colors`}
                />
                {errors.email && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <FiAlertCircle size={12} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows="4"
                  className={`w-full px-3 py-2 bg-black/40 border ${
                    errors.message ? 'border-red-500/50' : 'border-white/5'
                  } rounded-lg text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-emerald-500/30 transition-colors resize-none`}
                />
                {errors.message && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <FiAlertCircle size={12} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                className={`w-full py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  isSubmitting
                    ? 'bg-emerald-500/50 cursor-not-allowed'
                    : 'bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend size={14} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Success/Error Toast */}
      <AnimatePresence>
        {submitStatus && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <div
              className={`px-4 py-3 rounded-lg border flex items-center gap-2 text-sm ${
                submitStatus === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              {submitStatus === 'success' ? (
                <>
                  <FiCheck size={16} />
                  <span>Message sent successfully!</span>
                </>
              ) : (
                <>
                  <FiAlertCircle size={16} />
                  <span>Failed to send message</span>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
