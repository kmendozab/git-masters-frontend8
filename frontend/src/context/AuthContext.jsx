// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getUserSession } from '../modules/auth/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const userData = await getUserSession();

        if (mounted) {
          // Normalizamos los datos para que el frontend siga funcionando igual
          const normalizedUser = {
            ...userData,                // Conserva todos los campos originales
            login: userData.username,   // Alias para que funcione con Dashboard/Profile
            avatar_url: userData.avatarUrl, // Alias para la imagen
          };

          setUser(normalizedUser);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setUser(null);
          setError(err);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo(
    () => ({ user, setUser, loading, error }),
    [user, loading, error]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);