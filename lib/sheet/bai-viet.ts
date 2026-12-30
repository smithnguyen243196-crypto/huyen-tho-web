import type { BlockObjectResponse, RichTextItemResponse } from "@notionhq/client";

/** Chữ có **in đậm** và _in nghiêng_ (cả đoạn) → các đoạn chữ như Notion trả về. */
function richText(text: string): RichTextItemResponse[] {
  return text
    .split(/(\*\*[^*\n]+\*\*|(?<![\p{L}\p{N}])_[^_\n]+_(?![\p{L}\p{N}]))/u)
    .filter(Boolean)
    .map((part) => {
      const bold = /^\*\*[^*]+\*\*$/.test(part);
      const italic = !bold && /^_[^_]+_$/.test(part);
      return {
        type: "text",
        plain_text: bold ? part.slice(2, -2) : italic ? part.slice(1, -1) : part,
        href: null,
        annotations: { bold, italic, underline: false, strikethrough: false, code: false, color: "default" },
      } as unknown as RichTextItemResponse;
    });
}

/**
 * Cột "Bài viết chi tiết" trong Google Sheets → khối nội dung, để dùng chung NotionContent.
 * "# " mục lớn, "## " mục nhỏ, "### " mục con, "- " hoặc "• " gạch đầu dòng; dòng thụt vào nối tiếp gạch đầu dòng phía trên.
 */
export function baiVietThanhBlocks(text: string): BlockObjectResponse[] {
  const items: { type: string; text: string }[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const last = items.at(-1);
    if (/^\s+/.test(line) && last?.type === "bulleted_list_item" && !/^\s*[-•]\s/.test(line)) {
      last.text += `\n${line.trim()}`;
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    const bullet = line.match(/^\s*[-•]\s+(.*)$/);
    if (heading) items.push({ type: `heading_${heading[1].length}`, text: heading[2].trim() });
    else if (bullet) items.push({ type: "bulleted_list_item", text: bullet[1].trim() });
    else items.push({ type: "paragraph", text: line.trim() });
  }
  return items.map(
    (it, i) =>
      ({ object: "block", id: `dong-${i}`, type: it.type, has_children: false, [it.type]: { rich_text: richText(it.text) } }) as unknown as BlockObjectResponse
  );
}
