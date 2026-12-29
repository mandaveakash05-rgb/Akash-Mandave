// src/components/projects/Projects.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassPanel } from "../layout/GlassPanel";
import "./Projects.css";

const PROJECTS = [
  {
    id: "crimenex",
    featured: true,
    category: "Flagship AI & Graph Analytics",
    title: "AI-Powered Criminal Network Analysis System (CRIMENEX)",
    summary:
      "Full-stack investigative intelligence platform combining Isolation Forest anomaly triage, Explainable AI, NetworkX graph centrality, NLP verification pipelines, geospatial mapping, and an immutable SHA-256 evidence vault.",
    repoUrl:
      "https://github.com/mandaveakash05-rgb/AI-Powered-Criminal-Network-Analysis-System-",
    repoLabel: "GitHub Repository",
    stats: [
      { label: "UI Modules", value: "11 Pages" },
      { label: "Graph Scale", value: "194 Nodes / 1,187 Links" },
      { label: "DB Tables", value: "10 SQLite Tables" },
    ],
    techStack: [
      "Python",
      "Streamlit",
      "FastAPI",
      "SQLite / SQLAlchemy",
      "NetworkX",
      "Scikit-learn",
      "PyVis",
      "Plotly",
      "PyDeck",
      "Pillow",
    ],
    architecture:
      "Streamlit 11-page command UI + FastAPI REST backend backed by a 10-table SQLite database, NetworkX GraphML pipeline, Isolation Forest + XAI scoring, and PBKDF2/JWT RBAC authentication.",
    highlights: [
      "Isolation Forest (200 trees, StandardScaler) over 8 transaction & call features with permutation feature importance, per-subject Z-score attribution, confusion matrix, and P/R/F1 evaluation.",
      "NetworkX centrality engine (PageRank, Betweenness, Degree, Closeness, Eigenvector), greedy modularity communities, shortest-path link discovery, Documented vs. Inferred provenance, and 2D PyVis graphs.",
      "Regex & dictionary NER across 9 entity types routed through a Human Verification Gate before graph fusion.",
      "PyDeck documented-city geospatial map, SHA-256 immutable Evidence Vault, Case Management CRUD, Markdown dossier generator, and multi-page Pillow PDF intelligence reports.",
    ],
  },
  {
    id: "sign-language-detection",
    featured: false,
    category: "Computer Vision & ML",
    title: "Sign Language Detection",
    summary:
      "Real-time American Sign Language (ASL) alphabet and gesture recognition desktop application using OpenCV, MediaPipe 21-point hand landmarks, and a Scikit-learn LinearSVC classifier.",
    repoUrl: "https://github.com/mandaveakash05-rgb/Sign-Language-Detection",
    repoLabel: "GitHub Repository",
    stats: [
      { label: "Model", value: "LinearSVC + MediaPipe" },
      { label: "Dataset", value: "Sign MNIST (28×28)" },
      { label: "Test Suite", value: "13 Unit Tests" },
    ],
    techStack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Scikit-learn",
      "NumPy",
      "Joblib",
    ],
    architecture:
      "OpenCV webcam capture + MediaPipe hand landmarker (`hand_landmarker.task`) paired with a trained Scikit-learn LinearSVC (`sign_language_model.joblib`) and CLI training/prediction modes.",
    highlights: [
      "Recognizes ASL alphabet letters (A, B, C, D, F, I, L, U, V, W, Y, 5) and gesture commands (HELLO, PEACE, YES, NO, LOVE, OK).",
      "Interactive Sign Reference Guide sidebar with live active row highlighting as signs are performed.",
      "Hold-to-type sentence builder (~0.8s dwell time) with common-word autocomplete (Tab, Space, Backspace) and a 28×28 silhouette HUD inset.",
      "Includes CLI subcommands (`webcam`, `train`, `predict-image`) and 13 unit tests in `test_app.py`.",
    ],
  },
  {
    id: "car-lane-detection",
    featured: false,
    category: "Computer Vision",
    title: "Car Lane Detection",
    summary:
      "Academic computer vision project focused on identifying and overlaying road lane boundaries from driving video frames using classical image-processing pipelines.",
    repoUrl: null,
    repoLabel: "Academic Project (Repository Pending)",
    stats: [
      { label: "Domain", value: "Autonomous Vision" },
      { label: "Pipeline", value: "Edge & Line Detection" },
      { label: "Status", value: "Academic Project" },
    ],
    techStack: ["Python", "OpenCV", "NumPy"],
    architecture:
      "Frame-by-frame road image preprocessing pipeline applying grayscale conversion, Gaussian blur, Canny edge detection, region-of-interest masking, and Hough transform lane fitting.",
    highlights: [
      "Processes road video streams frame-by-frame to isolate left and right lane markings under varying road contrast.",
      "Applies Region of Interest (ROI) polygon masking to filter out sky and background noise.",
      "Uses Hough line transform and slope averaging to render smooth lane boundary overlays on driving footage.",
    ],
  },
];

