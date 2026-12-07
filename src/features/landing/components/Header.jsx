import React from 'react';
import { NavLink } from 'react-router-dom';

export const Header = () => {
  return (
    <header>
      {/* Barra superior */}
      <div className="bg-dark text-white py-2">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start">
              <small>Envigado, Antioquia | contacto@motovelocidad.com</small>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <small>Lunes a Viernes: 8:00 a.m. - 6:00 p.m.</small>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
        <div className="container">
          <NavLink to="/" className="navbar-brand fw-bold fs-3">
            Moto<span className="text-warning">Velocidad</span>
          </NavLink>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Alternar menú de navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <NavLink to="/" className="nav-link px-3">Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/catalogo" className="nav-link px-3">Catálogo</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/nosotros" className="nav-link px-3">Nosotros</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contacto" className="nav-link px-3">Contacto</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/rickandmorty" className="nav-link px-3">Rick & Morty</NavLink>
              </li>
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <NavLink to="/login" className="btn btn-warning text-dark px-4 fw-medium">Iniciar Sesión</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};
