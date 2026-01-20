import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css'; // Reutilizamos los estilos del login
import {Register as apiRegister} from "../services/apiAuth.js";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Enviamos el objeto completo: { username, email, password }
     const user =  await apiRegister(formData);
      console.log("created user" , user)
      alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
      navigate('/login'); // Redirigimos al login para que entre con su nueva cuenta

    } catch (error) {
      console.error("Error en registro:", error);
      alert("Hubo un error al registrarse. Intenta nuevamente.");
    }
  };

  return (
    <div className="login-container">
      <h2>Crear Cuenta</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Campo Nuevo: Username */}
        <input 
          type="text" 
          name="username"
          placeholder="Nombre de Usuario" 
          onChange={handleChange} 
          value={formData.username}
          required
        />

        <input 
          type="email" 
          name="email"
          placeholder="Email" 
          onChange={handleChange} 
          value={formData.email}
          required
        />

        <input 
          type="password" 
          name="password"
          placeholder="Contraseña" 
          onChange={handleChange} 
          value={formData.password}
          required
        />
        
        <div className="btn-group">
          <button type="submit">Registrarse</button>
          
          <button type="button" onClick={() => navigate('/login')}>
            Ya tengo cuenta
          </button>
        </div>

      </form>
    </div>
  );
};

export default Register;