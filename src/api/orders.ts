import apiClient from './client'
import type { OrderCreate, OrderOut } from '../types'

export const createOrder = async (order: OrderCreate): Promise<OrderOut> => {
  const { data } = await apiClient.post<OrderOut>('/orders', order)
  return data
}

export const getOrder = async (id: number): Promise<OrderOut> => {
  const { data } = await apiClient.get<OrderOut>(`/orders/${id}`)
  return data
}
