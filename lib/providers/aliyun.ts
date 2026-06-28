import { IPLookupResult } from '../ipLookup';

/**
 * 阿里云IP库 (国内)
 * 注意: 实际使用需要获取API Token
 */
export async function lookupAliyun(ip: string): Promise<IPLookupResult> {
  try {
    // 这是演示实现
    // 实际应该调用阿里云API: https://www.alibabacloud.com/
    // 或使用开源的IP数据库
    const response = await fetch(
      `https://api.amap.com/service/getIp?ip=${ip}&key=${process.env.ALIYUN_IP_TOKEN || ''}`,
      { signal: AbortSignal.timeout(5000) }
    );

    if (!response.ok) {
      throw new Error('Aliyun query failed');
    }

    const data = await response.json();

    if (data.status === '0') {
      throw new Error('Query failed');
    }

    return {
      success: true,
      ip,
      provider: data.business || 'Unknown',
      providerType: detectProviderType(data.business || ''),
      country: data.country || 'Unknown',
      region: data.province || '',
      city: data.city || '',
      isp: data.isp || '',
      latitude: data.lat,
      longitude: data.lng,
    };
  } catch (error) {
    console.error('Aliyun lookup error:', error);
    throw error;
  }
}

function detectProviderType(provider: string): string {
  const lowerProvider = provider.toLowerCase();

  if (lowerProvider.includes('阿里') || lowerProvider.includes('cloud')) {
    return 'cloud';
  }

  if (lowerProvider.includes('移动') || lowerProvider.includes('联通') || lowerProvider.includes('电信')) {
    return 'isp';
  }

  return 'unknown';
}
