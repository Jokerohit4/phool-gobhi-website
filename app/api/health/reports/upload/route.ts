import { NextResponse } from 'next/server';
import { authedGatewayFetch, readSession } from '@/lib/session';
import { GatewayError } from '@/lib/gateway-client';
import { rejectCrossOrigin } from '@/lib/csrf';
import { reportFileLimit, reportFileTypes } from '@/lib/health-journeys/diabetes';

export async function POST(request: Request) {
  const blocked = rejectCrossOrigin(request);
  if (blocked) return blocked;
  const { accessToken, refreshToken } = await readSession();
  if (!accessToken && !refreshToken) {
    return NextResponse.json({ error: 'Sign in to upload your report.' }, { status: 401 });
  }
  if (Number(request.headers.get('content-length')) > reportFileLimit + 16384) {
    return NextResponse.json({ error: 'Choose a file up to 4 MB.' }, { status: 413 });
  }

  let fields: FormData;
  try {
    fields = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Choose a PDF, JPEG or PNG report.' }, { status: 400 });
  }
  const file = fields.get('file');
  const date = fields.get('reportDate');
  if (!(file instanceof File) || !file.size || !reportFileTypes.includes(file.type)) {
    return NextResponse.json({ error: 'Choose a PDF, JPEG or PNG report.' }, { status: 400 });
  }
  if (file.size > reportFileLimit) {
    return NextResponse.json({ error: 'Choose a file up to 4 MB.' }, { status: 413 });
  }
  if (fields.get('readConsent') !== 'yes' || typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: 'Enter the report date and confirm permission to process your file.' }, { status: 400 });
  }

  const body = new FormData();
  body.set('file', file);
  body.set('reportDate', date);
  body.set('readConsent', 'true');
  body.set('readConsentVersion', 'web-health-vault-v1');
  try {
    const response = await authedGatewayFetch<{ data?: { id?: number; status?: string } }>('/api/health/reports/upload', { method: 'POST', body });
    if (!response?.data?.id) {
      return NextResponse.json({ error: 'We couldn’t confirm the upload. Please try again.' }, { status: 502 });
    }
    return NextResponse.json({ id: response.data.id, status: response.data.status }, { status: 201 });
  } catch (error) {
    if (error instanceof GatewayError && error.status < 500) {
      return NextResponse.json(error.body, { status: error.status });
    }
    return NextResponse.json({ error: 'We couldn’t upload your report. Please try again.' }, { status: 502 });
  }
}
