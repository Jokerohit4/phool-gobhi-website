import { beforeEach, describe, expect, it, vi } from 'vitest';
import { authedGatewayFetch, readSession } from '@/lib/session';
import { POST } from '../route';

vi.mock('@/lib/session', () => ({
  authedGatewayFetch: vi.fn(),
  readSession: vi.fn(),
}));

function reportRequest({ consent = true, origin = 'http://localhost:3111', type = 'application/pdf' } = {}) {
  const fields = new FormData();
  fields.set('file', new File(['%PDF-1.7'], 'report.pdf', { type }));
  fields.set('reportDate', '2026-01-05');
  if (consent) fields.set('readConsent', 'yes');
  return new Request('http://localhost:3111/api/health/reports/upload', {
    method: 'POST',
    headers: { host: 'localhost:3111', origin },
    body: fields,
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(readSession).mockResolvedValue({ accessToken: 'test-token', refreshToken: undefined });
  vi.mocked(authedGatewayFetch).mockResolvedValue({ data: { id: 12, status: 'COMPLETED', fileName: 'report.pdf' } });
});

describe('web Health Vault upload', () => {
  it('rejects a cross-origin request before invoking the gateway', async () => {
    expect((await POST(reportRequest({ origin: 'https://other.example' }))).status).toBe(403);
    expect(authedGatewayFetch).not.toHaveBeenCalled();
  });

  it('requires a signed-in session', async () => {
    vi.mocked(readSession).mockResolvedValue({ accessToken: undefined, refreshToken: undefined });
    expect((await POST(reportRequest())).status).toBe(401);
    expect(authedGatewayFetch).not.toHaveBeenCalled();
  });

  it('requires consent and a supported file type', async () => {
    expect((await POST(reportRequest({ consent: false }))).status).toBe(400);
    expect((await POST(reportRequest({ type: 'text/plain' }))).status).toBe(400);
    expect(authedGatewayFetch).not.toHaveBeenCalled();
  });

  it('forwards the dated file and versioned consent to the authenticated vault', async () => {
    const response = await POST(reportRequest());
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ id: 12, status: 'COMPLETED' });
    const [[path, options]] = vi.mocked(authedGatewayFetch).mock.calls;
    expect(path).toBe('/api/health/reports/upload');
    expect(options?.method).toBe('POST');
    const body = options?.body as FormData;
    expect(body.get('reportDate')).toBe('2026-01-05');
    expect((body.get('file') as File).name).toBe('report.pdf');
    expect(body.get('readConsent')).toBe('true');
    expect(body.get('readConsentVersion')).toBe('web-health-vault-v1');
  });
});
