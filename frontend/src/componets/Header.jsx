// src/Header.jsx
import { Link } from 'react-router-dom';
import '../styles/header.css';
import { useAuth } from '../context/AuthContext';
const Header = () => {

  const {user,logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="main-header">
      {/* Lado Izquierdo: Logo o Nombre */}
      <div className="logo">
        <span role="img" aria-label="pc">🖥️</span> PC Builder Zone
      </div>

      {/* Lado Derecho: Navegación */}
      <nav className="nav-links">
        {/* Enlace al Home (aunque ya estemos ahí, es buena práctica tenerlo) */}
        <Link to="/" className="nav-item">Inicio</Link>
        {user && <Link to="/admin" className="admin-link">Administrar</Link>}
        <Link to="/login">
          <button className="btn-login-header">
            Login
          </button>
        </Link>

        {/* Botón de Salir */}
        <button onClick={handleLogout} className="btn-logout-header">
          Cerrar Sesión
        </button>
      </nav>
    </header>
  );
};

export default Header;