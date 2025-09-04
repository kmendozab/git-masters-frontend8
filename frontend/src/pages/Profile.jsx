// src/pages/Profile.jsx
import { useAuth } from '../context/AuthContext';
import { logout, getUserEvents } from '../modules/auth/authService';
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Spinner from '../components/Spinner';
import BadgeCard from '../components/BadgeCard';
import EventsList from '../components/EventsList';
import '../styles/components/profile.scss';

const Profile = () => {
  const { user, loading, setUser } = useAuth();
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getUserEvents();
        setEvents(data);
      } catch (e) {
        console.error("Error cargando eventos:", e);
      } finally {
        setLoadingEvents(false);
      }
    };

    if (user) fetchEvents();
  }, [user]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('logout error', err);
    } finally {
      setUser(null);
      navigate('/login', { replace: true });
    }
  };

  if (loading) return <Spinner message="Cargando perfil..." />;
  if (!user) return <p className="loading">No hay usuario cargado.</p>;

  return (
    <div className="profile-dashboard-container">
      {/* Sidebar reutilizada del dashboard */}
      <aside className="sidebar">
        <h2>Git-Masters</h2>
        <ul>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li className="active"><Link to="/profile">Perfil</Link></li>
          <li><Link to="/ranking">Ranking</Link></li>
          <li><button onClick={handleLogout}>Cerrar sesión</button></li>
        </ul>
      </aside>

      {/* Contenido del perfil */}
      <main className="profile-main">
        <header className="profile-header">
          <div className="avatar-wrapper">
            <img src={user.avatar_url} alt="Avatar" className="avatar-large" />
          </div>
          <div className="profile-meta">
            <h1>{user.login}</h1>
            <p>{user.email || "Email no disponible"}</p>
          </div>
        </header>

        <section className="profile-stats">
          <div className="stat-pill">
            <strong>{user.points ?? 0}</strong>
            <span>Puntos</span>
          </div>
          <div className="stat-pill">
            <strong>{user.level ?? 1}</strong>
            <span>Nivel</span>
          </div>
        </section>

        <section className="profile-badges">
          <h2>Mis Insignias</h2>
          <div className="badges-grid">
            {user.badges?.length > 0 ? (
              user.badges.map((b, idx) => <BadgeCard key={idx} badge={b} />)
            ) : (
              <p className="empty-msg">Aún no tienes insignias.</p>
            )}
          </div>
        </section>

        <section className="profile-events">
          <h2>Actividad reciente</h2>
          {loadingEvents ? (
            <Spinner message="Cargando actividad..." />
          ) : (
            <EventsList events={events} />
          )}
        </section>
      </main>
    </div>
  );
};

export default Profile;
