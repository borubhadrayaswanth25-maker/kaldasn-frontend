export interface Product {
  id: number
  name: string
  description: string | null
  price: number
  category: string | null
  image_url: string | null
  model_url: string | null
  in_stock: boolean
  material: string | null
  color_options: string | null
  significance: string | null
  specs: string | null
}

export interface OrderItem {
  product_id: number
  quantity: number
  unit_price: number
  color?: string
}

export interface CartItem extends OrderItem {
  name: string
  image_url: string | null
}

export interface OrderCreate {
  customer_name: string
  customer_email: string
  customer_phone?: string
  shipping_address: string
  items: OrderItem[]
}

export interface OrderOut {
  id: number
  customer_name: string
  customer_email: string
  customer_phone: string | null
  shipping_address: string
  total_amount: number
  status: string
  created_at: string
  items: OrderItem[]
}

export interface PrototypeRequestOut {
  id: number
  name: string
  email: string
  phone: string | null
  company: string | null
  description: string
  status: string
  created_at: string
}
