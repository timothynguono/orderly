import React from 'react';

export default function DateRangeSelector({
  value,
  onChange,
}: {
  value: number;
  onChange: (days: number) => void;
}) {
  const options = [7, 30, 90, 365];
  return (
    <div className="flex items-center gap-2">
      {options.map((d) => (
        <button
          key={d}
          onClick={() => onChange(d)}
          className={`px-3 py-1 rounded ${value === d ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
        >
          {d === 365 ? '1y' : `${d}d`}
        </button>
      ))}
      <button
        onClick={() => onChange(0)}
        className={`px-3 py-1 rounded ${value === 0 ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
      >
        All
      </button>
    </div>
  );
}
