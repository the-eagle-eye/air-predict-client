import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mockApi } from '../services/mockApi'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await mockApi.login(email, password)
      
      if (response.success) {
        login()
        navigate('/dashboard')
      } else {
        setError(response.error || 'Credenciales incorrectas. Por favor, verifique su usuario y contraseña.')
      }
    } catch (err) {
      setError('Error al iniciar sesión. Por favor, intente nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = () => {
    alert('Funcionalidad de recuperación de contraseña\n\nEn el sistema real, se enviaría un enlace de recuperación al correo registrado.')
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="logo">
          <h1>🌬️ AirQuality Pro</h1>
          <p>Sistema de Monitoreo Predictivo</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Correo Institucional</label>
            <input
              type="text"
              id="email"
              name="email"
              placeholder="admin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="forgot-password">
          <a href="#" onClick={(e) => { e.preventDefault(); handleForgotPassword(); }}>
            ¿Olvidó su contraseña?
          </a>
        </div>
      </div>
    </div>
  )
}

export default Login

