import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages への静的デプロイ用（全ページがクライアント描画のため静的エクスポート可能）
  output: 'export',
};

export default nextConfig;
