import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mockApi } from '../services/mockApi'
import './Dashboard.css'

function Dashboard() {
  const [stats, setStats] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [equipment, setEquipment] = useState([])
  const [alertFilter, setAlertFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadDashboardData()
    
    // Simulate real-time updates every 30 seconds
    const interval = setInterval(() => {
      loadDashboardData()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsData, alertsData, equipmentData] = await Promise.all([
        mockApi.getDashboardStats(),
        mockApi.getAlerts(),
        mockApi.getEquipmentStatus()
      ])
      
      setStats(statsData)
      setAlerts(alertsData)
      setEquipment(equipmentData)
      setLoading(false)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const filteredAlerts = alertFilter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === alertFilter)

  const getStatusText = (status) => {
    const statusMap = {
      online: 'Operativo',
      warning: 'Advertencia',
      offline: 'Fuera de línea'
    }
    return statusMap[status] || status
  }

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div>Cargando dashboard...</div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="header">
        <h1>🌬️ AirQuality Pro - Dashboard</h1>
        <div className="user-info">
          <span>Bienvenido, Admin</span>
          <button onClick={handleLogout} className="logout-btn">
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="container">
        {/* Estadísticas principales */}
        <div className="stats-grid">
          <div className="stat-card healthy">
            <h3>Equipos Operativos</h3>
            <div className="value">{stats?.operationalEquipment.value}</div>
            <div className={`trend ${stats?.operationalEquipment.trend}`}>
              {stats?.operationalEquipment.trend === 'up' && '↗ '}
              {stats?.operationalEquipment.trend === 'down' && '↘ '}
              {stats?.operationalEquipment.trend === 'stable' && '→ '}
              {stats?.operationalEquipment.change}
            </div>
          </div>
          <div className="stat-card warning">
            <h3>Alertas Activas</h3>
            <div className="value">{stats?.activeAlerts.value}</div>
            <div className={`trend ${stats?.activeAlerts.trend}`}>
              {stats?.activeAlerts.trend === 'up' && '↗ '}
              {stats?.activeAlerts.trend === 'down' && '↘ '}
              {stats?.activeAlerts.trend === 'stable' && '→ '}
              {stats?.activeAlerts.change}
            </div>
          </div>
          <div className="stat-card critical">
            <h3>Predicciones de Falla</h3>
            <div className="value">{stats?.failurePredictions.value}</div>
            <div className={`trend ${stats?.failurePredictions.trend}`}>
              {stats?.failurePredictions.trend === 'up' && '↗ '}
              {stats?.failurePredictions.trend === 'down' && '↘ '}
              {stats?.failurePredictions.trend === 'stable' && '→ '}
              {stats?.failurePredictions.change}
            </div>
          </div>
          <div className="stat-card info">
            <h3>Eficiencia del Sistema</h3>
            <div className="value">{stats?.systemEfficiency.value}</div>
            <div className={`trend ${stats?.systemEfficiency.trend}`}>
              {stats?.systemEfficiency.trend === 'up' && '↗ '}
              {stats?.systemEfficiency.trend === 'down' && '↘ '}
              {stats?.systemEfficiency.trend === 'stable' && '→ '}
              {stats?.systemEfficiency.change}
            </div>
          </div>
        </div>

        <div className="main-content">
          {/* Gráficas de predicciones */}
          <div className="chart-section">
            <h2>📈 Tendencias de Predicción de Fallas</h2>
            <div className="chart-placeholder">
              📊 Gráfica de Machine Learning<br />
              <small>Mostrando predicciones de fallas en los próximos 7 días</small>
            </div>
          </div>

          {/* Panel de alertas */}
          <div className="alerts-section">
            <h2>🚨 Alertas en Tiempo Real</h2>
            
            <div className="filter-tabs">
              <div 
                className={`filter-tab ${alertFilter === 'all' ? 'active' : ''}`}
                onClick={() => setAlertFilter('all')}
              >
                Todas
              </div>
              <div 
                className={`filter-tab ${alertFilter === 'critical' ? 'active' : ''}`}
                onClick={() => setAlertFilter('critical')}
              >
                Críticas
              </div>
              <div 
                className={`filter-tab ${alertFilter === 'warning' ? 'active' : ''}`}
                onClick={() => setAlertFilter('warning')}
              >
                Advertencias
              </div>
            </div>

            {filteredAlerts.map((alert) => (
              <div key={alert.id} className={`alert-item ${alert.type}`}>
                <div className="alert-header">
                  <div className="alert-title">{alert.title}</div>
                  <div className="alert-time">{alert.time}</div>
                </div>
                <div className="alert-description">{alert.description}</div>
                <div className={`alert-probability ${alert.type}`}>
                  {alert.type === 'info' ? 'Completado' : `Probabilidad: ${alert.probability}`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Estado de equipos */}
        <div className="equipment-status">
          <h2>🔧 Estado de Equipos de Medición</h2>
          <div className="equipment-grid">
            {equipment.map((item) => (
              <div key={item.id} className="equipment-card">
                <div className="equipment-icon">{item.icon}</div>
                <div className="equipment-name">{item.name}</div>
                <div className={`equipment-status-indicator status-${item.status}`}>
                  {getStatusText(item.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

