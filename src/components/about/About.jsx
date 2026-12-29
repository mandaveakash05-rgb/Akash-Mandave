// src/components/about/About.jsx
import { motion } from "framer-motion";
import { GlassPanel } from "../layout/GlassPanel";
import profileAvatar from "../../assets/profile-avatar.jpg";
import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="section-header">
          <span className="section-tag">About Me &amp; Education</span>
          <h2 className="section-title">Personal Profile &amp; Academic Journey</h2>
        </div>

        <GlassPanel className="about-card">
          <div className="about-layout">
            <div className="about-avatar-wrap">
              <div className="about-avatar-ring">
                <img
                  src={profileAvatar}
                  alt="Akash Mandave profile avatar"
                  className="about-avatar"
                />
              </div>
              <div className="about-identity">
                <h3>Akash Mandave</h3>
                <p>AI &amp; Data Science Student</p>
              </div>
            </div>

            <div className="about-details">
              <p className="about-bio">
                I am an undergraduate student pursuing a{" "}
                <strong>B.Tech in Artificial Intelligence and Data Science</strong>{" "}
                at <strong>Fabtech Technical Campus, Sangola</strong> (Class of{" "}
                <strong>2027</strong>). I enjoy turning complex datasets,
                computer vision feeds, and connected graph records into clear,
                practical software systems—combining Python, SQL, machine
                learning, and full-stack web technologies.
              </p>

              <div className="about-info-grid">
                <div className="about-info-item">
                  <span className="info-label">Name</span>
                  <span className="info-value">Akash Mandave</span>
                </div>
                <div className="about-info-item">
                  <span className="info-label">Email</span>
                  <a
                    href="mailto:mandaveakash05@gmail.com"
                    className="info-value info-link"
                  >
                    mandaveakash05@gmail.com
                  </a>
                </div>
                <div className="about-info-item">
                  <span className="info-label">Focus Areas</span>
                  <span className="info-value">
                    AI/ML, Computer Vision &amp; Graph Analytics
                  </span>
                </div>
              </div>

              <div className="education-block" id="education">
                <div className="education-header">
                  <span className="edu-badge">Education</span>
                  <span className="edu-year">Expected Graduation: 2027</span>
                </div>
                <h4 className="edu-degree">
                  Bachelor of Technology (B.Tech) — Artificial Intelligence and
                  Data Science
                </h4>
                <p className="edu-college">Fabtech Technical Campus, Sangola</p>
                <div className="edu-highlights">
                  <span>Artificial Intelligence</span>
                  <span>Data Science &amp; Analytics</span>
                  <span>Machine Learning</span>
                  <span>Database Systems</span>
                </div>
              </div>
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </section>
  );
};

export default About;
