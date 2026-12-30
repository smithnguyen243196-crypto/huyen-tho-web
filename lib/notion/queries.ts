import { cache } from "react";
import { unstable_cache } from "next/cache";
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
import { stampedImages } from "@/lib/stamped";
import { HIDDEN_PRODUCT_IDS } from "@/lib/hidden";
import { classify } from "@/lib/subcategories";
import { banLuuChiTiet, banLuuSanPham } from "@/lib/ban-luu";
import { DUNG_SHEET, taiBangSanPham, type SheetProduct } from "@/lib/sheet/san-pham";
import { baiVietThanhBlocks } from "@/lib/sheet/bai-viet";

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

/** Nhóm công dụng: "Phân Loại" (multi-select) trong Notion; phân bón lấy theo "Nhóm hàng KiotViet". */
function productCategory(p: PageObjectResponse["properties"]): string | null {
  const group = getSelect(p, "Nhóm hàng KiotViet") ?? "";
  if (/^Phân/i.test(group)) return "Phân Bón";
  const types = getMultiSelect(p, "Phân Loại");
  if (types.includes("Trừ cỏ Dại")) return "Thuốc Trừ Cỏ";
  return types[0] ?? null;
}

/** Bỏ phần mã nội bộ cuối tên KiotViet, vd: "OCCA 750WP - GÓI 100GAM - TT - 14★" -> "OCCA 750WP - GÓI 100GAM". */
export function cleanName(raw: string, brand?: string | null): string {
  let name = raw.replace(/★/g, "").replace(/^[:\s]+/, "").trim();
  const esc = brand?.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const brandRe = esc ? new RegExp(`\\s*-\\s*${esc}\\s*$`, "iu") : null;
  for (let i = 0; i < 4; i++) {
    let next = name.replace(/\s*-\s*(?:\d{1,3}|[A-ZĐ]{1,5})\s*$/u, "").trim();
    if (brandRe) next = next.replace(brandRe, "").trim();
    if (next === name) break;
    name = next;
  }
  return name;
}

