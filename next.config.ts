import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Trang quản trị gửi ảnh sản phẩm (đã thu nhỏ trên trình duyệt) qua Server Action.
    serverActions: { bodySizeLimit: "4mb" },
  },
};

export default nextConfig;
