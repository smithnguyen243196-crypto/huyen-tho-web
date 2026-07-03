export const CROPS: Record<string, string> = {
  lua: "Lúa",
  "sau-rieng": "Sầu riêng",
  xoai: "Xoài",
};

export function cropLabelFromSlug(slug: string): string | null {
  return CROPS[slug] ?? null;
}
