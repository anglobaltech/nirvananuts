/** @type {import('next').NextConfig} */
const nextConfig = {

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  reactCompiler: true,

  async redirects() {
    return [
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/modern-makhana",
        destination: "/modern-spicy-makhana",
        permanent: true,
      },
      {
        source: "/modern-makhana/:path*",
        destination: "/modern-spicy-makhana",
        permanent: true,
      },
      {
        source: "/customer/cart",
        destination: "/cart",
        permanent: true,
      },
      {
        source: "/customer/wishlist",
        destination: "/wishlist",
        permanent: true,
      },
      {
        source: "/:path*",
        has:[
          {
            type:"host",
            value:"nirvananuts.in"
          }
        ],
        destination: "https://www.nirvananuts.in/:path*",
        permanent: true,
      },

    ];
  },
};




export default nextConfig;
