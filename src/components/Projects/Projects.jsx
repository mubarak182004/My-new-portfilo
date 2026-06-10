import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiChevronRight } from 'react-icons/fi';
import { projects } from '../../data/portfolioData';
import { slideUp, zoomIn, staggerContainer, viewportConfig } from '../../utils/animations';
import styles from './Projects.module.css';

const FILTERS = ['All', 'Frontend', 'Testing'];

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className={styles.modalOverlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={styles.modal}
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
          <FiX size={20} />
        </button>

        {/* Modal Banner */}
        <div className={`${styles.modalBanner} bg-gradient-to-br ${project.gradient}`} />

        <div className={styles.modalBody}>
          <span className={styles.modalCategory}>{project.category}</span>
          <h3 className={styles.modalTitle}>{project.title}</h3>
          <p className={styles.modalDesc}>{project.longDescription}</p>

          <div className={styles.modalGrid}>
            <div className={styles.modalSection}>
              <h4>Key Deliverables</h4>
              <ul className={styles.featureList}>
                {project.features.map((f) => (
                  <li key={f}>
                    <FiChevronRight size={14} className={styles.featureIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.modalSection}>
              <h4>Project Engineering</h4>
              <div className={styles.challengeBox}>
                <p className={styles.modalMuted}><strong>Challenge:</strong> {project.challenges}</p>
                <p className={styles.modalMuted}><strong>Solution:</strong> {project.solution}</p>
              </div>
            </div>
          </div>

          <div className={styles.modalFooter}>
            <div className={styles.modalSection} style={{ marginBottom: 0 }}>
              <h4>Tech Stack</h4>
              <div className={styles.chipRow}>
                {project.techStack.map((t) => (
                  <span key={t} className="tech-chip">{t}</span>
                ))}
              </div>
            </div>

            <div className={styles.modalActions}>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FiGithub size={16} /> Source Code
              </a>
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <FiExternalLink size={16} /> Live Demo
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onClick }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xc = rect.width / 2;
    const yc = rect.height / 2;

    // Calculate rotation: max 8 degrees
    const tiltX = ((yc - y) / yc) * 8;
    const tiltY = ((x - xc) / xc) * 8;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className={styles.card}
      variants={zoomIn}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isHovered 
          ? 'transform 0.05s linear, box-shadow 0.3s ease' 
          : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
    >
      {/* Banner */}
      <div className={`${styles.cardBanner} bg-gradient-to-br ${project.gradient}`}>
        <div className={styles.bannerOverlay} />
        <span className={styles.cardCategory}>{project.category}</span>
        
        {/* Glow effect matching gradients */}
        <div className={styles.glowOverlay} />
      </div>

      {/* Body */}
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>
        
        <div className={styles.chipRow}>
          {project.techStack.slice(0, 3).map((t) => (
            <span key={t} className="tech-chip">{t}</span>
          ))}
          {project.techStack.length > 3 && (
            <span className="tech-chip">+{project.techStack.length - 3}</span>
          )}
        </div>

        <div className={styles.cardActions}>
          <button className={styles.detailsBtn}>
            View Case Study <FiChevronRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className={`section ${styles.projectsSection}`}>
      <div className="container">
        {/* Header */}
        <motion.div
          className={styles.header}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.span variants={slideUp} className="section-badge">✦ Product Showcase</motion.span>
          <motion.h2 variants={slideUp} className="section-title">
            Case Studies & <span className="gradient-text">Applications</span>
          </motion.h2>
          <motion.p variants={slideUp} className="section-subtitle" style={{ margin: '0 auto' }}>
            A deep dive into some of the applications and testing systems I have engineered.
          </motion.p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className={styles.filters}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modals */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
