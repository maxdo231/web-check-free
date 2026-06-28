import { IPLookupResult } from '../ipLookup';

/**
 * IP138数据源 (国内)
 * 免费API，无需Key，速度快
 */
export async function lookupIP138(ip: string): Promise<IPLookupResult> {
  try {
    // IP138 目前已关闭免费API，使用备用方案
    // 这里为演示，实际应使用其他国内免费IP库
    const response = await fetch(
      `https://api.ip.sb/geoip/${ip}`,
      { signal: AbortSignal.timeout(5000) }
    );

    if (!response.ok) {
      throw new Error('IP138 query failed');
    }

    const data = await response.json();

    return {
      success: true,
      ip,
      provider: data.organization || 'Unknown',
      providerType: detectProviderType(data.organization || ''),
      country: data.country || 'Unknown',
      region: data.region || '',
      city: data.city || '',
      latitude: data.latitude,
      longitude: data.longitude,
      isp: data.isp || '',
      asn: data.asn || '',
    };
  } catch (error) {
    console.error('IP138 lookup error:', error);
    throw error;
  }
}

/**
 * 识别服务商类型
 */
function detectProviderType(provider: string): string {
  const lowerProvider = provider.toLowerCase();

  if (
    lowerProvider.includes('cloud') ||
    lowerProvider.includes('alibaba') ||
    lowerProvider.includes('tencent') ||
    lowerProvider.includes('aws') ||
    lowerProvider.includes('azure') ||
    lowerProvider.includes('google')
  ) {
    return 'cloud';
  }

  if (
    lowerProvider.includes('cdn') ||
    lowerProvider.includes('cloudflare') ||
    lowerProvider.includes('akamai') ||
    lowerProvider.includes('fastly')
  ) {
    return 'cdn';
  }

  if (
    lowerProvider.includes('china') ||
    lowerProvider.includes('mobile') ||
    lowerProvider.includes('unicom') ||
    lowerProvider.includes('telecom')
  ) {
    return 'isp';
  }

  return 'unknown';
}
