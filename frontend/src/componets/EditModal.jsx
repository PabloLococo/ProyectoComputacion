import React, { useState, useEffect } from 'react';
import '../styles/EditModal.css';


const EditModal = ({ item, categoria, onClose, onSave }) => {
  const [formData, setFormData] = useState({});

  // Cargar los datos del item al abrir el modal
  useEffect(() => {
    if (item) {
      setFormData({ ...item });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Intentamos convertir a número si es posible (para frecuencias, precios, etc.)
    setFormData({
      ...formData,
      [name]: isNaN(value) ? value : Number(value)
    });

  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(categoria, formData); // Enviamos los datos actualizados al padre
  };

  if (!item) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Editar {categoria.toUpperCase()}</h2>
        <form onSubmit={handleSubmit}>
          {Object.keys(formData).map((key) => {
            // No permitimos editar el ID ni campos de sistema de MongoDB
            if (key === '_id' || key === '__v') return null;

            return (
              <div key={key} className="form-group">
                <label>{key.replace('_', ' ')}:</label>
                <input
                  type="text"
                  name={key}
                  value={formData[key] || ''}
                  onChange={handleChange}
                />
              </div>
            );
          })}
          
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">Cancelar</button>
            <button type="submit" className="btn-save">Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;