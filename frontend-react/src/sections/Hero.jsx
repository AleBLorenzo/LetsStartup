/**
 * Hero Section Component
 * Main landing section with animated elements
 * Module: Desarrollo de Interfaces - Hero UX with animations
 */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = ({ onOpenContact }) => {
  const { t } = useTranslation();

  /**
   * Handle smooth scroll to services section
   */
  const scrollToServices = () => {
    const element = document.getElementById('servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      {/* Background Elements */}
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-gradient-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-gradient-orb hero-orb-2" aria-hidden="true" />

      {/* Hero Content */}
      <div className="hero-content">
        {/* Eyebrow Badge */}
        <motion.div 
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 1L10 5.5L15 6L11.5 9.5L12.5 15L8 12.5L3.5 15L4.5 9.5L1 6L6 5.5L8 1Z" fill="currentColor"/>
          </svg>
          <span>{t('hero.eyebrow')}</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {t('hero.title')} <span className="highlight">{t('hero.titleHighlight')}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <button className="btn btn-primary" onClick={onOpenContact}>
            <span>{t('hero.cta')}</span>
            <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary" onClick={scrollToServices}>
            <span>{t('hero.ctaSecondary')}</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        aria-hidden="true"
      >
        <span>{t('hero.scroll')}</span>
        <div className="scroll-line" />
      </motion.div>

      {/* Partner Logos Marquee */}
      <div className="logos-section">
        <div className="logos-marquee">
          {['Erasmus+', '•', 'eTwinning', '•', "Let's Startup Together", '•', 'Canarias', '•', 'PYMEs', '•', 'Digitalización', '•', 'Innovación'].map((item, index) => (
            <span key={index} className="logo-item">{item}</span>
          ))}
          {['Erasmus+', '•', 'eTwinning', '•', "Let's Startup Together", '•', 'Canarias', '•', 'PYMEs', '•', 'Digitalización', '•', 'Innovación'].map((item, index) => (
            <span key={`dup-${index}`} className="logo-item">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
