/**
 * Contact Modal Component
 * Budget request form modal with validation
 * Demonstrates: React forms, API integration, async/await
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { requestsApi, servicesApi } from '../../services/api';
import './ContactModal.css';

const ContactModal = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [services, setServices] = useState([]);

  // Fetch services when modal opens
  useState(() => {
    if (isOpen && services.length === 0) {
      servicesApi.getAll()
        .then(res => setServices(res.data))
        .catch(() => {
          // Fallback services if API fails
          setServices([
            { id: 1, name: 'Transformación Digital' },
            { id: 2, name: 'Desarrollo Web & Apps' },
            { id: 3, name: 'Identidad Visual' },
            { id: 4, name: 'CRM & ERP' },
            { id: 5, name: 'Analítica y Datos' },
            { id: 6, name: 'Ciberseguridad' }
          ]);
        });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await requestsApi.create({
        clientName: formData.name,
        clientEmail: formData.email,
        company: formData.company,
        serviceId: parseInt(formData.service),
        message: formData.message,
        status: 'PENDING'
      });
      
      setStatus('success');
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setFormData({ name: '', email: '', company: '', service: '', message: '' });
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      y: 20
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 300
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: { duration: 0.2 }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div 
            className="modal-content"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className="modal-close"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            {/* Modal Header */}
            <header className="modal-header">
              <h2 className="modal-title">{t('contact.title')}</h2>
            </header>

            {/* Form */}
            <form className="contact-form" onSubmit={handleSubmit}>
              {/* Name */}
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
              </div>

              {/* Company */}
              <div className="form-group">
                <label htmlFor="company" className="form-label">
                  {t('contact.company')}
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="form-input"
                  value={formData.company}
                  onChange={handleChange}
                  disabled={status === 'loading'}
                />
              </div>

              {/* Service */}
              <div className="form-group">
                <label htmlFor="service" className="form-label">
                  {t('contact.service')}
                </label>
                <select
                  id="service"
                  name="service"
                  className="form-select"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                >
                  <option value="">{t('contact.selectOption')}</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  {t('contact.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className={`form-submit ${status}`}
                disabled={status === 'loading' || status === 'success'}
              >
                {status === 'idle' && (
                  <>
                    <Send size={18} />
                    <span>{t('contact.submit')}</span>
                  </>
                )}
                {status === 'loading' && (
                  <>
                    <Loader2 size={18} className="spinner" />
                    <span>Enviando...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <CheckCircle size={18} />
                    <span>{t('contact.success')}</span>
                  </>
                )}
                {status === 'error' && (
                  <>
                    <AlertCircle size={18} />
                    <span>{t('contact.error')}</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
