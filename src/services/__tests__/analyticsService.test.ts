import { describe, it, expect, vi, beforeEach } from 'vitest';
import { analyticsService } from '../analyticsService';
import { supabase } from '../supabase';

vi.mock('../supabase', () => {
  return {
    supabase: {
      from: vi.fn(),
    },
  };
});

describe('analyticsService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns metrics summary with exact day count for 7 days', async () => {
    const today = new Date().toISOString().split('T')[0];
    const mockData = [
      { page_key: 'home', view_date: today },
      { page_key: 'home', view_date: today },
      { page_key: 'project_detail', view_date: today },
    ];

    const mockOrder = vi.fn().mockResolvedValue({ data: mockData, error: null });
    const mockGte = vi.fn().mockReturnValue({ order: mockOrder });
    const mockSelect = vi.fn().mockReturnValue({ gte: mockGte });
    vi.mocked(supabase.from).mockReturnValue({ select: mockSelect } as any);

    const summary = await analyticsService.getMetricsSummary(7);

    expect(summary.dailyData).toHaveLength(7);
    expect(summary.totalViews).toBe(3);
    expect(summary.dailyAverage).toBeGreaterThan(0);
    expect(summary.peakDate?.views).toBe(3);
    expect(summary.pagesData).toHaveLength(2);
    expect(summary.pagesData[0].pageKey).toBe('home');
    expect(summary.pagesData[0].views).toBe(2);
  });

  it('returns metrics summary with exact day count for 30 days', async () => {
    const mockOrder = vi.fn().mockResolvedValue({ data: [], error: null });
    const mockGte = vi.fn().mockReturnValue({ order: mockOrder });
    const mockSelect = vi.fn().mockReturnValue({ gte: mockGte });
    vi.mocked(supabase.from).mockReturnValue({ select: mockSelect } as any);

    const summary = await analyticsService.getMetricsSummary(30);

    expect(summary.dailyData).toHaveLength(30);
    expect(summary.totalViews).toBe(0);
    expect(summary.dailyAverage).toBe(0);
    expect(summary.peakDate).toBeNull();
    expect(summary.pagesData).toHaveLength(0);
  });

  it('throws error when supabase query fails', async () => {
    const mockOrder = vi.fn().mockResolvedValue({
      data: null,
      error: { message: 'Database connection failed' },
    });
    const mockGte = vi.fn().mockReturnValue({ order: mockOrder });
    const mockSelect = vi.fn().mockReturnValue({ gte: mockGte });
    vi.mocked(supabase.from).mockReturnValue({ select: mockSelect } as any);

    await expect(analyticsService.getMetricsSummary(7)).rejects.toThrow();
  });
});
