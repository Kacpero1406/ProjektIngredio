import axios from 'axios';

const API_URL = '/api/auth';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export const authService = {
  login: async (data: LoginData) => {
    const response = await axios.post(`${API_URL}/login`, data);
    if (response.data.token) {
      localStorage.setItem('ingredio_token', response.data.token);
    }
    return response.data;
  },

  register: async (data: RegisterData) => {
    const response = await axios.post(`${API_URL}/register`, data);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('ingredio_token');
  },

  getToken: () => {
    return localStorage.getItem('ingredio_token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('ingredio_token');
  }
};
