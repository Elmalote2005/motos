import React, { useState } from "react";

export const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    mensaje: ""
  });
  const [mensaje, setMensaje] = useState({ texto: "", tipo: "" });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (mensaje.texto) setMensaje({ texto: "", tipo: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje({ texto: "Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.", tipo: "exito" });
    setFormData({ nombre: "", correo: "", telefono: "", mensaje: "" });
    setTimeout(() => setMensaje({ texto: "", tipo: "" }), 5000);
  };

  return (
    <section className="py-5 bg-light min-vh-100">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Contáctanos</h2>
          <p className="lead text-muted">Estamos aquí para ayudarte a encontrar tu moto ideal</p>
        </div>

        <div className="row g-5">
          <div className="col-md-5">
            <div className="bg-dark text-white p-4 rounded-3 h-100">
              <h3 className="fw-bold mb-4">Información</h3>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <span className="text-warning me-2">Dirección:</span>
                  Envigado, Antioquia - Colombia
                </li>
                <li className="mb-3">
                  <span className="text-warning me-2">Teléfono:</span>
                  +57 300 123 4567
                </li>
                <li className="mb-3">
                  <span className="text-warning me-2">Correo:</span>
                  ventas@motovelocidad.com
                </li>
                <li className="mb-3">
                  <span className="text-warning me-2">Horario:</span>
                  Lunes a Viernes: 8:00 AM - 6:00 PM
                </li>
                <li>
                  <span className="text-warning me-2">Sábados:</span>
                  9:00 AM - 1:00 PM
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-7">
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
            
            <form 
              className="bg-white p-4 rounded-3 shadow-sm"
              onSubmit={handleSubmit}
              noValidate
              autoComplete="on"
            >
              <h3 className="fw-bold mb-4">Envíanos un mensaje</h3>
              
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label fw-semibold">Nombre completo</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="correo" className="form-label fw-semibold">Correo electrónico</label>
                <input 
                  type="email" 
                  className="form-control" 
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="tucorreo@ejemplo.com"
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="telefono" className="form-label fw-semibold">Teléfono</label>
                <input 
                  type="tel" 
                  className="form-control" 
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="+57 300 123 4567"
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="mensaje" className="form-label fw-semibold">Mensaje</label>
                <textarea 
                  className="form-control" 
                  id="mensaje"
                  name="mensaje"
                  rows="5"
                  placeholder="Cuéntanos qué moto buscas..."
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-semibold">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
