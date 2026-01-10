import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiMapPin, FiSend, FiCheck, FiAlertCircle, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
// import emailjs from '@emailjs/browser'; // Uncomment after installing: npm install @emailjs/browser
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';
import { EMAILJS_CONFIG } from '../config/api';

/**
 * Contact Component - Form with EmailJS and Google Sheets integration
 * @description Contact form with validation, rate limiting, and dual submission
 */

/**
 * SETUP INSTRUCTIONS:
 * 
 * 1. EmailJS Setup:
 *    - Sign up at https://www.emailjs.com/
 *    - Create an email service (Gmail, Outlook, etc.)
 *    - Create an email template with variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
 *    - Get your Service ID, Template ID, and Public Key
 *    - Replace the placeholders below
 * 
 * 2. Google Sheets Setup:
 *    - Create a Google Sheet with columns: Timestamp, Name, Email, Subject, Message
 *    - Go to Extensions > Apps Script
 *    - Paste this code:
 *      function doPost(e) {
 *        var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *        var data = JSON.parse(e.postData.contents);
 *        sheet.appendRow([new Date(), data.name, data.email, data.subject, data.message]);
 *        return ContentService.createTextOutput(JSON.stringify({success: true})).setMimeType(ContentService.MimeType.JSON);
 *      }
 *    - Deploy as Web App > Execute as: Me > Who has access: Anyone
 *    - Copy the Web App URL and replace GOOGLE_SHEETS_URL below
 */

// Google Sheets Web App URL
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec'; // Replace with your Web App URL

const CONTACT_INFO = [
  {
    icon: FiMail,
    label: 'Email',
    value: PERSONAL_INFO.email,
    link: `mailto:${PERSONAL_INFO.email}`,
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: PERSONAL_INFO.location,
    link: null,
  },
];

