import { NextResponse } from "next/server";
import { notion } from "@/lib/notion/client";

/**
 * Ảnh "hiệu quả" và ảnh đánh giá: lưu thành khối ảnh trong trang Notion bán hàng.
 * Link ảnh Notion hết hạn sau 1 giờ, nên mỗi lần xem thì hỏi Notion link mới rồi chuyển hướng.
 */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!/^[0-9a-f-]{32,36}$/i.test(id)) return new NextResponse("Không có ảnh", { status: 404 });
  try {
    const block = await notion.blocks.retrieve({ block_id: id });
    if (!("type" in block) || block.type !== "image") return new NextResponse("Không có ảnh", { status: 404 });
    const url = block.image.type === "file" ? block.image.file.url : block.image.external.url;
    return NextResponse.redirect(url, { status: 302, headers: { "Cache-Control": "public, max-age=600, s-maxage=600" } });
  } catch {
    return new NextResponse("Không có ảnh", { status: 404 });
  }
}
