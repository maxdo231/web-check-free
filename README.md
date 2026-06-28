# Web Check Free - IP服务商查询工具

提供免费网络检查服务，核心功能：通过IP地址查询所属服务商和地理位置信息。

## 功能特性

- 🌐 **IP查询** - 输入IP地址快速查询服务商
- 🏢 **服务商识别** - 支持云服务商、ISP、CDN等识别
- 🌍 **地理位置** - 显示IP归属地区和城市
- 🚀 **多源聚合** - 集成多个IP数据库，提高准确率
- 📱 **响应式设计** - 支持桌面端和移动端

## 技术栈

- **前端**: Next.js 14 + React + TypeScript + Tailwind CSS
- **后端**: Next.js API Routes
- **数据源**: IP138 + 阿里云IP库 + IPinfo.io
- **部署**: Vercel (推荐) / Docker

## 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn

### 本地开发

```bash
# 克隆项目
git clone https://github.com/maxdo231/web-check-free.git
cd web-check-free

# 安装依赖
npm install

# 创建环境配置
cp .env.example .env.local

# 运行开发服务器
npm run dev

# 打开浏览器访问
open http://localhost:3000
```

### 生产构建

```bash
npm run build
npm run start
```

## API 文档

### 查询IP信息

**请求：**
```
GET /api/lookup?ip=1.2.3.4
```

**响应：**
```json
{
  "success": true,
  "ip": "1.2.3.4",
  "provider": "Alibaba Cloud",
  "providerType": "cloud",
  "country": "China",
  "region": "Beijing",
  "city": "Beijing",
  "latitude": 39.9042,
  "longitude": 116.4074,
  "isp": "Aliyun",
  "asn": "AS37963",
  "sources": ["ip138", "aliyun"]
}
```

## 环境变量配置

`.env.local` 文件示例：

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
IPINFO_TOKEN=your_ipinfo_token_here
```

## 目录结构

```
.
├── app/
│   ├── page.tsx                 # 主页
│   ├── layout.tsx               # 全局布局
│   └── api/
│       └── lookup/
│           └── route.ts         # IP查询API
├── lib/
│   ├── ipLookup.ts              # IP查询核心逻辑
│   ├── providers/
│   │   ├── ip138.ts             # IP138数据源
│   │   ├── aliyun.ts            # 阿里云IP库
│   │   └── ipinfo.ts            # IPinfo.io数据源
│   └── utils.ts                 # 工具函数
├── components/
│   ├── SearchBox.tsx            # 搜索输入框
│   ├── ResultCard.tsx           # 结果展示卡片
│   └── Map.tsx                  # 地理位置地图
├── public/                      # 静态资源
├── styles/                      # 样式文件
├── .env.example                 # 环境变量示例
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── Dockerfile
```

## 部署指南

### 部署到 Vercel（推荐）

1. 将代码推送到 GitHub
2. 访问 [Vercel](https://vercel.com)
3. 关联你的 GitHub 仓库
4. 配置环境变量
5. 一键部署

### 使用 Docker 部署

```bash
# 构建镜像
docker build -t web-check-free .

# 运行容器
docker run -p 3000:3000 web-check-free
```

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## License

MIT
