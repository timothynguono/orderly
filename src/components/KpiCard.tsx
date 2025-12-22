import React from 'react';

export default function KpiCard({
  title,
  value,
  delta,
  className,
  icon,
}: {
  title: string;
  value: string;
  delta?: string;
  className?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 p-4 rounded-md shadow-sm h-48 md:h-56 lg:h-64 flex flex-col justify-center ${className || ''}`}
    >
      <div className="flex items-center space-x-4">
        {/* Icon slot */}
        {icon ? (
          <div className="flex-shrink-0" aria-hidden>
            {icon}
          </div>
        ) : null}

        <div className="flex-1">
          <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
          <div className="mt-2 text-3xl md:text-4xl font-semibold">{value}</div>
          {delta && <div className="text-sm text-green-500 mt-1">{delta}</div>}
        </div>
      </div>
    </div>
  );
}
