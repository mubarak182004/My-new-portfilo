import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiCheck } from 'react-icons/fi';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { personalInfo } from '../../data/portfolioData';
import { slideUp, slideLeft, slideRight, staggerContainer, viewportConfig } from '../../utils/animations';
import styles from './Contact.module.css';

const CONTACT_INFO = [
  { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: FiMapPin, label: 'Location', value: personalInfo.location, href: '#' },
];

const SOCIALS = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 20) errs.message = 'Message must be at least 20 characters';
    return errs;
  };

  const handleChange = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }));
    setErrors((p) => ({ ...p, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSuccess(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Header */}
        <motion.div className={styles.header} variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportConfig}>
          <motion.span variants={slideUp} className="section-badge">✦ Get In Touch</motion.span>
          <motion.h2 variants={slideUp} className="section-title">
            Let's <span className="gradient-text">Work Together</span>
          </motion.h2>
          <motion.p variants={slideUp} className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a project in mind or want to collaborate? I'd love to hear from you. Drop a message and I'll get back to you soon!
          </motion.p>
        </motion.div>

        <div className={styles.grid}>
          {/* Left: Info */}
          <motion.div className={styles.infoCol} variants={slideRight} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <h3 className={styles.infoTitle}>Contact Information</h3>
            <p className={styles.infoSubtitle}>Reach out through any of the channels below or fill in the form.</p>

            <div className={styles.infoCards}>
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className={styles.infoCard}>
                  <div className={styles.infoIcon}><Icon size={20} /></div>
                  <div>
                    <div className={styles.infoLabel}>{label}</div>
                    <div className={styles.infoValue}>{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className={styles.socialRow}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className={styles.socialBtn} whileHover={{ scale: 1.12, y: -3 }} whileTap={{ scale: 0.9 }}>
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.form className={styles.form} onSubmit={handleSubmit} variants={slideLeft} initial="hidden" whileInView="visible" viewport={viewportConfig} noValidate>
            {success && (
              <motion.div className={styles.successBanner} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <FiCheck size={18} /> Message sent! I'll be in touch shortly.
              </motion.div>
            )}

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <InputText value={form.name} onChange={handleChange('name')} placeholder="John Doe" className={errors.name ? styles.inputError : ''} />
                {errors.name && <span className={styles.error}>{errors.name}</span>}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email Address</label>
                <InputText type="email" value={form.email} onChange={handleChange('email')} placeholder="john@example.com" className={errors.email ? styles.inputError : ''} />
                {errors.email && <span className={styles.error}>{errors.email}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Subject</label>
              <InputText value={form.subject} onChange={handleChange('subject')} placeholder="Project Collaboration" className={errors.subject ? styles.inputError : ''} />
              {errors.subject && <span className={styles.error}>{errors.subject}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Message</label>
              <InputTextarea value={form.message} onChange={handleChange('message')} placeholder="Tell me about your project, timeline, budget..." rows={5} autoResize className={errors.message ? styles.inputError : ''} />
              {errors.message && <span className={styles.error}>{errors.message}</span>}
            </div>

            <motion.button type="submit" className={`btn-primary ${styles.submitBtn}`} disabled={loading} whileHover={{ scale: loading ? 1 : 1.03 }} whileTap={{ scale: 0.97 }}>
              {loading ? (
                <><span className={styles.spinner} /> Sending...</>
              ) : (
                <><FiSend size={16} /> Send Message</>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
