/**
 * Clients Management Page
 * CRUD operations for clients
 * Demonstrates: React CRUD, API integration, table with actions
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
import { clientsApi } from '../../services/api';
import './AdminCrud.css';

const ClientsPage = () => {
  const { t } = useTranslation();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [saving, setSaving] = useState(false);

  // Fetch clients
  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await clientsApi.getAll();
      setClients(response.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
      // Mock data for demo
      setClients([
        { id: 1, name: 'María García', email: 'maria@empresa.com', phone: '+34 612 345 678', company: 'TechStart SL' },
        { id: 2, name: 'Carlos López', email: 'carlos@negocio.es', phone: '+34 623 456 789', company: 'Innovate Corp' },
        { id: 3, name: 'Ana Martínez', email: 'ana@pyme.com', phone: '+34 634 567 890', company: 'Digital Solutions' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (client = null) => {
    if (client) {
      setEditingClient(client);
      setFormData({
        name: client.name,
        email: client.email,
        phone: client.phone || '',
        company: client.company || ''
      });
    } else {
      setEditingClient(null);
      setFormData({ name: '', email: '', phone: '', company: '' });
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingClient(null);
    setFormData({ name: '', email: '', phone: '', company: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingClient) {
        await clientsApi.update(editingClient.id, formData);
        setClients(prev => prev.map(c => 
          c.id === editingClient.id ? { ...c, ...formData } : c
        ));
      } else {
        const response = await clientsApi.create(formData);
        setClients(prev => [...prev, response.data || { id: Date.now(), ...formData }]);
      }
      handleCloseModal();
    } catch (error) {
      console.error('Error saving client:', error);
      // For demo, still update UI
      if (editingClient) {
        setClients(prev => prev.map(c => 
          c.id === editingClient.id ? { ...c, ...formData } : c
        ));
      } else {
        setClients(prev => [...prev, { id: Date.now(), ...formData }]);
      }
      handleCloseModal();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('admin.confirmDelete'))) return;

    try {
      await clientsApi.delete(id);
      setClients(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      console.error('Error deleting client:', error);
      // For demo, still update UI
      setClients(prev => prev.filter(c => c.id !== id));
    }
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (client.company && client.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="admin-crud-page">
      <header className="crud-header">
        <div>
          <h1 className="crud-title">{t('admin.clients')}</h1>
          <p className="crud-subtitle">Gestiona los clientes de DigitAll</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} />
          <span>{t('admin.newClient')}</span>
        </button>
      </header>

      {/* Search */}
      <div className="crud-search">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Buscar clientes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Table */}
      <div className="crud-table-wrapper">
        <table className="crud-table">
          <thead>
            <tr>
              <th>{t('admin.name')}</th>
              <th>{t('admin.email')}</th>
              <th>{t('admin.phone')}</th>
              <th>Empresa</th>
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
            ) : filteredClients.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">
                  No se encontraron clientes
                </td>
              </tr>
            ) : (
              filteredClients.map((client) => (
                <motion.tr 
                  key={client.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <td className="name-cell">{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.phone || '-'}</td>
                  <td>{client.company || '-'}</td>
                  <td className="actions-cell">
                    <button 
                      className="action-btn edit"
                      onClick={() => handleOpenModal(client)}
                      title={t('admin.editClient')}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDelete(client.id)}
                      title={t('admin.deleteClient')}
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

      {/* Modal */}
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
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <header className="modal-header">
                <h2>{editingClient ? t('admin.editClient') : t('admin.newClient')}</h2>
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
                  <label htmlFor="email">{t('admin.email')}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">{t('admin.phone')}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Empresa</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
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

export default ClientsPage;
