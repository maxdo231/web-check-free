/**
 * 验���IP地址格式（IPv4 或 IPv6）
 */
export function validateIP(ip: string): boolean {
  // IPv4 正则
  const ipv4Regex = /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/;
  // IPv6 正则（简化版）
  const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4})$/;

  return ipv4Regex.test(ip) || ipv6Regex.test(ip);
}

/**
 * 判断是否为内网IP
 */
export function isPrivateIP(ip: string): boolean {
  const privateRanges = [
    /^127\./,           // 127.0.0.0/8 (loopback)
    /^10\./,            // 10.0.0.0/8 (private)
    /^172\.(1[6-9]|2[0-9]|3[01])\./,  // 172.16.0.0/12 (private)
    /^192\.168\./,      // 192.168.0.0/16 (private)
    /^::1$/,            // ::1 (IPv6 loopback)
    /^fc/i,             // fc00::/7 (IPv6 private)
  ];

  return privateRanges.some(range => range.test(ip));
}

/**
 * 格式化提供商类型
 */
export function formatProviderType(type: string): string {
  const typeMap: Record<string, string> = {
    'cloud': '云服务商',
    'isp': '互联网服务商',
    'cdn': 'CDN服务',
    'datacenter': '数据中心',
    'university': '教育网',
    'government': '政府机构',
    'unknown': '未知',
  };

  return typeMap[type] || type;
}

/**
 * 获取提供商的中文名称
 */
export function getProviderChinese(provider: string): string {
  const providerMap: Record<string, string> = {
    'Alibaba Cloud': '阿里云',
    'Tencent Cloud': '腾讯云',
    'Baidu Cloud': '百度云',
    'Huawei Cloud': '华为云',
    'JinaCloud': '金山云',
    'Qiniu Cloud': '七牛云',
    'UCloud': '优刻得',
    'AWS': '亚马逊',
    'Azure': '微软Azure',
    'Google Cloud': '谷歌云',
    'DigitalOcean': '数字海洋',
    'Linode': 'Linode',
    'Vultr': 'Vultr',
    'OVH': 'OVH',
    'Fastly': 'Fastly',
    'Cloudflare': 'Cloudflare',
    'Akamai': 'Akamai',
  };

  return providerMap[provider] || provider;
}

/**
 * 延迟函数（用于超时控制）
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
