import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './CookieConsent.module.css';

const COOKIE_CONSENT_KEY = 'digitall_cookie_consent';

const CookieConsent = ({ onAccept, onReject, onOpenCookies }) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      setTimeout(() => setVisible(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    const consent = {
      version: '1.0',
      accepted: true,
      acceptedAt: new Date().toISOString(),
      essential: true,
      analytics: true,
      marketing: true,
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
    setVisible(false);
    onAccept?.();
  };

  const handleReject = () => {
    const consent = {
      version: '1.0',
      accepted: false,
      rejectedAt: new Date().toISOString(),
      essential: true,
      analytics: false,
      marketing: false,
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
    setVisible(false);
    onReject?.();
  };

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc">
      <div className={styles.content}>
        <div className={styles.icon}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <circle cx="8" cy="9" r="1.5" fill="currentColor"/>
            <circle cx="15" cy="8" r="1" fill="currentColor"/>
            <circle cx="14" cy="14" r="1.5" fill="currentColor"/>
            <circle cx="9" cy="15" r="1" fill="currentColor"/>
          </svg>
        </div>
        <div className={styles.text}>
          <h3 id="cookie-title">{t('cookieTitle')}</h3>
          <p id="cookie-desc">{t('cookieDesc')}</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.infoBtn} onClick={onOpenCookies}>
            {t('cookieMoreInfo')}
          </button>
          <button className={styles.rejectBtn} onClick={handleReject}>
            {t('cookieReject')}
          </button>
          <button className={styles.acceptBtn} onClick={handleAccept}>
            {t('cookieAccept')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
