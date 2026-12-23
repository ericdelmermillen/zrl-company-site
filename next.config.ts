import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/**",
      },
    ],
  },
  env: {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    DEFAULT_FROM_EMAIL_ADDRESS: process.env.DEFAULT_FROM_EMAIL_ADDRESS,
    DEFAULT_ADMIN_EMAIL_ADDRESS: process.env.DEFAULT_ADMIN_EMAIL_ADDRESS,
    DEFAULT_ADMIN_NAME: process.env.DEFAULT_ADMIN_NAME,
    COMPANY_NAME: process.env.COMPANY_NAME,

    // Brevo newsletter variables
    BREVO_API_KEY: process.env.BREVO_API_KEY,
    BREVO_LIST_ID: process.env.BREVO_LIST_ID,
    BREVO_DOI_TEMPLATE_ID: process.env.BREVO_DOI_TEMPLATE_ID,
    NEWSLETTER_CONFIRM_URL: process.env.NEWSLETTER_CONFIRM_URL,

    // Database configuration variables
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    DB_PORT: process.env.DB_PORT,
  },
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;