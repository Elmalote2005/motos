import React, { useState, useEffect, useCallback } from "react";

const ESTADO_COLORES = {
  Alive: "bg-success text-success bg-opacity-10 border border-success border-opacity-25",
  Dead: "bg-danger text-danger bg-opacity-10 border border-danger border-opacity-25",
  unknown: "bg-secondary text-secondary bg-opacity-10 border border-secondary border-opacity-25"
};

const ESTADO_ETIQUETA = {
  Alive: "Vivo",
  Dead: "Muerto",
  unknown: "Desconocido"
};

export const Rickandmorty = () => {
  const [personajes, setPersonajes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const cargarPersonajes = useCallback(async () => {
    setCargando(true);
    setError("");
    
    try {
      const url = busqueda.trim()
        ? `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(busqueda.trim())}`
        : "https://rickandmortyapi.com/api/character?page=1";
      
      const respuesta = await fetch(url, { cache: "no-store" });
      
      if (!respuesta.ok) throw new Error("Error al consultar la API");
      
      const datos = await respuesta.json();
      setPersonajes(datos.results || []);
    } catch (err) {
      console.error("Error:", err);
      setError("No se pudieron cargar los personajes. Inténtalo de nuevo más tarde.");
      setPersonajes([]);
    }
    
    setCargando(false);
  }, [busqueda]);

  useEffect(() => {
    const temporizador = setTimeout(cargarPersonajes, 400);
    return () => clearTimeout(temporizador);
  }, [cargarPersonajes]);

  return (
    <section className="py-5 min-vh-100 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5">Personajes de Rick & Morty</h2>
          <p className="text-muted">Explora y busca personajes de la serie</p>
        </div>
        
        <div className="row mb-5">
          <div className="col-12 col-md-6 offset-md-3">
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre..."
              className="form-control form-control-lg"
              aria-label="Buscar personajes de Rick y Morty"
            />
          </div>
        </div>

        {error && (
          <div className="alert alert-danger text-center mb-4" role="alert">
            {error}
          </div>
        )}

        <div className="row g-4">
          {cargando ? (
            <div className="col-12 text-center py-5">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
              <p className="text-muted">Cargando personajes...</p>
            </div>
          ) : personajes.length > 0 ? (
            personajes.map((p) => (
              <div key={p.id} className="col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4">
                  <img
                    src={p.image}
                    alt={`Retrato de ${p.name}`}
                    className="rounded-circle shadow mb-3 mx-auto"
                    loading="lazy"
                    decoding="async"
                    width={120}
                    height={120}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/120/ced4da/495057?text=Sin+imagen";
                    }}
                  />
                  <h3 className="h6 fw-bold mb-2">{p.name}</h3>
                  <p className="text-muted small mb-2">{p.species}{p.type ? ` — ${p.type}` : ""}</p>
                  <span 
                    className={`d-inline-block px-3 py-1 rounded-pill small ${ESTADO_COLORES[p.status] || ESTADO_COLORES.unknown}`}
                  >
                    {ESTADO_ETIQUETA[p.status] || p.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <p className="text-muted lead">No se encontraron personajes con ese nombre</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
