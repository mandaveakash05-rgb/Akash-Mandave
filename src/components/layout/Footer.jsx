// src/components/layout/Footer.jsx
import "./Footer.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>Akash Mandave</strong>
          <span>B.Tech AI &amp; Data Science • Fabtech Technical Campus, Sangola</span>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-links">
          <a
            href="https://github.com/mandaveakash05-rgb"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/akash-mandave-"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:mandaveakash05@gmail.com">Email</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; {year} Akash Mandave. Built with React, Vite &amp; Three.js.</span>
      </div>
    </footer>
  );
};
