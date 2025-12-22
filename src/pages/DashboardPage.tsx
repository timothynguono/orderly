import React from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import Layout from './_Layout';
import KpiCard from '../components/KpiCard';
import { mockApi } from '../services/mockApi';
import {
  MoneyIcon,
  ChartIcon,
  CartIcon,
  CardIcon,
  BoxIcon,
  ClockIcon,
  WarningIcon,
  UsersIcon,
  RepeatIcon,
  StarIcon,
  TrophyIcon,
} from '../components/icons';

export default function DashboardPage() {
  const orders = mockApi.getOrders();
  const products = mockApi.getProducts();
  const customers = mockApi.getCustomers();

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const totalOrders = orders.length;
  const pending = orders.filter((o) => o.status === 'Pending').length;
  const activeProducts = products.filter((p) => p.status === 'active').length;
  const lowStock = products.filter((p: any) => p.stock <= 5).length;
  const totalCustomers = customers.length;
  const returningCustomers = customers.filter((c: any) => c.status === 'Returning').length;
  const vipCustomers = customers.filter((c: any) => c.status === 'VIP').length;

  const avgOrderValue = totalOrders ? totalRevenue / totalOrders : 0;
  const avgItemsPerOrder = totalOrders
    ? orders.reduce(
        (s, o) =>
          s + (o.items ? o.items.reduce((ss: number, it: any) => ss + (it.quantity || 0), 0) : 0),
        0,
      ) / totalOrders
    : 0;

  // top selling product (by quantity)
  const productCounts: Record<string, number> = {};
  orders.forEach((o) =>
    (o.items || []).forEach(
      (it: any) =>
        (productCounts[it.productId] = (productCounts[it.productId] || 0) + (it.quantity || 0)),
    ),
  );
  const topProductId = Object.entries(productCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const topProduct = products.find((p) => p.id === topProductId);

  // revenue last 30 days
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 1000 * 60 * 60 * 24 * 30);
  const revenueLast30 = orders.reduce((s, o) => {
    const d = new Date(o.date);
    return d >= thirtyDaysAgo ? s + (o.total || 0) : s;
  }, 0);

  return (
    <Layout>
      <div className="p-1">
        <h1 className="text-3xl font-semibold mb-6">Orderly — Dashboard</h1>
        {/* simple icon wrapper for emoji/SVG icons */}
        {/** Use emojis for quick visual differentiation; replace with SVGs if desired */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-6 gap-6  auto-rows-fr">
          {(() => {
            const Icon = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
              <div
                className={`w-12 h-12 md:w-14 md:h-14 rounded-lg ${bg} text-white flex items-center justify-center`}
              >
                {children}
              </div>
            );

            return (
              <>
                <KpiCard
                  title="Total revenue"
                  value={`$${totalRevenue.toFixed(2)}`}
                  icon={
                    <Icon bg="bg-blue-500">
                      <MoneyIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Revenue (30d)"
                  value={`$${revenueLast30.toFixed(2)}`}
                  icon={
                    <Icon bg="bg-indigo-500">
                      <ChartIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Total orders"
                  value={`${totalOrders}`}
                  icon={
                    <Icon bg="bg-emerald-500">
                      <CartIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Avg order value"
                  value={`$${avgOrderValue.toFixed(2)}`}
                  icon={
                    <Icon bg="bg-cyan-500">
                      <CardIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Avg items/order"
                  value={`${avgItemsPerOrder.toFixed(2)}`}
                  icon={
                    <Icon bg="bg-violet-500">
                      <BoxIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Pending orders"
                  value={`${pending}`}
                  icon={
                    <Icon bg="bg-yellow-500">
                      <ClockIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Active products"
                  value={`${activeProducts}`}
                  icon={
                    <Icon bg="bg-sky-500">
                      <BoxIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Low-stock alerts"
                  value={`${lowStock}`}
                  icon={
                    <Icon bg="bg-red-500">
                      <WarningIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Total customers"
                  value={`${totalCustomers}`}
                  icon={
                    <Icon bg="bg-lime-600">
                      <UsersIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Returning customers"
                  value={`${returningCustomers}`}
                  icon={
                    <Icon bg="bg-rose-500">
                      <RepeatIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="VIP customers"
                  value={`${vipCustomers}`}
                  icon={
                    <Icon bg="bg-amber-500">
                      <StarIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
                <KpiCard
                  title="Top product"
                  value={`${topProduct ? topProduct.name : '—'}`}
                  icon={
                    <Icon bg="bg-fuchsia-500">
                      <TrophyIcon className="w-6 h-6 md:w-7 md:h-7" />
                    </Icon>
                  }
                />
              </>
            );
          })()}
        </div>
      </div>
    </Layout>
  );
}
