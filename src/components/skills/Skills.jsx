// src/components/skills/Skills.jsx
import { motion } from "framer-motion";
import { GlassPanel } from "../layout/GlassPanel";
import "./Skills.css";

const CORE_SKILL_GROUPS = [
  {
    category: "Programming & Data",
    accent: "cyan",
    items: [
      {
        name: "Python",
        detail: "Machine Learning, Data Pipelines, Computer Vision & APIs",
      },
      {
        name: "SQL",
        detail: "Relational Queries, Joins, Aggregations & Data Analysis",
      },
    ],
  },
  {
    category: "Web Technologies",
    accent: "violet",
    items: [
      {
        name: "HTML",
        detail: "Semantic Markup & Accessible Web Structure",
      },
      {
        name: "CSS",
        detail: "Responsive Layouts, Flexbox/Grid & Modern Animations",
      },
      {
        name: "Node.js",
        detail: "Server-Side JavaScript Runtime & REST Services",
      },
    ],
  },
  {
    category: "Databases",
    accent: "cyan",
    items: [
      {
        name: "MySQL",
        detail: "Structured Relational Schemas & Query Optimization",
      },
      {
        name: "MongoDB",
        detail: "Document-Oriented NoSQL Data Modeling",
      },
    ],
  },
];

const PROJECT_TOOLS = [
  "Scikit-learn",
  "OpenCV",
  "MediaPipe",
  "NetworkX",
  "Pandas & NumPy",
  "FastAPI",
  "Streamlit",
  "SQLAlchemy / SQLite",
  "Plotly & PyVis",
  "React & Vite",
  "Git & GitHub",
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="section-header">
          <span className="section-tag">Technical Stack</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="skills-subtitle">
            Core languages, web technologies, and databases paired with the AI
            and full-stack tools used across my academic projects.
          </p>
        </div>

        <div className="skills-grid">
          {CORE_SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="skill-card-wrap"
            >
              <GlassPanel className={`skill-group-card accent-${group.accent}`}>
                <div className="skill-group-header">
                  <span className="skill-group-dot" aria-hidden="true" />
                  <h3>{group.category}</h3>
                </div>

                <div className="skill-items">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-item-top">
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <p className="skill-detail">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>

        <GlassPanel className="project-tools-panel">
          <div className="tools-header">
            <span className="tools-label">Libraries &amp; Frameworks Used in Projects</span>
          </div>
          <div className="tools-list">
            {PROJECT_TOOLS.map((tool) => (
              <span key={tool} className="tool-chip">
                {tool}
              </span>
            ))}
          </div>
        </GlassPanel>
      </motion.div>
    </section>
  );
};

export default Skills;
