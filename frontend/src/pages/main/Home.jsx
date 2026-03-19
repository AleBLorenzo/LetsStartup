import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import ContactModal from '../../components/ContactModal/ContactModal';
import CookieConsent from '../../components/CookieConsent/CookieConsent';
import LegalModal from '../../components/LegalModal/LegalModal';
import Toast from '../../components/Toast/Toast';
import styles from './Home.module.css';

const Home = () => {
  const { t, i18n } = useTranslation();
  const [showContactModal, setShowContactModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState({ type: null, open: false });
  const [toast, setToast] = useState(null);
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(`.${styles.fadeIn}`).forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const services = [
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 2L2 8L14 14L26 8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 15L14 21L26 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 22L14 28L26 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      number: '01',
      titleKey: 'service1Title',
      textKey: 'service1Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="6" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M2 10H26" stroke="currentColor" strokeWidth="2"/>
          <circle cx="6" cy="8" r="1" fill="currentColor"/>
          <circle cx="10" cy="8" r="1" fill="currentColor"/>
          <path d="M8 15L12 19L20 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      number: '02',
      titleKey: 'service2Title',
      textKey: 'service2Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 24V20C24 17.79 22.21 16 20 16H8C5.79 16 4 17.79 4 20V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M14 16V12C14 10.9 13.1 10 12 10C10.9 10 10 10.9 10 12V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="14" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      number: '03',
      titleKey: 'service3Title',
      textKey: 'service3Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 22H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M7 22V12L11 8L14 11L18 6L21 12V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      number: '04',
      titleKey: 'service4Title',
      textKey: 'service4Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M4 12H24" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 12V24" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      number: '05',
      titleKey: 'service5Title',
      textKey: 'service5Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 2L4 7V13C4 18.5 8.5 24.1 14 26C19.5 24.1 24 18.5 24 13V7L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10 13L13 16L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      number: '06',
      titleKey: 'service6Title',
      textKey: 'service6Text',
    },
  ];

  const aboutPillars = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4M12 8h.01"/>
        </svg>
      ),
      titleKey: 'aboutMissionTitle',
      textKey: 'aboutMissionText',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      ),
      titleKey: 'aboutVisionTitle',
      textKey: 'aboutVisionText',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ),
      titleKey: 'aboutValuesTitle',
      textKey: 'aboutValuesText',
    },
  ];

  const sustainCards = [
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2L3 7v10l10 5 10-5V7L13 2z"/>
          <path d="M13 12l-5 2.5M13 12l5 2.5M13 12v10"/>
        </svg>
      ),
      titleKey: 'sostenibilita1Title',
      textKey: 'sostenibilita1Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
          <path d="M12 6v6l4 2"/>
          <path d="M7 3l2 3M21 3l-2 3"/>
        </svg>
      ),
      titleKey: 'sostenibilita2Title',
      textKey: 'sostenibilita2Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 22h20M6.5 22l-2-10h19l-2 10M9 12V6M19 12V6M12 12V6"/>
          <path d="M8 22v-4a4 4 0 018 0v4"/>
        </svg>
      ),
      titleKey: 'sostenibilita3Title',
      textKey: 'sostenibilita3Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 4v8m0 0l4-4m-4 4l-4-4"/>
          <rect x="4" y="14" width="20" height="10" rx="2"/>
          <path d="M4 18h20"/>
        </svg>
      ),
      titleKey: 'sostenibilita4Title',
      textKey: 'sostenibilita4Text',
    },
    {
      icon: (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="14" cy="10" r="4"/>
          <path d="M14 14v4M10 22v-2a4 4 0 018 0v2M6 10a6 6 0 0112 0"/>
        </svg>
      ),
      titleKey: 'sostenibilita5Title',
      textKey: 'sostenibilita5Text',
    },
  ];

  const teamCards = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      ),
      titleKey: 'teamPosition1',
      descKey: 'teamPosition1Desc',
      tags: ['Remote', 'Jr', 'Part-time'],
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12,2 2,7 12,12 22,7 12,2"/>
          <polyline points="2,17 12,22 22,17"/>
          <polyline points="2,12 12,17 22,12"/>
        </svg>
      ),
      titleKey: 'teamPosition2',
      descKey: 'teamPosition2Desc',
      tags: ['Hybrid', 'Senior', 'Full-time'],
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      ),
      titleKey: 'teamPosition3',
      descKey: 'teamPosition3Desc',
      tags: ['Remote', 'Mid', 'Freelance'],
    },
  ];

  const benefits = [
    { icon: '⏰', titleKey: 'benefit1Title', textKey: 'benefit1Text' },
    { icon: '🏠', titleKey: 'benefit2Title', textKey: 'benefit2Text' },
    { icon: '🌍', titleKey: 'benefit3Title', textKey: 'benefit3Text' },
    { icon: '📚', titleKey: 'benefit4Title', textKey: 'benefit4Text' },
  ];

  const locationDetails = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      titleKey: 'locationAddress',
      textKey: 'locationAddressText',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12,6 12,12 16,14"/>
        </svg>
      ),
      titleKey: 'locationHours',
      textKey: 'locationHoursText',
    },
  ];

  return (
    <>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section id="inicio" className={styles.hero}>
          <div className={styles.heroBg} aria-hidden="true"></div>
          <div className={`${styles.heroOrb} ${styles.heroOrb1}`} aria-hidden="true"></div>
          <div className={`${styles.heroOrb} ${styles.heroOrb2}`} aria-hidden="true"></div>
          
          <div className={styles.heroContent}>
            <div className={styles.heroEyebrow}>
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 1L10 5.5L15 6L11.5 9.5L12.5 15L8 12.5L3.5 15L4.5 9.5L1 6L6 5.5L8 1Z" fill="currentColor"/>
              </svg>
              <span>Let's Startup Together</span>
            </div>
            
            <h1 className={styles.heroTitle}>
              {t('heroTitle').split(',').map((part, i) => 
                i === 0 ? part : <span key={i} className={styles.highlight}>, {part}</span>
              )}
            </h1>
            
            <p className={styles.heroSubtitle}>{t('heroSubtitle')}</p>
            
            <div className={styles.heroButtons}>
              <button className={styles.btnPrimary} onClick={() => setShowContactModal(true)}>
                <span>{t('heroBtn')}</span>
                <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <a href="#servicios" className={styles.btnSecondary}>
                <span>{t('heroBtnSecondary')}</span>
              </a>
            </div>
          </div>
          
          <div className={styles.heroScroll} aria-hidden="true">
            <span>{t('scrollIndicator')}</span>
            <div className={styles.scrollLine}></div>
          </div>
        </section>

        {/* About Section */}
        <section id="nosotros" className={styles.about}>
          <div className={styles.container}>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutContent}>
                <span className={styles.aboutLabel}>{t('aboutLabel')}</span>
                <h2 className={`${styles.aboutTitle} ${styles.fadeIn}`}>{t('aboutTitle')}</h2>
                <p className={`${styles.aboutText} ${styles.fadeIn}`}>{t('aboutText')}</p>
                
                <div className={styles.aboutPillars}>
                  {aboutPillars.map((pillar, i) => (
                    <div key={i} className={`${styles.pillarItem} ${styles.fadeIn} ${styles[`stagger${i + 1}`]}`}>
                      <div className={styles.pillarIcon}>{pillar.icon}</div>
                      <div>
                        <h4>{t(pillar.titleKey)}</h4>
                        <p>{t(pillar.textKey)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className={styles.aboutStats}>
                <div className={styles.statsCard}>
                  <div className={styles.statsOrb} aria-hidden="true"></div>
                  <div className={styles.statsGrid}>
                    <div className={`${styles.statItem} ${styles.fadeIn}`}>
                      <span className={styles.statNumber}>50<span>+</span></span>
                      <span className={styles.statLabel}>{t('stat1')}</span>
                    </div>
                    <div className={`${styles.statItem} ${styles.fadeIn} ${styles.stagger1}`}>
                      <span className={styles.statNumber}>98<span>%</span></span>
                      <span className={styles.statLabel}>{t('stat2')}</span>
                    </div>
                    <div className={`${styles.statItem} ${styles.fadeIn} ${styles.stagger2}`}>
                      <span className={styles.statNumber}>8<span>+</span></span>
                      <span className={styles.statLabel}>{t('stat3')}</span>
                    </div>
                    <div className={`${styles.statItem} ${styles.fadeIn} ${styles.stagger3}`}>
                      <span className={styles.statNumber}>12</span>
                      <span className={styles.statLabel}>{t('stat4')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partner Logos Marquee */}
        <section className={styles.logosSection} aria-label="Our partners">
          <div className={styles.logosMarquee}>
            <span className={styles.logoItem}>Erasmus+</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>eTwinning</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Let's Startup Together</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Canarias</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>PYMEs</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Digitalización</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Innovación</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Erasmus+</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>eTwinning</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Let's Startup Together</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Canarias</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>PYMEs</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Digitalización</span>
            <span className={styles.logoItem}>•</span>
            <span className={styles.logoItem}>Innovación</span>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className={styles.services}>
          <div className={styles.container}>
            <div className={styles.servicesHeader}>
              <span className={styles.servicesLabel}>{t('servicesLabel')}</span>
              <h2 className={`${styles.servicesTitle} ${styles.fadeIn}`}>{t('servicesTitle')}</h2>
              <p className={`${styles.fadeIn}`}>{t('servicesSubtitle')}</p>
            </div>
            
            <div className={styles.servicesGrid}>
              {services.map((service, i) => (
                <article key={i} className={`${styles.serviceCard} ${styles.fadeIn} ${styles[`stagger${(i % 5) + 1}`]}`}>
                  <div className={styles.serviceCardIcon}>{service.icon}</div>
                  <span className={styles.serviceCardNumber}>{service.number}</span>
                  <h3>{t(service.titleKey)}</h3>
                  <p>{t(service.textKey)}</p>
                  <a href="#" className={styles.serviceCardLink}>
                    <span>Saber más</span>
                    <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sustainability Section */}
        <section id="sostenibilidad" className={styles.sostenibilita}>
          <div className={styles.sostenibilitaBg} aria-hidden="true"></div>
          <div className={`${styles.sostenibilitaOrb} ${styles.sostenibilitaOrb1}`} aria-hidden="true"></div>
          <div className={`${styles.sostenibilitaOrb} ${styles.sostenibilitaOrb2}`} aria-hidden="true"></div>
          
          <div className={styles.container}>
            <div className={styles.sostenibilitaHeader}>
              <span className={styles.sostenibilitaLabel}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M8 1c-3.5 2-6 5-6 9 0 3 2.5 5 6 5s6-2 6-5c0-4-2.5-7-6-9z"/>
                  <path d="M8 6v5M6 9h4"/>
                </svg>
                {t('sostenibilitaLabel')}
              </span>
              <h2 className={`${styles.sostenibilitaTitle} ${styles.fadeIn}`}>{t('sostenibilitaTitle')}</h2>
              <p className={`${styles.sostenibilitaText} ${styles.fadeIn}`}>{t('sostenibilitaText')}</p>
            </div>
            
            <div className={styles.sostenibilitaGrid}>
              {sustainCards.map((card, i) => (
                <article 
                  key={i} 
                  className={`${styles.sostenibilitaCard} ${styles.fadeIn} ${styles[`stagger${(i % 5) + 1}`]}`}
                >
                  <div className={styles.sostenibilitaCardIcon}>{card.icon}</div>
                  <h3>{t(card.titleKey)}</h3>
                  <p>{t(card.textKey)}</p>
                  <div className={styles.cardGlow} aria-hidden="true"></div>
                </article>
              ))}
            </div>
            
            <div className={`${styles.sostenibilitaCta} ${styles.fadeIn}`}>
              <div className={styles.sostenibilitaBadge}>
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Compromiso Verde Certificado</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="cta" className={styles.cta}>
          <div className={styles.container}>
            <div className={styles.ctaContainer}>
              <div className={styles.ctaBg} aria-hidden="true"></div>
              <div className={styles.ctaContent}>
                <h2 className={styles.ctaTitle}>{t('ctaTitle')}</h2>
                <p className={styles.ctaText}>{t('ctaText')}</p>
                <div className={styles.ctaButtons}>
                  <button className={styles.btnPrimary} onClick={() => setShowContactModal(true)}>
                    <span>{t('ctaBtn')}</span>
                    <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <a href="https://forms.gle/wRYAVqVNptJxTFdr5" className={styles.btnSecondary} target="_blank" rel="noopener noreferrer">
                    <span>{t('ctaBtnSecondary')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Presentation Section */}
        <section id="presentacion" className={styles.video}>
          <div className={styles.container}>
            <div className={styles.videoGrid}>
              <div className={styles.videoContent}>
                <span className={styles.sectionLabel}>{t('videoLabel')}</span>
                <h2>{t('videoTitle')}</h2>
                <p>{t('videoText')}</p>
                <div className={styles.videoFeatures}>
                  <div className={styles.videoFeature}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    <span>{t('videoFeature1')}</span>
                  </div>
                  <div className={styles.videoFeature}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    <span>{t('videoFeature2')}</span>
                  </div>
                  <div className={styles.videoFeature}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                    <span>{t('videoFeature3')}</span>
                  </div>
                </div>
              </div>
              <div className={styles.videoWrapper}>
                <div className={styles.videoContainer}>
                  <iframe
                    src="https://www.youtube.com/embed/JyZC8Dc8VF8"
                    title="DigitAll Presentación"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className={styles.videoIframe}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="ubicacion" className={styles.location}>
          <div className={styles.container}>
            <div className={styles.locationGrid}>
              <div className={styles.locationInfo}>
                <span className={styles.sectionLabel}>{t('locationLabel')}</span>
                <h2>{t('locationTitle')}</h2>
                <p>{t('locationText')}</p>
                <div className={styles.locationDetails}>
                  {locationDetails.map((detail, i) => (
                    <div key={i} className={styles.locationItem}>
                      <div className={styles.locationIcon}>{detail.icon}</div>
                      <div>
                        <strong>{t(detail.titleKey)}</strong>
                        <p dangerouslySetInnerHTML={{ __html: t(detail.textKey).replace(/\n/g, '<br/>') }}></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.locationMap}>
                <div className={styles.mapContainer}>
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.487474527!2d-16.3169848!3d28.4812187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc41cbe0000000001%3A0x1!2zMjjCsDI4JzUwLjkiTiAxNsKwMTknMDAuNiJX!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="DigitAll Office Location"
                  ></iframe>
                </div>
                <div className={styles.mapOverlay}>
                  <span>{t('locationMapText')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section id="equipo" className={styles.team}>
          <div className={styles.container}>
            <div className={styles.teamHeader}>
              <span className={styles.sectionLabel}>{t('teamLabel')}</span>
              <h2 className={styles.fadeIn}>{t('teamTitle')}</h2>
              <p className={styles.fadeIn}>{t('teamText')}</p>
            </div>
            <div className={styles.teamGrid}>
              {teamCards.map((card, i) => (
                <div key={i} className={`${styles.teamCard} ${styles.fadeIn} ${styles[`stagger${i + 1}`]}`}>
                  <div className={styles.teamCardIcon}>{card.icon}</div>
                  <h3>{t(card.titleKey)}</h3>
                  <p>{t(card.descKey)}</p>
                  <div className={styles.teamTags}>
                    {card.tags.map((tag, j) => (
                      <span key={j}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.teamBenefits}>
              <h3 className={styles.fadeIn}>{t('teamBenefitsTitle')}</h3>
              <div className={styles.benefitsGrid}>
                {benefits.map((benefit, i) => (
                  <div key={i} className={`${styles.benefitItem} ${styles.fadeIn} ${styles[`stagger${i + 1}`]}`}>
                    <span className={styles.benefitIcon}>{benefit.icon}</span>
                    <div>
                      <strong>{t(benefit.titleKey)}</strong>
                      <p>{t(benefit.textKey)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.teamCta}>
              <p dangerouslySetInnerHTML={{ 
                __html: t('teamCtaText').replace('rrhh@digitallcanarias.com', '<a href="mailto:rrhh@digitallcanarias.com">rrhh@digitallcanarias.com</a>')
              }}></p>
            </div>
          </div>
        </section>
      </main>

      <Footer 
        onOpenLegal={(type) => setShowLegalModal({ type, open: true })}
      />

      <ContactModal 
        isOpen={showContactModal} 
        onClose={() => setShowContactModal(false)}
        onSuccess={() => showToast('¡Gracias por tu mensaje! Te contactaremos pronto.', 'success')}
      />

      <CookieConsent 
        onAccept={() => showToast('Cookies aceptadas', 'success')}
        onReject={() => showToast('Solo cookies esenciales activas', 'info')}
        onOpenCookies={() => setShowLegalModal({ type: 'cookies', open: true })}
      />

      <LegalModal 
        isOpen={showLegalModal.open}
        type={showLegalModal.type}
        onClose={() => setShowLegalModal({ type: null, open: false })}
      />

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </>
  );
};

export default Home;
