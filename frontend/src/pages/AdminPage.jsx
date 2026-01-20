import { useState } from 'react';
import { addDisco,addMemoria,addMotherboard } from '../services/api';
import { useNavigate } from 'react-router-dom';
import '../styles/admin.css'; // Crearemos este CSS simple abajo

const AdminPage = () => {
  const [seccionActiva, setSeccionActiva] = useState(null); // 'motherboard', 'memoria', o 'disco'
  const navigate = useNavigate();

  // Estado único para manejar cualquier formulario
  const [formData, setFormData] = useState({});

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Función para cambiar de formulario y limpiar datos viejos
  const cambiarSeccion = (seccion) => {
    setSeccionActiva(seccion);
    setFormData({}); // Limpiamos el formulario al cambiar
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (seccionActiva === 'motherboard') await addMotherboard(formData);
      if (seccionActiva === 'memoria') await addMemoria(formData);
      if (seccionActiva === 'disco') await addDisco(formData);
      
      alert(`${seccionActiva.toUpperCase()} creado con éxito!`);
      navigate('/'); // Volver al home o limpiar
    } catch (error) {
      console.error(error);
      alert("Error al crear el componente");
    }
  };

  return (
    <div className="admin-container">
      <h1>Panel de Creación</h1>

      {/* OPCIÓN 1: MOTHERBOARD */}
      <div className="admin-section">
        <button className="section-btn" onClick={() => cambiarSeccion('motherboard')}>
          Creating Motherboard 🖥️
        </button>
        
        {seccionActiva === 'motherboard' && (
          <form onSubmit={handleSubmit} className="admin-form">
            <input name="marca" placeholder="Marca (ej. ASUS)" onChange={handleInputChange} required />
            <input name="modelo" placeholder="Modelo" onChange={handleInputChange} required />
            <input name="socket" placeholder="Socket (ej. AM4)" onChange={handleInputChange} required />
            <select name="tipo_memoria" onChange={handleInputChange} required>
                <option value="">Selecciona Tipo Memoria</option>
                <option value="DDR4">DDR4</option>
                <option value="DDR5">DDR5</option>
            </select>
            <input type="number" name="max_frecuencia" placeholder="Frecuencia Máx (MHz)" onChange={handleInputChange} required />
            <button type="submit" className="save-btn">Guardar Motherboard</button>
          </form>
        )}
      </div>

      {/* OPCIÓN 2: MEMORIA RAM */}
      <div className="admin-section">
        <button className="section-btn" onClick={() => cambiarSeccion('memoria')}>
          Crear Memoria RAM 💾
        </button>

        {seccionActiva === 'memoria' && (
          <form onSubmit={handleSubmit} className="admin-form">
            <input name="marca" placeholder="Marca" onChange={handleInputChange} required />
            <input name="modelo" placeholder="Modelo" onChange={handleInputChange} required />
            <select name="tipo" onChange={handleInputChange} required>
                <option value="">Tipo</option>
                <option value="DDR4">DDR4</option>
                <option value="DDR5">DDR5</option>
            </select>
            <input type="number" name="frecuencia" placeholder="Frecuencia (MHz)" onChange={handleInputChange} required />
            <input type="number" name="capacidad_gb" placeholder="Capacidad (GB)" onChange={handleInputChange} required />
            <button type="submit" className="save-btn">Guardar Memoria</button>
          </form>
        )}
      </div>

      {/* OPCIÓN 3: DISCO */}
      <div className="admin-section">
        <button className="section-btn" onClick={() => cambiarSeccion('disco')}>
          Crear Disco Duro / SSD 💿
        </button>

        {seccionActiva === 'disco' && (
          <form onSubmit={handleSubmit} className="admin-form">
            <input name="marca" placeholder="Marca" onChange={handleInputChange} required />
            <input name="modelo" placeholder="Modelo" onChange={handleInputChange} required />
            <select name="tipo" onChange={handleInputChange} required>
                <option value="">Tipo</option>
                <option value="HDD">HDD</option>
                <option value="SSD">SSD</option>
                <option value="NVMe">NVMe</option>
            </select>
            <input name="interfaz" placeholder="Interfaz (ej. SATA, M.2)" onChange={handleInputChange} required />
            <input type="number" name="capacidad_gb" placeholder="Capacidad (GB)" onChange={handleInputChange} required />
            <button type="submit" className="save-btn">Guardar Disco</button>
          </form>
        )}
      </div>

    </div>
  );
};

export default AdminPage;