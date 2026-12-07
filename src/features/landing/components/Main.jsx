import React from 'react';
import { NavLink } from 'react-router-dom';

export const Main = () => {
  return (
    <main>
      {/* Sección principal */}
      <section className="hero bg-dark text-white py-5 min-vh-75 d-flex align-items-center">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-10">
              <h1 className="display-3 fw-bold mb-4 lh-1">
                Tu próxima moto <br />
                <span className="text-warning">te espera</span>
              </h1>
              <p className="lead mb-5 text-white-50 fs-4">
                Explora nuestra colección completa. Encuentra el modelo ideal para recorrer cada camino, con la calidad y confianza que solo MotoVelocidad te ofrece.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <NavLink to="/catalogo" className="btn btn-warning btn-lg px-5 fw-bold text-dark">
                  Ver Catálogo
                </NavLink>
                <NavLink to="/nosotros" className="btn btn-outline-light btn-lg px-5 fw-bold">
                  Conoce más
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de beneficios */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold display-5 text-dark">¿Por qué elegirnos?</h2>
            <p className="text-muted lead">Más de 10 años acompañando tu camino</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="p-4">
                <h3 className="fw-bold text-dark mb-3">Gran Variedad</h3>
                <p className="text-muted">Modelos para cada estilo y necesidad, desde trabajo hasta aventura.</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="p-4">
                <h3 className="fw-bold text-dark mb-3">Precios Justos</h3>
                <p className="text-muted">Las mejores ofertas y facilidades de pago para ti.</p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <div className="p-4">
                <h3 className="fw-bold text-dark mb-3">Calidad Garantizada</h3>
                <p className="text-muted">Revisadas y certificadas para tu tranquilidad en cada viaje.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
