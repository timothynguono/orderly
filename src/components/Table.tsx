import React from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */

type Column<T> = {
  key: string;
  title: string;
  render?: (item: T) => React.ReactNode;
};

export default function Table<T extends { id: string }>(props: {
  columns: Column<T>[];
  data: T[];
  className?: string;
}) {
  const { columns, data, className } = props;
  return (
    <div
      className={`overflow-auto bg-white dark:bg-gray-800 rounded-md shadow-sm ${className || ''}`}
    >
      <table className="w-full min-w-[600px] table-auto">
        <thead className="text-left text-sm text-gray-500 dark:text-gray-300">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
              {columns.map((c) => (
                <td
                  key={c.key}
                  className="px-4 py-3 border-b border-gray-50 dark:border-gray-700 align-top"
                >
                  {c.render ? c.render(row) : (row as any)[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
