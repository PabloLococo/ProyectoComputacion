import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Importar esto
import '../styles/login.css';
import { useAuth } from "../context/AuthContext"
import { login as apiLogin } from "../services/apiAuth.js"

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  // 2. Inicializar el hook de navegación
  const navigate = useNavigate();

  const { login: loginContext } = useAuth()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await apiLogin(formData.email, formData.password)

      const { token, email } = response

      loginContext({ email, token })

      console.log("Login exitoso, redirigiendo...");
      navigate('/'); 

    } catch (error) {
      console.error("Error en login:", error)
      alert("Credenciales incorrectas") 
    }
  }

  return (
    // ... (el resto de tu JSX queda igual)
    <div className="login-container">
      <h2>Bienvenido a PC Builder</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          value={formData.email}
        />
        <input type="password"
          name="password"
          placeholder="Contraseña"
          onChange={handleChange}
          value={formData.password} />

        <div className="btn-group">
          <button>Loguearse</button>
          <button type="button" onClick={() => navigate('/register')}> {/* También puedes usar navigate aquí */}
            Registrarse
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;