// Mock API service for simulating backend endpoints

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const mockApi = {
  // Authentication
  async login(email, password) {
    await delay(500) // Simulate network delay
    
    // Hardcoded credentials: admin/admin
    if (email === 'admin' && password === 'admin') {
      return {
        success: true,
        user: {
          name: 'Admin',
          email: 'admin@airquality.com'
        }
      }
    }
    
    return {
      success: false,
      error: 'Credenciales incorrectas'
    }
  },

  // Dashboard stats
  async getDashboardStats() {
    await delay(300)
    return {
      operationalEquipment: { value: '12/15', trend: 'up', change: '+2 esta semana' },
      activeAlerts: { value: '3', trend: 'stable', change: 'Sin cambios' },
      failurePredictions: { value: '2', trend: 'down', change: '-1 hoy' },
      systemEfficiency: { value: '94.2%', trend: 'up', change: '+1.2%' }
    }
  },

  // Alerts
  async getAlerts() {
    await delay(300)
    return [
      {
        id: 1,
        type: 'critical',
        title: 'Sensor PM2.5 - Equipo A-001',
        time: 'Hace 15 min',
        description: 'Probabilidad alta de falla en las próximas 24 horas',
        probability: '87%'
      },
      {
        id: 2,
        type: 'warning',
        title: 'Calibración Pendiente - Equipo B-003',
        time: 'Hace 2 horas',
        description: 'Requiere calibración preventiva',
        probability: '45%'
      },
      {
        id: 3,
        type: 'info',
        title: 'Mantenimiento Programado - Equipo C-002',
        time: 'Hace 4 horas',
        description: 'Mantenimiento rutinario completado',
        probability: 'Completado'
      }
    ]
  },

  // Equipment status
  async getEquipmentStatus() {
    await delay(300)
    return [
      { id: 1, name: 'Sensor A-001', icon: '🌡️', status: 'warning' },
      { id: 2, name: 'Sensor B-002', icon: '💨', status: 'online' },
      { id: 3, name: 'Sensor C-003', icon: '🌪️', status: 'online' },
      { id: 4, name: 'Sensor D-004', icon: '🌫️', status: 'offline' },
      { id: 5, name: 'Sensor E-005', icon: '🌡️', status: 'online' },
      { id: 6, name: 'Sensor F-006', icon: '💨', status: 'warning' }
    ]
  }
}

