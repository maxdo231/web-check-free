'use client';

import { useState } from 'react';

interface SearchBoxProps {
  onSearch: (ip: string) => void;
  loading?: boolean;
}

export default function SearchBox({ onSearch, loading = false }: SearchBoxProps) {
  const [ip, setIp] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ip.trim()) {
      onSearch(ip);
    }
  };

  const handleRandom = () => {
    // 一些公开的服务商IP用于演示
    const sampleIPs = [
      '8.8.8.8', // Google DNS
      '1.1.1.1', // Cloudflare DNS
      '208.67.222.222', // OpenDNS
    ];
    const randomIP = sampleIPs[Math.floor(Math.random() * sampleIPs.length)];
    setIp(randomIP);
    onSearch(randomIP);
  };

  return (
    <div className="fade-in">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="输入IP地址，如: 8.8.8.8 或 2001:4860:4860::8888"
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
          >
            {loading ? '查询中...' : '查询'}
          </button>
        </div>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleRandom}
            disabled={loading}
            className="text-sm text-blue-600 hover:text-blue-700 disabled:text-gray-400 underline"
          >
            尝试示例IP
          </button>
        </div>
      </form>
    </div>
  );
}
