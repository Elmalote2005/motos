import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Componentes de layout
import { Header } from './features/landing/components/Header.jsx';
import { Footer } from './features/landing/components/Footer.jsx';

// Páginas del sitio
import { Main } from './features/landing/components/Main.jsx';
import { Catalogo } from './features/landing/components/Catalogo.jsx';
import { Nosotros } from './features/landing/components/Nosotros.jsx';
import { Contacto } from './features/landing/components/Contacto.jsx';
import { Rickandmorty } from './features/landing/components/Rickandmorty.jsx';

// Páginas de autenticación
import { Login } from './features/auth/components/Login.jsx';
import { Registro } from './features/auth/components/Registro.jsx';
import { Recuperar } from './features/auth/components/Recuperar.jsx';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Rutas públicas principales */}
        <Route path="/" element={<Main />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/rickandmorty" element={<Rickandmorty />} />
        
        {/* Rutas de autenticación */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/recuperar" element={<Recuperar />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
