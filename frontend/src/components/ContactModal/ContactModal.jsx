import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './ContactModal.module.css';

const ContactModal = ({ isOpen, onClose, onSuccess }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      onSuccess?.();
      setFormData({ name: '', email: '', company: '', service: '', message: '' });
      onClose();
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 id="modal-title">{t('modalTitle')}</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">{t('formName')}</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="María García"
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="email">{t('formEmail')}</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="maria@tuempresa.com"
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="company">{t('formCompany')}</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Tu Empresa S.L."
            />
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="service">{t('formService')}</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">{t('formSelectOption')}</option>
              <option value="transformacion">{t('service1Title')}</option>
              <option value="desarrollo">{t('service2Title')}</option>
              <option value="identidad">{t('service3Title')}</option>
              <option value="crm">{t('service4Title')}</option>
              <option value="analitica">{t('service5Title')}</option>
              <option value="ciberseguridad">{t('service6Title')}</option>
            </select>
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="message">{t('formMessage')}</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Describe brevemente tu situación actual y qué te gustaría conseguir..."
            ></textarea>
          </div>
          
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            <span>{loading ? 'Enviando...' : t('formSubmit')}</span>
            <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
