import React, { useState } from 'react';
import { ContactFormData, ContactFormErrors } from '../types';
import { validateContactForm, formatPhoneNumber, sanitizeInput } from '../utils/validation';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showMap, setShowMap] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let processedValue = value;

    // Format phone number as user types
    if (name === 'phone') {
      processedValue = formatPhoneNumber(value);
    }

    setFormData((prev) => ({ ...prev, [name]: processedValue }));

    // Clear error for this field when user starts typing
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitMessage(null);

    // Sanitize all inputs
    const sanitizedData: ContactFormData = {
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      phone: sanitizeInput(formData.phone),
      subject: sanitizeInput(formData.subject),
      message: sanitizeInput(formData.message),
    };

    // Validate form
    const validationErrors = validateContactForm(sanitizedData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Google Apps Script endpoint (base64 encoded in original)
      const endpoint = atob(
        'aHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy9BS2Z5Y2J6UXBhSGFfX2FYdUpfNWQ4c0txRE9VRWxSX29iVGViVDZ6RWNHNldJdHhlZGdTWGJ4cTZzaWRaSXVnNzFheERBMkFGTy9leGVj'
      );

      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors', // Google Apps Script requires no-cors
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedData),
      });

      // Since we're using no-cors, we can't read the response
      // Assume success if no error was thrown
      setSubmitMessage({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!',
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Oops! Something went wrong. Please try again or contact me directly at Vaughsws@gmail.com',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const loadMap = () => {
    setShowMap(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="section-header">
        <h2>Get In Touch</h2>
        <p>Have a question or want to work together?</p>
      </div>

      <div className="contact-content">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              disabled={isSubmitting}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
              disabled={isSubmitting}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="XXX-XXX-XXXX"
              disabled={isSubmitting}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="What's this about?"
              disabled={isSubmitting}
            />
            {errors.subject && <span className="error-message">{errors.subject}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Tell me more about your project..."
              disabled={isSubmitting}
            />
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>

          <button type="submit" className="submit-button" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="loading"></span> Sending...
              </>
            ) : (
              'Send Message'
            )}
          </button>

          {submitMessage && (
            <div className={`form-message ${submitMessage.type}`}>
              {submitMessage.text}
            </div>
          )}
        </form>

        <div className="contact-info">
          <div className="contact-detail">
            <h3>
              <i className="fas fa-envelope"></i> Email
            </h3>
            <p>
              <a href="mailto:Vaughsws@gmail.com" style={{ color: 'var(--color-accent)', textDecoration: 'none' }}>
                Vaughsws@gmail.com
              </a>
            </p>
          </div>

          <div className="contact-detail">
            <h3>
              <i className="fas fa-map-marker-alt"></i> Location
            </h3>
            <p>Manitoba, Canada</p>
            <div className="map-container">
              {!showMap ? (
                <div className="map-empty" onClick={loadMap}>
                  <span>Click to load map</span>
                </div>
              ) : (
                <iframe
                  className="map-block"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2618565.0897!2d-99.8!3d53.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52ea73d93e2fcc53%3A0x537a9014a2e8e0e5!2sManitoba!5e0!3m2!1sen!2sca!4v1234567890"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                ></iframe>
              )}
            </div>
          </div>

          <div className="contact-detail">
            <h3>
              <i className="fas fa-share-alt"></i> Social
            </h3>
            <div className="social-links">
              <a
                href="https://github.com/vaughnws"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://discord.com/users/vaughnws"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Discord"
              >
                <i className="fab fa-discord"></i>
              </a>
              <a
                href="https://linkedin.com/in/vaughnws"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
