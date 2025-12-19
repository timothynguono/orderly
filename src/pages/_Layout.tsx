import React from 'react'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 p-4"> 
        <div className="text-xl font-bold mb-6">Orderly</div>
        <nav className="space-y-2 text-sm text-gray-700 dark:text-gray-200">
          <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Dashboard</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Orders</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Products</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Customers</a>
          <a href="#" className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Analytics</a>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
