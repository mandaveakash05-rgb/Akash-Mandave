/* src/components/layout/Navbar.jsx */
import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import profileAvatar from "../../assets/profile-avatar.jpg";
import { handleResumeDownload } from "../../utils/resume";
import "./Navbar.css";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeNotice, setResumeNotice] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!resumeNotice) return;
    const timer = setTimeout(() => setResumeNotice(""), 5000);
    return () => clearTimeout(timer);
  }, [resumeNotice]);

  const onResumeClick = (e) => {
    handleResumeDownload(e, (msg) => setResumeNotice(msg));
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container flex-between">
        <div className="logo">
          <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="nav-avatar-ring">
              <img
                src={profileAvatar}
                alt="Akash Mandave"
                className="nav-avatar"
              />
            </span>
            <span className="brand-name">Akash&nbsp;Mandave</span>
          </a>
        </div>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href="/resume.pdf"
            className="resume-btn"
            download="Akash_Mandave_Resume.pdf"
            onClick={onResumeClick}
          >
            Download Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="nav-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <ul className="mobile-nav-links container">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {resumeNotice && (
        <div className="resume-toast" role="status">
          <span>{resumeNotice}</span>
          <button
            type="button"
            className="resume-toast-close"
            aria-label="Dismiss notice"
            onClick={() => setResumeNotice("")}
          >
            &times;
          </button>
        </div>
      )}
    </motion.nav>
  );
};
