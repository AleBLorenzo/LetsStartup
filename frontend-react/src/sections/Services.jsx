/**
 * Services Section Component
 * Displays DigitAll's service catalog with animated cards
 * Demonstrates: React components, framer-motion animations, i18n
 */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Globe, 
  Palette, 
  Database, 
  BarChart3, 
  Shield,
  ArrowRight
} from 'lucide-react';
import './Services.css';

// Service icons mapping
const serviceIcons = {
  service1: Zap,
  service2: Globe,
  service3: Palette,
  service4: Database,
  service5: BarChart3,
  service6: Shield
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 40,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const Services = ({ onContactClick }) => {
  const { t } = useTranslation();

  const services = [
    { id: 'service1', icon: 'service1' },
    { id: 'service2', icon: 'service2' },
    { id: 'service3', icon: 'service3' },
    { id: 'service4', icon: 'service4' },
    { id: 'service5', icon: 'service5' },
    { id: 'service6', icon: 'service6' }
  ];

  return (
    <section className="services-section" id="services">
      {/* Background decorations */}
      <div className="services-bg-gradient" />
      <div className="services-grid-pattern" />
      
      <div className="services-container">
        {/* Section Header */}
        <motion.header 
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="services-label">{t('services.label')}</span>
          <h2 className="services-title">{t('services.title')}</h2>
          <p className="services-subtitle">{t('services.subtitle')}</p>
        </motion.header>

        {/* Services Grid */}
        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => {
            const IconComponent = serviceIcons[service.icon];
            return (
              <motion.article 
                key={service.id}
                className="service-card"
                variants={cardVariants}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="service-card-glow" />
                <div className="service-card-content">
                  <div className="service-icon-wrapper">
                    <IconComponent className="service-icon" size={28} />
                  </div>
                  <h3 className="service-card-title">
                    {t(`services.${service.id}Title`)}
                  </h3>
                  <p className="service-card-text">
                    {t(`services.${service.id}Text`)}
                  </p>
                  <button 
                    className="service-learn-more"
                    onClick={onContactClick}
                    aria-label={`${t('services.learnMore')} - ${t(`services.${service.id}Title`)}`}
                  >
                    <span>{t('services.learnMore')}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
                {/* Card number badge */}
                <span className="service-card-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
