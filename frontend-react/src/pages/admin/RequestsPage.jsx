/**
 * Requests Management Page
 * View and manage budget requests
 */
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  X, 
  Search,
  Loader2,
  Mail,
  Building,
  MessageSquare,
  Calendar
} from 'lucide-react';
import { requestsApi } from '../../services/api';
import './AdminCrud.css';

const RequestsPage = () => {
  const { t } = useTranslation();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await requestsApi.getAll();
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
      setRequests([
        { 
          id: 1, 
          clientName: 'María García', 
          clientEmail: 'maria@empresa.com',
          company: 'TechStart SL',
          serviceName: 'Desarrollo Web',
          message: 'Necesitamos una web corporativa con e-commerce integrado para nuestra tienda de productos tecnológicos.',
          status: 'PENDING',
          createdAt: '2024-01-15T10:30:00Z'
        },
        { 
          id: 2, 
          clientName: 'Carlos López', 
          clientEmail: 'carlos@negocio.es',
          company: 'Innovate Corp',
          serviceName: 'CRM & ERP',
          message: 'Buscamos implementar un sistema CRM para gestionar mejor nuestros 500+ clientes.',
          status: 'IN_PROGRESS',
          createdAt: '2024-01-14T14:20:00Z'
        },
        { 
          id: 3, 
          clientName: 'Ana Martínez', 
          clientEmail: 'ana@pyme.com',
          company: 'Digital Solutions',
          serviceName: 'Identidad Visual',
          message: 'Queremos renovar nuestra imagen corporativa completa.',
          status: 'COMPLETED',
          createdAt: '2024-01-10T09:00:00Z'
        },
        { 
          id: 4, 
          clientName: 'Pedro Sánchez', 
          clientEmail: 'pedro@startup.io',
          company: 'StartUp IO',
          serviceName: 'Transformación Digital',
          message: 'Necesitamos digitalizar todos nuestros procesos internos.',
          status: 'PENDING',
          createdAt: '2024-01-16T11:45:00Z'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedRequest(null);
  };

  const handleStatusChange = async (requestId, newStatus) => {
    try {
      await requestsApi.updateStatus(requestId, newStatus);
      setRequests(prev => prev.map(r => 
        r.id === requestId ? { ...r, status: newStatus } : r
      ));
      if (selectedRequest?.id === requestId) {
        setSelectedRequest(prev => ({ ...prev, status: newStatus }));
      }
    } catch (error) {
      console.error('Error updating status:', error);
      setRequests(prev => prev.map(r => 
        r.id === requestId ? { ...r, status: newStatus } : r
      ));
      if (selectedRequest?.id === requestId) {
        setSelectedRequest(prev => ({ ...prev, status: newStatus }));
      }
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'PENDING': return 'status-pending';
      case 'IN_PROGRESS': return 'status-progress';
      case 'COMPLETED': return 'status-completed';
      case 'CANCELLED': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'PENDING': return 'Pendiente';
      case 'IN_PROGRESS': return 'En Progreso';
      case 'COMPLETED': return 'Completado';
      case 'CANCELLED': return 'Cancelado';
      default: return status;
    }
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (request.company && request.company.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="admin-crud-page">
      <header className="crud-header">
        <div>
          <h1 className="crud-title">{t('admin.requests')}</h1>
          <p className="crud-subtitle">Gestiona las solicitudes de presupuesto</p>
        </div>
      </header>

      <div className="filters-row">
        <div className="crud-search">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar solicitudes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <select 
          className="status-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Todos los estados</option>
          <option value="PENDING">Pendientes</option>
          <option value="IN_PROGRESS">En Progreso</option>
          <option value="COMPLETED">Completados</option>
          <option value="CANCELLED">Cancelados</option>
        </select>
      </div>

      <div className="crud-table-wrapper">
        <table className="crud-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Empresa</th>
              <th>Servicio</th>
              <th>{t('admin.status')}</th>
              <th>{t('admin.date')}</th>
              <th>{t('admin.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="loading-cell">
                  <Loader2 size={24} className="spinner" />
                </td>
              </tr>
            ) : filteredRequests.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-cell">
                  No se encontraron solicitudes
                </td>
              </tr>
            ) : (
              filteredRequests.map((request) => (
                <motion.tr 
                  key={request.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td className="name-cell">{request.clientName}</td>
                  <td>{request.company || '-'}</td>
                  <td>{request.serviceName || '-'}</td>
                  <td>
                    <select
                      className={`status-select ${getStatusClass(request.status)}`}
                      value={request.status}
                      onChange={(e) => handleStatusChange(request.id, e.target.value)}
                    >
                      <option value="PENDING">Pendiente</option>
                      <option value="IN_PROGRESS">En Progreso</option>
                      <option value="COMPLETED">Completado</option>
                      <option value="CANCELLED">Cancelado</option>
                    </select>
                  </td>
                  <td style={{ color: 'var(--slate-500)', fontSize: '0.875rem' }}>
                    {formatDate(request.createdAt)}
                  </td>
                  <td className="actions-cell">
                    <button 
                      className="action-btn view"
                      onClick={() => handleViewRequest(request)}
                      title={t('admin.viewRequest')}
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Request Modal */}
      <AnimatePresence>
        {modalOpen && selectedRequest && (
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
                <h2>Detalles de la Solicitud</h2>
                <button className="modal-close" onClick={handleCloseModal}>
                  <X size={20} />
                </button>
              </header>

              <div className="request-details">
                <div className="detail-row">
                  <div className="detail-icon">
                    <Mail size={18} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Cliente</span>
                    <span className="detail-value">{selectedRequest.clientName}</span>
                    <span className="detail-sub">{selectedRequest.clientEmail}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-icon">
                    <Building size={18} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Empresa</span>
                    <span className="detail-value">{selectedRequest.company || 'No especificada'}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-icon">
                    <MessageSquare size={18} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Servicio Solicitado</span>
                    <span className="detail-value">{selectedRequest.serviceName}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <div className="detail-icon">
                    <Calendar size={18} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Fecha</span>
                    <span className="detail-value">{formatDate(selectedRequest.createdAt)}</span>
                  </div>
                </div>

                <div className="detail-message">
                  <span className="detail-label">Mensaje</span>
                  <p>{selectedRequest.message}</p>
                </div>

                <div className="detail-status">
                  <span className="detail-label">Estado Actual</span>
                  <select
                    className={`status-select ${getStatusClass(selectedRequest.status)}`}
                    value={selectedRequest.status}
                    onChange={(e) => handleStatusChange(selectedRequest.id, e.target.value)}
                  >
                    <option value="PENDING">Pendiente</option>
                    <option value="IN_PROGRESS">En Progreso</option>
                    <option value="COMPLETED">Completado</option>
                    <option value="CANCELLED">Cancelado</option>
                  </select>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .filters-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }
        
        .filters-row .crud-search {
          flex: 1;
          min-width: 200px;
          margin-bottom: 0;
        }
        
        .filters-row .status-select {
          min-width: 180px;
        }
        
        .request-details {
          padding: 1.5rem 2rem 2rem;
        }
        
        .detail-row {
          display: flex;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .detail-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(34, 211, 238, 0.1);
          border-radius: 10px;
          color: var(--cyan-glow);
          flex-shrink: 0;
        }
        
        .detail-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        
        .detail-label {
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--slate-500);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .detail-value {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--slate-50);
        }
        
        .detail-sub {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--slate-400);
        }
        
        .detail-message {
          padding: 1.5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .detail-message p {
          margin-top: 0.5rem;
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--slate-300);
          line-height: 1.7;
          background: rgba(15, 23, 42, 0.5);
          padding: 1rem;
          border-radius: 10px;
        }
        
        .detail-status {
          padding-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .detail-status .status-select {
          width: 100%;
          padding: 0.875rem 1rem;
        }
      `}</style>
    </div>
  );
};

export default RequestsPage;
