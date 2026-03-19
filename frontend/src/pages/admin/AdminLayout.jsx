import { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import styles from './AdminLayout.module.css';

const AdminLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className={styles.layout}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? '' : styles.collapsed}`}>
        <div className={styles.header}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>💡</span>
            {sidebarOpen && <h2>Let's Startup</h2>}
          </Link>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className={styles.toggle}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        
        <nav className={styles.nav}>
          <NavLink to="/admin/dashboard" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>
            <span className={styles.navIcon}>📊</span>
            <span className={styles.navText}>Dashboard</span>
          </NavLink>
          <NavLink to="/admin/clients" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>
            <span className={styles.navIcon}>👥</span>
            <span className={styles.navText}>Clientes</span>
          </NavLink>
          <NavLink to="/admin/requests" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>
            <span className={styles.navIcon}>📋</span>
            <span className={styles.navText}>Solicitudes</span>
          </NavLink>
          <NavLink to="/admin/services" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>
            <span className={styles.navIcon}>🛠️</span>
            <span className={styles.navText}>Servicios</span>
          </NavLink>
        </nav>

        <div className={styles.bottom}>
          <Link to="/" className={styles.homeLink}>
            <span>🏠</span>
            {sidebarOpen && <span>Volver al sitio</span>}
          </Link>
          
          <div className={styles.user}>
            <span className={styles.userName}>{user?.name || user?.email}</span>
            <button onClick={handleLogout} className={styles.logout}>
              <span className={styles.logoutIcon}>🚪</span>
              {sidebarOpen && <span>Cerrar Sesión</span>}
            </button>
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        {children || <Outlet />}
      </main>
    </div>
  );
};

export default AdminLayout;
