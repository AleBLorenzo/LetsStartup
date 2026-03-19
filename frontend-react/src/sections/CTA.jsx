/**
 * CTA Section Component
 * Call-to-action section with contact buttons
 */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import './CTA.css';

const CTA = ({ onContactClick }) => {
  const { t } = useTranslation();

  const handleGoogleForm = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSeIEYqNeIYuI3Fhz6XU1vUDb7YTpSwBn5nEelRWl_uV-sPZ7g/viewform', '_blank');
  };

  return (
    <section id="contacto" className="cta-section">
      <div className="cta-bg">
        <div className="cta-gradient-1" />
        <div className="cta-gradient-2" />
        <div className="cta-grid-pattern" />
      </div>

      <div className="cta-container">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="cta-title">{t('cta.title')}</h2>
          <p className="cta-text">{t('cta.text')}</p>
          
          <div className="cta-buttons">
            <motion.button 
              className="cta-btn cta-btn-primary"
              onClick={onContactClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('cta.btn')}</span>
              <ArrowRight size={20} />
            </motion.button>
            
            <motion.button 
              className="cta-btn cta-btn-secondary"
              onClick={handleGoogleForm}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('cta.btnSecondary')}</span>
              <ExternalLink size={18} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
