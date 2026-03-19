import { useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

const Footer = ({ onOpenLegal }) => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="contacto">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="#inicio" className={styles.logo}>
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
            </a>
            <p>{t('footerText')}</p>
            <div className={styles.social}>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 4.01C21 4.5 20.02 4.699 19 5C17.879 3.735 16.217 3.665 14.62 4.263C13.023 4.861 12.004 6.323 12 8.01V9.01C8.755 9.083 5.865 7.605 4 5.01C4 5.01 -0.182 12.94 8 17.01C5.942 18.398 3.846 19.299 1 19.01C4.551 21.15 8.385 21.459 12 20.01C15.615 18.561 18.555 15.557 19.905 11.81C20.332 10.82 20.553 9.773 20.553 8.71C20.553 8.474 20.531 8.239 20.497 8.01C21.484 7.356 22.353 6.55 23 5.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="18" cy="6" r="1" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className={styles.column}>
            <h4>{t('footerNav')}</h4>
            <ul className={styles.linkList}>
              <li><a href="#inicio">{t('home')}</a></li>
              <li><a href="#servicios">{t('services')}</a></li>
              <li><a href="#presentacion">{t('presentation')}</a></li>
              <li><a href="#contacto">{t('contact')}</a></li>
            </ul>
          </div>
          
          <div className={styles.column}>
            <h4>{t('footerContact')}</h4>
            <ul className={styles.linkList}>
              <li><a href="mailto:info@digitallcanarias.com">info@digitallcanarias.com</a></li>
              <li><a href="tel:+34922000000">+34 922 000 000</a></li>
              <li><a href="#">{t('footerLocation')}</a></li>
            </ul>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} DigitAll Canarias - {t('footerRights')}
          </p>
          <div className={styles.legal}>
            <button onClick={() => onOpenLegal?.('legal')}>{t('legalNotice')}</button>
            <button onClick={() => onOpenLegal?.('privacy')}>{t('privacyPolicy')}</button>
            <button onClick={() => onOpenLegal?.('cookies')}>{t('cookiesPolicy')}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
