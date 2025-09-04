// src/pages/Ranking.jsx
import { useAuth } from '../context/AuthContext';
import '../styles/components/ranking.scss';

const Ranking = () => {
  const { user } = useAuth();

  if (!user) {
    return <p className="loading">Cargando usuario...</p>;
  }

  // Datos de ejemplo (luego se reemplazarán con datos reales)
  const rankingData = [
    { name: "Laura", points: 980, badge: "🥇" },
    { name: "Carlos", points: 870, badge: "🥈" },
    { name: "María", points: 820, badge: "🥉" },
    { name: user.name, points: 650, badge: "🎯" },
  ];

  return (
    <div className="ranking-container">
      <h1>🏆 Ranking de Jugadores</h1>
      <p>Compite, sube de nivel y gana medallas por tu desempeño.</p>

      <div className="ranking-list">
        {rankingData.map((player, index) => (
          <div
            key={index}
            className={`ranking-item ${player.name === user.name ? "highlight" : ""}`}
          >
            <span className="rank-position">{index + 1}</span>
            <span className="rank-badge">{player.badge}</span>
            <span className="rank-name">{player.name}</span>
            <span className="rank-points">{player.points} pts</span>
          </div>
        ))}
      </div>

      <div className="progress-section">
        <h2>Tu progreso</h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "65%" }}
          ></div>
        </div>
        <p>¡Estás en camino al top 3!</p>
      </div>
    </div>
  );
};

export default Ranking;
