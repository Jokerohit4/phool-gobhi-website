import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GatewayError } from '@/lib/gateway-client';
import { authedGatewayFetch } from '@/lib/session';
import { GET, POST } from '../route';

vi.mock('@/lib/session', () => ({ authedGatewayFetch: vi.fn() }));
const endpoint = 'http://localhost:3111/api/health/reports/review';

beforeEach(() => vi.resetAllMocks());

describe('private report review', () => {
  it('returns only pending results for the selected report with private cache headers', async () => {
    vi.mocked(authedGatewayFetch)
      .mockResolvedValueOnce({ data: [{ id: 12, status: 'COMPLETED', reportDate: '2026-01-05' }] })
      .mockResolvedValueOnce({ data: [
        { id: 1, reportId: 12, metric: 'HBA1C', rawValue: '6.1%', normalizedValue: '6.1', unit: '%' },
        { id: 2, reportId: 99, metric: 'LDL', rawValue: '100', normalizedValue: '100', unit: 'mg/dL' },
      ] });
    const response = await GET(new Request(endpoint + '?report=12'));
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(await response.json()).toEqual({
      status: 'COMPLETED', reportDate: '2026-01-05',
      results: [{ id: 1, metric: 'HBA1C', rawValue: '6.1%', normalizedValue: '6.1', unit: '%' }],
    });
  });

  it('does not pull pending results when a report is absent from the caller’s vault', async () => {
    vi.mocked(authedGatewayFetch).mockResolvedValue({ data: [] });
    expect((await GET(new Request(endpoint + '?report=12'))).status).toBe(404);
    expect(authedGatewayFetch).toHaveBeenCalledTimes(1);
  });

  it('requires a valid session and does not expose gateway details', async () => {
    vi.mocked(authedGatewayFetch).mockRejectedValue(new GatewayError(401, { error: 'No token' }));
    const response = await GET(new Request(endpoint + '?report=12'));
    expect(response.status).toBe(401);
    expect(await response.text()).not.toContain('No token');
  });

  it('forwards the explicitly confirmed value via the authenticated vault', async () => {
    vi.mocked(authedGatewayFetch).mockResolvedValue({});
    const body = { extractionId: 1, confirmedValue: 6.1 };
    const response = await POST(new Request(endpoint, { method: 'POST', body: JSON.stringify(body) }));
    expect(response.status).toBe(200);
    expect(authedGatewayFetch).toHaveBeenCalledWith('/api/health/reports/verify', { method: 'POST', body });
  });
});
