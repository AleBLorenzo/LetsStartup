/**
 * Admin Dashboard Component
 * Main admin panel with statistics and quick actions
 * Demonstrates: React dashboard, API data fetching, stats display
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  Users, 
  Briefcase, 
  FileText, 
  Clock,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { statsApi, requestsApi } from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    totalClients: 0,
    totalServices: 0,
    totalRequests: 0,
    pendingRequests: 0
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, requestsRes] = await Promise.all([
          statsApi.get(),
          requestsApi.getAll()
        ]);
        
        setStats(statsRes.data);
        setRecentRequests(requestsRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Set mock data for demo
        setStats({
          totalClients: 42,
          totalServices: 6,
          totalRequests: 128,
          pendingRequests: 15
        });
        setRecentRequests([
          { id: 1, clientName: 'María García', service: 'Desarrollo Web', status: 'PENDING', createdAt: new Date().toISOString() },
          { id: 2, clientName: 'Carlos López', service: 'CRM & ERP', status: 'IN_PROGRESS', createdAt: new Date().toISOString() },
          { id: 3, clientName: 'Ana Martínez', service: 'Identidad Visual', status: 'COMPLETED', createdAt: new Date().toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    { 
      key: 'totalClients', 
      icon: Users, 
      color: 'cyan',
      link: '/admin/clients'
    },
    { 
      key: 'totalServices', 
      icon: Briefcase, 
      color: 'violet',
      link: '/admin/services'
    },
    { 
      key: 'totalRequests', 
      icon: FileText, 
      color: 'green',
      link: '/admin/requests'
    },
    { 
      key: 'pendingRequests', 
      icon: Clock, 
      color: 'orange',
      link: '/admin/requests?status=pending'
    }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'PENDING': return 'status-pending';
      case 'IN_PROGRESS': return 'status-progress';
      case 'COMPLETED': return 'status-completed';
      case 'CANCELLED': return 'status-cancelled';
      default: return '';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">{t('admin.dashboard')}</h1>
          <p className="dashboard-subtitle">Bienvenido al panel de administración de DigitAll</p>
        </div>
        <div className="dashboard-date">
          {new Date().toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </header>

      {/* Stats Grid */}
      <motion.div 
        className="stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {statCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={card.key}
              variants={itemVariants}
            >
              <Link to={card.link} className={`stat-card stat-${card.color}`}>
                <div className="stat-icon-wrapper">
                  <IconComponent size={24} />
                </div>
                <div className="stat-content">
                  <span className="stat-value">
                    {loading ? '...' : stats[card.key]}
                  </span>
                  <span className="stat-label">{t(`admin.${card.key}`)}</span>
                </div>
                <TrendingUp className="stat-trend" size={16} />
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Recent Requests */}
      <motion.section 
        className="recent-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <header className="section-header">
          <h2 className="section-title">Solicitudes Recientes</h2>
          <Link to="/admin/requests" className="section-link">
            Ver todas <ArrowRight size={16} />
          </Link>
        </header>

        <div className="requests-table-wrapper">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Servicio</th>
                <th>{t('admin.status')}</th>
                <th>{t('admin.date')}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="loading-cell">Cargando...</td>
                </tr>
              ) : recentRequests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-cell">No hay solicitudes recientes</td>
                </tr>
              ) : (
                recentRequests.map((request) => (
                  <tr key={request.id}>
                    <td className="client-cell">{request.clientName}</td>
                    <td>{request.service || request.serviceName || 'N/A'}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(request.status)}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className="date-cell">
                      {new Date(request.createdAt).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Quick Actions */}
      <motion.section 
        className="actions-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="section-title">Acciones Rápidas</h2>
        <div className="actions-grid">
          <Link to="/admin/clients" className="action-card">
            <Users size={24} />
            <span>{t('admin.newClient')}</span>
          </Link>
          <Link to="/admin/services" className="action-card">
            <Briefcase size={24} />
            <span>{t('admin.newService')}</span>
          </Link>
          <Link to="/admin/requests" className="action-card">
            <FileText size={24} />
            <span>{t('admin.viewRequest')}</span>
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default AdminDashboard;
