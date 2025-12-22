/* eslint-disable @typescript-eslint/no-explicit-any */
import productsSeed from '../data/sample-products.json';
import ordersSeed from '../data/sample-orders.json';
import customersSeed from '../data/sample-customers.json';
import suppliersSeed from '../data/sample-suppliers.json';

const STORAGE_KEY = 'orderly_data_v1';

type Data = {
  products: any[];
  orders: any[];
  customers: any[];
  suppliers: any[];
};

function load(): Data {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw) as Data;

  const initial: Data = {
    products: productsSeed,
    orders: ordersSeed,
    customers: customersSeed,
    suppliers: suppliersSeed,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

export const mockApi = {
  getProducts(): any[] {
    return load().products;
  },
  getSuppliers(): any[] {
    return load().suppliers;
  },
  upsertSupplier(supplier: any) {
    const data = load();
    const idx = data.suppliers.findIndex((s) => s.id === supplier.id);
    if (idx === -1) data.suppliers.push(supplier);
    else data.suppliers[idx] = supplier;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return supplier;
  },
  getOrders(): any[] {
    return load().orders;
  },
  getCustomers(): any[] {
    return load().customers;
  },
  updateOrder(updated: any) {
    const data = load();
    data.orders = data.orders.map((o) => (o.id === updated.id ? updated : o));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return updated;
  },
  upsertProduct(product: any) {
    const data = load();
    const idx = data.products.findIndex((p) => p.id === product.id);
    if (idx === -1) data.products.push(product);
    else data.products[idx] = product;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return product;
  },
  deleteProduct(id: string) {
    const data = load();
    data.products = data.products.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },
  reset() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
