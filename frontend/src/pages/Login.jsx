// src/pages/Login.jsx
import { useAuth } from '../context/AuthContext';
import { loginWithGithub } from '../modules/auth/authService';
import { Navigate, useLocation } from 'react-router-dom';
import '../styles/components/login.scss';

const Login = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // si venías de una ruta protegida, la guardamos aquí
  const from = location.state?.from?.pathname || "/dashboard";

  if (loading) return <p>Cargando sesión...</p>;
  if (user) return <Navigate to={from} replace />;

  return (
    <div className="login-modern-bg">
      <div className="login-modern-container">
        <div className="visual-panel">
          <h2>Programa, gana puntos y escala en el ranking del desarrollo de calidad.</h2>
          <p>Cada commit cuenta, cada práctica te acerca más a la cima.</p>
        </div>
        <div className="login-panel">
          <div className="logo-text">GIT-MASTERS</div>
          <h1>¡Hola!</h1>
          <p>Conéctate usando tu cuenta de GitHub para comenzar.</p>
          <button className="github-btn" onClick={loginWithGithub}>
            Iniciar sesión con GitHub
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
