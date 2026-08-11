import { currentUser, policies, cases, documents, renewals, notifications } from '../features/clientPortal/mockData'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const fakeApi = {
  async login(email, password) {
    await delay(800)
    if (email && password) {
      return { success: true, user: currentUser, token: 'mock-jwt-token-asesorianm-2024' }
    }
    return { success: false, error: 'Credenciales incorrectas' }
  },

  async getUser() {
    await delay(200)
    return currentUser
  },

  async getPolicies() {
    await delay(400)
    return policies
  },

  async getPolicyById(id) {
    await delay(300)
    return policies.find((p) => p.id === id) || null
  },

  async getCases() {
    await delay(400)
    return cases
  },

  async getCaseById(id) {
    await delay(300)
    return cases.find((c) => c.id === id) || null
  },

  async getDocuments() {
    await delay(350)
    return documents
  },

  async getRenewals() {
    await delay(300)
    return renewals
  },

  async getNotifications() {
    await delay(200)
    return notifications
  },

  async getDashboardSummary() {
    await delay(500)
    return {
      activePolicies: policies.filter((p) => p.status === 'active').length,
      openCases: cases.filter((c) => c.status === 'progress' || c.status === 'open').length,
      upcomingRenewals: renewals.length,
      unreadNotifications: notifications.filter((n) => !n.read).length,
      totalPremium: policies
        .filter((p) => p.status === 'active')
        .reduce((sum, p) => sum + p.premium, 0),
    }
  },

  async submitContactForm(data) {
    await delay(1000)
    console.info('Contact form submitted (mock):', data)
    return { success: true }
  },

  async submitNewRequest(data) {
    await delay(800)
    console.info('New request submitted (mock):', data)
    return { success: true }
  },
}
