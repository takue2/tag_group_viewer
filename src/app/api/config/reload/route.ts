import { NextResponse } from 'next/server';
import { clearConfigCache } from '@/lib/config';

export async function POST() {
  try {
    clearConfigCache();
    return NextResponse.json({ message: 'Configuration cache cleared successfully' });
  } catch (error) {
    console.error('Error clearing config cache:', error);
    return NextResponse.json({ error: 'Failed to clear configuration cache' }, { status: 500 });
  }
}