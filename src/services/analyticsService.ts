import { supabase } from './supabase';

export interface DailyViewData {
  date: string;
  formattedDate: string;
  views: number;
}

export interface PageStatData {
  pageKey: string;
  label: string;
  views: number;
  percentage: number;
}

export interface MetricsSummary {
  totalViews: number;
  dailyAverage: number;
  peakDate: { date: string; views: number } | null;
  dailyData: DailyViewData[];
  pagesData: PageStatData[];
}

export const analyticsService = {
  /**
   * Obtém métricas agregadas dos últimos N dias (7, 30 ou 90 dias)
   */
  async getMetricsSummary(days: 7 | 30 | 90 = 30): Promise<MetricsSummary> {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (days - 1));
    const startDateStr = startDate.toISOString().split('T')[0];

    // Consultar visualizações a partir da data de início
    const { data, error } = await supabase
      .from('page_views')
      .select('page_key, view_date')
      .gte('view_date', startDateStr)
      .order('view_date', { ascending: true });

    if (error) {
      console.error('Erro ao consultar métricas:', error);
      throw error;
    }

    const records = data || [];
    const totalViews = records.length;

    // 1. Agrupar por data (preenchendo todos os dias do período, inclusive com 0)
    const dailyMap = new Map<string, number>();

    // Inicializar todos os dias com zero
    for (let i = 0; i < days; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + i);
      const dStr = d.toISOString().split('T')[0];
      dailyMap.set(dStr, 0);
    }

    // Contabilizar registros reais
    records.forEach((row) => {
      const dateKey = row.view_date;
      if (dailyMap.has(dateKey)) {
        dailyMap.set(dateKey, (dailyMap.get(dateKey) || 0) + 1);
      } else {
        dailyMap.set(dateKey, 1);
      }
    });

    let peakViews = 0;
    let peakDateStr = '';

    const dailyData: DailyViewData[] = Array.from(dailyMap.entries()).map(([dateStr, views]) => {
      if (views > peakViews) {
        peakViews = views;
        peakDateStr = dateStr;
      }

      // Formatar data para exibição (ex: 19/11)
      const parts = dateStr.split('-');
      const formattedDate = parts.length === 3 ? `${parts[2]}/${parts[1]}` : dateStr;

      return {
        date: dateStr,
        formattedDate,
        views,
      };
    });

    const dailyAverage = totalViews > 0 ? Math.round((totalViews / days) * 10) / 10 : 0;
    const peakDate = peakViews > 0 ? { date: peakDateStr, views: peakViews } : null;

    // 2. Agrupar por página/chave
    const pageMap = new Map<string, number>();
    records.forEach((row) => {
      const key = row.page_key || 'outros';
      pageMap.set(key, (pageMap.get(key) || 0) + 1);
    });

    const pageLabels: Record<string, string> = {
      home: 'Página Inicial (Home)',
      project_detail: 'Detalhes de Projeto',
      test_phase_2: 'Testes de Integração',
    };

    const pagesData: PageStatData[] = Array.from(pageMap.entries())
      .map(([pageKey, views]) => ({
        pageKey,
        label: pageLabels[pageKey] || pageKey,
        views,
        percentage: totalViews > 0 ? Math.round((views / totalViews) * 100) : 0,
      }))
      .sort((a, b) => b.views - a.views);

    return {
      totalViews,
      dailyAverage,
      peakDate,
      dailyData,
      pagesData,
    };
  },
};
