// src/components/hero/Hero.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import CanvasScene from "./CanvasScene";
import heroPortrait from "../../assets/hero-portrait.jpg";
import { handleResumeDownload } from "../../utils/resume";
import "./Hero.css";

const Hero = () => {
  const [resumeMsg, setResumeMsg] = useState("");

  useEffect(() => {
    if (!resumeMsg) return;
    const timer = setTimeout(() => setResumeMsg(""), 5000);
    return () => clearTimeout(timer);
  }, [resumeMsg]);

  const onResumeClick = (e) => {
    handleResumeDownload(e, (msg) => setResumeMsg(msg));
  };

  return (
    <section className="hero-section" id="home">
      {/* 3D canvas backdrop – preserves interactive Three.js starfield & orb */}
      <div className="hero-canvas" aria-hidden="true">
        <Canvas
          frameloop="demand"
          dpr={[1, 2]}
          camera={{ position: [0, 0, 4], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <CanvasScene />
        </Canvas>
      </div>

      {/* Main Hero Portrait – LEFT side on desktop, top on mobile */}
      <motion.div
        className="hero-portrait-col"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="hero-portrait-float"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="hero-portrait-aura" aria-hidden="true" />
          <div className="hero-portrait-frame">
            <img
              src={heroPortrait}
              alt="Akash Mandave — AI & Data Science Student"
              className="hero-portrait-img"
            />
            <div className="hero-portrait-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>AI &amp; Data Science • Class of 2027</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Personal Introduction – RIGHT side on desktop, below portrait on mobile */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      >
        <span className="hero-eyebrow">AI &amp; Data Science Student</span>

        <h1 className="hero-title">
          Hi, I’m <span className="name">Akash&nbsp;Mandave</span>
        </h1>

        <h2 className="hero-subtitle">
          B.Tech Artificial Intelligence &amp; Data Science
        </h2>

        <p className="hero-intro">
          I’m pursuing my B.Tech in Artificial Intelligence &amp; Data Science at{" "}
          <strong>Fabtech Technical Campus, Sangola</strong> (Expected Graduation:{" "}
          <strong>2027</strong>). I build practical machine learning, computer
          vision, and graph analytics applications.
        </p>

        <div className="hero-meta-grid">
          <div className="hero-meta-card">
            <span className="meta-label">Education</span>
            <span className="meta-value">B.Tech AI &amp; Data Science</span>
          </div>
          <div className="hero-meta-card">
            <span className="meta-label">College</span>
            <span className="meta-value">Fabtech Technical Campus, Sangola</span>
          </div>
          <div className="hero-meta-card">
            <span className="meta-label">Expected Graduation</span>
            <span className="meta-value">2027</span>
          </div>
        </div>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View My Projects
          </a>
          <a
            href="/resume.pdf"
            className="btn secondary"
            download="Akash_Mandave_Resume.pdf"
            onClick={onResumeClick}
          >
            Download Resume
          </a>
        </div>

        {resumeMsg && (
          <p className="hero-resume-note" role="status">
            {resumeMsg}
          </p>
        )}

        <div className="hero-social">
          <a
            href="https://github.com/mandaveakash05-rgb"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/akash-mandave-"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="mailto:mandaveakash05@gmail.com"
            aria-label="Email Akash Mandave"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
