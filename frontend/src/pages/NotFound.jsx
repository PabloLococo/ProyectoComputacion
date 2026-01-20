// src/NotFound.jsx
import { Link } from 'react-router-dom';
import '../styles/notFound.css'; // Opcional: para estilos específicos

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px', color: 'white' }}>
      <h1 style={{ fontSize: '4rem', color: '#ff4444' }}>404</h1>
      <h3>Ups, página no encontrada</h3>
      <p>Parece que te perdiste buscando componentes.</p>
      
      <br />
      
      {/* Usamos Link en lugar de a href para no recargar la página */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <button style={{ 
            padding: '10px 20px', 
            cursor: 'pointer', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px' 
        }}>
          Volver al Inicio
        </button>
      </Link>
    </div>
  );
};

export default NotFound;