'use client';

import { useState, useRef } from 'react';
import SearchBox from '@/components/SearchBox';
import ResultCard from '@/components/ResultCard';

interface IPResult {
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

export default function Home() {
  const [result, setResult] = useState<IPResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (ip: string) => {
    if (!ip.trim()) {
      setError('��输入有效的IP地址');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`/api/lookup?ip=${encodeURIComponent(ip)}`);
      const data: IPResult = await response.json();

      if (data.success) {
        setResult(data);
        // 滚动到结果
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        setError(data.error || '查询失败，请重试');
      }
    } catch (err) {
      setError('网络错误，请检查连接');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">🌐 Web Check</h1>
              <p className="text-gray-600 text-sm mt-1">免费IP服务商查询工具</p>
            </div>
            <div className="text-right text-gray-600 text-sm">
              <p>快速、准确、免费</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              查询IP服务商
            </h2>
            <p className="text-xl text-gray-600">
              输入任意IP地址，快速了解其所属服务商、地理位置等信息
            </p>
          </div>

          {/* Search Box */}
          <SearchBox onSearch={handleSearch} loading={loading} />

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 fade-in">
              <p className="flex items-center">
                <span className="text-xl mr-2">⚠️</span>
                {error}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      {result && (
        <section className="container py-12" ref={resultRef}>
          <ResultCard data={result} />
        </section>
      )}

      {/* Info Section */}
      <section className="container py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">快速查询</h3>
            <p className="text-gray-600">
              秒级响应，多源数据聚合，确保查询结果的准确性和完整性
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-3xl mb-3">🌍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">全球覆盖</h3>
            <p className="text-gray-600">
              支持国内外IP查询，覆盖云服务商、ISP、CDN等各类网络资源
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-3xl mb-3">💎</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">完全免费</h3>
            <p className="text-gray-600">
              无需注册登录，无广告骚扰，永久免费提供查询服务
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">关于</h4>
              <p className="text-sm">Web Check Free 是一款免费的网络检查工具，致力于为用户提供准确的IP信息查询服务。</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">资源</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">API文档</a></li>
                <li><a href="#" className="hover:text-white">使用指南</a></li>
                <li><a href="#" className="hover:text-white">常见问题</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">联系</h4>
              <ul className="text-sm space-y-2">
                <li><a href="https://github.com/maxdo231/web-check-free" className="hover:text-white">GitHub</a></li>
                <li><a href="#" className="hover:text-white">反馈问题</a></li>
                <li><a href="#" className="hover:text-white">功能建议</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2024 Web Check Free. All rights reserved. | Made with ❤️ by maxdo231</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
