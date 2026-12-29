// src/components/certificates/Certificates.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassPanel } from "../layout/GlassPanel";

import nasscomAiDataImg from "../../assets/certificates/nasscom-ai-data-engineering-analyst.jpg";
import deloitteCyberImg from "../../assets/certificates/deloitte-cyber-job-simulation.png";
import scalerKmpImg from "../../assets/certificates/scaler-kmp-algorithm.jpg";
import scalerMasterclassImg from "../../assets/certificates/scaler-ai-ml-cv-masterclass.jpg";
import sololearnSqlImg from "../../assets/certificates/sololearn-sql-intermediate.jpg";
import simplilearnMlImg from "../../assets/certificates/simplilearn-ml-python.jpg";
import sololearnPythonImg from "../../assets/certificates/sololearn-intro-python.jpg";

import "./Certificates.css";

const CERTIFICATES = [
  {
    id: "nasscom-ai-data-engineering",
    title: "AI - Data Engineering Analyst",
    issuer: "NASSCOM (IT - ITeS SSC) via Skill India Digital Hub",
    date: "Oct 17, 2026",
    certificateId: null,
    fileType: "image",
    src: nasscomAiDataImg,
  },
  {
    id: "deloitte-cyber-job-simulation",
    title: "Cyber Job Simulation",
    issuer: "Deloitte (Issued by Forage)",
    date: "September 11th, 2026",
    certificateId: "Enrolment: 6aa3807239befb14b5b64403 | User: tkCey9huF7uAAqthg",
    fileType: "image",
    src: deloitteCyberImg,
  },
  {
    id: "scaler-kmp-algorithm",
    title: "String Pattern Matching: KMP Algorithm",
    issuer: "Scaler Topics",
    date: "19 December 2025",
    certificateId: null,
    fileType: "image",
    src: scalerKmpImg,
  },
  {
    id: "ibm-career-management",
    title: "Career Management Essentials",
    issuer: "IBM SkillsBuild",
    date: "Sep 10, 2025",
    certificateId: "1b6e6dfb-7807-4411-967d-ab29a622c570",
    verifyUrl: "https://www.credly.com/badges/1b6e6dfb-7807-4411-967d-ab29a622c570",
    fileType: "pdf",
    src: "/certificates/ibm-career-management-essentials.pdf",
  },
  {
    id: "scaler-ai-ml-cv-masterclass",
    title: "Get Noticed by Employers: Add AI & ML Projects to Your CV",
    issuer: "Scaler Masterclass",
    date: "26th August 2025",
    certificateId: null,
    fileType: "image",
    src: scalerMasterclassImg,
  },
  {
    id: "sololearn-sql-intermediate",
    title: "SQL Intermediate",
    issuer: "Sololearn",
    date: "21 August, 2025",
    certificateId: "CC-LKVKDW2Y",
    fileType: "image",
    src: sololearnSqlImg,
  },
  {
    id: "simplilearn-ml-python",
    title: "Machine Learning Using Python",
    issuer: "Simplilearn SkillUP",
    date: "14th August 2025",
    certificateId: "8782019",
    fileType: "image",
    src: simplilearnMlImg,
  },
  {
    id: "sololearn-intro-python",
    title: "Introduction to Python",
    issuer: "Sololearn",
    date: "06 August, 2025",
    certificateId: "CC-NNN461FN",
    fileType: "image",
    src: sololearnPythonImg,
  },
];

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section className="certificates-section" id="certificates">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="section-header">
          <span className="section-tag">Credentials</span>
          <h2 className="section-title">Certificates &amp; Achievements</h2>
          <p className="certificates-subtitle">
            Verified technical certifications, job simulations, and masterclasses
            in AI, Data Science, Python, SQL, and Cybersecurity.
          </p>
        </div>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="cert-card-wrap"
            >
              <GlassPanel className="cert-card">
                <div
                  className="cert-thumb-box"
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  aria-label={`View certificate: ${cert.title}`}
                >
                  {cert.fileType === "image" ? (
                    <img
                      src={cert.src}
                      alt={`${cert.title} — ${cert.issuer}`}
                      className="cert-thumb-img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="cert-pdf-thumb">
                      <object
                        data={`${cert.src}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        type="application/pdf"
                        className="cert-pdf-object"
                        aria-label={`${cert.title} PDF preview`}
                      >
                        <div className="cert-pdf-fallback">
                          <span className="cert-pdf-badge">PDF Certificate</span>
                          <strong>{cert.issuer}</strong>
                          <span>{cert.title}</span>
                        </div>
                      </object>
                    </div>
                  )}
                  <div className="cert-thumb-overlay">
                    <span>Click to Preview</span>
                  </div>
                </div>

                <div className="cert-body">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <h3 className="cert-title">{cert.title}</h3>

                  <div className="cert-meta">
                    {cert.date && (
                      <div className="cert-meta-row">
                        <span className="cert-meta-label">Completed</span>
                        <span className="cert-meta-val">{cert.date}</span>
                      </div>
                    )}
                    {cert.certificateId && (
                      <div className="cert-meta-row">
                        <span className="cert-meta-label">Certificate ID</span>
                        <span className="cert-meta-val cert-id-code">
                          {cert.certificateId}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="cert-actions">
                    <button
                      type="button"
                      className="cert-view-btn"
                      onClick={() => setSelectedCert(cert)}
                    >
                      View Certificate
                    </button>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="cert-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
          >
            <motion.div
              className="cert-modal-content"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal-header">
                <div>
                  <span className="cert-issuer">{selectedCert.issuer}</span>
                  <h3 className="cert-modal-title">{selectedCert.title}</h3>
                </div>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  &times;
                </button>
              </div>

              <div className="cert-modal-media">
                {selectedCert.fileType === "image" ? (
                  <img
                    src={selectedCert.src}
                    alt={`${selectedCert.title} — ${selectedCert.issuer}`}
                    className="cert-modal-img"
                  />
                ) : (
                  <iframe
                    src={`${selectedCert.src}#view=FitH`}
                    title={selectedCert.title}
                    className="cert-modal-pdf"
                  />
                )}
              </div>

              <div className="cert-modal-footer">
                <div className="cert-modal-details">
                  {selectedCert.date && (
                    <span>
                      <strong>Date:</strong> {selectedCert.date}
                    </span>
                  )}
                  {selectedCert.certificateId && (
                    <span>
                      <strong>ID:</strong> {selectedCert.certificateId}
                    </span>
                  )}
                </div>
                <div className="cert-modal-links">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-modal-link secondary"
                    >
                      Printed Credly Link
                    </a>
                  )}
                  <a
                    href={selectedCert.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-modal-link primary"
                  >
                    Open Original
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
