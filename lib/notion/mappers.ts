import type { PageObjectResponse } from "@notionhq/client";

type Props = PageObjectResponse["properties"];

export function isFullPage(
  page: unknown
): page is PageObjectResponse {
  return (
    typeof page === "object" &&
    page !== null &&
    "properties" in page &&
    "id" in page
  );
}

export function getTitle(props: Props, key: string): string {
  const prop = props[key];
  if (!prop || prop.type !== "title") return "";
  return prop.title.map((t) => t.plain_text).join("");
}

export function getRichText(props: Props, key: string): string {
  const prop = props[key];
  if (!prop || prop.type !== "rich_text") return "";
  return prop.rich_text.map((t) => t.plain_text).join("");
}

export function getSelect(props: Props, key: string): string | null {
  const prop = props[key];
  if (!prop || prop.type !== "select") return null;
  return prop.select?.name ?? null;
}

export function getMultiSelect(props: Props, key: string): string[] {
  const prop = props[key];
  if (!prop || prop.type !== "multi_select") return [];
  return prop.multi_select.map((o) => o.name);
}

export function getNumber(props: Props, key: string): number | null {
  const prop = props[key];
  if (!prop || prop.type !== "number") return null;
  return prop.number;
}

export function getFiles(props: Props, key: string): string[] {
  const prop = props[key];
  if (!prop || prop.type !== "files") return [];
  return prop.files.map((f) =>
    f.type === "file" ? f.file.url : f.external.url
  );
}

export function getRelationIds(props: Props, key: string): string[] {
  const prop = props[key];
  if (!prop || prop.type !== "relation") return [];
  return prop.relation.map((r) => r.id);
}
