import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../../api/client';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    clients: { total: 0 },
    requests: { total: 0, byStatus: [] },
    services: { total: 0, active: 0, averagePrice: 0 },
    recentRequests: []
  });
  const [clients, setClients] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, clientsRes, requestsRes] = await Promise.all([
        api.get('/stats'),
        api.get('/clients'),
        api.get('/requests')
      ]);

      const statsData = statsRes.data.data;
      setStats({
        clients: statsData.clients || { total: 0 },
        requests: statsData.requests || { total: 0, byStatus: [] },
        services: statsData.services || { total: 0, active: 0, averagePrice: 0 },
        recentRequests: statsData.recentRequests || []
      });
      setClients(clientsRes.data.data || []);
      setRequests(requestsRes.data.data || []);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err.response?.data?.message || 'Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  const getStatusCount = (status) => {
    const statusData = stats.requests.byStatus?.find(s => s.status === status);
    return statusData?.count || 0;
  };

  const pendingCount = getStatusCount('pending') + getStatusCount('reviewing');
  const inProgressCount = getStatusCount('in_progress');
  const completedCount = getStatusCount('completed');

  const monthlyData = [
    { month: 'Ene', requests: 18, revenue: 28500, clients: 6 },
    { month: 'Feb', requests: 22, revenue: 34200, clients: 8 },
    { month: 'Mar', requests: 15, revenue: 22100, clients: 5 },
    { month: 'Abr', requests: 28, revenue: 45600, clients: 9 },
    { month: 'May', requests: 25, revenue: 38900, clients: 7 },
    { month: 'Jun', requests: 32, revenue: 51200, clients: 12 },
  ];

  const requestsByService = [
    { name: 'Desarrollo Web', value: 45, color: '#22d3ee' },
    { name: 'CRM/ERP', value: 28, color: '#a855f7' },
    { name: 'Branding', value: 22, color: '#f97316' },
    { name: 'Marketing', value: 18, color: '#22c55e' },
    { name: 'Apps Móviles', value: 15, color: '#ef4444' },
  ];

  const formatActivityDate = (dateStr) => {
    if (!dateStr) return 'Reciente';
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);
      
      if (diffMins < 60) return `Hace ${diffMins} min`;
      if (diffHours < 24) return `Hace ${diffHours}h`;
      if (diffDays < 7) return `Hace ${diffDays}d`;
      return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    } catch {
      return 'Reciente';
    }
  };

  const recentActivity = stats.recentRequests.map((req, idx) => ({
    id: req.id || idx,
    type: 'request',
    client: req.clientCompany || req.clientName || 'Cliente',
    service: req.serviceName || req.subject || 'Solicitud',
    status: req.status || 'pending',
    date: formatActivityDate(req.createdAt),
    priority: req.priority || 'normal'
  }));

  const topClients = clients.slice(0, 5).map((client, idx) => ({
    name: client.company || client.name || `Cliente ${idx + 1}`,
    requests: 0,
    revenue: 0,
    status: client.status || 'active'
  }));

  const statusColors = {
    completed: '#22c55e',
    in_progress: '#22d3ee',
    pending: '#f59e0b',
    rejected: '#ef4444',
    active: '#22c55e',
    review: '#f59e0b'
  };

  const priorityColors = {
    urgent: '#ef4444',
    high: '#ef4444',
    medium: '#f59e0b',
    normal: '#22d3ee',
    low: '#22c55e'
  };

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.error}>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className={styles.btnPrimary}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Dashboard</h1>
          <p>Bienvenido de nuevo, {user?.firstName || user?.name || 'Admin'}</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.btnSecondary}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
            </svg>
            Exportar
          </button>
          <button className={styles.btnPrimary}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            Nueva Solicitud
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.clients}`}>
          <div className={styles.statIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Clientes Totales</span>
            <span className={styles.statValue}>{stats.clients.total}</span>
            <span className={styles.statTrend}>{stats.services.active} activos</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.requests}`}>
          <div className={styles.statIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Solicitudes Totales</span>
            <span className={styles.statValue}>{stats.requests.total}</span>
            <span className={styles.statTrend}>{pendingCount} pendientes</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.revenue}`}>
          <div className={styles.statIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Servicios Activos</span>
            <span className={styles.statValue}>{stats.services.active}</span>
            <span className={styles.statTrend}>Total: {stats.services.total}</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.performance}`}>
          <div className={styles.statIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
            </svg>
          </div>
          <div className={styles.statContent}>
            <span className={styles.statLabel}>Completadas</span>
            <span className={styles.statValue}>{completedCount}</span>
            <span className={styles.statTrend}>En progreso: {inProgressCount}</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className={styles.chartsRow}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>Evolución Mensual</h3>
            <div className={styles.chartLegend}>
              <span><i style={{background: '#22d3ee'}}></i>Solicitudes</span>
              <span><i style={{background: '#a855f7'}}></i>Ingresos (€)</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis yAxisId="left" stroke="#94a3b8" />
              <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area yAxisId="left" type="monotone" dataKey="requests" stroke="#22d3ee" fillOpacity={1} fill="url(#colorRequests)" strokeWidth={2} />
              <Area yAxisId="right" type="monotone" dataKey="revenue" stroke="#a855f7" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className={`${styles.chartCard} ${styles.smallChart}`}>
          <h3>Solicitudes por Servicio</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={requestsByService}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {requestsByService.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className={styles.pieLegend}>
            {requestsByService.map((item, i) => (
              <div key={i} className={styles.legendItem}>
                <span style={{background: item.color}}></span>
                <span className={styles.legendName}>{item.name}</span>
                <span className={styles.legendValue}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className={styles.bottomRow}>
        {/* Recent Activity */}
        <div className={styles.activityCard}>
          <div className={styles.cardHeader}>
            <h3>Actividad Reciente</h3>
            <button className={styles.viewAll}>Ver todo</button>
          </div>
          <div className={styles.activityList}>
            {recentActivity.map((activity) => (
              <div key={activity.id} className={styles.activityItem}>
                <div className={styles.activityIcon} style={{background: statusColors[activity.status] + '20', color: statusColors[activity.status]}}>
                  {activity.type === 'request' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14,2 14,8 20,8"/>
                    </svg>
                  )}
                  {activity.type === 'client' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  )}
                  {activity.type === 'payment' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="1" x2="12" y2="23"/>
                      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                    </svg>
                  )}
                  {activity.type === 'milestone' && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                      <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                  )}
                </div>
                <div className={styles.activityContent}>
                  <span className={styles.activityTitle}>{activity.client}</span>
                  <span className={styles.activityService}>{activity.service}</span>
                  <span className={styles.activityDate}>{activity.date}</span>
                </div>
                <div className={styles.activityMeta}>
                  <span className={styles.statusBadge} style={{background: statusColors[activity.status] + '20', color: statusColors[activity.status]}}>
                    {activity.status.replace('_', ' ')}
                  </span>
                  <span className={styles.priorityDot} style={{background: priorityColors[activity.priority]}} title={activity.priority}></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Clients */}
        <div className={styles.topClientsCard}>
          <div className={styles.cardHeader}>
            <h3>Top Clientes</h3>
            <button className={styles.viewAll}>Ver todo</button>
          </div>
          <div className={styles.clientsList}>
            {topClients.map((client, i) => (
              <div key={i} className={styles.clientItem}>
                <div className={styles.clientRank}>{i + 1}</div>
                <div className={styles.clientAvatar}>
                  {client.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className={styles.clientInfo}>
                  <span className={styles.clientName}>{client.name}</span>
                  <span className={styles.clientStats}>{client.requests} solicitudes</span>
                </div>
                <div className={styles.clientRevenue}>
                  <span>€{client.revenue.toLocaleString()}</span>
                </div>
                <span className={styles.clientStatus} style={{background: statusColors[client.status] + '20', color: statusColors[client.status]}}>
                  {client.status === 'active' ? 'Activo' : 'En revisión'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <h3>Acciones Rápidas</h3>
        <div className={styles.actionsGrid}>
          <button className={styles.actionBtn}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <line x1="20" y1="8" x2="20" y2="14"/>
              <line x1="23" y1="11" x2="17" y2="11"/>
            </svg>
            Nuevo Cliente
          </button>
          <button className={styles.actionBtn}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="12" y1="18" x2="12" y2="12"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
            Nueva Solicitud
          </button>
          <button className={styles.actionBtn}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Ver Calendario
          </button>
          <button className={styles.actionBtn}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17,8 12,3 7,8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Exportar Reporte
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
