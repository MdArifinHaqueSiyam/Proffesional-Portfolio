import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: string }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('error', 'Kindly ensure all fields are filled out correctly before submitting.');
      return;
    }

    setIsSubmitting(true);

    // Mock network request delay
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('success', 'Your message has been sent successfully. Thank you!');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="glow-spot glow-secondary" style={{ bottom: '20%', left: '80%' }} />

      <div className="section-header">
        <h2 className="section-title">Let's Connect</h2>
        <p className="section-subtitle">
          For any projects, job opportunities, or feedback, feel free to send me a direct message. I will do my best to respond promptly.
        </p>
      </div>

      <div className="contact-grid">
        {/* Left Side: Text info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-info-panel glass-card"
        >
          <div className="contact-spark-badge">
            <Sparkles size={16} className="badge-icon-spark" />
            <span>Collaboration</span>
          </div>
          <h3 className="contact-panel-title">Let's build something beautiful together.</h3>
          <p className="contact-panel-desc">
            I love working with new ideas and challenges. For any questions or discussions, please feel free to use the form below or reach out to me directly via email.
          </p>
          <div className="contact-direct-link">
            <span className="direct-label">Email Me directly</span>
            <a href="mailto:rayhan@example.com" className="direct-email interactive-card">
              mdarifinhaquesiyam@gmail.com
            </a>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-form-panel glass-card"
        >
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            {/* Name Input */}
            <div className="input-group">
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                className={formData.name ? 'has-value' : ''}
                required
              />
              <label htmlFor="name">Your Name</label>
              <div className="input-underline" />
            </div>

            {/* Email Input */}
            <div className="input-group">
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                className={formData.email ? 'has-value' : ''}
                required
              />
              <label htmlFor="email">Your Email</label>
              <div className="input-underline" />
            </div>

            {/* Message Input */}
            <div className="input-group">
              <textarea
                name="message"
                id="message"
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                className={formData.message ? 'has-value' : ''}
                required
              />
              <label htmlFor="message">Your Message</label>
              <div className="input-underline" />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary contact-submit-btn interactive-card"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  Send Message <Send size={16} style={{ marginLeft: 8 }} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Floating custom toast overlay notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`toast-notification ${toast.type}`}
          >
            {toast.type === 'success' ? (
              <CheckCircle className="toast-icon" size={20} />
            ) : (
              <AlertCircle className="toast-icon" size={20} />
            )}
            <span className="toast-message">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
