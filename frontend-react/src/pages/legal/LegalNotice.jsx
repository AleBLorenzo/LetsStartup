/**
 * Legal Notice Page (Aviso Legal)
 * RGPD Compliance - FOL Module
 * Contains legal information about the company
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, Scale } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './Legal.css';

const LegalNotice = () => {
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
                <Scale size={32} />
              </div>
              <h1 className="legal-title">{t('legal.title')}</h1>
              <p className="legal-subtitle">{t('legal.lastUpdate')}</p>
            </header>

            {/* Content */}
            <article className="legal-content">
              {/* Company Info */}
              <section className="legal-section">
                <h2>{t('legal.companyInfo')}</h2>
                <div className="legal-info-box">
                  <p><strong>{t('legal.companyName')}:</strong> DigitAll Canarias</p>
                  <p><strong>{t('legal.address')}:</strong> Avda. de la Universidad, S/N, 38205 La Laguna, Tenerife, Canarias, España</p>
                  <p><strong>{t('legal.email')}:</strong> info@digitallcanarias.com</p>
                  <p><strong>{t('legal.phone')}:</strong> +34 922 000 000</p>
                  <p><strong>{t('legal.project')}:</strong> Let's Startup Together (Erasmus+ / eTwinning)</p>
                </div>
              </section>

              {/* Purpose */}
              <section className="legal-section">
                <h2>{t('legal.purposeTitle')}</h2>
                <p>{t('legal.purposeText1')}</p>
                <p>{t('legal.purposeText2')}</p>
              </section>

              {/* Intellectual Property */}
              <section className="legal-section">
                <h2>{t('legal.intellectualTitle')}</h2>
                <p>{t('legal.intellectualText1')}</p>
                <p>{t('legal.intellectualText2')}</p>
                <ul>
                  <li>{t('legal.intellectualItem1')}</li>
                  <li>{t('legal.intellectualItem2')}</li>
                  <li>{t('legal.intellectualItem3')}</li>
                  <li>{t('legal.intellectualItem4')}</li>
                </ul>
              </section>

              {/* User Obligations */}
              <section className="legal-section">
                <h2>{t('legal.obligationsTitle')}</h2>
                <p>{t('legal.obligationsText')}</p>
                <ul>
                  <li>{t('legal.obligationsItem1')}</li>
                  <li>{t('legal.obligationsItem2')}</li>
                  <li>{t('legal.obligationsItem3')}</li>
                  <li>{t('legal.obligationsItem4')}</li>
                </ul>
              </section>

              {/* Liability */}
              <section className="legal-section">
                <h2>{t('legal.liabilityTitle')}</h2>
                <p>{t('legal.liabilityText1')}</p>
                <p>{t('legal.liabilityText2')}</p>
              </section>

              {/* Links */}
              <section className="legal-section">
                <h2>{t('legal.linksTitle')}</h2>
                <p>{t('legal.linksText')}</p>
              </section>

              {/* Applicable Law */}
              <section className="legal-section">
                <h2>{t('legal.lawTitle')}</h2>
                <p>{t('legal.lawText')}</p>
              </section>

              {/* Erasmus+ Disclaimer */}
              <section className="legal-section">
                <h2>{t('legal.erasmusTitle')}</h2>
                <div className="legal-info-box">
                  <p>{t('legal.erasmusText')}</p>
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

export default LegalNotice;
