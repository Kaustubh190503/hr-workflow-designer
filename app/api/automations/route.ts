import { NextResponse } from 'next/server';
import { MOCK_AUTOMATIONS } from '@/lib/mockApi';

export async function GET() {
  await new Promise(r => setTimeout(r, 100));
  return NextResponse.json(MOCK_AUTOMATIONS);
}
