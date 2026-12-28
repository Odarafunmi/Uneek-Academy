/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allows production builds alongside the dev server (set NEXT_DIST_DIR=.next-build)
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: { unoptimized: true },
  // Proxy the AI chat box to the local FastAPI chat backend (chat-backend/)
  // so browser code only ever calls same-origin /api/chat/* — never localhost.
  async rewrites() {
    let backend = process.env.CHAT_BACKEND_URL || 'http://127.0.0.1:8000';
    if (!/^https?:\/\//.test(backend)) backend = `https://${backend}`; // bare hostnames (PaaS dashboards)
    return [
      // Health and non-chat endpoints live at the backend root, not /chat.
      { source: '/api/chat/health', destination: `${backend}/health` },
      { source: '/api/chat/feedback', destination: `${backend}/feedback` },
      { source: '/api/chat/ingest', destination: `${backend}/ingest` },
      { source: '/api/chat/admin/:path*', destination: `${backend}/admin/:path*` },
      { source: '/api/chat/:path*', destination: `${backend}/chat/:path*` },
    ];
  },
};

module.exports = nextConfig;
