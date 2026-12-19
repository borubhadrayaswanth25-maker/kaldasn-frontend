import apiClient from './client'
import type { Product } from '../types'

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>('/products')
  return data
}

export const getProduct = async (id: number): Promise<Product> => {
  const { data } = await apiClient.get<Product>(`/products/${id}`)
  return data
}
