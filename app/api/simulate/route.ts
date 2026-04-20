import { NextRequest, NextResponse } from 'next/server';
import { simulateWorkflow } from '@/lib/mockApi';

export async function POST(req: NextRequest) {
  try {
    const workflow = await req.json();
    const result = await simulateWorkflow(workflow);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ success: false, errors: ['Invalid workflow JSON'], steps: [], summary: 'Failed' }, { status: 400 });
  }
}
