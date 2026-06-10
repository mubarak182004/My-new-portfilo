import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiArrowUp, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import styles from './Footer.module.css';

const QUICK_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

const SOCIALS = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: personalInfo.twitter, label: 'Twitter' },
];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <button className={styles.logo} onClick={scrollToTop}>
              <span className={styles.logoAccent}>M</span>ubarak<span className={styles.logoDot}>.</span>
            </button>
            <p className={styles.tagline}>
              Front-End Developer crafting pixel-perfect digital experiences with React.js and a passion for clean code.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className={styles.socialBtn} whileHover={{ scale: 1.12, y: -3 }} whileTap={{ scale: 0.9 }}>
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button className={styles.footerLink} onClick={() => scrollTo(link.id)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.contactCol}>
            <h4 className={styles.colTitle}>Contact</h4>
            <p className={styles.contactItem}>{personalInfo.email}</p>
            <p className={styles.contactItem}>{personalInfo.phone}</p>
            <p className={styles.contactItem}>{personalInfo.location}</p>
            <div className={styles.availBadge}>
              <span className={styles.availDot} /> Available for hire
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Mubarak. Made with <FiHeart size={14} style={{ color: '#ef4444', display: 'inline' }} /> in Pakistan.
          </p>
          <motion.button className={styles.backToTop} onClick={scrollToTop} whileHover={{ scale: 1.1, y: -3 }} whileTap={{ scale: 0.9 }} aria-label="Back to top">
            <FiArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
