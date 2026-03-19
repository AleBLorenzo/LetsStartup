/**
 * Location Section Component
 * Office location with interactive map
 * Demonstrates: React components, framer-motion, Geolocation API usage
 */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Clock, ExternalLink } from 'lucide-react';
import './Location.css';

// DigitAll HQ coordinates (La Laguna, Tenerife)
const OFFICE_LOCATION = {
  lat: 28.4853,
  lng: -16.3167,
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Universidad+de+La+Laguna+Tenerife'
};

const Location = () => {
  const { t } = useTranslation();

  const handleOpenMaps = () => {
    window.open(OFFICE_LOCATION.googleMapsUrl, '_blank');
  };

  return (
    <section className="location-section" id="location">
      <div className="location-container">
        <div className="location-content">
          {/* Map Side */}
          <motion.div 
            className="location-map-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="location-map">
              {/* OpenStreetMap Embed */}
              <iframe
                title="DigitAll Office Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-16.35%2C28.47%2C-16.28%2C28.50&layer=mapnik&marker=28.4853%2C-16.3167"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              />
              <div className="map-overlay" />
            </div>
            
            {/* Map Pin Marker */}
            <motion.div 
              className="map-marker"
              animate={{ y: [0, -10, 0] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <MapPin size={32} />
              <div className="marker-pulse" />
            </motion.div>
          </motion.div>

          {/* Info Side */}
          <motion.div 
            className="location-info"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="location-label">{t('location.label')}</span>
            <h2 className="location-title">{t('location.title')}</h2>
            <p className="location-text">{t('location.text')}</p>

            <div className="location-details">
              {/* Address */}
              <div className="location-detail">
                <div className="detail-icon">
                  <MapPin size={20} />
                </div>
                <div className="detail-content">
                  <h4 className="detail-title">{t('location.address')}</h4>
                  <p className="detail-text">{t('location.addressText')}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="location-detail">
                <div className="detail-icon">
                  <Clock size={20} />
                </div>
                <div className="detail-content">
                  <h4 className="detail-title">{t('location.hours')}</h4>
                  <p className="detail-text">{t('location.hoursText')}</p>
                </div>
              </div>
            </div>

            <motion.button 
              className="location-btn"
              onClick={handleOpenMaps}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{t('location.btn')}</span>
              <ExternalLink size={18} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
