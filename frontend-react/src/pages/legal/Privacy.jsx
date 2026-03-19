/**
 * Privacy Policy Page (Política de Privacidad)
 * RGPD Compliance - FOL Module
 * Contains data protection information
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './Legal.css';

const Privacy = () => {
  const { t } = useTranslation();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <main className="legal-page">
        <div className="legal-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <header className="legal-header">
              <Link to="/" className="legal-back">
                <ArrowLeft size={16} />
                {t('legal.backHome')}
              </Link>
              <div className="legal-icon">
                <Shield size={32} />
              </div>
              <h1 className="legal-title">{t('privacy.title')}</h1>
              <p className="legal-subtitle">{t('legal.lastUpdate')}</p>
            </header>

            {/* Content */}
            <article className="legal-content">
              {/* Introduction */}
              <section className="legal-section">
                <h2>{t('privacy.introTitle')}</h2>
                <p>{t('privacy.introText1')}</p>
                <p>{t('privacy.introText2')}</p>
              </section>

              {/* Data Controller */}
              <section className="legal-section">
                <h2>{t('privacy.controllerTitle')}</h2>
                <div className="legal-info-box">
                  <p><strong>{t('legal.companyName')}:</strong> DigitAll Canarias</p>
                  <p><strong>{t('legal.address')}:</strong> Avda. de la Universidad, S/N, 38205 La Laguna, Tenerife, Canarias, España</p>
                  <p><strong>{t('legal.email')}:</strong> info@digitallcanarias.com</p>
                  <p><strong>{t('privacy.dpo')}:</strong> dpo@digitallcanarias.com</p>
                </div>
              </section>

              {/* Data Collection */}
              <section className="legal-section">
                <h2>{t('privacy.collectionTitle')}</h2>
                <p>{t('privacy.collectionText')}</p>
                <ul>
                  <li>{t('privacy.collectionItem1')}</li>
                  <li>{t('privacy.collectionItem2')}</li>
                  <li>{t('privacy.collectionItem3')}</li>
                  <li>{t('privacy.collectionItem4')}</li>
                </ul>
              </section>

              {/* Purpose */}
              <section className="legal-section">
                <h2>{t('privacy.purposeTitle')}</h2>
                <p>{t('privacy.purposeText')}</p>
                <ul>
                  <li>{t('privacy.purposeItem1')}</li>
                  <li>{t('privacy.purposeItem2')}</li>
                  <li>{t('privacy.purposeItem3')}</li>
                  <li>{t('privacy.purposeItem4')}</li>
                </ul>
              </section>

              {/* Legal Basis */}
              <section className="legal-section">
                <h2>{t('privacy.legalBasisTitle')}</h2>
                <p>{t('privacy.legalBasisText')}</p>
                <ul>
                  <li>{t('privacy.legalBasisItem1')}</li>
                  <li>{t('privacy.legalBasisItem2')}</li>
                  <li>{t('privacy.legalBasisItem3')}</li>
                </ul>
              </section>

              {/* Data Retention */}
              <section className="legal-section">
                <h2>{t('privacy.retentionTitle')}</h2>
                <p>{t('privacy.retentionText')}</p>
              </section>

              {/* User Rights */}
              <section className="legal-section">
                <h2>{t('privacy.rightsTitle')}</h2>
                <p>{t('privacy.rightsText')}</p>
                <ul>
                  <li><strong>{t('privacy.rightAccess')}:</strong> {t('privacy.rightAccessText')}</li>
                  <li><strong>{t('privacy.rightRectification')}:</strong> {t('privacy.rightRectificationText')}</li>
                  <li><strong>{t('privacy.rightErasure')}:</strong> {t('privacy.rightErasureText')}</li>
                  <li><strong>{t('privacy.rightRestriction')}:</strong> {t('privacy.rightRestrictionText')}</li>
                  <li><strong>{t('privacy.rightPortability')}:</strong> {t('privacy.rightPortabilityText')}</li>
                  <li><strong>{t('privacy.rightObjection')}:</strong> {t('privacy.rightObjectionText')}</li>
                </ul>
                <p>{t('privacy.rightsContact')}</p>
              </section>

              {/* Data Security */}
              <section className="legal-section">
                <h2>{t('privacy.securityTitle')}</h2>
                <p>{t('privacy.securityText')}</p>
              </section>

              {/* International Transfers */}
              <section className="legal-section">
                <h2>{t('privacy.transfersTitle')}</h2>
                <p>{t('privacy.transfersText')}</p>
              </section>

              {/* AEPD */}
              <section className="legal-section">
                <h2>{t('privacy.aepdTitle')}</h2>
                <p>{t('privacy.aepdText')}</p>
                <div className="legal-info-box">
                  <h4>{t('privacy.aepdName')}</h4>
                  <p><a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a></p>
                </div>
              </section>
            </article>

            {/* Footer */}
            <footer className="legal-footer">
              <p>{t('legal.footerText')}</p>
            </footer>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Privacy;
