import React from 'react';

export const Catalogo = () => {
  const motos = [
    { id: 1, nombre: 'Apache 160', precio: '$9.299.000', imagen: '/APACHE160.webp', descripcion: 'Potencia y diseño deportivo' },
    { id: 2, nombre: 'Boxer C1000', precio: '$6.499.000', imagen: '/BOXER_C1000.webp', descripcion: 'Durabilidad y confianza' },
    { id: 3, nombre: 'DR 650', precio: '$12.899.000', imagen: '/DR650.webp', descripcion: 'Aventura todo terreno' },
    { id: 4, nombre: 'MRX-200', precio: '$7.199.000', imagen: '/MRX-200.webp', descripcion: 'Agilidad en la ciudad' },
    { id: 5, nombre: 'MT-09', precio: '$21.499.000', imagen: '/MT_09.webp', descripcion: 'Potencia de alto rendimiento' },
    { id: 6, nombre: 'NMAX 2026', precio: '$10.999.000', imagen: '/NMAX-2026.webp', descripcion: 'Confort y elegancia' },
    { id: 7, nombre: 'Pulsar 200', precio: '$8.799.000', imagen: '/PULSAR-200.webp', descripcion: 'Eficiencia y fuerza' },
    { id: 8, nombre: 'Raider 125', precio: '$5.499.000', imagen: '/RAIDER125.webp', descripcion: 'Economía y estilo' },
    { id: 9, nombre: 'XTZ 250', precio: '$9.999.000', imagen: '/xtz250.webp', descripcion: 'Versatilidad en todo camino' }
  ];

  return (
    <section className="py-5 min-vh-100 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-4">Catálogo de Motos</h2>
          <p className="text-muted lead">Encuentra la tuya</p>
        </div>
        
        <div className="row g-4">
          {motos.map(moto => (
            <div key={moto.id} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src={moto.imagen}
                  className="card-img-top p-3"
                  alt={`Imagen de moto ${moto.nombre}`}
                  loading="lazy"
                  decoding="async"
                  width={300}
                  height={200}
                  style={{ height: '250px', objectFit: 'contain' }}
                />
                <div className="card-body text-center">
                  <h3 className="h5 card-title fw-bold">{moto.nombre}</h3>
                  <p className="card-text text-muted small">{moto.descripcion}</p>
                  <p className="h5 text-primary fw-bold mt-2">{moto.precio}</p>
                </div>
                <div className="card-footer bg-white border-0 text-center pb-3">
                  <button className="btn btn-dark px-4">Ver detalles</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
