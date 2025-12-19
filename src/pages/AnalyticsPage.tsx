import React, { useMemo } from 'react'
import Layout from './_Layout'
import ChartWrapper from '../components/ChartWrapper'
import { mockApi } from '../services/mockApi'

export default function AnalyticsPage() {
  const orders = mockApi.getOrders()
  const products = mockApi.getProducts()

  const revenueByDay = useMemo(() => {
    const map: Record<string, number> = {}
    orders.forEach((o) => {
      const d = new Date(o.date).toISOString().slice(0, 10)
      map[d] = (map[d] || 0) + (o.total || 0)
    })
    const labels = Object.keys(map).sort()
    return { labels, datasets: [{ label: 'Revenue', data: labels.map((l) => map[l]) }] }
  }, [orders])

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    orders.forEach((o) => counts[o.status] = (counts[o.status] || 0) + 1)
    return { labels: Object.keys(counts), datasets: [{ label: 'Orders', data: Object.values(counts) }] }
  }, [orders])

  return (
    <Layout>
      <div className="p-1">
        <h2 className="text-xl font-semibold mb-4">Analytics</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
            <h3 className="text-sm mb-2">Revenue over time</h3>
            <ChartWrapper data={revenueByDay} />
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
            <h3 className="text-sm mb-2">Orders by status</h3>
            <ChartWrapper type="bar" data={statusCounts} />
          </div>
        </div>
      </div>
    </Layout>
  )
}
