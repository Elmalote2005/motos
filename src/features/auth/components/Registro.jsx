import React, { useState, useCallback } from "react";
import { NavLink } from "react-router-dom";

export const Registro = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    contrasena: "",
    confirmarContrasena: ""
  });
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });

  const validar = useCallback(() => {
    const nuevosErrores = {};
    if (!formData.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!formData.correo.trim()) nuevosErrores.correo = "El correo es obligatorio";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) nuevosErrores.correo = "Correo inválido";
    if (!formData.telefono.trim()) nuevosErrores.telefono = "El teléfono es obligatorio";
    else if (!/^\d{7,15}$/.test(formData.telefono.replace(/\D/g, ""))) nuevosErrores.telefono = "Teléfono inválido";
    if (!formData.contrasena) nuevosErrores.contrasena = "La contraseña es obligatoria";
    else if (formData.contrasena.length < 6) nuevosErrores.contrasena = "Mínimo 6 caracteres";
    if (formData.contrasena !== formData.confirmarContrasena) nuevosErrores.confirmarContrasena = "Las contraseñas no coinciden";
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje({ texto: "", tipo: "" });
    
    if (validar()) {
      console.log("Intento de registro", { correo: formData.correo });
      setMensaje({ texto: "Registro exitoso. Bienvenido a MotoVelocidad", tipo: "exito" });
      setFormData({ nombre: "", correo: "", telefono: "", contrasena: "", confirmarContrasena: "" });
      setTimeout(() => setMensaje({ texto: "", tipo: "" }), 5000);
    } else {
      setMensaje({ texto: "Por favor corrige los errores del formulario", tipo: "error" });
    }
  };

  const handleChange = (campo) => (e) => {
    setFormData(prev => ({ ...prev, [campo]: e.target.value }));
    if (errores[campo]) {
      setErrores(prev => ({ ...prev, [campo]: null }));
    }
    if (mensaje.texto) {
      setMensaje({ texto: "", tipo: "" });
    }
  };

  return (
    <section className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <h2 className="fw-bold mb-4 text-center">Crear Cuenta</h2>
                <p className="text-muted text-center mb-5">Únete a MotoVelocidad</p>
                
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
                    <label htmlFor="nombre" className="form-label fw-semibold">Nombre completo</label>
                    <input 
                      type="text" 
                      className={`form-control form-control-lg ${errores.nombre ? "is-invalid" : ""}`} 
                      id="nombre" 
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange("nombre")}
                      placeholder="Tu nombre completo"
                      aria-invalid={!!errores.nombre}
                      aria-describedby={errores.nombre ? "nombre-error" : undefined}
                    />
                    {errores.nombre && (
                      <div id="nombre-error" className="invalid-feedback" role="alert">
                        {errores.nombre}
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label fw-semibold">Correo electrónico</label>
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
                    <label htmlFor="telefono" className="form-label fw-semibold">Teléfono</label>
                    <input 
                      type="tel" 
                      className={`form-control form-control-lg ${errores.telefono ? "is-invalid" : ""}`} 
                      id="telefono" 
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange("telefono")}
                      placeholder="+57 300 123 4567"
                      aria-invalid={!!errores.telefono}
                      aria-describedby={errores.telefono ? "telefono-error" : undefined}
                    />
                    {errores.telefono && (
                      <div id="telefono-error" className="invalid-feedback" role="alert">
                        {errores.telefono}
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="contrasena" className="form-label fw-semibold">Contraseña</label>
                    <input 
                      type="password" 
                      className={`form-control form-control-lg ${errores.contrasena ? "is-invalid" : ""}`} 
                      id="contrasena" 
                      name="contrasena"
                      value={formData.contrasena}
                      onChange={handleChange("contrasena")}
                      placeholder="Mínimo 6 caracteres"
                      aria-invalid={!!errores.contrasena}
                      aria-describedby={errores.contrasena ? "contrasena-error" : undefined}
                    />
                    {errores.contrasena && (
                      <div id="contrasena-error" className="invalid-feedback" role="alert">
                        {errores.contrasena}
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="confirmarContrasena" className="form-label fw-semibold">Confirmar contraseña</label>
                    <input 
                      type="password" 
                      className={`form-control form-control-lg ${errores.confirmarContrasena ? "is-invalid" : ""}`} 
                      id="confirmarContrasena" 
                      name="confirmarContrasena"
                      value={formData.confirmarContrasena}
                      onChange={handleChange("confirmarContrasena")}
                      placeholder="Repite tu contraseña"
                      aria-invalid={!!errores.confirmarContrasena}
                      aria-describedby={errores.confirmarContrasena ? "confirmarContrasena-error" : undefined}
                    />
                    {errores.confirmarContrasena && (
                      <div id="confirmarContrasena-error" className="invalid-feedback" role="alert">
                        {errores.confirmarContrasena}
                      </div>
                    )}
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-semibold mb-3">
                    Crear Cuenta
                  </button>
                  
                  <p className="text-center text-muted small mt-3">
                    ¿Ya tienes cuenta?{" "}
                    <NavLink to="/login" className="text-primary fw-semibold text-decoration-none">
                      Inicia sesión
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
