/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.nexagpt.ai' }],
        destination: 'https://nexagpt.ai/:path*',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
