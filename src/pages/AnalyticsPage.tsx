import React, { useMemo, useState } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import Layout from './_Layout';
import ChartWrapper from '../components/ChartWrapper';
import { mockApi } from '../services/mockApi';
import DateRangeSelector from '../components/DateRangeSelector';

export default function AnalyticsPage() {
  const orders = mockApi.getOrders();
  const [rangeDays, setRangeDays] = useState(30);

  const cutoff = useMemo(() => {
    if (!rangeDays) return null;
    const d = new Date();
    d.setDate(d.getDate() - rangeDays);
    return d;
  }, [rangeDays]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => (cutoff ? new Date(o.date) >= cutoff : true));
  }, [orders, cutoff]);

  const revenueByDay = useMemo(() => {
    const map: Record<string, number> = {};
    filteredOrders.forEach((o) => {
      const d = new Date(o.date).toISOString().slice(0, 10);
      map[d] = (map[d] || 0) + (o.total || 0);
    });
    const labels = Object.keys(map).sort();
    return { labels, datasets: [{ label: 'Revenue', data: labels.map((l) => map[l]) }] };
  }, [filteredOrders]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredOrders.forEach((o) => (counts[o.status] = (counts[o.status] || 0) + 1));
    return {
      labels: Object.keys(counts),
      datasets: [{ label: 'Orders', data: Object.values(counts) }],
    };
  }, [filteredOrders]);

  const bestSellers = useMemo(() => {
    const map: Record<string, { name: string; qty: number; revenue: number }> = {};
    filteredOrders.forEach((o) => {
      (o.items || []).forEach((it: any) => {
        const key = it.productId || it.name;
        map[key] = map[key] || { name: it.name, qty: 0, revenue: 0 };
        map[key].qty += it.quantity || 0;
        map[key].revenue += (it.quantity || 0) * (it.price || 0);
      });
    });
    const rows = Object.values(map)
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 10);
    return {
      labels: rows.map((r) => r.name),
      datasets: [{ label: 'Units sold', data: rows.map((r) => r.qty) }],
    };
  }, [filteredOrders]);

  return (
    <Layout>
      <div className="p-1">
        <h2 className="text-xl font-semibold mb-4">Analytics</h2>
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600 dark:text-gray-300">Date range</div>
          <DateRangeSelector value={rangeDays} onChange={setRangeDays} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
            <h3 className="text-sm mb-2">Revenue over time</h3>
            <ChartWrapper data={revenueByDay} />
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
            <h3 className="text-sm mb-2">Orders by status</h3>
            <ChartWrapper type="bar" data={statusCounts} />
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-sm">
            <h3 className="text-sm mb-2">Best-selling products</h3>
            <ChartWrapper type="bar" data={bestSellers} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
