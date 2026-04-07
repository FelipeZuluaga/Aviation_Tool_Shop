import React, { useState, useEffect } from 'react';
import './Login.css';
import logo from '../assets/logo.png'; // Asegúrate de que esta ruta sea correcta

// Definimos las imágenes de fondo para el carrusel.
// He incluido algunas de aviación con tonos oscuros para que combine con el logo.
const backgrounds = [
  'https://images.unsplash.com/photo-1544016768-982d1554f0b9?q=80&w=2000&auto=format&fit=crop', // Hangar moderno oscuro
  'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=2000&auto=format&fit=crop', // Cabina técnica de avión
  'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=2000&auto=format&fit=crop', // Vista nocturna de pista con herramientas
  'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=2000&auto=format&fit=crop', // Primer plano técnico de un motor (toque de gris/verde oliva)
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentBg, setCurrentBg] = useState(0); // Estado para el fondo actual

  // Lógica del carrusel: cambia de fondo cada 7 segundos.
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prevBg) => (prevBg + 1) % backgrounds.length);
    }, 7000); // 7000 ms = 7 segundos por imagen
    return () => clearInterval(interval); // Limpieza al desmontar el componente
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", { email, password });
    // Aquí irá la lógica para conectar con tu backend
  };

  return (
    <div className="login-screen-container">
      
      {/* CAPA DE FONDO: Esta es la capa que tendrá el carrusel */}
      <div 
        className="background-carousel-overlay"
        style={{ backgroundImage: `url(${backgrounds[currentBg]})` }} // Cambiamos el fondo con inline style
      >
        {/* Un degradado oscuro para que el texto de aviación resalte */}
        <div className="dark-vignette"></div>
      </div>

      <form className="login-card" onSubmit={handleLogin}>
        <div className="logo-wrapper">
          <img src={logo} alt="Aviation Tools Logo" className="login-logo" />
        </div>
        
        <h2>AVIATION TOOLS</h2>
        <p className="subtitle">Gestión de Alquiler de Herramientas</p>
        
        <div className="input-group">
          <label>Correo electrónico</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@aviation.com"
            required 
          />
        </div>

        <div className="input-group">
          <label>Contraseña</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required 
          />
        </div>

        <button type="submit" className="login-btn">INICIAR SESIÓN</button>
      </form>
    </div>
  );
};

export default Login;