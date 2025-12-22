import React, { useMemo, useState, useEffect } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import Layout from './_Layout';
import Table from '../components/Table';
import { mockApi } from '../services/mockApi';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import Pagination from '../components/Pagination';
import { useToast } from '../components/ToastProvider';

export default function OrdersPage() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<any | null>(null);
  const [orders, setOrders] = useState<any[]>(() => mockApi.getOrders());
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [sortBy, setSortBy] = useState<'date' | 'total'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    setOrders(mockApi.getOrders());
  }, []);

  const filtered = useMemo(() => {
    let d = [...orders];
    if (query) {
      const q = query.toLowerCase();
      d = d.filter(
        (o) => o.id.toLowerCase().includes(q) || (o.customerId || '').toLowerCase().includes(q),
      );
    }
    if (statusFilter) d = d.filter((o) => o.status === statusFilter);
    d.sort((a, b) => {
      const mul = sortDir === 'asc' ? 1 : -1;
      if (sortBy === 'date') return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
      return mul * ((a.total || 0) - (b.total || 0));
    });
    return d;
  }, [orders, query, statusFilter, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toast = useToast();

  const columns = [
    { key: 'id', title: 'Order ID' },
    { key: 'customer', title: 'Customer', render: (r: any) => r.customerId },
    { key: 'items', title: 'Items', render: (r: any) => r.items.length },
    { key: 'total', title: 'Total', render: (r: any) => `$${r.total.toFixed(2)}` },
    {
      key: 'status',
      title: 'Status',
      render: (r: any) => {
        const color = r.status === 'Pending' ? 'yellow' : r.status === 'Paid' ? 'green' : 'gray';
        return (
          <div className="flex items-center gap-2">
            <Badge color={color}>{r.status}</Badge>
            {r.shippingDelayDays > 1 && <Badge color="red">+{r.shippingDelayDays}d delay</Badge>}
          </div>
        );
      },
    },
    { key: 'date', title: 'Date', render: (r: any) => new Date(r.date).toLocaleString() },
    {
      key: 'actions',
      title: 'Actions',
      render: (r: any) => (
        <button onClick={() => setSelected(r)} className="text-blue-600">
          View
        </button>
      ),
    },
  ];

  return (
    <Layout>
      <div className="p-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Orders</h2>
          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-3 py-2 rounded border"
              placeholder="Search orders or customer"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded border"
            >
              <option value="">All</option>
              <option>Pending</option>
              <option>Paid</option>
              <option>Shipped</option>
              <option>Delivered</option>
              <option>Refunded</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <div className="text-sm text-gray-600 dark:text-gray-300">Sort:</div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-2 py-1 rounded border"
          >
            <option value="date">Date</option>
            <option value="total">Total</option>
          </select>
          <select
            value={sortDir}
            onChange={(e) => setSortDir(e.target.value as any)}
            className="px-2 py-1 rounded border"
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
        </div>

        <Table columns={columns} data={paginated} />
        <Pagination page={page} totalPages={totalPages} onPage={(p) => setPage(p)} />

        <Modal
          open={!!selected}
          onClose={() => setSelected(null)}
          title={selected ? `Order ${selected.id}` : ''}
        >
          {selected && (
            <div>
              <div className="mb-3">Customer: {selected.customerId}</div>
              <div className="mb-3">Total: ${selected.total.toFixed(2)}</div>
              <div className="mb-3">
                Items:
                <ul className="ml-4 list-disc">
                  {selected.items.map((it: any) => (
                    <li key={it.productId}>
                      {it.name} ×{it.quantity} — ${it.price.toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-3">Fulfillment: {selected.fulfillmentStatus}</div>
              {selected.shippingDelayDays > 0 && (
                <div className="mb-3 text-sm text-red-600">
                  Shipping delay: {selected.shippingDelayDays} days
                </div>
              )}
              <div className="flex gap-2 mt-4">
                <select
                  className="px-2 py-1 border rounded"
                  value={selected.status}
                  onChange={(e) => setSelected({ ...selected, status: e.target.value })}
                >
                  <option>Pending</option>
                  <option>Paid</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Refunded</option>
                </select>
                <button
                  className="px-3 py-2 bg-yellow-500 text-white rounded"
                  onClick={() => {
                    mockApi.updateOrder(selected);
                    setOrders(mockApi.getOrders());
                    toast.show('Order updated', 'success');
                    setSelected(null);
                  }}
                >
                  Save
                </button>
                <button
                  className="px-3 py-2 bg-red-500 text-white rounded"
                  onClick={() => {
                    const updated = {
                      ...selected,
                      status: 'Refunded',
                      fulfillmentStatus: 'Refunded',
                    };
                    mockApi.updateOrder(updated);
                    setOrders(mockApi.getOrders());
                    toast.show('Order refunded', 'success');
                    setSelected(null);
                  }}
                >
                  Cancel / Refund
                </button>
                <div className="ml-3">
                  <label className="text-xs">Fulfillment</label>
                  <select
                    value={selected.fulfillmentStatus}
                    onChange={(e) =>
                      setSelected({ ...selected, fulfillmentStatus: e.target.value })
                    }
                    className="ml-2 px-2 py-1 border rounded"
                  >
                    <option>Awaiting supplier</option>
                    <option>In transit</option>
                    <option>Delivered</option>
                    <option>Returned</option>
                  </select>
                </div>
                <div className="ml-3">
                  <label className="text-xs">Shipping delay days</label>
                  <input
                    type="number"
                    value={selected.shippingDelayDays || 0}
                    onChange={(e) =>
                      setSelected({ ...selected, shippingDelayDays: Number(e.target.value) })
                    }
                    className="ml-2 px-2 py-1 border rounded w-20"
                  />
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  );
}
