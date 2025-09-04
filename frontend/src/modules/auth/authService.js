// src/modules/auth/authService.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // obligatorio para cookies HttpOnly
});

// inicio OAuth (redirect al backend)
export const loginWithGithub = () => {
  window.location.href = `${import.meta.env.VITE_API_URL}/auth/github`;
};

// intenta /profile (enriquecido) y si no, /auth/me (fallback)
export const getUserSession = async () => {
  try {
    const res = await api.get('/profile'); // perfil enriquecido
    return res.data;
  } catch (err) {
    try {
      const res2 = await api.get('/auth/me'); // fallback
      return res2.data;
    } catch (err2) {
      console.error("getUserSession fallo:", err, err2);
      return null;
    }
  }
};

export const getUserEvents = async () => {
  try {
    const res = await api.get('/events');
    return res.data;
  } catch (err) {
    console.error("getUserEvents error:", err);
    return []; // fallback seguro
  }
};

export const logout = async () => {
  try {
    await api.post('/auth/logout'); // intenta avisar al backend
  } catch (e) {
    console.warn("logout backend no disponible o falló:", e);
  }
};