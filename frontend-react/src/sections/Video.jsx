/**
 * Video Section Component
 * Company presentation video section with embedded YouTube player
 * Demonstrates: React components, framer-motion animations, i18n
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, X } from 'lucide-react';
import './Video.css';

const Video = () => {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);

  // YouTube video ID extracted from the shorts URL
  const videoId = 'JyZC8Dc8VF8';

  const features = [
    { id: 'feature1', icon: CheckCircle2 },
    { id: 'feature2', icon: CheckCircle2 },
    { id: 'feature3', icon: CheckCircle2 }
  ];

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const handleCloseVideo = () => {
    setIsPlaying(false);
  };

  return (
    <section className="video-section" id="presentation">
      <div className="video-container">
        <div className="video-content">
          {/* Text Content */}
          <motion.div 
            className="video-text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="video-label">{t('video.label')}</span>
            <h2 className="video-title">{t('video.title')}</h2>
            <p className="video-description">{t('video.text')}</p>
            
            <ul className="video-features">
              {features.map((feature, index) => (
                <motion.li 
                  key={feature.id}
                  className="video-feature"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.4, 
                    delay: 0.3 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                >
                  <feature.icon className="feature-icon" size={20} />
                  <span>{t(`video.${feature.id}`)}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Video Player */}
          <motion.div 
            className="video-player-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="video-player">
              <AnimatePresence mode="wait">
                {!isPlaying ? (
                  <motion.div 
                    className="video-thumbnail"
                    key="thumbnail"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Placeholder gradient background */}
                    <div className="video-thumbnail-gradient" />
                    <img 
                      src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                      alt="DigitAll Presentation"
                      onError={(e) => {
                        // Fallback to hqdefault if maxresdefault not available
                        e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                      }}
                    />
                    
                    <motion.button 
                      className="video-play-btn"
                      onClick={handlePlayVideo}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={t('video.playText')}
                    >
                      <Play size={32} fill="white" />
                    </motion.button>

                    <span className="video-play-text">{t('video.playText')}</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    className="video-embed"
                    key="player"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                      title="DigitAll Presentation Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                    <button 
                      className="video-close-btn"
                      onClick={handleCloseVideo}
                      aria-label="Close video"
                    >
                      <X size={20} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Decorative elements */}
            <div className="video-decoration video-decoration-1" />
            <div className="video-decoration video-decoration-2" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Video;
