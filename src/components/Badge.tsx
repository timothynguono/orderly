import React from 'react';

export default function Badge({
  children,
  color = 'gray',
}: {
  children: React.ReactNode;
  color?: string;
}) {
  const bg = {
    green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    red: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  }[color];
  return <span className={`px-2 py-1 rounded text-xs font-medium ${bg}`}>{children}</span>;
}
