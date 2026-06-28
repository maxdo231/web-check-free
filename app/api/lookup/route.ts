import { NextRequest, NextResponse } from 'next/server';
import { lookupIP } from '@/lib/ipLookup';
import { validateIP } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ip = searchParams.get('ip');

    if (!ip) {
      return NextResponse.json(
        { success: false, error: '请提供IP地址' },
        { status: 400 }
      );
    }

    if (!validateIP(ip)) {
      return NextResponse.json(
        { success: false, error: '无效的IP地址格式' },
        { status: 400 }
      );
    }

    const result = await lookupIP(ip);

    return NextResponse.json(result, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: '服务器错误，请稍后重试' },
      { status: 500 }
    );
  }
}