const ProjectSchematic = ({ projectId }) => {
  if (projectId === "crimenex") {
    return (
      <div className="project-schematic schematic-crimenex" aria-hidden="true">
        <svg viewBox="0 0 320 150" className="schematic-svg">
          <defs>
            <linearGradient id="cxLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <line x1="70" y1="75" x2="160" y2="42" stroke="url(#cxLine)" strokeWidth="2" />
          <line x1="70" y1="75" x2="160" y2="112" stroke="url(#cxLine)" strokeWidth="2" />
          <line x1="160" y1="42" x2="250" y2="75" stroke="url(#cxLine)" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="160" y1="112" x2="250" y2="75" stroke="url(#cxLine)" strokeWidth="2" />
          <line x1="160" y1="42" x2="160" y2="112" stroke="rgba(0,229,255,0.45)" strokeWidth="1.5" />
          <circle cx="70" cy="75" r="14" fill="#0d132b" stroke="#00e5ff" strokeWidth="2.5" />
          <circle cx="160" cy="42" r="16" fill="#0d132b" stroke="#fb7185" strokeWidth="2.5" />
          <circle cx="160" cy="112" r="12" fill="#0d132b" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="250" cy="75" r="14" fill="#0d132b" stroke="#8b5cf6" strokeWidth="2.5" />
          <text x="70" y="79" textAnchor="middle" fill="#eef2ff" fontSize="9">CDR</text>
          <text x="160" y="45" textAnchor="middle" fill="#eef2ff" fontSize="9">HUB</text>
          <text x="160" y="115" textAnchor="middle" fill="#eef2ff" fontSize="8">TX</text>
          <text x="250" y="78" textAnchor="middle" fill="#eef2ff" fontSize="9">ML</text>
        </svg>
        <span className="schematic-caption">Network Topology &amp; AI Triage Architecture</span>
      </div>
    );
  }

  if (projectId === "sign-language-detection") {
    return (
      <div className="project-schematic schematic-sld" aria-hidden="true">
        <svg viewBox="0 0 320 150" className="schematic-svg">
          <rect x="44" y="22" width="110" height="106" rx="12" fill="rgba(0,229,255,0.06)" stroke="#00e5ff" strokeWidth="1.8" strokeDasharray="5 4" />
          <circle cx="98" cy="95" r="6" fill="#00e5ff" />
          <line x1="98" y1="95" x2="76" y2="62" stroke="#8b5cf6" strokeWidth="2" />
          <line x1="98" y1="95" x2="90" y2="42" stroke="#00e5ff" strokeWidth="2" />
          <line x1="98" y1="95" x2="106" y2="40" stroke="#00e5ff" strokeWidth="2" />
          <line x1="98" y1="95" x2="122" y2="48" stroke="#8b5cf6" strokeWidth="2" />
          <circle cx="76" cy="62" r="4" fill="#eef2ff" />
          <circle cx="90" cy="42" r="4" fill="#eef2ff" />
          <circle cx="106" cy="40" r="4" fill="#eef2ff" />
          <circle cx="122" cy="48" r="4" fill="#eef2ff" />
          <rect x="178" y="34" width="98" height="82" rx="10" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1.6" />
          <text x="227" y="66" textAnchor="middle" fill="#00e5ff" fontSize="18" fontWeight="bold">ASL</text>
          <text x="227" y="90" textAnchor="middle" fill="#eef2ff" fontSize="10">21 Landmarks</text>
        </svg>
        <span className="schematic-caption">Hand Landmarks &amp; LinearSVC HUD</span>
      </div>
    );
  }

  return (
    <div className="project-schematic schematic-lane" aria-hidden="true">
      <svg viewBox="0 0 320 150" className="schematic-svg">
        <polygon points="122,38 198,38 265,132 55,132" fill="rgba(0,229,255,0.1)" stroke="rgba(0,229,255,0.35)" strokeWidth="1.5" />
        <line x1="126" y1="38" x2="62" y2="132" stroke="#00e5ff" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="194" y1="38" x2="258" y2="132" stroke="#8b5cf6" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="160" y1="42" x2="160" y2="130" stroke="#eef2ff" strokeWidth="2" strokeDasharray="8 7" opacity="0.65" />
      </svg>
      <span className="schematic-caption">ROI Mask &amp; Hough Lane Overlay</span>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section className="projects-section" id="projects">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="section-header">
          <span className="section-tag">Academic &amp; AI Projects</span>
          <h2 className="section-title">Featured Engineering Projects</h2>
          <p className="projects-subtitle">
            Systems built across criminal network intelligence, real-time sign
            language computer vision, and road lane detection.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`project-card-wrap ${project.featured ? "is-featured" : ""}`}
            >
              <GlassPanel className="project-card">
                <ProjectSchematic projectId={project.id} />

                <div className="project-body">
                  <div className="project-top-row">
                    <span className="project-category">{project.category}</span>
                    {project.featured && (
                      <span className="project-featured-pill">Latest Project</span>
                    )}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="project-stats-row">
                    {project.stats.map((st) => (
                      <div key={st.label} className="project-stat">
                        <span className="stat-label">{st.label}</span>
                        <span className="stat-val">{st.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="project-tech-list">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span key={tech} className="project-tech-chip">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <span className="project-tech-chip">
                        +{project.techStack.length - 6} more
                      </span>
                    )}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="project-btn primary"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </button>
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn secondary"
                      >
                        GitHub Repo
                      </a>
                    ) : (
                      <span className="project-repo-pending">
                        Repo Link Pending
                      </span>
                    )}
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              className="project-modal-content"
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal-header">
                <div>
                  <span className="project-category">
                    {selectedProject.category}
                  </span>
                  <h3 className="project-modal-title">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="project-modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  &times;
                </button>
              </div>

              <div className="project-modal-body">
                <p className="project-modal-summary">
                  {selectedProject.summary}
                </p>

                <div className="project-modal-block">
                  <h4>Architecture &amp; Pipeline</h4>
                  <p>{selectedProject.architecture}</p>
                </div>

                <div className="project-modal-block">
                  <h4>Verified Implemented Features</h4>
                  <ul>
                    {selectedProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-modal-block">
                  <h4>Technologies &amp; Frameworks</h4>
                  <div className="project-tech-list">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="project-tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="project-modal-footer">
                <span className="project-modal-note">
                  Details verified directly from repository source code.
                </span>
                {selectedProject.repoUrl ? (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn primary"
                  >
                    Open on GitHub
                  </a>
                ) : (
                  <span className="project-repo-pending">
                    GitHub Repository Pending
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
