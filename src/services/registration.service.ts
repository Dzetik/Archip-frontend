import api from './api'

export interface RegistrationData {
  name: string
  email: string
  password: string
}

export const register = async (data: RegistrationData) => {
  const response = await api.post('/public/auth/register', data)

  return response.data
}