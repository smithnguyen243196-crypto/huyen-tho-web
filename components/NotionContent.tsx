import type { BlockObjectResponse, RichTextItemResponse } from "@notionhq/client";

type Block = BlockObjectResponse & { children?: BlockObjectResponse[] };

function RichText({ items }: { items: RichTextItemResponse[] }) {
  return (
    <>
      {items.map((t, i) => {
        let node: React.ReactNode = t.plain_text;
        const a = t.annotations;
        if (a.code) node = <code className="rounded bg-stone-100 px-1 text-[0.9em]">{node}</code>;
        if (a.bold) node = <strong className="font-semibold text-stone-900">{node}</strong>;
        if (a.italic) node = <em>{node}</em>;
        if (a.underline) node = <u>{node}</u>;
        if (a.strikethrough) node = <s>{node}</s>;
        if (t.href)
          node = (
            <a href={t.href} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline underline-offset-2">
              {node}
            </a>
          );
        return <span key={i}>{node}</span>;
      })}
    </>
  );
}

function rt(block: Block): RichTextItemResponse[] {
  const data = (block as unknown as Record<string, { rich_text?: RichTextItemResponse[] }>)[block.type];
  return data?.rich_text ?? [];
}

function Children({ block }: { block: Block }) {
  if (!block.children?.length) return null;
  return <NotionContent blocks={block.children} nested />;
}

function renderBlock(block: Block) {
  switch (block.type) {
    case "heading_1":
      return (
        <h2 className="border-b border-brand-100 pb-2 text-sm font-bold uppercase tracking-wider text-brand-700">
          <RichText items={rt(block)} />
        </h2>
      );
    case "heading_2":
      return (
        <h3 className="mt-6 text-lg font-bold text-stone-900">
          <RichText items={rt(block)} />
        </h3>
      );
    case "heading_3":
      return (
        <h4 className="mt-4 font-semibold text-stone-900">
          <RichText items={rt(block)} />
        </h4>
      );
    case "paragraph":
      return rt(block).length ? (
        <p className="leading-relaxed text-stone-700">
          <RichText items={rt(block)} />
        </p>
      ) : (
        <div className="h-2" />
      );
    case "bulleted_list_item":
    case "numbered_list_item":
    case "to_do":
      return (
        <div className="flex gap-2.5 leading-relaxed text-stone-700">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
          <div>
            <RichText items={rt(block)} />
            <Children block={block} />
          </div>
        </div>
      );
    case "callout":
      return (
        <div className="flex gap-3 rounded-2xl bg-brand-50 p-4 text-stone-800">
          {block.callout.icon?.type === "emoji" && <span className="text-xl">{block.callout.icon.emoji}</span>}
          <div>
            <RichText items={rt(block)} />
            <Children block={block} />
          </div>
        </div>
      );
    case "quote":
      return (
        <blockquote className="border-l-4 border-brand-300 pl-4 italic text-stone-700">
          <RichText items={rt(block)} />
        </blockquote>
      );
    case "toggle":
      return (
        <details className="rounded-xl border border-stone-200 p-3">
          <summary className="cursor-pointer font-semibold text-stone-900">
            <RichText items={rt(block)} />
          </summary>
          <div className="mt-2">
            <Children block={block} />
          </div>
        </details>
      );
    case "divider":
      return <hr className="my-4 border-stone-200" />;
    case "image": {
      const src = block.image.type === "file" ? block.image.file.url : block.image.external.url;
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={src} alt="" loading="lazy" className="max-h-96 rounded-2xl object-contain" />;
    }
    case "video": {
      const url = block.video.type === "external" ? block.video.external.url : null;
      const id = url?.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1];
      return id ? (
        <div className="aspect-video overflow-hidden rounded-2xl">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title="Video"
            allowFullScreen
            loading="lazy"
            className="h-full w-full"
          />
        </div>
      ) : null;
    }
    default:
      return null;
  }
}

export default function NotionContent({ blocks, nested = false }: { blocks: Block[]; nested?: boolean }) {
  return (
    <div className={nested ? "mt-1.5 space-y-1.5" : "space-y-2.5"}>
      {blocks.map((b) => (
        <div key={b.id} className={b.type === "heading_1" ? "pt-8 first:pt-0" : undefined}>
          {renderBlock(b)}
        </div>
      ))}
    </div>
  );
}
