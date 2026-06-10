import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '../../data/portfolioData';
import { slideUp, staggerContainerFast, viewportConfig } from '../../utils/animations';
import styles from './Skills.module.css';

const CATEGORIES = Object.keys(skills);

const CATEGORY_ICONS = {
  'Frontend Development': '🎨',
  'React Ecosystem': '⚛️',
  'Software Testing': '🔍',
  'Developer Tools': '🛠️',
  'UI Engineering': '🔷'
};

function SkillCard({ name, level, desc, icon }) {
  return (
    <motion.div
      className={styles.skillCard}
      variants={slideUp}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <div className={styles.cardGlow} />
      <div className={styles.cardContent}>
        <div className={styles.skillHeader}>
          <div className={styles.iconWrapper}>
            <span className={styles.skillIcon}>{icon}</span>
          </div>
          <span className={`${styles.levelBadge} ${styles[level.toLowerCase()]}`}>
            {level}
          </span>
        </div>
        <h3 className={styles.skillName}>{name}</h3>
        <p className={styles.skillDesc}>{desc}</p>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0]);

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Header */}
        <motion.div
          className={styles.header}
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.span variants={slideUp} className="section-badge">✦ Skills Ecosystem</motion.span>
          <motion.h2 variants={slideUp} className="section-title">
            Technical <span className="gradient-text">Competencies</span>
          </motion.h2>
          <motion.p variants={slideUp} className="section-subtitle" style={{ margin: '0 auto' }}>
            A detailed directory of technologies and engineering methodologies I specialize in, categorized by domain.
          </motion.p>
        </motion.div>

        {/* Categories Tab Swapper */}
        <motion.div
          className={styles.tabs}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.tab} ${activeTab === cat ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              <span className={styles.tabIcon}>{CATEGORY_ICONS[cat]}</span>
              <span className={styles.tabLabel}>{cat}</span>
              {activeTab === cat && (
                <motion.span className={styles.tabIndicator} layoutId="skillsTabIndicator" />
              )}
            </button>
          ))}
        </motion.div>

        {/* Skills Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className={styles.skillsGrid}
            variants={staggerContainerFast}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {skills[activeTab].map((skill) => (
              <SkillCard key={skill.name} {...skill} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
