import React from 'react'

export default function KpiCard({ title, value, delta }: { title: string; value: string; delta?: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-md shadow-sm">
      <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      {delta && <div className="text-sm text-green-500 mt-1">{delta}</div>}
    </div>
  )
}
