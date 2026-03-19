/**
 * Footer Component for DigitAll
 * Contains navigation, contact info, and legal links
 * Module: FOL - Legal compliance (RGPD)
 */
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Linkedin, Twitter, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  // Navigation links - IDs must match section IDs
  const navLinks = [
    { href: '/#hero', label: t('nav.home') },
    { href: '/#nosotros', label: t('nav.about') },
    { href: '/#services', label: t('nav.services') },
    { href: '/#contacto', label: t('nav.contact') },
  ];

  // Social media links
  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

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
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" stroke="url(#footer-logo-gradient)" strokeWidth="2"/>
                <path d="M12 20L20 12L28 20L20 28Z" fill="url(#footer-logo-gradient)"/>
                <defs>
                  <linearGradient id="footer-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee"/>
                    <stop offset="100%" stopColor="#a855f7"/>
                  </linearGradient>
                </defs>
              </svg>
              <span>DigitAll</span>
            </Link>
            <p>{t('footer.text')}</p>
            
            {/* Social Links */}
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-column">
            <h4>{t('footer.nav')}</h4>
            <ul className="footer-links">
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
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-column">
            <h4>{t('footer.contact')}</h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:info@digitallcanarias.com">
                  info@digitallcanarias.com
                </a>
              </li>
              <li>
                <a href="tel:+34922000000">
                  +34 922 000 000
                </a>
              </li>
              <li>
                <span>{t('footer.location')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} DigitAll Canarias - {t('footer.rights')}
          </p>
          <div className="footer-legal">
            <Link to="/legal">{t('footer.legal')}</Link>
            <Link to="/privacy">{t('footer.privacy')}</Link>
            <Link to="/cookies">{t('footer.cookies')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