function mapProduct(page: PageObjectResponse): Product {
  const p = page.properties;
  const volume = getSelect(p, "Quy cách");
  const brand = getSelect(p, "Thương hiệu");
  const kiotCode = (getRichText(p, "Mã KiotViet") || getSelect(p, "Mã KiotViet") || "").trim() || null;
  const stamped = stampedImages(kiotCode);
  const product: Product = {
    id: page.id,
    name: cleanName(getRichText(p, "Tên thương phẩm và dạng thuốc") || getTitle(p, "Tên"), brand),
    price: getNumber(p, "Giá sản phẩm"),
    // Ưu tiên ảnh đã đóng logo tròn Huyên Thọ; chưa có thì dùng ảnh trong Notion (chỉ dùng nội bộ).
    images: stamped.length ? stamped : getFiles(p, "Hình ảnh"),
    usage: getRichText(p, "Phạm vi và phương pháp sử dụng"),
    productType: productCategory(p),
    detailTypes: getMultiSelect(p, "Phân Loại"),
    subTypes: [],
    cropTypes: [],
    crops: [],
    usageStages: [],
    distributor: brand,
    priority: getMultiSelect(p, "Trạng Thái Bán Hàng").join(", ") || null,
    managementLevel: null,
    volumes: volume ? [volume] : [],
    code: getSelect(p, "Mã CODE"),
    kiotCode,
    stamped: stamped.length > 0,
    activeIngredient: getRichText(p, "Hoạt chất và hàm lượng"),
    shortDesc: getRichText(p, "Mô tả nhanh sản phẩm"),
    strengths: getRichText(p, "Điểm mạnh kỹ thuật"),
    techNotes: getRichText(p, "Lưu ý kỹ thuật"),
    manufacturer: getRichText(p, "Nhà sản xuất"),
    origin: getRichText(p, "Nước sản xuất"),
    regNo: getRichText(p, "Số đăng ký"),
  };
  const c = classify(product);
  return { ...product, productType: c.group, subTypes: c.subTypes, cropTypes: c.cropTypes };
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

/**
 * Bộ nhớ đệm dữ liệu Notion (dùng chung cho mọi trang, mọi người xem):
 * chỉ đọc lại Notion tối đa mỗi CACHE_SECONDS giây; lưu ở trang quản trị thì làm mới ngay (updateTag).
 */
export const CACHE_SECONDS = 600;
export const TAG_PRODUCTS = "products";
export const productTag = (id: string) => `product:${id}`;

/** Dữ liệu thô cho trang quản trị (mọi sản phẩm, kể cả chưa có ảnh). */
export const getAdminRows = cache(
  unstable_cache(
    async () => {
      const pages = await queryAll(DATA_SOURCE_IDS.sanPham);
      return pages.map((page) => {
        const p = page.properties;
        const brand = getSelect(p, "Thương hiệu");
        return {
          id: page.id,
          name: getTitle(p, "Tên") || getRichText(p, "Tên thương phẩm và dạng thuốc"),
          brand: brand ?? "",
          code: getSelect(p, "Mã CODE") ?? "",
          image: getFiles(p, "Hình ảnh")[0] ?? null,
          status: getSelect(p, "Trạng Thái Xử lý") ?? "",
        };
      });
    },
    ["admin-rows-v1"],
    { revalidate: CACHE_SECONDS, tags: [TAG_PRODUCTS] }
  )
);

/** Mọi sản phẩm, đủ trường (kể cả giá): chỉ dùng cho khu nội bộ, không lưu đệm vì dữ liệu lớn. */
export const getAllProducts = cache(async (): Promise<Product[]> => {
  const pages = await queryAll(DATA_SOURCE_IDS.sanPham);
  return pages.map(mapProduct);
});

/** Thu gọn sản phẩm cho thẻ/danh sách công khai: bỏ giá và các đoạn chữ dài. */
function toPublicCard(p: Product | SheetProduct): Product {
  const card: Partial<SheetProduct> & Product = { ...p };
  delete card.baiViet;
  return {
    ...card,
    price: null,
    priority: null, // tình trạng bán hàng (vd: "Hết Hạn Cần Đẩy") chỉ xem trong khu nội bộ
    usage: p.usage.slice(0, 200),
    shortDesc: p.shortDesc.slice(0, 200),
    strengths: "",
    techNotes: "",
  };
}

const xepSanPham = (a: Product, b: Product) =>
  (a.code ?? "zzz").localeCompare(b.code ?? "zzz") || a.name.localeCompare(b.name, "vi");

const cachedPublicProducts = unstable_cache(
  async (): Promise<Product[]> => {
    const all: Product[] = DUNG_SHEET ? await taiBangSanPham() : await getAllProducts();
    const list = all
      .filter((p) => p.stamped && p.name && !HIDDEN_PRODUCT_IDS.has(p.id))
      .sort(xepSanPham)
      .map(toPublicCard);
    // Danh sách rỗng nghĩa là đọc Notion không được (vd: lúc build): báo lỗi để không lưu đệm trang trống.
    if (!list.length) throw new Error("Không đọc được sản phẩm nào");
    return list;
  },
  ["public-products-v8", DUNG_SHEET ? "sheet" : "notion"],
  { revalidate: CACHE_SECONDS, tags: [TAG_PRODUCTS] }
);

/**
 * Sản phẩm hiện trên web công khai: chỉ những sản phẩm đã có ảnh đóng logo tròn Huyên Thọ, xếp theo Mã CODE rồi tên.
 * Lấy từ bảng Google Sheets (lib/sheet/san-pham.ts); không đọc được thì dùng bản lưu trong mã nguồn.
 */
export const getPublicProducts = cache(async (): Promise<Product[]> => {
  try {
    return await cachedPublicProducts();
  } catch (err) {
    console.warn("[san-pham] Dùng bản lưu sản phẩm:", (err as Error).message);
    return banLuuSanPham().filter((p) => !HIDDEN_PRODUCT_IDS.has(p.id)).map(toPublicCard);
  }
});

/** Một dòng trong bảng Google Sheets (đủ chữ, kèm bài viết); bảng lỗi thì dùng bản lưu. */
const getSheetProduct = cache(async (id: string): Promise<SheetProduct | null> => {
  if (HIDDEN_PRODUCT_IDS.has(id)) return null;
  try {
    return await unstable_cache(
      async () => (await taiBangSanPham()).find((p) => p.id === id) ?? null,
      ["sheet-product-v1", id],
      { revalidate: CACHE_SECONDS, tags: [TAG_PRODUCTS, productTag(id)] }
    )();
  } catch (err) {
    console.warn(`[san-pham] Dùng bản lưu cho sản phẩm ${id}:`, (err as Error).message);
    return banLuuChiTiet(id);
  }
});

/** Một sản phẩm công khai, đủ trường, lưu đệm; nguồn chính lỗi thì dùng bản lưu. */
export const getPublicProduct = cache(async (id: string): Promise<Product | null> => {
  if (DUNG_SHEET) return getSheetProduct(id);
  try {
    return await unstable_cache(
      async () => {
        try {
          const page = await notion.pages.retrieve({ page_id: id });
          if (!isFullPage(page) || page.in_trash || page.archived) return null;
          const product = mapProduct(page);
          return product.stamped && !HIDDEN_PRODUCT_IDS.has(product.id) ? { ...product, price: null } : null;
        } catch (err) {
          // Trang không tồn tại hoặc id sai: coi như không có sản phẩm. Lỗi khác thì không lưu đệm.
          const code = (err as { code?: string }).code;
          if (code === "object_not_found" || code === "validation_error") return null;
          throw err;
        }
      },
      ["public-product-v7", id],
      { revalidate: CACHE_SECONDS, tags: [TAG_PRODUCTS, productTag(id)] }
    )();
  } catch (err) {
    console.warn(`[notion] Dùng bản lưu cho sản phẩm ${id}:`, (err as Error).message);
    if (HIDDEN_PRODUCT_IDS.has(id)) return null;
    return banLuuChiTiet(id);
  }
});

export const getProductMap = cache(async (): Promise<Map<string, Product>> => {
  // Khu nội bộ cần giá trong Notion; Notion bị khóa thì vẫn mở được trang (không có giá).
  const products = await getAllProducts().catch((err) => {
    console.warn("[notion] Không đọc được sản phẩm nội bộ:", (err as Error).message);
    return getPublicProducts();
  });
  return new Map(products.map((product) => [product.id, product]));
});

/** Các bảng quy trình cũ có thể chưa chia sẻ cho integration: khi lỗi thì trả rỗng, không làm sập trang. */
async function queryOptional(dataSourceId: string): Promise<PageObjectResponse[]> {
  try {
    return await queryAll(dataSourceId);
  } catch (e) {
    console.warn(`Bỏ qua bảng Notion ${dataSourceId}:`, (e as Error).message);
    return [];
  }
}

export const getGrowthStages = cache(async (crop: string): Promise<GrowthStage[]> => {
  const pages = await queryOptional(DATA_SOURCE_IDS.giaiDoan);
  return pages
    .map(mapGrowthStage)
    .filter((stage) => stage.crop === crop)
    .sort((a, b) => a.order - b.order);
});

export const getProcessItemMap = cache(async (): Promise<Map<string, ProcessItem>> => {
  const pages = await queryOptional(DATA_SOURCE_IDS.mucQuyTrinh);
  return new Map(pages.map((page) => [page.id, mapProcessItem(page)]));
});

export const getCompanyProcesses = cache(async (): Promise<CompanyProcess[]> => {
  const pages = await queryOptional(DATA_SOURCE_IDS.quyTrinhCty);
  return pages.map(mapCompanyProcess);
});

/** Nội dung trang Notion của sản phẩm (phần thân trang): công dụng, thông tin kỹ thuật, khuyến cáo... */
async function fetchPageBlocks(pageId: string): Promise<BlockObjectResponse[]> {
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
}

/** Bài viết của sản phẩm: cột "Bài viết chi tiết" trong bảng (hoặc bản lưu); để trống thì lấy thân trang Notion nếu có. */
export async function getBaiViet(id: string): Promise<BlockObjectResponse[]> {
  const baiViet = DUNG_SHEET ? (await getSheetProduct(id))?.baiViet : "";
  if (baiViet) return baiVietThanhBlocks(baiViet);
  try {
    return await getPageBlocks(id);
  } catch {
    return baiVietThanhBlocks(banLuuChiTiet(id)?.baiViet ?? "");
  }
}

/** Nội dung trang Notion của sản phẩm, lưu đệm (ảnh Notion hết hạn sau 1 giờ nên giữ dưới mức đó). */
export const getPageBlocks = cache(async (pageId: string): Promise<BlockObjectResponse[]> =>
  unstable_cache(() => fetchPageBlocks(pageId), ["page-blocks-v1", pageId], {
    revalidate: CACHE_SECONDS,
    tags: [TAG_PRODUCTS, productTag(pageId)],
  })()
);
