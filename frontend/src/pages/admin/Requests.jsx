import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import styles from './Requests.module.css';

const Requests = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);
  const [deletingRequest, setDeletingRequest] = useState(null);
  const [formData, setFormData] = useState({
    clientId: '', serviceId: '', subject: '', message: '',
    status: 'pending', priority: 'normal', budget: '', timeline: '', notes: ''
  });
  const queryClient = useQueryClient();

  const { data: requests = [], isLoading, error, refetch } = useQuery({
    queryKey: ['requests'],
    queryFn: async () => {
      const response = await api.get('/requests');
      return response.data?.data || response.data || [];
    },
  });

  const { data: clients = [] } = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await api.get('/clients');
      return response.data?.data || response.data || [];
    },
  });

  const { data: services = [] } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const response = await api.get('/services');
      return response.data?.data || response.data || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/requests', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['requests'] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => api.put(`/requests/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['requests'] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/requests/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['requests'] });
      setShowDeleteModal(false);
      setDeletingRequest(null);
    },
  });

  const filteredRequests = requests.filter(req => {
    const matchesSearch = !search ||
      req.subject?.toLowerCase().includes(search.toLowerCase()) ||
      req.clientName?.toLowerCase().includes(search.toLowerCase()) ||
      req.clientCompany?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      'pending': styles.pending,
      'reviewing': styles.reviewing,
      'in_progress': styles.inProgress,
      'completed': styles.completed,
      'cancelled': styles.cancelled,
    };
    return statusMap[status] || styles.pending;
  };

  const getStatusLabel = (status) => {
    const labels = {
      'pending': 'Pendiente',
      'reviewing': 'En revisión',
      'in_progress': 'En progreso',
      'completed': 'Completado',
      'cancelled': 'Cancelado',
    };
    return labels[status] || status;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString('es-ES', {
        day: 'numeric', month: 'short', year: 'numeric'
      });
    } catch {
      return '-';
    }
  };

  const openModal = (request = null) => {
    if (request) {
      setEditingRequest(request);
      setFormData({
        clientId: request.clientId || '',
        serviceId: request.serviceId || '',
        subject: request.subject || '',
        message: request.message || '',
        status: request.status || 'pending',
        priority: request.priority || 'normal',
        budget: request.budget || '',
        timeline: request.timeline || '',
        notes: request.notes || ''
      });
    } else {
      setEditingRequest(null);
      setFormData({ clientId: '', serviceId: '', subject: '', message: '', status: 'pending', priority: 'normal', budget: '', timeline: '', notes: '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingRequest(null);
    setFormData({ clientId: '', serviceId: '', subject: '', message: '', status: 'pending', priority: 'normal', budget: '', timeline: '', notes: '' });
  };

  const openDeleteModal = (request) => {
    setDeletingRequest(request);
    setShowDeleteModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (data.clientId) data.clientId = parseInt(data.clientId);
    if (data.serviceId) data.serviceId = parseInt(data.serviceId);
    if (data.budget) data.budget = parseFloat(data.budget);
    
    if (editingRequest) {
      updateMutation.mutate({ id: editingRequest.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const isMutating = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  if (isLoading) {
    return (
      <div className={styles.requests}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Cargando solicitudes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.requests}>
        <div className={styles.error}>
          <p>{error.response?.data?.message || 'Error al cargar las solicitudes'}</p>
          <button onClick={() => refetch()} className={styles.cancelBtn}>Reintentar</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.requests}>
      <div className={styles.header}>
        <h1>Solicitudes</h1>
        <button onClick={() => openModal()} className={styles.addButton}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Nueva Solicitud
        </button>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Buscar por asunto o cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={styles.filterSelect}
        >
          <option value="">Todos los estados</option>
          <option value="pending">Pendiente</option>
          <option value="reviewing">En revisión</option>
          <option value="in_progress">En progreso</option>
          <option value="completed">Completado</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Asunto</th>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Prioridad</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((req) => (
                <tr key={req.id}>
                  <td>#{req.id}</td>
                  <td>{req.subject || '-'}</td>
                  <td>{req.clientName || req.clientCompany || '-'}</td>
                  <td>{req.serviceName || '-'}</td>
                  <td style={{ textTransform: 'capitalize' }}>{req.priority || 'normal'}</td>
                  <td>
                    <span className={`${styles.badge} ${getStatusBadgeClass(req.status)}`}>
                      {getStatusLabel(req.status)}
                    </span>
                  </td>
                  <td>{formatDate(req.createdAt)}</td>
                  <td>
                    <button onClick={() => openModal(req)} className={styles.actionBtn}>Editar</button>
                    <button onClick={() => openDeleteModal(req)} className={styles.deleteBtn} style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' }}>Eliminar</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className={styles.empty}>
                  {search || statusFilter ? 'No se encontraron solicitudes' : 'No hay solicitudes registradas'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modal} onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className={styles.modalContent}>
            <h2>{editingRequest ? 'Editar Solicitud' : 'Nueva Solicitud'}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Asunto *</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  placeholder="Título de la solicitud"
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Cliente</label>
                  <select
                    value={formData.clientId}
                    onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                  >
                    <option value="">Seleccionar cliente</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>{c.name} {c.company ? `(${c.company})` : ''}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Servicio</label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                  >
                    <option value="">Seleccionar servicio</option>
                    {services.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Estado</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="pending">Pendiente</option>
                    <option value="reviewing">En revisión</option>
                    <option value="in_progress">En progreso</option>
                    <option value="completed">Completado</option>
                    <option value="cancelled">Cancelado</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Prioridad</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option value="low">Baja</option>
                    <option value="normal">Normal</option>
                    <option value="high">Alta</option>
                    <option value="urgent">Urgente</option>
                  </select>
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Presupuesto (€)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Timeline</label>
                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    placeholder="Ej: 2-3 semanas"
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Mensaje</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Descripción detallada..."
                  rows={4}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Notas internas</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Notas privadas..."
                  rows={2}
                />
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={closeModal} className={styles.cancelBtn}>Cancelar</button>
                <button type="submit" className={styles.submitBtn} disabled={isMutating}>
                  {isMutating ? 'Guardando...' : (editingRequest ? 'Actualizar' : 'Crear')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && deletingRequest && (
        <div className={styles.modal} onClick={(e) => e.target === e.currentTarget && setShowDeleteModal(false)}>
          <div className={styles.modalContent} style={{ textAlign: 'center' }}>
            <h2>Eliminar Solicitud</h2>
            <p>¿Estás seguro de que deseas eliminar la solicitud <strong>#{deletingRequest.id}</strong>?</p>
            <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>Esta acción no se puede deshacer.</p>
            <div className={styles.modalActions}>
              <button onClick={() => setShowDeleteModal(false)} className={styles.cancelBtn}>Cancelar</button>
              <button onClick={() => deleteMutation.mutate(deletingRequest.id)} className={styles.confirmDeleteBtn} disabled={isMutating}>
                {isMutating ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Requests;