const SOCIAL_LINK_ITEMS = [
  {
    icon: FiGithub,
    label: 'GitHub',
    url: SOCIAL_LINKS.github,
    color: 'hover:text-purple-400',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    url: SOCIAL_LINKS.linkedin,
    color: 'hover:text-blue-400',
  },
  {
    icon: FiTwitter,
    label: 'Twitter',
    url: SOCIAL_LINKS.twitter,
    color: 'hover:text-cyan-400',
  },
];

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  /**
   * Validate email format
   */
  const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  /**
   * Validate form fields
   */
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        return !isValidEmail(value) ? 'Please enter a valid email' : '';
      case 'subject':
        return value.trim().length < 3 ? 'Subject must be at least 3 characters' : '';
      case 'message':
        return value.trim().length < 10 ? 'Message must be at least 10 characters' : '';
      default:
        return '';
    }
  };

  /**
   * Handle input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  /**
   * Handle input blur
   */
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  /**
   * Validate entire form
   */
  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Send to Google Sheets
   */
  const sendToGoogleSheets = async (data) => {
    try {
      const response = await fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      // Note: no-cors mode doesn't return response data
      return true;
    } catch (error) {
      console.error('Google Sheets error:', error);
      return false;
    }
  };

  /**
   * Send via EmailJS
   */
  const sendViaEmailJS = async (data) => {
    try {
      // Uncomment and use this code after setting up EmailJS:
      /*
      const result = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        },
        EMAILJS_CONFIG.publicKey
      );
      return result.status === 200;
      */
      
      // Demo mode - remove this in production
      console.log('EmailJS (Demo Mode):', data);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return true;
    } catch (error) {
      console.error('EmailJS error:', error);
      return false;
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Rate limiting - prevent spam (60 seconds cooldown)
    const now = Date.now();
    if (now - lastSubmitTime < 60000) {
      setSubmitStatus('error');
      setErrors({ submit: 'Please wait a minute before submitting again' });
      return;
    }

    // Validate form
    if (!validateForm()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Send to both EmailJS and Google Sheets
      const [emailResult, sheetsResult] = await Promise.all([
        sendViaEmailJS(formData),
        sendToGoogleSheets(formData),
      ]);

      if (emailResult || sheetsResult) {
        setSubmitStatus('success');
        setLastSubmitTime(now);
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
        setTouched({});
        setErrors({});
      } else {
        throw new Error('Both submission methods failed');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
      setErrors({ submit: 'Failed to send message. Please try again or email directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-8 relative overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background Decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-arch/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <motion.div
        className="max-w-7xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header - Casual & Friendly */}
        <motion.div variants={itemVariants} className="mb-12 ml-2 sm:ml-4">
          <div className="relative inline-block">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="text-gradient-arch hover-bounce">Let's Talk!</span>
            </h2>
            {/* Squiggly underline */}
            <svg
              className="absolute -bottom-2 left-0 w-full h-3 pointer-events-none"
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 0 5 Q 10 2, 20 5 T 40 5 T 60 5 T 80 5 T 100 5 T 120 5 T 140 5 T 160 5 T 180 5 T 200 5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-accent opacity-60"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
              />
            </svg>
          </div>
          <p className="text-lg text-muted max-w-2xl mt-6">
            Got a project idea? Want to collaborate? Or just want to say hi? I'm all ears!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Form - Full width on mobile */}
          <motion.div variants={itemVariants} className="w-full lg:w-2/3 lg:order-2">
            <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-snow mb-4 sm:mb-6">Send a Message</h3>

              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 glass rounded-lg text-snow placeholder-transparent focus:outline-none focus:ring-2 transition-all peer ${
                    errors.name && touched.name ? 'ring-2 ring-red-500' : 'focus:ring-accent'
                  }`}
                  placeholder="Your Name"
                  required
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 -top-2.5 bg-black px-2 text-sm text-muted transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-accent"
                >
                  Your Name *
                </label>
                {errors.name && touched.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1 flex items-center gap-1"
                  >
                    <FiAlertCircle size={14} />
                    {errors.name}
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 glass rounded-lg text-snow placeholder-transparent focus:outline-none focus:ring-2 transition-all peer ${
                    errors.email && touched.email ? 'ring-2 ring-red-500' : 'focus:ring-accent'
                  }`}
                  placeholder="Your Email"
                  required
                />
                <label
                  htmlFor="email"
                  className="absolute left-4 -top-2.5 bg-black px-2 text-sm text-muted transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-accent"
                >
                  Your Email *
                </label>
                {errors.email && touched.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1 flex items-center gap-1"
                  >
                    <FiAlertCircle size={14} />
                    {errors.email}
                  </motion.p>
                )}
              </div>

              {/* Subject Field */}
              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 glass rounded-lg text-snow placeholder-transparent focus:outline-none focus:ring-2 transition-all peer ${
                    errors.subject && touched.subject ? 'ring-2 ring-red-500' : 'focus:ring-accent'
                  }`}
                  placeholder="Subject"
                  required
                />
                <label
                  htmlFor="subject"
                  className="absolute left-4 -top-2.5 bg-black px-2 text-sm text-muted transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-accent"
                >
                  Subject *
                </label>
                {errors.subject && touched.subject && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-sm mt-1 flex items-center gap-1"
                  >
                    <FiAlertCircle size={14} />
                    {errors.subject}
                  </motion.p>
                )}
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows="5"
                  className={`w-full px-4 py-3 glass rounded-lg text-snow placeholder-transparent focus:outline-none focus:ring-2 transition-all resize-none peer ${
                    errors.message && touched.message ? 'ring-2 ring-red-500' : 'focus:ring-accent'
                  }`}
                  placeholder="Your Message"
                  required
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 -top-2.5 bg-black px-2 text-sm text-muted transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-accent"
                >
                  Your Message *
                </label>
                <div className="flex justify-between items-center mt-1">
                  {errors.message && touched.message ? (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-400 text-sm flex items-center gap-1"
                    >
                      <FiAlertCircle size={14} />
                      {errors.message}
                    </motion.p>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs text-muted">{formData.message.length} / 10 min</span>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                  isSubmitting
                    ? 'bg-arch/50 cursor-not-allowed'
                    : 'bg-gradient-to-r from-arch to-accent hover:shadow-glow'
                } text-white`}
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend size={20} />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Error Message */}
              {errors.submit && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-start gap-2"
                >
                  <FiAlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                  <span>{errors.submit}</span>
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Contact Details */}
            <div className="glass-card p-6 md:p-8 space-y-6">
              <h3 className="text-2xl font-bold text-snow mb-6">Contact Information</h3>

              {CONTACT_INFO.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg glass flex items-center justify-center flex-shrink-0">
                    <info.icon size={24} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted mb-1">{info.label}</p>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-snow font-medium hover:text-accent transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-snow font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div className="pt-6 border-t border-slate-800">
                <p className="text-sm text-muted mb-4">Follow me on</p>
                <div className="flex gap-4">
                  {SOCIAL_LINK_ITEMS.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded-lg glass flex items-center justify-center text-muted transition-colors ${social.color}`}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.label}
                    >
                      <social.icon size={22} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Note */}
            <div className="glass-card p-6 border-l-4 border-accent">
              <p className="text-snow leading-relaxed">
                <span className="font-semibold text-accent">Quick Response:</span> I typically respond within 24-48 hours. For urgent inquiries, feel free to reach out via email directly.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Success/Error Notification */}
      <AnimatePresence>
        {submitStatus && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <div
              className={`px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 ${
                submitStatus === 'success'
                  ? 'bg-green-500/90 text-white'
                  : 'bg-red-500/90 text-white'
              }`}
            >
              {submitStatus === 'success' ? (
                <>
                  <FiCheck size={24} />
                  <div>
                    <p className="font-semibold">Message Sent!</p>
                    <p className="text-sm opacity-90">I'll get back to you soon.</p>
                  </div>
                </>
              ) : (
                <>
                  <FiAlertCircle size={24} />
                  <div>
                    <p className="font-semibold">Oops! Something went wrong</p>
                    <p className="text-sm opacity-90">Please try again later.</p>
                  </div>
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
