import { describe, it, expect } from 'vitest';
import { adminService } from '../adminService';

describe('adminService file validations', () => {
  it('rejects files larger than 5MB', async () => {
    // Create dummy file larger than 5MB (6MB)
    const largeFile = new File([new ArrayBuffer(6 * 1024 * 1024)], 'large-file.png', {
      type: 'image/png',
    });

    const result = await adminService.uploadMedia(largeFile, 'covers');
    expect(result.path).toBeNull();
    expect(result.error?.message).toContain('5MB');
  });

  it('rejects unsupported MIME types (e.g. .exe or .txt)', async () => {
    const invalidFile = new File(['binary'], 'danger.exe', {
      type: 'application/x-msdownload',
    });

    const result = await adminService.uploadMedia(invalidFile, 'covers');
    expect(result.path).toBeNull();
    expect(result.error?.message).toContain('Tipo de arquivo não permitido');
  });
});
