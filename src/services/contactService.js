/**
 * Contact Service (EmailJS Integration)
 *
 * Sends contact form submissions directly via the EmailJS REST API
 * using the configured Service ID, Template ID, and Public Key.
 */

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_s41ovdd",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_atq8uvv",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "ohuFu-9lraNz7UVka",
  endpoint: "https://api.emailjs.com/api/v1.0/email/send",
};

export const contactService = {
  isConfigured: true,

  /**
   * Submit contact form message via EmailJS
   * @param {Object} data - { name, email, subject, message }
   * @returns {Promise<{ success: boolean, message: string }>}
   */
  async sendMessage(data) {
    try {
      const payload = {
        service_id: EMAILJS_CONFIG.serviceId,
        template_id: EMAILJS_CONFIG.templateId,
        user_id: EMAILJS_CONFIG.publicKey,
        template_params: {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          reply_to: data.email,
        },
      };

      const response = await fetch(EMAILJS_CONFIG.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(
          errorText || `Email service returned status ${response.status}`
        );
      }

      return {
        success: true,
        message:
          "Thank you! Your message has been sent successfully. I will get back to you soon.",
      };
    } catch (err) {
      return {
        success: false,
        message:
          err.message ||
          "Failed to deliver message. Please try again or email directly at sudipbhuniya542@gmail.com.",
      };
    }
  },
};
