import React from 'react';
import type { DailyViewData } from '../../services/analyticsService';

interface BarChartProps {
  data: DailyViewData[];
}

export const BarChart: React.FC<BarChartProps> = ({ data }) => {
  const maxViews = Math.max(...data.map((d) => d.views), 1);

  return (
    <div className="w-full space-y-3" role="region" aria-label="Gráfico de visualizações diárias">
      {/* Chart Canvas */}
      <div className="h-56 sm:h-64 w-full flex items-end gap-1 sm:gap-2 pt-6 pb-2 px-1 border-b border-slate-800 overflow-x-auto">
        {data.map((item) => {
          const heightPercent = Math.max(Math.round((item.views / maxViews) * 100), item.views > 0 ? 8 : 2);

          return (
            <div
              key={item.date}
              className="flex-1 min-w-[12px] sm:min-w-[18px] max-w-[40px] flex flex-col items-center justify-end h-full group relative cursor-pointer"
            >
              {/* Tooltip on Hover */}
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 bg-slate-800 text-slate-100 text-[11px] font-medium py-1 px-2 rounded-md shadow-xl border border-slate-700 whitespace-nowrap">
                <span className="font-semibold text-brand-400">{item.views}</span> {item.views === 1 ? 'visita' : 'visitas'} ({item.formattedDate})
              </div>

              {/* Bar */}
              <div
                style={{ height: `${heightPercent}%` }}
                className={`w-full rounded-t-md transition-all duration-300 ${
                  item.views > 0
                    ? 'bg-gradient-to-t from-brand-600 to-brand-400 group-hover:brightness-125'
                    : 'bg-slate-800/40 group-hover:bg-slate-700/60'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* X-axis labels (Sampled for legibility) */}
      <div className="flex justify-between text-[11px] font-mono text-slate-500 px-1">
        <span>{data[0]?.formattedDate}</span>
        {data.length > 10 && (
          <span>{data[Math.floor(data.length / 2)]?.formattedDate}</span>
        )}
        <span>{data[data.length - 1]?.formattedDate}</span>
      </div>
    </div>
  );
};
