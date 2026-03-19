/**
 * Navbar Component for DigitAll
 * Responsive navigation with language selector and mobile menu
 * Module: Desarrollo de Interfaces - Navigation UX
 */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  // Navigation links configuration - IDs must match section IDs
  const navLinks = [
    { href: '/#hero', label: t('nav.home') },
    { href: '/#nosotros', label: t('nav.about') },
    { href: '/#presentation', label: t('nav.presentation') },
    { href: '/#services', label: t('nav.services') },
    { href: '/#sustainability', label: t('nav.sustainability') },
    { href: '/#team', label: t('nav.team') },
    { href: '/#contacto', label: t('nav.contact') },
  ];

  // Language options
  const languages = [
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  // Handle scroll event for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  /**
   * Change application language
   * @param {string} langCode - Language code (es, en)
   */
  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
    setIsLangMenuOpen(false);
  };

  /**
   * Get current language flag
   */
  const getCurrentFlag = () => {
    const current = languages.find(lang => lang.code === i18n.language);
    return current ? current.flag : '🇪🇸';
  };

  /**
   * Handle smooth scroll for anchor links
   */
  const handleNavClick = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.replace('/#', '');
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" stroke="url(#logo-gradient)" strokeWidth="2"/>
            <path d="M12 20L20 12L28 20L20 28Z" fill="url(#logo-gradient)"/>
            <defs>
              <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee"/>
                <stop offset="100%" stopColor="#a855f7"/>
              </linearGradient>
            </defs>
          </svg>
          <span>DigitAll</span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          {isAuthenticated() && (
            <li>
              <Link to="/admin" className="nav-admin-link">
                {t('nav.admin')}
              </Link>
            </li>
          )}
        </ul>

        {/* Right Section: Language & Mobile Menu */}
        <div className="nav-right">
          {/* Language Selector */}
          <div className={`language-selector ${isLangMenuOpen ? 'active' : ''}`}>
            <button 
              className="lang-dropdown-btn"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              aria-expanded={isLangMenuOpen}
            >
              <span className="flag">{getCurrentFlag()}</span>
              <span className="arrow">▼</span>
            </button>
            
            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div 
                  className="language-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`lang-option ${i18n.language === lang.code ? 'active' : ''}`}
                    >
                      <span className="flag">{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Auth Button (Desktop) */}
          {isAuthenticated() ? (
            <button onClick={logout} className="btn-logout">
              {t('auth.logout')}
            </button>
          ) : (
            <Link to="/login" className="btn-login">
              {t('auth.login')}
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav>
              <ul className="mobile-menu-nav">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a 
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="mobile-nav-link"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
                {isAuthenticated() && (
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.1 }}
                  >
                    <Link to="/admin" className="mobile-nav-link">
                      {t('nav.admin')}
                    </Link>
                  </motion.li>
                )}
              </ul>

              <div className="mobile-menu-footer">
                <div className="mobile-lang-options">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`lang-option ${i18n.language === lang.code ? 'active' : ''}`}
                    >
                      <span className="flag">{lang.flag}</span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
