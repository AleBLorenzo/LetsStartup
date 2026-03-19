/**
 * Sustainability Section Component
 * NEW KEY FEATURE - Showcases DigitAll's commitment to sustainable digital practices
 * Features: Eco-Coding, Paperless Office, Green Hosting
 * Aligned with UN SDGs (9, 12, 13)
 * Demonstrates: React components, framer-motion animations, i18n, environmental awareness
 */
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { 
  Leaf, 
  Code2, 
  FileX, 
  Server,
  TreePine,
  Zap,
  Globe2
} from 'lucide-react';
import './Sustainability.css';

// Animated counter hook
const useCounter = (end, duration = 2000, startOnView = true) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!startOnView || !isInView) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, isInView, startOnView]);

  return { count, ref };
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

// SDG Data
const sdgData = [
  { id: 9, color: '#F36D25' },
  { id: 12, color: '#BF8B2E' },
  { id: 13, color: '#3F7E44' }
];

const Sustainability = () => {
  const { t } = useTranslation();
  
  // Animated counters for impact stats
  const co2Counter = useCounter(2450, 2500);
  const treesCounter = useCounter(180, 2500);
  const energyCounter = useCounter(8500, 2500);

  const sustainabilityCards = [
    {
      id: 'card1',
      icon: Code2,
      gradient: 'eco-gradient-1'
    },
    {
      id: 'card2',
      icon: FileX,
      gradient: 'eco-gradient-2'
    },
    {
      id: 'card3',
      icon: Server,
      gradient: 'eco-gradient-3'
    }
  ];

  return (
    <section className="sustainability-section" id="sustainability">
      {/* Animated Background */}
      <div className="sustainability-bg">
        <div className="eco-particles" />
        <div className="eco-gradient-orb eco-orb-1" />
        <div className="eco-gradient-orb eco-orb-2" />
      </div>

      <div className="sustainability-container">
        {/* Section Header */}
        <motion.header 
          className="sustainability-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="sustainability-label-wrapper">
            <Leaf className="sustainability-label-icon" size={16} />
            <span className="sustainability-label">{t('sustainability.label')}</span>
          </div>
          <h2 className="sustainability-title">{t('sustainability.title')}</h2>
          <p className="sustainability-subtitle">{t('sustainability.subtitle')}</p>
        </motion.header>

        {/* Sustainability Cards */}
        <motion.div 
          className="sustainability-cards"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {sustainabilityCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <motion.article 
                key={card.id}
                className={`sustainability-card ${card.gradient}`}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="sustainability-card-bg" />
                <div className="sustainability-card-content">
                  <div className="sustainability-icon-wrapper">
                    <IconComponent className="sustainability-icon" size={32} />
                  </div>
                  <h3 className="sustainability-card-title">
                    {t(`sustainability.${card.id}Title`)}
                  </h3>
                  <p className="sustainability-card-text">
                    {t(`sustainability.${card.id}Text`)}
                  </p>
                  <div className="sustainability-card-stat">
                    <span className="stat-value">{t(`sustainability.${card.id}Stat`)}</span>
                    <span className="stat-label">{t(`sustainability.${card.id}StatLabel`)}</span>
                  </div>
                </div>
                {/* Leaf decoration */}
                <div className="card-leaf-decoration">
                  <Leaf size={120} />
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Environmental Impact Section */}
        <motion.div 
          className="impact-section"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="impact-content">
            <div className="impact-text">
              <Globe2 className="impact-icon" size={40} />
              <h3 className="impact-title">{t('sustainability.impactTitle')}</h3>
              <p className="impact-description">{t('sustainability.impactText')}</p>
            </div>
            
            <div className="impact-stats">
              <div className="impact-stat" ref={co2Counter.ref}>
                <span className="impact-stat-value">{co2Counter.count.toLocaleString()}</span>
                <span className="impact-stat-label">{t('sustainability.co2Saved')}</span>
              </div>
              <div className="impact-stat" ref={treesCounter.ref}>
                <TreePine className="impact-stat-icon" size={24} />
                <span className="impact-stat-value">{treesCounter.count}</span>
                <span className="impact-stat-label">{t('sustainability.treesSaved')}</span>
              </div>
              <div className="impact-stat" ref={energyCounter.ref}>
                <Zap className="impact-stat-icon" size={24} />
                <span className="impact-stat-value">{energyCounter.count.toLocaleString()}</span>
                <span className="impact-stat-label">{t('sustainability.energySaved')}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SDG Alignment Section */}
        <motion.div 
          className="sdg-section"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <h4 className="sdg-title">{t('sustainability.sdgTitle')}</h4>
          <p className="sdg-text">{t('sustainability.sdgText')}</p>
          
          <div className="sdg-badges">
            {sdgData.map((sdg) => (
              <motion.div 
                key={sdg.id}
                className="sdg-badge"
                style={{ '--sdg-color': sdg.color }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="sdg-number">ODS {sdg.id}</span>
                <span className="sdg-name">{t(`sustainability.sdg${sdg.id}`)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sustainability;
