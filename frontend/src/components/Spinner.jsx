// src/components/Spinner.jsx
import React from 'react';
import '../styles/components/spinner.scss'; // opcional si quieres estilizarlo

const Spinner = ({ message = "Cargando..." }) => {
  return (
    <div className="spinner-container">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
};

export default Spinner;