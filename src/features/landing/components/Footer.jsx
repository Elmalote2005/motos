import React from "react";

export const Footer = () => {
  const anioActual = new Date().getFullYear();
  
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <h3 className="fw-bold mb-3">MotoVelocidad</h3>
        <p className="text-white small mb-2">
          Desarrollado por: <strong>Santiago Avendaño Zapata</strong>
        </p>
        <p className="text-white-50 small mb-0">
          © {anioActual} MotoVelocidad — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
};
