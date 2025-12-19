import React, { useMemo, useState } from 'react'
import Layout from './_Layout'
import Table from '../components/Table'
import { mockApi } from '../services/mockApi'
import Modal from '../components/Modal'
import Badge from '../components/Badge'

export default function OrdersPage() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<any | null>(null)

  const raw = mockApi.getOrders()

  const data = useMemo(() => {
    let d = [...raw]
    if (query) {
      const q = query.toLowerCase()
      d = d.filter((o) => o.id.toLowerCase().includes(q) || (o.customerName || '').toLowerCase().includes(q))
    }
    if (statusFilter) d = d.filter((o) => o.status === statusFilter)
    return d.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [raw, query, statusFilter])

  const columns = [
    { key: 'id', title: 'Order ID' },
    { key: 'customer', title: 'Customer', render: (r: any) => r.customerId },
    { key: 'items', title: 'Items', render: (r: any) => r.items.length },
    { key: 'total', title: 'Total', render: (r: any) => `$${r.total.toFixed(2)}` },
    {
      key: 'status',
      title: 'Status',
      render: (r: any) => {
        const color = r.status === 'Pending' ? 'yellow' : r.status === 'Paid' ? 'green' : 'gray'
        return <Badge color={color}>{r.status}</Badge>
      },
    },
    { key: 'date', title: 'Date', render: (r: any) => new Date(r.date).toLocaleString() },
    { key: 'actions', title: 'Actions', render: (r: any) => <button onClick={() => setSelected(r)} className="text-blue-600">View</button> },
  ]

  return (
    <Layout>
      <div className="p-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Orders</h2>
          <div className="flex items-center gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="px-3 py-2 rounded border" placeholder="Search orders or customer" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded border">
              <option value="">All</option>
              <option>Pending</option>
              <option>Paid</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Refunded</option>
            </select>
          </div>
        </div>

        <Table columns={columns} data={data} />

        <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? `Order ${selected.id}` : ''}>
          {selected && (
            <div>
              <div className="mb-3">Customer: {selected.customerId}</div>
              <div className="mb-3">Total: ${selected.total.toFixed(2)}</div>
              <div className="mb-3">
                Items:
                <ul className="ml-4 list-disc">
                  {selected.items.map((it: any) => (
                    <li key={it.productId}>{it.name} ×{it.quantity} — ${it.price.toFixed(2)}</li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="px-3 py-2 bg-yellow-500 text-white rounded" onClick={() => {}}>
                  Update status
                </button>
                <button className="px-3 py-2 bg-red-500 text-white rounded" onClick={() => {}}>
                  Cancel / Refund
                </button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  )
}
