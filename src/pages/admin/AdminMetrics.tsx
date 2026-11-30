import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Calendar,
  Eye,
  TrendingUp,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { BarChart } from '../../components/analytics/BarChart';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { analyticsService, type MetricsSummary } from '../../services/analyticsService';

export const AdminMetrics: React.FC = () => {
  const [days, setDays] = useState<7 | 30 | 90>(30);
  const [metrics, setMetrics] = useState<MetricsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = async (period: 7 | 30 | 90) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyticsService.getMetricsSummary(period);
      setMetrics(data);
    } catch (err) {
      console.error('Falha ao carregar métricas:', err);
      setError('Não foi possível carregar os dados de métricas.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMetrics(days);
  }, [days]);

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header & Period Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-brand-400" />
            <span>Métricas de Visualização</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Contagem agregada de requisições de páginas com minimização estrita de dados (LGPD).
          </p>
        </div>

        {/* Period Selector Tabs */}
        <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-1">
          {([7, 30, 90] as const).map((period) => (
            <button
              key={period}
              onClick={() => setDays(period)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                days === period
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Últimos {period} dias
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner message="Consolidando métricas do período..." />
      ) : error ? (
        <div className="p-6 rounded-xl border border-red-900/50 bg-red-950/20 text-red-300 text-center space-y-2">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
          <p>{error}</p>
          <button
            onClick={() => loadMetrics(days)}
            className="text-xs text-brand-400 underline hover:text-brand-300"
          >
            Tentar novamente
          </button>
        </div>
      ) : metrics ? (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-medium text-slate-400">Total de Visualizações</span>
                <p className="text-3xl font-extrabold text-white mt-1">{metrics.totalViews}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Nos últimos {days} dias</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 text-brand-400">
                <Eye className="w-5 h-5" />
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-medium text-slate-400">Média Diária</span>
                <p className="text-3xl font-extrabold text-white mt-1">{metrics.dailyAverage}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Visualizações por dia</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 text-emerald-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 flex items-center justify-between">
              <div>
                <span className="text-xs font-medium text-slate-400">Pico de Acesso</span>
                <p className="text-2xl font-bold text-white mt-1">
                  {metrics.peakDate ? `${metrics.peakDate.views} views` : '0 views'}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {metrics.peakDate ? `Em ${metrics.peakDate.date}` : 'Sem registros'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800 text-amber-400">
                <Calendar className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Gráfico Diário */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Distribuição Diária de Visualizações</span>
              </h2>
              <span className="text-xs text-slate-400">Janela de {days} dias</span>
            </div>

            <BarChart data={metrics.dailyData} />
          </div>

          {/* Detalhamento por Página / Seção */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
            <h2 className="text-base font-bold text-white">Visualizações por Página e Seção</h2>

            {metrics.pagesData.length > 0 ? (
              <div className="divide-y divide-slate-800/80">
                {metrics.pagesData.map((page) => (
                  <div key={page.pageKey} className="py-3 flex items-center justify-between">
                    <div className="min-w-0 pr-4">
                      <span className="font-semibold text-sm text-slate-200">{page.label}</span>
                      <span className="ml-2 font-mono text-[11px] text-slate-500">({page.pageKey})</span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="w-24 sm:w-32 bg-slate-800 h-2 rounded-full overflow-hidden hidden sm:block">
                        <div
                          style={{ width: `${page.percentage}%` }}
                          className="bg-brand-500 h-full rounded-full"
                        />
                      </div>
                      <span className="text-sm font-bold text-white font-mono">{page.views}</span>
                      <span className="text-xs text-slate-400 w-10 text-right">{page.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 py-4 text-center">
                Ainda não há visualizações registradas no período selecionado.
              </p>
            )}
          </div>

          {/* Política de Privacidade e Metodologia (LGPD Compliance) */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-5 space-y-2">
            <div className="flex items-center gap-2 text-slate-200 font-semibold text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Metodologia & Privacidade por Design (LGPD)</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              As métricas acima contabilizam <strong>requisições agregadas de visualização de página</strong> e não devem ser interpretadas como pessoas únicas. Para preservar integralmente a privacidade dos visitantes, o sistema <strong>não coleta nem armazena</strong> endereços IP brutos, impressões digitais de navegador (fingerprints), identificadores de cookies persistentes ou dados cadastrais.
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
};
