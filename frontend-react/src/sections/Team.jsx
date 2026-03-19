/**
 * Team Section Component
 * Join our team section with job positions and benefits
 * Demonstrates: React components, framer-motion, FOL module requirements
 */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Home, 
  Users, 
  GraduationCap,
  Code,
  LineChart,
  Palette,
  Mail
} from 'lucide-react';
import './Team.css';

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
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const Team = () => {
  const { t } = useTranslation();

  const positions = [
    { id: 'position1', icon: Code },
    { id: 'position2', icon: LineChart },
    { id: 'position3', icon: Palette }
  ];

  const benefits = [
    { id: 'benefit1', icon: Clock },
    { id: 'benefit2', icon: Home },
    { id: 'benefit3', icon: Users },
    { id: 'benefit4', icon: GraduationCap }
  ];

  return (
    <section className="team-section" id="team">
      <div className="team-bg-gradient" />
      
      <div className="team-container">
        {/* Header */}
        <motion.header 
          className="team-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="team-label">{t('team.label')}</span>
          <h2 className="team-title">{t('team.title')}</h2>
          <p className="team-subtitle">{t('team.text')}</p>
        </motion.header>

        {/* Job Positions */}
        <motion.div 
          className="positions-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {positions.map((position) => {
            const IconComponent = position.icon;
            return (
              <motion.article 
                key={position.id}
                className="position-card"
                variants={cardVariants}
                whileHover={{ y: -5 }}
              >
                <div className="position-icon-wrapper">
                  <IconComponent className="position-icon" size={24} />
                </div>
                <h3 className="position-title">
                  {t(`team.${position.id}`)}
                </h3>
                <p className="position-desc">
                  {t(`team.${position.id}Desc`)}
                </p>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Benefits Section */}
        <motion.div 
          className="benefits-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="benefits-title">{t('team.benefitsTitle')}</h3>
          
          <div className="benefits-grid">
            {benefits.map((benefit) => {
              const IconComponent = benefit.icon;
              return (
                <div key={benefit.id} className="benefit-item">
                  <div className="benefit-icon-wrapper">
                    <IconComponent className="benefit-icon" size={20} />
                  </div>
                  <div className="benefit-content">
                    <h4 className="benefit-title">
                      {t(`team.${benefit.id}Title`)}
                    </h4>
                    <p className="benefit-text">
                      {t(`team.${benefit.id}Text`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div 
          className="team-cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="team-cta-text">
            {t('team.ctaText')}
          </p>
          <a href="mailto:careers@digitall.eu" className="team-cta-email">
            <Mail size={18} />
            <span>careers@digitall.eu</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
