// src/routes/PrivateRoute.jsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner message="Verificando sesión..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;

  return children;
};

export default PrivateRoute;
