// src/components/contact/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassPanel } from "../layout/GlassPanel";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [statusMsg, setStatusMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mandaveakash05@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMsg("Email: mandaveakash05@gmail.com");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatusMsg("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:mandaveakash05@gmail.com?subject=${subject}&body=${body}`;
    setStatusMsg("Opening your default email client to send your message.");
  };

  return (
    <section className="contact-section" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="section-header">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact &amp; Connect</h2>
          <p className="contact-subtitle">
            Open to AI/ML internships, academic collaborations, and software
            engineering opportunities.
          </p>
        </div>

        <div className="contact-grid">
          <GlassPanel className="contact-info-card">
            <h3>Direct Channels</h3>
            <p className="contact-info-desc">
              Reach out directly via email or connect on GitHub and LinkedIn.
            </p>

            <div className="contact-links-list">
              <div className="contact-link-item">
                <div>
                  <span className="contact-item-label">Email</span>
                  <a
                    href="mailto:mandaveakash05@gmail.com"
                    className="contact-item-val"
                  >
                    mandaveakash05@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href="https://github.com/mandaveakash05-rgb"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item is-clickable"
              >
                <div>
                  <span className="contact-item-label">GitHub</span>
                  <span className="contact-item-val">
                    github.com/mandaveakash05-rgb
                  </span>
                </div>
                <span className="contact-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/akash-mandave-"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item is-clickable"
              >
                <div>
                  <span className="contact-item-label">LinkedIn</span>
                  <span className="contact-item-val">
                    linkedin.com/in/akash-mandave-
                  </span>
                </div>
                <span className="contact-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>

              <div className="contact-link-item">
                <div>
                  <span className="contact-item-label">Institution</span>
                  <span className="contact-item-val">
                    Fabtech Technical Campus, Sangola
                  </span>
                </div>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="contact-form-card">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <label className="form-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </label>
                <label className="form-field">
                  <span>Your Email</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <label className="form-field">
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship / Collaboration / Inquiry"
                />
              </label>

              <label className="form-field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                />
              </label>

              {statusMsg && (
                <p className="contact-status" role="status">
                  {statusMsg}
                </p>
              )}

              <button type="submit" className="contact-submit-btn">
                Send via Email
              </button>
            </form>
          </GlassPanel>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
