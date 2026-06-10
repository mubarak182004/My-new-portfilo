import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiTwitter, FiArrowDown, FiCheckCircle, FiCode, FiAward, FiBriefcase } from 'react-icons/fi';
import { SiReact, SiTailwindcss, SiCypress, SiPlaywright, SiGit, SiVite, SiHtml5, SiCss3, SiJavascript } from 'react-icons/si';
import { personalInfo, stats } from '../../data/portfolioData';
import { slideUp, staggerContainer } from '../../utils/animations';
import profileImg from '../../assets/profile.png';
import ParticleBackground from './ParticleBackground';
import styles from './Hero.module.css';

const TYPING_ROLES = personalInfo.roles;
const ICON_MAP = { FiCheckCircle, FiCode, FiAward, FiBriefcase };

const MARQUEE_TECH = [
  { name: 'React.js', icon: SiReact },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Cypress', icon: SiCypress },
  { name: 'Playwright', icon: SiPlaywright },
  { name: 'Vite', icon: SiVite },
  { name: 'Git', icon: SiGit },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: SiCss3 },
  { name: 'JavaScript', icon: SiJavascript }
];

function HeroCountUp({ end, suffix = '', duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / (duration / 20));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_ROLES[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2500); // Hold before deleting
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % TYPING_ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socials = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FiTwitter, href: personalInfo.twitter, label: 'Twitter' },
  ];

  return (
    <section id="home" className={styles.hero}>
      {/* Dynamic Canvas Particles */}
      <ParticleBackground />

      {/* Decorative radial gradients */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      {/* Grid Pattern overlay */}
      <div className={styles.gridBg} />

      <div className={styles.container}>
        {/* Left Column: Heading, Role, Intro */}
        <motion.div
          className={styles.content}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Availability Badge */}
          <motion.div variants={slideUp} className={styles.badge}>
            <span className={styles.badgeDot} />
            {personalInfo.availability}
          </motion.div>

          {/* Full Name */}
          <motion.h1 variants={slideUp} className={styles.heading}>
            Hi, I'm <span className={styles.gradientName}>{personalInfo.name}</span>
          </motion.h1>

          {/* Typing Role */}
          <motion.div variants={slideUp} className={styles.roleWrapper}>
            <span className={styles.rolePrefix}>I'm a </span>
            <span className={styles.role}>{displayed}</span>
            <span className="cursor-blink" style={{ color: 'var(--accent)', fontWeight: 300 }}>|</span>
          </motion.div>

          {/* Core Introduction */}
          <motion.p variants={slideUp} className={styles.tagline}>
            {personalInfo.tagline}
          </motion.p>

          {/* Call to Action Group */}
          <motion.div variants={slideUp} className={styles.ctaGroup}>
            <motion.a
              href={personalInfo.resumeUrl}
              download
              className="btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiDownload size={16} />
              Download Resume
            </motion.a>
            <motion.button
              className="btn-secondary"
              onClick={() => scrollTo('contact')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Let's Connect
              <FiArrowRight size={16} />
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={slideUp} className={styles.socials}>
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={styles.socialBtn}
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Profile & floating highlights */}
        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <div className={styles.imageRing}>
            <div className={styles.imageGlow} />
            <img src={profileImg} alt="Mubarak Profile" className={styles.profileImg} />
          </div>

          {/* Floating dynamic status tags */}
          <motion.div
            className={`${styles.floatTag} ${styles.floatTagTop}`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            ⚛️ React Specialist
          </motion.div>
          <motion.div
            className={`${styles.floatTag} ${styles.floatTagBottom}`}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            🔍 QA Automation
          </motion.div>
        </motion.div>
      </div>

      {/* Hero Stats (Elevating stats to the Hero section) */}
      <div className={styles.statsContainer}>
        <div className={styles.statsGrid}>
          {stats.map((stat) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <div key={stat.label} className={styles.statCard}>
                <div className={styles.statHeader}>
                  <div className={styles.statIcon}>
                    {Icon && <Icon size={18} />}
                  </div>
                  <div className={styles.statValue}>
                    <HeroCountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                </div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Social Proof Tech Marquee */}
      <div className={styles.marqueeSection}>
        <div className={styles.marqueeTitle}>Expertise Ecosystem</div>
        <div className="marquee-container">
          <div className="marquee-content">
            {MARQUEE_TECH.map(({ name, icon: Icon }, idx) => (
              <div key={`marquee-1-${idx}`} className="marquee-item">
                <Icon size={18} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {MARQUEE_TECH.map(({ name, icon: Icon }, idx) => (
              <div key={`marquee-2-${idx}`} className="marquee-item">
                <Icon size={18} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next Section Indicator */}
      <motion.button
        className={styles.scrollDown}
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <FiArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
