/**
 * EmailJS Configuration
 *
 * @module emailjs
 * @description EmailJS service configuration for contact form
 *
 * SETUP INSTRUCTIONS:
 * 1. Create account at https://www.emailjs.com/
 * 2. Create email service and template
 * 3. Add your keys to .env.local:
 *    VITE_EMAILJS_SERVICE_ID=your_service_id
 *    VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *    VITE_EMAILJS_PUBLIC_KEY=your_public_key
 */

export const emailJSConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
};

/**
 * Check if EmailJS is configured
 * @returns {boolean} True if all keys are present
 */
export const isEmailJSConfigured = () => {
  return Boolean(
    emailJSConfig.serviceId &&
      emailJSConfig.templateId &&
      emailJSConfig.publicKey
  );
};

/**
 * Email template parameters
 * @param {Object} formData - Form data from contact form
 * @returns {Object} Template parameters
 */
export const getEmailTemplateParams = (formData) => {
  return {
    from_name: formData.name,
    from_email: formData.email,
    subject: formData.subject,
    message: formData.message,
    to_name: "Anuj", // Your name
  };
};

export default emailJSConfig;
