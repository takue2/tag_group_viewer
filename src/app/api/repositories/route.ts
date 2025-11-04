import { NextResponse } from 'next/server';
import { getConfig } from '@/lib/config';

export async function GET() {
  try {
    const config = await getConfig();
    return NextResponse.json(config.repositories);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to load repositories' }, { status: 500 });
  }
}