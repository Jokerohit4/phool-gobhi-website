import { NextResponse } from 'next/server';
import { authedGatewayFetch } from '@/lib/session';
import { GatewayError } from '@/lib/gateway-client';
import { rejectCrossOrigin } from '@/lib/csrf';

const headers = { 'Cache-Control': 'private, no-store' };
const reportPath = '/api/health/reports';

function respond(body: object, status = 200) {
  return NextResponse.json(body, { status, headers });
}

function vaultError(error: unknown) {
  const status = error instanceof GatewayError && error.status < 500 ? error.status : 502;
  return respond({ error: status === 401 ? 'Sign in to open your Health Vault.' : 'We couldn’t complete that request. Please try again.' }, status);
}

export async function GET(request: Request) {
  const reportId = Number(new URL(request.url).searchParams.get('report'));
  if (!Number.isSafeInteger(reportId) || reportId <= 0) return respond({ error: 'Choose a report to review.' }, 400);
  try {
    const { data } = await authedGatewayFetch<{ data: { id: number; status: string; reportDate?: string }[] }>(reportPath);
    const report = data.find(item => item.id === reportId);
    if (!report) return respond({ error: 'This report is unavailable in your Health Vault.' }, 404);
    const pending = report.status === 'COMPLETED'
      ? await authedGatewayFetch<{ data: { id: number; reportId: number; metric: string; rawValue: string; normalizedValue: string | number | null; unit: string | null }[] }>(reportPath + '/pending')
      : { data: [] };
    const results = pending.data.filter(item => item.reportId === reportId).map(({ id, metric, rawValue, normalizedValue, unit }) => ({ id, metric, rawValue, normalizedValue, unit }));
    return respond({ status: report.status, reportDate: report.reportDate, results });
  } catch (error) {
    return vaultError(error);
  }
}

export async function POST(request: Request) {
  const blocked = rejectCrossOrigin(request);
  if (blocked) return blocked;
  const body = await request.json().catch(() => null);
  const { extractionId, confirmedValue } = body ?? {};
  if (!Number.isSafeInteger(extractionId) || extractionId <= 0 ||
      !Number.isFinite(confirmedValue) || confirmedValue < 0 || confirmedValue > 999999.99) {
    return respond({ error: 'Enter the number from your report.' }, 400);
  }
  try {
    await authedGatewayFetch(reportPath + '/verify', { method: 'POST', body: { extractionId, confirmedValue } });
    return respond({ saved: true });
  } catch (error) {
    return vaultError(error);
  }
}
