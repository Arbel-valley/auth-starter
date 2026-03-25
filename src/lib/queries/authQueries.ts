import { apiClient } from '../axios'

export interface User {
  name: string
  email: string
}

export interface LoginResponse {
  token: string
  user: User
}

// Passed to useQuery — fetches the current logged-in user
export const getCurrentUser = async (): Promise<User> => {
  const response = await apiClient.get('/auth/me')
  return response.data
}

// Passed to useMutation — sends login credentials
export const loginUser = async (credentials: {
  email: string
  password: string
}): Promise<LoginResponse> => {
  const response = await apiClient.post('/auth/login', credentials)
  return response.data
}

// Passed to useMutation — sends registration data
export const registerUser = async (data: {
  name: string
  email: string
  password: string
}): Promise<{ message: string }> => {
  const response = await apiClient.post('/auth/register', data)
  return response.data
}

export interface Product {
  id: number
  title: string
  price: number
  category: string
  image: string
}

// This calls an external API, not your own backend — no auth header needed
export const getProducts = async (): Promise<Product[]> => {
  {/* error message if the products request fails */}
  // throw new Error("Simulasi Error: Gagal mengambil data produk!");

  {/* empty state message if the product list is empty */}

  // return [];

  const response = await apiClient.get('https://fakestoreapi.com/products', {
    baseURL: '', // override the /api baseURL for external calls
  })
  return response.data
}