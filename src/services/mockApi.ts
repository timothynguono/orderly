import productsSeed from '../data/sample-products.json'
import ordersSeed from '../data/sample-orders.json'
import customersSeed from '../data/sample-customers.json'

const STORAGE_KEY = 'orderly_data_v1'

type Data = {
  products: any[]
  orders: any[]
  customers: any[]
}

function load(): Data {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) return JSON.parse(raw) as Data

  const initial: Data = {
    products: productsSeed,
    orders: ordersSeed,
    customers: customersSeed,
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial))
  return initial
}

export const mockApi = {
  getProducts(): any[] {
    return load().products
  },
  getOrders(): any[] {
    return load().orders
  },
  getCustomers(): any[] {
    return load().customers
  },
  updateOrder(updated: any) {
    const data = load()
    data.orders = data.orders.map((o) => (o.id === updated.id ? updated : o))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return updated
  },
  upsertProduct(product: any) {
    const data = load()
    const idx = data.products.findIndex((p) => p.id === product.id)
    if (idx === -1) data.products.push(product)
    else data.products[idx] = product
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return product
  },
  deleteProduct(id: string) {
    const data = load()
    data.products = data.products.filter((p) => p.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  },
  reset() {
    localStorage.removeItem(STORAGE_KEY)
  },
}
