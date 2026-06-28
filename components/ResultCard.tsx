'use client';

interface ResultData {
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
}

interface ResultCardProps {
  data: ResultData;
}

const providerTypeColors: Record<string, { bg: string; text: string; label: string }> = {
  cloud: { bg: 'bg-blue-100', text: 'text-blue-800', label: '☁️ 云服务商' },
  isp: { bg: 'bg-green-100', text: 'text-green-800', label: '🌐 ISP' },
  cdn: { bg: 'bg-purple-100', text: 'text-purple-800', label: '⚡ CDN' },
  datacenter: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: '🏢 数据中心' },
  private: { bg: 'bg-gray-100', text: 'text-gray-800', label: '🔒 私有' },
  unknown: { bg: 'bg-gray-100', text: 'text-gray-800', label: '❓ 未知' },
};

export default function ResultCard({ data }: ResultCardProps) {
  const typeColor = providerTypeColors[data.providerType || 'unknown'];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('已复制到剪贴板');
    });
  };

  return (
    <div className="fade-in">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 text-white">
          <h2 className="text-2xl font-bold">查询结果</h2>
          <p className="text-blue-100 mt-1">IP地址: {data.ip}</p>
        </div>

        {/* Main Info */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Provider Info */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">服务商信息</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-600 text-sm">服务商</p>
                  <p className="text-lg font-semibold text-gray-900">{data.provider || '未知'}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">类型</p>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${typeColor.bg} ${typeColor.text}`}>
                    {typeColor.label}
                  </div>
                </div>
                {data.isp && (
                  <div>
                    <p className="text-gray-600 text-sm">ISP</p>
                    <p className="text-gray-900">{data.isp}</p>
                  </div>
                )}
                {data.asn && (
                  <div>
                    <p className="text-gray-600 text-sm">ASN</p>
                    <p className="text-gray-900 font-mono">{data.asn}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Location Info */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">地理位置</h3>
              <div className="space-y-3">
                {data.country && (
                  <div>
                    <p className="text-gray-600 text-sm">国家</p>
                    <p className="text-lg font-semibold text-gray-900">{data.country}</p>
                  </div>
                )}
                {data.region && (
                  <div>
                    <p className="text-gray-600 text-sm">地区</p>
                    <p className="text-gray-900">{data.region}</p>
                  </div>
                )}
                {data.city && (
                  <div>
                    <p className="text-gray-600 text-sm">城市</p>
                    <p className="text-gray-900">{data.city}</p>
                  </div>
                )}
                {data.latitude && data.longitude && (
                  <div>
                    <p className="text-gray-600 text-sm">坐标</p>
                    <p className="text-gray-900 font-mono">{data.latitude.toFixed(4)}, {data.longitude.toFixed(4)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* IP Copy Section */}
          <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">查询的IP地址</p>
              <p className="text-lg font-mono font-bold text-gray-900">{data.ip}</p>
            </div>
            <button
              onClick={() => handleCopy(data.ip)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
            >
              复制IP
            </button>
          </div>

          {/* Data Sources */}
          {data.sources && data.sources.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-500 uppercase mb-2">数据来源</p>
              <div className="flex flex-wrap gap-2">
                {data.sources.map((source) => (
                  <span
                    key={source}
                    className="inline-block px-3 py-1 bg-gray-200 text-gray-800 rounded text-xs font-medium"
                  >
                    {source.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
