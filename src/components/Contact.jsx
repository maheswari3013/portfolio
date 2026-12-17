import { useState } from 'react';

const WEB3FORMS_KEY = 'fabd361f-74fc-4507-b557-3e4ef7611720';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { id, value } = e.target;
    const field = id.replace('form-', '');
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: 'New Contact Form Submission from Portfolio',
        }),
      });

      const json = await response.json();
      if (response.status === 200) {
        setFeedback({
          type: 'success',
          text: '🎉 Thank you! Your message has been sent successfully. I will get back to you shortly.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFeedback({
          type: 'error',
          text: json.message || '⚠️ Something went wrong. Please try again.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: '⚠️ Failed to connect to server. Please check your internet connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Reach out</span>
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-underline" />
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <div className="contact-card glass-card">
              <div className="contact-icon-wrapper bg-orange">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path
                    fill="currentColor"
                    d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"
                  />
                </svg>
              </div>
              <div className="contact-details">
                <h4>Call Me</h4>
                <p>
                  <a href="tel:6281596049">6281596049</a>
                </p>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="contact-icon-wrapper bg-purple">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path
                    fill="currentColor"
                    d="M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6A2,2 0 0,0 20,4M20,8L12,13L4,8V6L12,11L20,6V8Z"
                  />
                </svg>
              </div>
              <div className="contact-details">
                <h4>Email Me</h4>
                <p>
                  <a href="mailto:dmahi3224@gmail.com">dmahi3224@gmail.com</a>
                </p>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="contact-icon-wrapper bg-cyan">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <path
                    fill="currentColor"
                    d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"
                  />
                </svg>
              </div>
              <div className="contact-details">
                <h4>LinkedIn</h4>
                <p>
                  <a
                    href="https://linkedin.com/in/maheswari-devarakonda-159353282"
                    target="_blank"
                    rel="noreferrer"
                  >
                    maheswari-devarakonda-159353282
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-panel glass-card">
            <form id="portfolio-contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="form-name">Your Name</label>
                <input
                  type="text"
                  id="form-name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="form-email">Your Email</label>
                <input
                  type="email"
                  id="form-email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="form-message">Message</label>
                <textarea
                  id="form-message"
                  rows="4"
                  placeholder="Hi Maheswari, I would love to connect about an internship opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
              {feedback && (
                <div
                  id="form-feedback"
                  className={`form-feedback-msg ${
                    feedback.type === 'success' ? 'form-success' : 'form-error'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
