import { Client } from "@notionhq/client";

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

export const DATA_SOURCE_IDS = {
  // Biến cũ NOTION_DS_SAN_PHAM trỏ tới database cũ, nên dùng tên biến mới.
  sanPham: process.env.NOTION_DS_PRODUCTS ?? "3a971898-ce7d-801c-8f8a-000b79fd4dc4" /* 5. Sản Phẩm */,
  quyTrinhCty: process.env.NOTION_DS_QUY_TRINH_CTY ?? "6537353b-37e0-4b54-a071-17dddd5473d9",
  mucQuyTrinh: process.env.NOTION_DS_MUC_QUY_TRINH ?? "3bb4b905-70d1-4467-a6b8-2c08a26aca3c",
  giaiDoan: process.env.NOTION_DS_GIAI_DOAN ?? "20de622b-763c-469c-bd48-46347bfc7368",
} as const;
