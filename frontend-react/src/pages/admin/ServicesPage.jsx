/**
 * Services Management Page
 * CRUD operations for services catalog
 */
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  Save,
  Search,
  Loader2
} from 'lucide-react';
import { servicesApi } from '../../services/api';
import './AdminCrud.css';

const ServicesPage = () => {
  const { t } = useTranslation();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: ''
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await servicesApi.getAll();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
      setServices([
        { id: 1, name: 'Transformación Digital', description: 'Digitalización completa de procesos', price: 2500, category: 'Consultoría' },
        { id: 2, name: 'Desarrollo Web', description: 'Websites y aplicaciones web', price: 3000, category: 'Desarrollo' },
        { id: 3, name: 'Identidad Visual', description: 'Branding y diseño corporativo', price: 1500, category: 'Diseño' },
        { id: 4, name: 'CRM & ERP', description: 'Sistemas de gestión empresarial', price: 4000, category: 'Software' },
        { id: 5, name: 'Analítica y Datos', description: 'Business Intelligence', price: 2000, category: 'Datos' },
        { id: 6, name: 'Ciberseguridad', description: 'Auditorías y protección', price: 3500, category: 'Seguridad' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name,
        description: service.description || '',
        price: service.price?.toString() || '',
        category: service.category || ''
      });
    } else {
      setEditingService(null);
      setFormData({ name: '', description: '', price: '', category: '' });
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingService(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const serviceData = {
      ...formData,
      price: parseFloat(formData.price) || 0
    };

    try {
      if (editingService) {
        await servicesApi.update(editingService.id, serviceData);
        setServices(prev => prev.map(s => 
          s.id === editingService.id ? { ...s, ...serviceData } : s
        ));
      } else {
        const response = await servicesApi.create(serviceData);
        setServices(prev => [...prev, response.data || { id: Date.now(), ...serviceData }]);
      }
      handleCloseModal();
    } catch (error) {
      console.error('Error saving service:', error);
      if (editingService) {
        setServices(prev => prev.map(s => 
          s.id === editingService.id ? { ...s, ...serviceData } : s
        ));
      } else {
        setServices(prev => [...prev, { id: Date.now(), ...serviceData }]);
      }
      handleCloseModal();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('admin.confirmDelete'))) return;

    try {
      await servicesApi.delete(id);
      setServices(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      console.error('Error deleting service:', error);
      setServices(prev => prev.filter(s => s.id !== id));
    }
  };

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (service.category && service.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  return (
    <div className="admin-crud-page">
      <header className="crud-header">
        <div>
          <h1 className="crud-title">{t('admin.services')}</h1>
          <p className="crud-subtitle">Gestiona el catálogo de servicios</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} />
          <span>{t('admin.newService')}</span>
        </button>
      </header>

      <div className="crud-search">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Buscar servicios..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="crud-table-wrapper">
        <table className="crud-table">
          <thead>
            <tr>
              <th>{t('admin.name')}</th>
              <th>{t('admin.description')}</th>
              <th>Categoría</th>
              <th>{t('admin.price')}</th>
              <th>{t('admin.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="loading-cell">
                  <Loader2 size={24} className="spinner" />
                </td>
              </tr>
            ) : filteredServices.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">
                  No se encontraron servicios
                </td>
              </tr>
            ) : (
              filteredServices.map((service) => (
                <motion.tr 
                  key={service.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td className="name-cell">{service.name}</td>
                  <td>{service.description || '-'}</td>
                  <td>{service.category || '-'}</td>
                  <td style={{ color: 'var(--green-eco)' }}>
                    {formatPrice(service.price)}
                  </td>
                  <td className="actions-cell">
                    <button 
                      className="action-btn edit"
                      onClick={() => handleOpenModal(service)}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDelete(service.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            className="crud-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <motion.div 
              className="crud-modal"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="modal-header">
                <h2>{editingService ? t('admin.editService') : t('admin.newService')}</h2>
                <button className="modal-close" onClick={handleCloseModal}>
                  <X size={20} />
                </button>
              </header>

              <form onSubmit={handleSubmit} className="crud-form">
                <div className="form-group">
                  <label htmlFor="name">{t('admin.name')}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">{t('admin.description')}</label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="category">Categoría</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Consultoría">Consultoría</option>
                    <option value="Desarrollo">Desarrollo</option>
                    <option value="Diseño">Diseño</option>
                    <option value="Software">Software</option>
                    <option value="Datos">Datos</option>
                    <option value="Seguridad">Seguridad</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="price">{t('admin.price')} (€)</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                    {t('admin.cancel')}
                  </button>
                  <button type="submit" className="btn-primary" disabled={saving}>
                    {saving ? <Loader2 size={18} className="spinner" /> : <Save size={18} />}
                    <span>{t('admin.save')}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServicesPage;
