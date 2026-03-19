/**
 * Cookie Policy Page (Política de Cookies)
 * RGPD Compliance - FOL Module
 * Contains cookie usage information
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, Cookie } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import './Legal.css';

const Cookies = () => {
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
                <Cookie size={32} />
              </div>
              <h1 className="legal-title">{t('cookies.title')}</h1>
              <p className="legal-subtitle">{t('legal.lastUpdate')}</p>
            </header>

            {/* Content */}
            <article className="legal-content">
              {/* What are cookies */}
              <section className="legal-section">
                <h2>{t('cookies.whatTitle')}</h2>
                <p>{t('cookies.whatText1')}</p>
                <p>{t('cookies.whatText2')}</p>
              </section>

              {/* Types of cookies */}
              <section className="legal-section">
                <h2>{t('cookies.typesTitle')}</h2>
                
                <h3>{t('cookies.technicalTitle')}</h3>
                <p>{t('cookies.technicalText')}</p>

                <h3>{t('cookies.analyticsTitle')}</h3>
                <p>{t('cookies.analyticsText')}</p>

                <h3>{t('cookies.preferencesTitle')}</h3>
                <p>{t('cookies.preferencesText')}</p>
              </section>

              {/* Cookies we use */}
              <section className="legal-section">
                <h2>{t('cookies.usedTitle')}</h2>
                <p>{t('cookies.usedText')}</p>
                
                <table className="legal-table">
                  <thead>
                    <tr>
                      <th>{t('cookies.tableName')}</th>
                      <th>{t('cookies.tableProvider')}</th>
                      <th>{t('cookies.tablePurpose')}</th>
                      <th>{t('cookies.tableDuration')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>language</td>
                      <td>DigitAll</td>
                      <td>{t('cookies.langCookiePurpose')}</td>
                      <td>1 {t('cookies.year')}</td>
                    </tr>
                    <tr>
                      <td>token</td>
                      <td>DigitAll</td>
                      <td>{t('cookies.tokenCookiePurpose')}</td>
                      <td>{t('cookies.session')}</td>
                    </tr>
                    <tr>
                      <td>cookieConsent</td>
                      <td>DigitAll</td>
                      <td>{t('cookies.consentCookiePurpose')}</td>
                      <td>1 {t('cookies.year')}</td>
                    </tr>
                  </tbody>
                </table>
              </section>

              {/* How to manage cookies */}
              <section className="legal-section">
                <h2>{t('cookies.manageTitle')}</h2>
                <p>{t('cookies.manageText')}</p>
                <ul>
                  <li><strong>Chrome:</strong> {t('cookies.chromeInstructions')}</li>
                  <li><strong>Firefox:</strong> {t('cookies.firefoxInstructions')}</li>
                  <li><strong>Safari:</strong> {t('cookies.safariInstructions')}</li>
                  <li><strong>Edge:</strong> {t('cookies.edgeInstructions')}</li>
                </ul>
              </section>

              {/* Third party cookies */}
              <section className="legal-section">
                <h2>{t('cookies.thirdPartyTitle')}</h2>
                <p>{t('cookies.thirdPartyText')}</p>
              </section>

              {/* Consent */}
              <section className="legal-section">
                <h2>{t('cookies.consentTitle')}</h2>
                <p>{t('cookies.consentText')}</p>
              </section>

              {/* Updates */}
              <section className="legal-section">
                <h2>{t('cookies.updatesTitle')}</h2>
                <p>{t('cookies.updatesText')}</p>
              </section>

              {/* Contact */}
              <section className="legal-section">
                <h2>{t('cookies.contactTitle')}</h2>
                <p>{t('cookies.contactText')}</p>
                <div className="legal-info-box">
                  <p><strong>{t('legal.email')}:</strong> info@digitallcanarias.com</p>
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

export default Cookies;
