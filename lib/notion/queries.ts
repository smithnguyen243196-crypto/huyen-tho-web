import { cache } from "react";
import { collectPaginatedAPI } from "@notionhq/client";
import type { PageObjectResponse, QueryDataSourceParameters } from "@notionhq/client";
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

async function queryAll(dataSourceId: string): Promise<PageObjectResponse[]> {
  const pages = await collectPaginatedAPI(
    (args: QueryDataSourceParameters) => notion.dataSources.query(args),
    { data_source_id: dataSourceId, page_size: 100 }
  );
  return pages.filter(isFullPage);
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
