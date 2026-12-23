module.exports = {
  eslint: { ignoreDuringBuilds: true },
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
  async redirects() {
    return ['/contact', '/portfolio', '/background'].map((source) => ({
      source, destination: '/', permanent: false,
    }));
  },
};
