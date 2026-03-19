import { useTranslation } from 'react-i18next';
import styles from './LegalModal.module.css';

const LegalModal = ({ isOpen, type, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen || !type) return null;

  const titles = {
    legal: 'legalNoticeTitle',
    privacy: 'privacyPolicyTitle',
    cookies: 'cookiePolicyTitle',
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>{t(titles[type])}</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className={styles.content}>
          {type === 'legal' && (
            <>
              <section>
                <h4>{t('legalSection1Title')}</h4>
                <p>{t('legalSection1Content')}</p>
              </section>
              <section>
                <h4>{t('legalSection2Title')}</h4>
                <p dangerouslySetInnerHTML={{ __html: t('legalSection2Content').replace(/\n/g, '<br/>') }}></p>
              </section>
              <section>
                <h4>{t('legalSection3Title')}</h4>
                <p>{t('legalSection3Content')}</p>
                <p>{t('legalSection3Content2')}</p>
              </section>
              <section>
                <h4>{t('legalSection4Title')}</h4>
                <p>{t('legalSection4Content')}</p>
              </section>
            </>
          )}

          {type === 'privacy' && (
            <>
              <section>
                <h4>{t('privacySection1Title')}</h4>
                <p dangerouslySetInnerHTML={{ __html: t('privacySection1Content').replace(/\n/g, '<br/>') }}></p>
              </section>
              <section>
                <h4>{t('privacySection2Title')}</h4>
                <p>{t('privacySection2Content')}</p>
                <ul>
                  <li>{t('privacyPurpose1')}</li>
                  <li>{t('privacyPurpose2')}</li>
                  <li>{t('privacyPurpose3')}</li>
                  <li>{t('privacyPurpose4')}</li>
                </ul>
              </section>
              <section>
                <h4>{t('privacySection5Title')}</h4>
                <p>{t('privacySection5Content')}</p>
                <ul>
                  <li>{t('privacyRight1')}</li>
                  <li>{t('privacyRight2')}</li>
                  <li>{t('privacyRight3')}</li>
                  <li>{t('privacyRight4')}</li>
                  <li>{t('privacyRight5')}</li>
                </ul>
              </section>
            </>
          )}

          {type === 'cookies' && (
            <>
              <section>
                <h4>{t('cookiePolicySection1Title')}</h4>
                <p>{t('cookiePolicySection1Content')}</p>
              </section>
              <section>
                <h4>{t('cookiePolicySection2Title')}</h4>
                <p>{t('cookiePolicySection2Content')}</p>
                <table className={styles.cookieTable}>
                  <thead>
                    <tr>
                      <th>{t('cookieTableType')}</th>
                      <th>{t('cookieTableName')}</th>
                      <th>{t('cookieTablePurpose')}</th>
                      <th>{t('cookieTableDuration')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span className={styles.badgeEssential}>{t('cookieEssential')}</span></td>
                      <td>cookie_consent</td>
                      <td>{t('cookieEssentialPurpose')}</td>
                      <td>{t('cookieEssentialDuration')}</td>
                    </tr>
                    <tr>
                      <td><span className={styles.badgeEssential}>{t('cookieEssential')}</span></td>
                      <td>language_preference</td>
                      <td>{t('cookieEssentialPurpose2')}</td>
                      <td>{t('cookieEssentialDuration2')}</td>
                    </tr>
                    <tr>
                      <td><span className={styles.badgeAnalytics}>{t('cookieAnalytics')}</span></td>
                      <td>_ga, _gid</td>
                      <td>{t('cookieAnalyticsPurpose')}</td>
                      <td>{t('cookieAnalyticsDuration')}</td>
                    </tr>
                    <tr>
                      <td><span className={styles.badgeMarketing}>{t('cookieMarketing')}</span></td>
                      <td>_fbp</td>
                      <td>{t('cookieMarketingPurpose')}</td>
                      <td>{t('cookieMarketingDuration')}</td>
                    </tr>
                  </tbody>
                </table>
              </section>
              <section>
                <h4>{t('cookiePolicySection3Title')}</h4>
                <p>{t('cookiePolicySection3Content')}</p>
              </section>
              <section>
                <h4>{t('cookiePolicySection4Title')}</h4>
                <p>{t('cookiePolicySection4Content')}</p>
              </section>
              <section>
                <h4>{t('cookiePolicySection5Title')}</h4>
                <p>{t('cookiePolicySection5Content')}</p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
