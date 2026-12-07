import React from 'react';

function Avatar({ person, size = 100 }) {
  // Generamos una imagen de respaldo con el nombre de la persona
  const imageUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=0d6efd&color=fff&size=${size}`;
  
  return (
    <img
      className="avatar rounded-circle shadow border border-3 border-primary"
      src={imageUrl}
      alt={`Foto de ${person.name}`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      style={{ 
        objectFit: "cover", 
        transition: "transform 0.3s ease",
        willChange: "transform"
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.08)"}
      onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
    />
  );
}

export default function Profile() {
  const personas = [
    { size: 100, name: 'Katsuko Saruhashi' },
    { size: 80, name: 'Aklilu Lemma' },
    { size: 50, name: 'Lin Lanying' }
  ];

  return (
    <section className="py-5 min-vh-100 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-4 text-dark">
            Avatares con <span className="text-primary">Props</span>
          </h2>
          <p className="text-muted lead mt-2">Componentes reutilizables con propiedades</p>
        </div>

        <div className="d-flex flex-wrap justify-content-center align-items-center gap-5 gap-md-6">
          {personas.map((p) => (
            <div key={p.name} className="text-center p-4 rounded-4 bg-white shadow-sm">
              <Avatar person={p} size={p.size} />
              <p className="mt-3 fw-bold text-dark mb-0">{p.name}</p>
              <p className="text-muted small">{p.size}px</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
