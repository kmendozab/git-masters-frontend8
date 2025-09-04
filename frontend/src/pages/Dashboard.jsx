// src/pages/Dashboard.jsx
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../modules/auth/authService';
import '../styles/components/dashboard.scss';

const Dashboard = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  if (!user) return <p className="loading">Cargando datos del usuario...</p>;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.error('logout error', e);
    } finally {
      setUser(null);
      navigate('/login', { replace: true });
    }
  };

  // Datos ficticios de progreso para gamificación
  const level = user.level ?? 1;
  const points = user.points ?? 0;
  const nextLevelPoints = 1000; // meta temporal
  const progress = Math.min((points / nextLevelPoints) * 100, 100);

  const badges = [
    { name: 'Primer Logro', icon: '🏅', unlocked: points >= 100 },
    { name: 'Intermedio', icon: '🎖️', unlocked: points >= 500 },
    { name: 'Maestro', icon: '👑', unlocked: points >= 1000 },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Git-Masters</h2>
        <ul>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/profile">Perfil</Link></li>
          <li><Link to="/ranking">Ranking</Link></li>
          <li><button onClick={handleLogout}>Cerrar sesión</button></li>
        </ul>
      </aside>

      {/* Contenido central */}
      <main className="main-content">
        <header className="header">
          <h1>¡Bienvenido, {user.login}!</h1>
          <p className="subtitle">Nivel {level} • {points} puntos</p>
        </header>

        {/* Barra de progreso */}
        <section className="progress-section">
          <h3>Progreso hacia el siguiente nivel</h3>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p>{points} / {nextLevelPoints} puntos</p>
        </section>

        {/* Logros */}
        <section className="badges-section">
          <h3>Insignias</h3>
          <div className="badges-grid">
            {badges.map((badge, idx) => (
              <div
                key={idx}
                className={`badge ${badge.unlocked ? 'unlocked' : 'locked'}`}
              >
                <span className="icon">{badge.icon}</span>
                <p>{badge.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cards originales */}
        <div className="cards-grid">
          <div className="card">
            <h3>Mi perfil</h3>
            <p><strong>Usuario:</strong> {user.login}</p>
            <p><strong>Email:</strong> {user.email || 'No disponible'}</p>
            <p><strong>Puntos:</strong> {points}</p>
            <p><strong>Nivel:</strong> {level}</p>
            {user.html_url && (
              <a href={user.html_url} target="_blank" rel="noreferrer">
                Ver perfil en GitHub
              </a>
            )}
            <img src={user.avatar_url} alt="Avatar" className="avatar" />
          </div>

          <div className="card">
            <h3>Ranking</h3>
            <p>¡Compite con otros jugadores y sube posiciones!</p>
            <Link to="/ranking" className="cta-link">Ver Ranking</Link>
          </div>

          <div className="card">
            <h3>Actividad</h3>
            <p>Aquí se mostrará tu resumen diario.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
