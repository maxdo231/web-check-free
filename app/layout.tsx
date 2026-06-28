import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Web Check Free - IP服务商查询',
  description: '免费网络检查服务，通过IP地址查询所属服务商',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
