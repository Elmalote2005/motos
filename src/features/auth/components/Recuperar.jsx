import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export const Recuperar = () => {
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!correo.trim()) {
      setError("El correo es obligatorio");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      setError("Formato de correo inválido");
    } else {
      setError("");
      setEnviado(true);
    }
  };

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <h1 className="fw-bold mb-4 text-center h2">Recuperar Contraseña</h1>
                <p className="text-muted text-center mb-5">
                  Ingresa tu correo y te enviaremos las instrucciones
                </p>
                
                {!enviado ? (
                  <form onSubmit={handleSubmit} noValidate autoComplete="off">
                    <div className="mb-4">
                      <label htmlFor="correo" className="form-label fw-semibold">
                        Correo electrónico
                      </label>
                      <input 
                        type="email" 
                        className={`form-control form-control-lg ${error ? "is-invalid" : ""}`} 
                        id="correo" 
                        name="correo"
                        value={correo}
                        onChange={(e) => {
                          setCorreo(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="tucorreo@ejemplo.com"
                        aria-invalid={!!error}
                        aria-describedby={error ? "correo-error" : undefined}
                      />
                      {error && (
                        <div id="correo-error" className="invalid-feedback" role="alert">
                          {error}
                        </div>
                      )}
                    </div>
                    
                    <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-semibold mb-3">
                      Enviar Enlace
                    </button>
                    
                    <p className="text-center text-muted small mt-3">
                      <NavLink to="/login" className="text-primary text-decoration-none">
                        Volver a Iniciar Sesión
                      </NavLink>
                    </p>
                  </form>
                ) : (
                  <div className="text-center">
                    <div className="bg-success bg-opacity-10 text-success border border-success border-opacity-25 p-3 rounded mb-4" role="alert">
                      Enlace enviado. Revisa tu bandeja de entrada
                    </div>
                    <p className="text-muted small mb-4">
                      Si no lo encuentras, revisa la carpeta de spam
                    </p>
                    <NavLink to="/login" className="btn btn-primary rounded-pill px-4">
                      Volver a Iniciar Sesión
                    </NavLink>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
