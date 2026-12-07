import React, { useState, useCallback } from "react";
import { NavLink } from "react-router-dom";

export const Login = () => {
  const [formData, setFormData] = useState({
    correo: "",
    contrasena: "",
    recordar: false
  });
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });

  const validar = useCallback(() => {
    const nuevosErrores = {};
    
    if (!formData.correo.trim()) {
      nuevosErrores.correo = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      nuevosErrores.correo = "El formato del correo no es válido";
    }

    if (!formData.contrasena) {
      nuevosErrores.contrasena = "La contraseña es obligatoria";
    } else if (formData.contrasena.length < 6) {
      nuevosErrores.contrasena = "La contraseña debe tener al menos 6 caracteres";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje({ texto: "", tipo: "" });
    
    if (validar()) {
      console.log("Intento de inicio de sesión", { correo: formData.correo, recordar: formData.recordar });
      setMensaje({ texto: "Inicio de sesión exitoso", tipo: "exito" });
      setFormData({ correo: "", contrasena: "", recordar: false });
      
      setTimeout(() => setMensaje({ texto: "", tipo: "" }), 4000);
    } else {
      setMensaje({ texto: "Por favor corrige los errores del formulario", tipo: "error" });
    }
  };

  const handleChange = (campo) => (e) => {
    const valor = campo === "recordar" ? e.target.checked : e.target.value;
    setFormData(prev => ({ ...prev, [campo]: valor }));
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: null }));
    }
  };

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <h1 className="fw-bold mb-4 text-center h2">Iniciar Sesión</h1>
                <p className="text-muted text-center mb-5">Accede a tu cuenta de MotoVelocidad</p>
                
                {mensaje.texto && (
                  <div 
                    className={`mb-4 p-3 rounded text-center ${
                      mensaje.tipo === "exito" 
                        ? "bg-success bg-opacity-10 text-success border border-success border-opacity-25" 
                        : "bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25"
                    }`}
                    role="alert"
                  >
                    {mensaje.texto}
                  </div>
                )}
                
                <form onSubmit={handleSubmit} noValidate autoComplete="on">
                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label fw-semibold">
                      Correo electrónico
                    </label>
                    <input 
                      type="email" 
                      className={`form-control form-control-lg ${errores.correo ? "is-invalid" : ""}`} 
                      id="correo" 
                      name="correo"
                      value={formData.correo}
                      onChange={handleChange("correo")}
                      placeholder="tucorreo@ejemplo.com"
                      aria-invalid={!!errores.correo}
                      aria-describedby={errores.correo ? "correo-error" : undefined}
                    />
                    {errores.correo && (
                      <div id="correo-error" className="invalid-feedback" role="alert">
                        {errores.correo}
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="contrasena" className="form-label fw-semibold">
                      Contraseña
                    </label>
                    <input 
                      type="password" 
                      className={`form-control form-control-lg ${errores.contrasena ? "is-invalid" : ""}`} 
                      id="contrasena" 
                      name="contrasena"
                      value={formData.contrasena}
                      onChange={handleChange("contrasena")}
                      placeholder="Tu contraseña"
                      aria-invalid={!!errores.contrasena}
                      aria-describedby={errores.contrasena ? "contrasena-error" : undefined}
                    />
                    {errores.contrasena && (
                      <div id="contrasena-error" className="invalid-feedback" role="alert">
                        {errores.contrasena}
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-4 d-flex align-items-center">
                    <input 
                      type="checkbox" 
                      className="form-check-input me-2" 
                      id="recordar"
                      name="recordar"
                      checked={formData.recordar}
                      onChange={handleChange("recordar")}
                    />
                    <label className="form-check-label text-muted small" htmlFor="recordar">
                      Recordarme
                    </label>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-semibold mb-3">
                    Iniciar Sesión
                  </button>
                  
                  <div className="text-center small">
                    <NavLink to="/recuperar" className="text-primary text-decoration-none">
                      ¿Olvidaste tu contraseña?
                    </NavLink>
                  </div>
                  
                  <hr className="my-4" />
                  
                  <p className="text-center text-muted small">
                    ¿No tienes cuenta?{" "}
                    <NavLink 
                      to="/registro" 
                      className="text-primary fw-semibold text-decoration-none"
                    >
                      Regístrate aquí
                    </NavLink>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
