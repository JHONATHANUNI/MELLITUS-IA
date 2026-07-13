import axios from 'axios'

// Placeholder service file for backend API calls.
// Add actual API functions here.

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? ''
})
