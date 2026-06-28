import { IPLookupResult } from '../ipLookup';

/**
 * IPinfo.io 数据源 (国际)
 * 免费API，支持CORS，无需Key也可查询（有限制）
 */
export async function lookupIPInfo(ip: string): Promise<IPLookupResult> {
  try {
    const token = process.env.IPINFO_TOKEN || '';
    const url = token
      ? `https://ipinfo.io/${ip}?token=${token}`
      : `https://ipinfo.io/${ip}`;

    const response = await fetch(url, {
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error('IPinfo query failed');
    }

    const data = await response.json();

    // 解析坐标
    const [latitude, longitude] = data.loc
      ? data.loc.split(',').map((s: string) => parseFloat(s))
      : [undefined, undefined];

    return {
      success: true,
      ip,
      provider: data.org || 'Unknown',
      providerType: detectProviderType(data.org || ''),
      country: data.country || 'Unknown',
      region: data.region || '',
      city: data.city || '',
      latitude,
      longitude,
      isp: extractISP(data.org || ''),
      asn: data.asn?.asn || '',
    };
  } catch (error) {
    console.error('IPinfo lookup error:', error);
    throw error;
  }
}

function detectProviderType(org: string): string {
  const lower = org.toLowerCase();

  if (
    lower.includes('cloud') ||
    lower.includes('aws') ||
    lower.includes('azure') ||
    lower.includes('alibaba') ||
    lower.includes('tencent') ||
    lower.includes('google cloud') ||
    lower.includes('digitalocean') ||
    lower.includes('linode')
  ) {
    return 'cloud';
  }

  if (
    lower.includes('cdn') ||
    lower.includes('cloudflare') ||
    lower.includes('akamai') ||
    lower.includes('fastly')
  ) {
    return 'cdn';
  }

  if (
    lower.includes('isp') ||
    lower.includes('verizon') ||
    lower.includes('comcast') ||
    lower.includes('at&t')
  ) {
    return 'isp';
  }

  return 'unknown';
}

function extractISP(org: string): string {
  // 提取ISP名称，去除ASN号
  const match = org.match(/^(?:AS\d+\s+)?(.+)$/);
  return match ? match[1] : org;
}
