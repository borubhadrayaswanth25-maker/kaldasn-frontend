import apiClient from './client'
import type { PrototypeRequestOut } from '../types'

export const submitPrototype = async (formData: FormData): Promise<PrototypeRequestOut> => {
  const { data } = await apiClient.post<PrototypeRequestOut>('/prototypes', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}
