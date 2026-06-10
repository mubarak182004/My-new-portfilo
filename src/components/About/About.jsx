import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCheckCircle, FiCode, FiAward, FiBriefcase } from 'react-icons/fi';
import { stats, strengths } from '../../data/portfolioData';
import { slideUp, slideRight, slideLeft, staggerContainer, viewportConfig } from '../../utils/animations';
import styles from './About.module.css';

const ICON_MAP = { FiCheckCircle, FiCode, FiAward, FiBriefcase };

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 30));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className={styles.header}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.span variants={slideUp} className="section-badge">✦ About Me</motion.span>
          <motion.h2 variants={slideUp} className="section-title">
            Crafting Digital{' '}
            <span className="gradient-text">Experiences</span>
          </motion.h2>
          <motion.p variants={slideUp} className={`section-subtitle ${styles.headerSubtitle}`}>
            A passionate developer with a keen eye for detail and a commitment to building performant, accessible, and beautiful web applications.
          </motion.p>
        </motion.div>

        {/* Two-column layout */}
        <div className={styles.grid}>
          {/* Left: Story */}
          <motion.div
            className={styles.story}
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <h3 className={styles.storyTitle}>My Journey</h3>
            <p className={styles.storyText}>
              I'm <strong>Mubarak</strong>, a passionate Front-End Developer and React enthusiast with a background in Software Testing. My journey began with a deep curiosity for how beautiful interfaces come alive — and turned into a professional pursuit of building exactly that.
            </p>
            <p className={styles.storyText}>
              I specialize in React.js, creating component-driven architectures that are reusable, maintainable, and optimized for performance. My testing background means I write code with quality in mind from the very first line.
            </p>
            <p className={styles.storyText}>
              I'm driven by clean design, smooth animations, and the satisfaction of shipping products that users genuinely love using.
            </p>

            {/* Key points */}
            <div className={styles.keyPoints}>
              {['React.js & Modern JavaScript', 'Pixel-perfect UI Implementation', 'QA & Software Testing', 'Performance Optimization'].map((point) => (
                <div key={point} className={styles.keyPoint}>
                  <FiCheckCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Strengths */}
          <motion.div
            className={styles.strengthsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {strengths.map((s) => (
              <motion.div key={s.title} variants={slideUp} className={styles.strengthCard}>
                <span className={styles.strengthIcon}>{s.icon}</span>
                <h4 className={styles.strengthTitle}>{s.title}</h4>
                <p className={styles.strengthDesc}>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className={styles.statsRow}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {stats.map((stat) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <motion.div key={stat.label} variants={slideUp} className={styles.statCard}>
                <div className={styles.statIcon}>
                  {Icon && <Icon size={22} />}
                </div>
                <div className={styles.statValue}>
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className={styles.statLabel}>{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
