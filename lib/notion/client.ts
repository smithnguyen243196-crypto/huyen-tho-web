import { Client } from "@notionhq/client";

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

export const DATA_SOURCE_IDS = {
  sanPham: process.env.NOTION_DS_SAN_PHAM ?? "6617ebaf-4229-4a98-9975-6edea3a6ce41",
  quyTrinhCty: process.env.NOTION_DS_QUY_TRINH_CTY ?? "6537353b-37e0-4b54-a071-17dddd5473d9",
  mucQuyTrinh: process.env.NOTION_DS_MUC_QUY_TRINH ?? "3bb4b905-70d1-4467-a6b8-2c08a26aca3c",
  giaiDoan: process.env.NOTION_DS_GIAI_DOAN ?? "20de622b-763c-469c-bd48-46347bfc7368",
} as const;
