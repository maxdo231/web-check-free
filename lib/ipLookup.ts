import { isPrivateIP } from './utils';
import { lookupIP138 } from './providers/ip138';
import { lookupAliyun } from './providers/aliyun';
import { lookupIPInfo } from './providers/ipinfo';

export interface IPLookupResult {
  success: boolean;
  ip: string;
  provider?: string;
  providerType?: string;
  country?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  isp?: string;
  asn?: string;
  sources?: string[];
  error?: string;
}

/**
 * 主IP查询函数 - 聚合多个数据源
 */
export async function lookupIP(ip: string): Promise<IPLookupResult> {
  // 检查是否为内网IP
  if (isPrivateIP(ip)) {
    return {
      success: true,
      ip,
      provider: '私有网络',
      providerType: 'private',
      country: '本地',
      region: '本地',
      city: '本地',
      isp: '本地',
      sources: ['local'],
    };
  }

  try {
    const results: IPLookupResult[] = [];
    const sources: string[] = [];

    // 并行查询所有数据源
    const [result138, resultAliyun, resultIPInfo] = await Promise.allSettled([
      lookupIP138(ip).catch(() => null),
      lookupAliyun(ip).catch(() => null),
      lookupIPInfo(ip).catch(() => null),
    ]).then(results =>
      results.map(r => (r.status === 'fulfilled' ? r.value : null))
    );

    // 收集成功的结果
    if (result138?.success) {
      results.push(result138);
      sources.push('ip138');
    }
    if (resultAliyun?.success) {
      results.push(resultAliyun);
      sources.push('aliyun');
    }
    if (resultIPInfo?.success) {
      results.push(resultIPInfo);
      sources.push('ipinfo');
    }

    // 如果没有任何结果，返回错误
    if (results.length === 0) {
      return {
        success: false,
        ip,
        error: '无法查询该IP信息，请检查IP地址是否正确',
      };
    }

    // 合并结果：优先使用中国数据源，然后是国际数据源
    const mergedResult = mergeResults(results);
    mergedResult.sources = sources;

    return mergedResult;
  } catch (error) {
    console.error('IP Lookup Error:', error);
    return {
      success: false,
      ip,
      error: '查询失败，请稍后重试',
    };
  }
}

/**
 * 合并多个查询结果
 */
function mergeResults(results: IPLookupResult[]): IPLookupResult {
  if (results.length === 0) {
    return { success: false, ip: '', error: '无结果' };
  }

  if (results.length === 1) {
    return results[0];
  }

  // 优先选择国内数据源的结果
  const chinaResult = results.find(r => r.country?.includes('China') || r.country?.includes('中国'));
  const baseResult = chinaResult || results[0];

  // 合并所有字段，缺失的从其他结果补充
  const merged: IPLookupResult = {
    success: true,
    ip: baseResult.ip,
    provider: baseResult.provider,
    providerType: baseResult.providerType,
    country: baseResult.country,
    region: baseResult.region,
    city: baseResult.city,
    latitude: baseResult.latitude,
    longitude: baseResult.longitude,
    isp: baseResult.isp,
    asn: baseResult.asn,
    sources: [],
  };

  // 补充缺失的字段
  for (const result of results) {
    if (!merged.provider && result.provider) merged.provider = result.provider;
    if (!merged.providerType && result.providerType) merged.providerType = result.providerType;
    if (!merged.country && result.country) merged.country = result.country;
    if (!merged.region && result.region) merged.region = result.region;
    if (!merged.city && result.city) merged.city = result.city;
    if (!merged.latitude && result.latitude) merged.latitude = result.latitude;
    if (!merged.longitude && result.longitude) merged.longitude = result.longitude;
    if (!merged.isp && result.isp) merged.isp = result.isp;
    if (!merged.asn && result.asn) merged.asn = result.asn;
  }

  return merged;
}
