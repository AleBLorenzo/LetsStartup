import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Login.module.css';

const Login = () => {
  const { t } = useTranslation();
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ 
    loginInput: '', 
    password: '', 
    firstName: '', 
    lastName: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      if (isRegister) {
        // Registration: use email for email field, firstName + lastName for name
        await register(formData.loginInput, formData.password, `${formData.firstName} ${formData.lastName}`.trim());
      } else {
        // Login: use loginInput as username
        await login(formData.loginInput, formData.password);
      }
      navigate('/admin/dashboard');
    } catch (err) {
      // Try to extract error message from various response formats
      const errorMessage = 
        err.response?.data?.message || 
        err.response?.data?.error ||
        err.message ||
        'Error de autenticación';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.bgGradient} aria-hidden="true"></div>
      <div className={`${styles.orb} ${styles.orb1}`} aria-hidden="true"></div>
      <div className={`${styles.orb} ${styles.orb2}`} aria-hidden="true"></div>
      
      <Link to="/" className={styles.backLink}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Volver al sitio
      </Link>
      
      <div className={styles.card}>
        <div className={styles.logo}>
          <svg className={styles.logoIcon} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" stroke="url(#login-logo-gradient)" strokeWidth="2"/>
            <path d="M12 20L20 12L28 20L20 28Z" fill="url(#login-logo-gradient)"/>
            <defs>
              <linearGradient id="login-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee"/>
                <stop offset="100%" stopColor="#a855f7"/>
              </linearGradient>
            </defs>
          </svg>
          <span>Let's Startup</span>
        </div>
        
        <h1 className={styles.title}>
          {isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}
        </h1>
        <p className={styles.subtitle}>
          {isRegister ? 'Regístrate para acceder al panel' : 'Accede a tu panel de administración'}
        </p>
        
        {error && (
          <div className={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          {isRegister ? (
            <>
              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="firstName">Nombre</label>
                  <input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    placeholder="María"
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="lastName">Apellido</label>
                  <input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    placeholder="García"
                    required
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={formData.loginInput}
                  onChange={(e) => updateField('loginInput', e.target.value)}
                  placeholder="tu@email.com"
                  required
                />
              </div>
            </>
          ) : (
            <div className={styles.field}>
              <label htmlFor="username">Usuario</label>
              <input
                id="username"
                type="text"
                value={formData.loginInput}
                onChange={(e) => updateField('loginInput', e.target.value)}
                placeholder="admin"
                required
              />
            </div>
          )}
          
          <div className={styles.field}>
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => updateField('password', e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className={styles.submitBtn}
          >
            {loading ? 'Cargando...' : (isRegister ? 'Crear Cuenta' : 'Entrar')}
            {!loading && (
              <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </form>

        <p className={styles.toggle}>
          {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className={styles.toggleBtn}
          >
            {isRegister ? 'Inicia sesión' : 'Regístrate'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
