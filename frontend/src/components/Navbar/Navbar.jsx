import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { i18n, t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const languages = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'pl', label: 'PL' },
    { code: 'el', label: 'EL' },
  ];

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    closeMenu();
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>💡</span>
          <span>Let's Startup</span>
        </Link>

        <div className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
          <a href="#inicio" onClick={closeMenu}>{t('home')}</a>
          <a href="#nosotros" onClick={closeMenu}>{t('aboutNav')}</a>
          <a href="#servicios" onClick={closeMenu}>{t('services')}</a>
          <a href="#sostenibilidad" onClick={closeMenu}>{t('sustainabilityNav')}</a>
          <a href="#presentacion" onClick={closeMenu}>{t('presentation')}</a>
          <a href="#contacto" onClick={closeMenu}>{t('contact')}</a>
          
          {user ? (
            <>
              <Link to="/admin/dashboard" className={styles.dashboardBtn} onClick={closeMenu}>
                📊 {t('dashboard')}
              </Link>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                {t('logout')}
              </button>
            </>
          ) : (
            <Link to="/admin/login" className={styles.adminBtn} onClick={closeMenu}>
              {t('login')}
            </Link>
          )}
        </div>

        <div className={styles.langSwitcher}>
          {languages.map((lng) => (
            <button
              key={lng.code}
              onClick={() => changeLanguage(lng.code)}
              className={`${styles.langBtn} ${i18n.language === lng.code ? styles.active : ''}`}
            >
              {lng.label}
            </button>
          ))}
        </div>

        <button className={styles.hamburger} onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
