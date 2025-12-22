import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const link = (to: string, label: string) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-gray-100 dark:bg-gray-700 font-medium' : ''}`
      }
    >
      {label}
    </NavLink>
  );

  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 p-4 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="text-xl font-bold">Orderly</div>
          <button
            onClick={() => setDark((d) => !d)}
            className="text-sm px-2 py-1 rounded bg-gray-100 dark:bg-gray-700"
          >
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
        <nav className="space-y-2 text-sm text-gray-700 dark:text-gray-200">
          {link('/', 'Dashboard')}
          {link('/orders', 'Orders')}
          {link('/products', 'Products')}
          {link('/customers', 'Customers')}
          {link('/analytics', 'Analytics')}
          {link('/suppliers', 'Suppliers')}
          {link('/settings', 'Settings')}
        </nav>
      </aside>
      <main className="ml-64 p-6">{children}</main>
    </div>
  );
}
