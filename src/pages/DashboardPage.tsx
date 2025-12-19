import React from 'react'
import Layout from './_Layout'
import KpiCard from '../components/KpiCard'
import { mockApi } from '../services/mockApi'

export default function DashboardPage() {
  const orders = mockApi.getOrders()
  const products = mockApi.getProducts()

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0)
  const totalOrders = orders.length
  const pending = orders.filter((o) => o.status === 'Pending').length
  const activeProducts = products.filter((p) => p.status === 'active').length
  const lowStock = products.filter((p: any) => p.stock <= 5).length

  return (
    <Layout>
      <div className="p-1">
        <h1 className="text-3xl font-semibold mb-6">Orderly — Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Total revenue" value={`$${totalRevenue.toFixed(2)}`} />
          <KpiCard title="Total orders" value={`${totalOrders}`} />
          <KpiCard title="Pending orders" value={`${pending}`} />
          <KpiCard title="Active products" value={`${activeProducts}`} />
          <KpiCard title="Low-stock alerts" value={`${lowStock}`} />
        </div>
      </div>
    </Layout>
  )
}
