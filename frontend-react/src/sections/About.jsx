/**
 * About Section Component
 * Company information and value propositions
 * Module: Empresa e Iniciativa Emprendedora - Business presentation
 */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Layers, Clock, Users, Award } from 'lucide-react';
import './About.css';

const About = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Value cards data
  const valueCards = [
    {
      icon: Layers,
      title: t('about.card1Title'),
      text: t('about.card1Text'),
    },
    {
      icon: Clock,
      title: t('about.card2Title'),
      text: t('about.card2Text'),
    },
    {
      icon: Users,
      title: t('about.card3Title'),
      text: t('about.card3Text'),
    },
    {
      icon: Award,
      title: t('about.card4Title'),
      text: t('about.card4Text'),
    },
  ];

  // Stats data
  const stats = [
    { number: '50', suffix: '+', label: t('about.stat1') },
    { number: '98', suffix: '%', label: t('about.stat2') },
    { number: '3', suffix: '+', label: t('about.stat3') },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="nosotros" className="about" ref={ref}>
      <div className="container">
        <div className="about-grid">
          {/* Content Side */}
          <motion.div 
            className="about-content"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.span className="section-label" variants={itemVariants}>
              {t('about.label')}
            </motion.span>
            
            <motion.h2 className="about-title" variants={itemVariants}>
              {t('about.title')}
            </motion.h2>
            
            <motion.p className="about-text" variants={itemVariants}>
              {t('about.text')}
            </motion.p>

            {/* Stats */}
            <motion.div className="about-stats" variants={itemVariants}>
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">
                    {stat.number}<span>{stat.suffix}</span>
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Cards Side */}
          <motion.div 
            className="about-visual"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {valueCards.map((card, index) => (
              <motion.div 
                key={index}
                className="about-card"
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
                  boxShadow: '0 0 40px rgba(34, 211, 238, 0.3)',
                }}
              >
                <div className="about-card-icon">
                  <card.icon size={24} />
                </div>
                <h4>{card.title}</h4>
                <p>{card.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
