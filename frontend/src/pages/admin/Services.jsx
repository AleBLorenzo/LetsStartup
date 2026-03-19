import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import styles from './Services.module.css';

const Services = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [deletingService, setDeletingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '', nameEn: '', description: '', descriptionEn: '',
    shortDescription: '', shortDescriptionEn: '', price: '', priceType: 'fixed',
    durationDays: '', icon: 'layers', features: '', active: true, sortOrder: 0
  });
  const queryClient = useQueryClient();

  const { data: services = [], isLoading, error, refetch } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const response = await api.get('/services');
      return response.data?.data || response.data || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.post('/services', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => api.put(`/services/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/services/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      setShowDeleteModal(false);
      setDeletingService(null);
    },
  });

  const getServiceIcon = (iconName) => {
    const icons = {
      'layers': <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>,
      'code': <><polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/></>,
      'palette': <><circle cx="13.5" cy="6.5" r="2.5"/><circle cx="6.5" cy="9.5" r="2.5"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/></>,
      'database': <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>,
      'chart': <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
      'shield': <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
      'globe': <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></>,
      'smartphone': <><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
      'mail': <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    };
    return icons[iconName] || icons['layers'];
  };

  const parseFeatures = (featuresStr) => {
    if (!featuresStr) return [];
    return featuresStr.split(',').map(f => f.trim()).filter(Boolean);
  };

  const openModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setFormData({
        name: service.name || '',
        nameEn: service.nameEn || '',
        description: service.description || '',
        descriptionEn: service.descriptionEn || '',
        shortDescription: service.shortDescription || '',
        shortDescriptionEn: service.shortDescriptionEn || '',
        price: service.price || '',
        priceType: service.priceType || 'fixed',
        durationDays: service.durationDays || '',
        icon: service.icon || 'layers',
        features: service.features || '',
        active: service.active !== false,
        sortOrder: service.sortOrder || 0
      });
    } else {
      setEditingService(null);
      setFormData({ name: '', nameEn: '', description: '', descriptionEn: '', shortDescription: '', shortDescriptionEn: '', price: '', priceType: 'fixed', durationDays: '', icon: 'layers', features: '', active: true, sortOrder: 0 });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingService(null);
    setFormData({ name: '', nameEn: '', description: '', descriptionEn: '', shortDescription: '', shortDescriptionEn: '', price: '', priceType: 'fixed', durationDays: '', icon: 'layers', features: '', active: true, sortOrder: 0 });
  };

  const openDeleteModal = (service) => {
    setDeletingService(service);
    setShowDeleteModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (data.price) data.price = parseFloat(data.price);
    if (data.durationDays) data.durationDays = parseInt(data.durationDays);
    if (data.sortOrder) data.sortOrder = parseInt(data.sortOrder);
    
    if (editingService) {
      updateMutation.mutate({ id: editingService.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const isMutating = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  if (isLoading) {
    return (
      <div className={styles.services}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Cargando servicios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.services}>
        <div className={styles.error}>
          <p>{error.response?.data?.message || 'Error al cargar los servicios'}</p>
          <button onClick={() => refetch()} className={styles.cancelBtn}>Reintentar</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.services}>
      <div className={styles.header}>
        <h1>Servicios</h1>
        <button onClick={() => openModal()} className={styles.addButton}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Nuevo Servicio
        </button>
      </div>

      <div className={styles.grid}>
        {services.length > 0 ? (
          services.map((service) => (
            <div key={service.id} className={`${styles.card} ${!service.active ? styles.cardInactive : ''}`}>
              <div className={styles.cardHeader}>
                <div className={styles.icon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {getServiceIcon(service.icon)}
                  </svg>
                </div>
                <div className={styles.price}>
                  <span className={styles.amount}>
                    {service.price ? `€${service.price.toLocaleString()}` : 'Precio variable'}
                  </span>
                  <span className={styles.type}>{service.priceType || 'fixed'}</span>
                </div>
              </div>
              <h3>{service.name || service.nameEn || 'Servicio'}</h3>
              <p>{service.shortDescription || service.description || service.descriptionEn || ''}</p>
              {parseFeatures(service.features).length > 0 && (
                <div className={styles.features}>
                  {parseFeatures(service.features).slice(0, 3).map((feature, i) => (
                    <span key={i} className={styles.feature}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                        <polyline points="20,6 9,17 4,12"/>
                      </svg>
                      {feature}
                    </span>
                  ))}
                </div>
              )}
              <div className={styles.meta}>
                <span>ID: {service.id}</span>
                {service.durationDays && <span>{service.durationDays} días</span>}
                <span style={{ color: service.active ? '#22c55e' : '#ef4444' }}>
                  {service.active ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <div className={styles.cardActions}>
                <button onClick={() => openModal(service)} className={styles.editBtn}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  Editar
                </button>
                <button onClick={() => openDeleteModal(service)} className={styles.deleteBtn}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3,6 5,6 21,6"/>
                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                  </svg>
                  Eliminar
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className={styles.empty}>No hay servicios disponibles</p>
        )}
      </div>

      {showModal && (
        <div className={styles.modal} onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className={styles.modalContent}>
            <h2>{editingService ? 'Editar Servicio' : 'Nuevo Servicio'}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Nombre (ES) *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Nombre en español"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Nombre (EN)</label>
                  <input
                    type="text"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    placeholder="Name in English"
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Descripción corta</label>
                <input
                  type="text"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Breve descripción para tarjetas"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Descripción completa</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descripción detallada del servicio..."
                  rows={3}
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Precio (€)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Tipo de precio</label>
                  <select
                    value={formData.priceType}
                    onChange={(e) => setFormData({ ...formData, priceType: e.target.value })}
                  >
                    <option value="fixed">Fijo</option>
                    <option value="hourly">Por hora</option>
                    <option value="monthly">Mensual</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Duración (días)</label>
                  <input
                    type="number"
                    value={formData.durationDays}
                    onChange={(e) => setFormData({ ...formData, durationDays: e.target.value })}
                    placeholder="30"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Icono</label>
                  <select
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  >
                    <option value="layers">Capas</option>
                    <option value="code">Código</option>
                    <option value="palette">Diseño</option>
                    <option value="database">Datos</option>
                    <option value="chart">Analítica</option>
                    <option value="shield">Seguridad</option>
                    <option value="globe">Web</option>
                    <option value="smartphone">Móvil</option>
                    <option value="mail">Email</option>
                  </select>
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Características (separadas por coma)</label>
                <input
                  type="text"
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  placeholder="Característica 1, Característica 2, Característica 3"
                />
              </div>
              <div className={styles.formGroup}>
                <div className={styles.checkboxGroup}>
                  <input
                    type="checkbox"
                    id="active"
                    checked={formData.active}
                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  />
                  <label htmlFor="active">Servicio activo</label>
                </div>
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={closeModal} className={styles.cancelBtn}>Cancelar</button>
                <button type="submit" className={styles.submitBtn} disabled={isMutating}>
                  {isMutating ? 'Guardando...' : (editingService ? 'Actualizar' : 'Crear')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && deletingService && (
        <div className={styles.modal} onClick={(e) => e.target === e.currentTarget && setShowDeleteModal(false)}>
          <div className={styles.modalContent} style={{ textAlign: 'center' }}>
            <h2>Eliminar Servicio</h2>
            <p>¿Estás seguro de que deseas eliminar <strong>{deletingService.name}</strong>?</p>
            <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>Esta acción no se puede deshacer.</p>
            <div className={styles.modalActions}>
              <button onClick={() => setShowDeleteModal(false)} className={styles.cancelBtn}>Cancelar</button>
              <button onClick={() => deleteMutation.mutate(deletingService.id)} className={styles.confirmDeleteBtn} disabled={isMutating}>
                {isMutating ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
