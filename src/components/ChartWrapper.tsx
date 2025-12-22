import React, { useEffect, useRef } from 'react';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export default function ChartWrapper({
  type = 'line',
  data,
  options,
}: {
  type?: any;
  data: any;
  options?: any;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(ref.current, { type, data, options });
    return () => chartRef.current?.destroy();
  }, [type, JSON.stringify(data)]);

  return <canvas ref={ref} />;
}
