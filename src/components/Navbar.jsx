import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Button } from 'primereact/button';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Skills', to: '/skills' },
    { label: 'Projects', to: '/projects' },
    { label: 'Contact Us', to: '/contact' },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navbarContainer}>
        {/* Left Side: Logo */}
        <Link to="/" className={styles.logo} onClick={closeMobileMenu}>
          <span className={styles.logoAccent}>P</span>ortfolio
        </Link>

        {/* Right Side: Desktop Menu */}
        <nav className={styles.desktopNav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeNavLink : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Side: Mobile Hamburger Icon using PrimeReact Button */}
        <div className={styles.mobileToggle}>
          <Button
            icon={mobileMenuOpen ? "pi pi-times" : "pi pi-bars"}
            className="p-button-rounded p-button-text p-button-plain"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
            style={{ color: 'var(--text-color, #f8fafc)', fontSize: '1.25rem' }}
          />
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      <div className={`${styles.mobileNavContainer} ${mobileMenuOpen ? styles.mobileNavOpen : ''}`}>
        <nav className={styles.mobileNav}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `${styles.mobileNavLink} ${isActive ? styles.mobileActiveNavLink : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
