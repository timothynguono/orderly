import React, { useEffect, useState } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import Layout from './_Layout';
import Table from '../components/Table';
import Pagination from '../components/Pagination';
import { mockApi } from '../services/mockApi';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  useEffect(() => setCustomers(mockApi.getCustomers()), []);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.max(1, Math.ceil(customers.length / pageSize));
  const paginated = customers.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => setPage((p) => Math.min(p, totalPages)), [totalPages]);

  const columns = [
    { key: 'name', title: 'Name', render: (r: any) => r.name },
    { key: 'email', title: 'Email', render: (r: any) => r.email },
    {
      key: 'totalOrders',
      title: 'Total orders',
      render: (r: any) => {
        const orders = mockApi.getOrders().filter((o) => o.customerId === r.id);
        return orders.length;
      },
    },
    {
      key: 'totalSpend',
      title: 'Total spend',
      render: (r: any) => {
        const orders = mockApi.getOrders().filter((o) => o.customerId === r.id);
        return `$${orders.reduce((s, o) => s + (o.total || 0), 0).toFixed(2)}`;
      },
    },
    { key: 'status', title: 'Status', render: (r: any) => r.status },
  ];

  return (
    <Layout>
      <div className="p-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Customers</h2>
        </div>

        <Table columns={columns} data={paginated} />
        <Pagination page={page} totalPages={totalPages} onPage={(p: number) => setPage(p)} />
      </div>
    </Layout>
  );
}
