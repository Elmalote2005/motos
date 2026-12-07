import React from "react";
import { NavLink } from "react-router-dom";

export const Nosotros = () => {
  return (
    <section className="py-5 text-white" style={{ backgroundColor: '#212529', minHeight: 'calc(100vh - 200px)' }}>
      <div className="container d-flex flex-column align-items-center text-center py-5">
        <h2 className="display-3 fw-bold mb-4">Sobre Nosotros</h2>
        <p className="lead mb-5 col-md-8 text-white-50">
          Más de 10 años siendo tu tienda de confianza. Trabajamos con las mejores marcas para ofrecerte calidad, garantía y pasión por el camino.
        </p>
        <div className="d-flex gap-3 flex-wrap justify-content-center">
          <NavLink to="/catalogo" className="btn btn-outline-warning px-4 rounded-pill">
            Ver Catálogo
          </NavLink>
          <NavLink to="/contacto" className="btn btn-outline-light px-4 rounded-pill">
            Contáctanos
          </NavLink>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h3 className="h5 fw-bold mb-2">Calidad Garantizada</h3>
            <p className="text-white-50 small">
              Solo trabajamos con marcas reconocidas mundialmente. Cada moto pasa por estrictos controles de calidad.
            </p>
          </div>
          <div className="col-md-4">
            <h3 className="h5 fw-bold mb-2">Experiencia</h3>
            <p className="text-white-50 small">
              Más de 10 años en el mercado nos respaldan. Miles de clientes han encontrado su moto ideal con nosotros.
            </p>
          </div>
          <div className="col-md-4">
            <h3 className="h5 fw-bold mb-2">Compromiso</h3>
            <p className="text-white-50 small">
              Tu satisfacción es nuestra meta. Asesoría personalizada, financiación y soporte post-venta incluidos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
