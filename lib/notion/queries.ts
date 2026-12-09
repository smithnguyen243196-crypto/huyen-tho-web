import { cache } from "react";
import { collectPaginatedAPI } from "@notionhq/client";
import type { BlockObjectResponse, PageObjectResponse, QueryDataSourceParameters } from "@notionhq/client";
import { notion, DATA_SOURCE_IDS } from "./client";
import {
  isFullPage,
  getTitle,
  getRichText,
  getSelect,
  getMultiSelect,
  getNumber,
  getFiles,
  getRelationIds,
} from "./mappers";
import type { Product, GrowthStage, ProcessItem, CompanyProcess } from "./types";

const IS_BUILD = process.env.NEXT_PHASE === "phase-production-build";

async function queryAll(dataSourceId: string): Promise<PageObjectResponse[]> {
  try {
    const pages = await collectPaginatedAPI(
      (args: QueryDataSourceParameters) => notion.dataSources.query(args),
      { data_source_id: dataSourceId, page_size: 100 }
    );
    return pages.filter(isFullPage);
  } catch (err) {
    // Lúc build (vd: bản xem trước chưa có NOTION_TOKEN) không làm hỏng cả bản build:
    // trang tạm rỗng và tự lấy lại dữ liệu sau `revalidate` giây khi chạy thật.
    if (IS_BUILD) {
      console.warn(`[notion] Không đọc được ${dataSourceId} lúc build:`, (err as Error).message);
      return [];
    }
    throw err;
  }
}

function mapProduct(page: PageObjectResponse): Product {
  const p = page.properties;
  return {
    id: page.id,
    name: getTitle(p, "Tên sản phẩm"),
    price: getNumber(p, "Giá bán"),
    images: getFiles(p, "Hình ảnh"),
    usage: getRichText(p, "Hướng dẫn sử dụng"),
    productType: getSelect(p, "Loại Thuốc"),
    detailTypes: getMultiSelect(p, "Loại thuốc cụ thể"),
    crops: getMultiSelect(p, "Cây Trồng áp dụng"),
    usageStages: getMultiSelect(p, "Giai đoạn sử dụng"),
    distributor: getSelect(p, "CTY phân phối"),
    priority: getSelect(p, "Mức độ ưu tiên bán"),
    managementLevel: getSelect(p, "Mức độ Quản Lý"),
    volumes: getMultiSelect(p, "Thể tích"),
  };
}

function mapGrowthStage(page: PageObjectResponse): GrowthStage {
  const p = page.properties;
  const images = getFiles(p, "Ảnh Minh Họa");
  return {
    id: page.id,
    name: getTitle(p, "Tên Giai Đoạn"),
    crop: getSelect(p, "Cây Trồng") ?? "",
    order: getNumber(p, "Thứ Tự") ?? 0,
    nssStart: getNumber(p, "NSS Bắt Đầu"),
    nssEnd: getNumber(p, "NSS Kết Thúc"),
    goal: getRichText(p, "Mục Tiêu Canh Tác"),
    image: images[0] ?? null,
    processItemIds: getRelationIds(p, "Mục Quy Trình"),
  };
}

function mapProcessItem(page: PageObjectResponse): ProcessItem {
  const p = page.properties;
  return {
    id: page.id,
    name: getTitle(p, "Tên Mục"),
    interventionType: getSelect(p, "Loại Can Thiệp"),
    dosage: getRichText(p, "Liều Lượng"),
    usageTiming: getRichText(p, "Thời Điểm / Cách Dùng"),
    note: getRichText(p, "Ghi Chú"),
    orderInStage: getNumber(p, "Thứ Tự Trong Giai Đoạn"),
    recommendedProductIds: getRelationIds(p, "Sản Phẩm Khuyến Cáo"),
  };
}

function mapCompanyProcess(page: PageObjectResponse): CompanyProcess {
  const p = page.properties;
  return {
    id: page.id,
    name: getTitle(p, "Tên Quy Trình"),
    company: getRichText(p, "Công Ty"),
    crops: getMultiSelect(p, "Loại Cây Áp Dụng"),
    productIds: getRelationIds(p, "Các Sản Phẩm Trong Quy Trình"),
    processItemIds: getRelationIds(p, "Mục Quy Trình"),
  };
}

export const getAllProducts = cache(async (): Promise<Product[]> => {
  const pages = await queryAll(DATA_SOURCE_IDS.sanPham);
  return pages.map(mapProduct);
});

export const getProductMap = cache(async (): Promise<Map<string, Product>> => {
  const products = await getAllProducts();
  return new Map(products.map((product) => [product.id, product]));
});

export const getGrowthStages = cache(async (crop: string): Promise<GrowthStage[]> => {
  const pages = await queryAll(DATA_SOURCE_IDS.giaiDoan);
  return pages
    .map(mapGrowthStage)
    .filter((stage) => stage.crop === crop)
    .sort((a, b) => a.order - b.order);
});

export const getProcessItemMap = cache(async (): Promise<Map<string, ProcessItem>> => {
  const pages = await queryAll(DATA_SOURCE_IDS.mucQuyTrinh);
  return new Map(pages.map((page) => [page.id, mapProcessItem(page)]));
});

export const getCompanyProcesses = cache(async (): Promise<CompanyProcess[]> => {
  const pages = await queryAll(DATA_SOURCE_IDS.quyTrinhCty);
  return pages.map(mapCompanyProcess);
});

/** Nội dung trang Notion của sản phẩm (phần thân trang): công dụng, thông tin kỹ thuật, khuyến cáo... */
export const getPageBlocks = cache(async (pageId: string): Promise<BlockObjectResponse[]> => {
  const blocks = await collectPaginatedAPI(notion.blocks.children.list, {
    block_id: pageId,
    page_size: 100,
  });
  const full = blocks.filter((b): b is BlockObjectResponse => "type" in b);
  // Lấy thêm 1 cấp con (ví dụ: gạch đầu dòng lồng nhau, toggle)
  return Promise.all(
    full.map(async (b) => {
      if (!b.has_children || b.type === "child_page" || b.type === "child_database") return b;
      const kids = await collectPaginatedAPI(notion.blocks.children.list, { block_id: b.id, page_size: 100 });
      return Object.assign(b, { children: kids.filter((k): k is BlockObjectResponse => "type" in k) });
    })
  );
});
