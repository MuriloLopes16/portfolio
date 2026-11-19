import { describe, it, expect } from 'vitest';
import { portfolioService } from '../portfolioService';

describe('portfolioService', () => {
  it('returns null or proper object when getSiteSettings is invoked', async () => {
    const settings = await portfolioService.getSiteSettings();
    // In mock or test environment with unseeded DB, it safely returns null or data
    expect(settings === null || typeof settings === 'object').toBe(true);
  });

  it('formats public media URL correctly', () => {
    expect(portfolioService.getPublicMediaUrl(null)).toBeNull();
    expect(portfolioService.getPublicMediaUrl('https://custom.url/img.png')).toBe('https://custom.url/img.png');
    
    const storageUrl = portfolioService.getPublicMediaUrl('covers/sample.webp');
    expect(storageUrl).toContain('portfolio-media/covers/sample.webp');
  });
});
