"use client";

import { useActionState } from "react";
import { saveProduct, uploadImage, type ActionState } from "@/app/noi-bo/quan-tri/actions";

function Notice({ state }: { state: ActionState }) {
  if (!state) return null;
  return (
    <p className={`rounded-lg px-3 py-2 text-sm ${state.ok ? "bg-brand-50 text-brand-800" : "bg-red-50 text-red-700"}`}>
      {state.message}
    </p>
  );
}

type Field = { key: string; label: string; rows: number; hint?: string; value: string };

export function ProductForm({
  id,
  fields,
  selects,
  categories,
}: {
  id: string;
  fields: Field[];
  selects: { key: string; value: string; options: string[] }[];
  categories: { options: string[]; value: string[] };
}) {
  const [state, action, pending] = useActionState(saveProduct, null);
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="__categories" value="1" />
      <div className="grid gap-4 sm:grid-cols-3">
        {selects.map((s) => (
          <label key={s.key} className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">{s.key}</span>
            <input
              name={s.key}
              defaultValue={s.value}
              list={`opt-${s.key}`}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-brand-600 focus:outline-none"
            />
            <datalist id={`opt-${s.key}`}>
              {s.options.map((o) => (
                <option key={o} value={o} />
              ))}
            </datalist>
          </label>
        ))}
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-stone-700">Phân loại (công dụng)</legend>
        <div className="flex flex-wrap gap-2">
          {categories.options.map((o) => (
            <label key={o} className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-sm has-[:checked]:bg-brand-100 has-[:checked]:text-brand-800">
              <input type="checkbox" name="Phân Loại" value={o} defaultChecked={categories.value.includes(o)} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      {fields.map((f) => (
        <label key={f.key} className="block text-sm">
          <span className="mb-1 block font-medium text-stone-700">
            {f.label} {f.hint && <span className="font-normal text-stone-400">({f.hint})</span>}
          </span>
          {f.rows === 1 ? (
            <input name={f.key} defaultValue={f.value} className="w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-brand-600 focus:outline-none" />
          ) : (
            <textarea name={f.key} defaultValue={f.value} rows={f.rows} className="w-full rounded-lg border border-stone-300 px-3 py-2 leading-relaxed focus:border-brand-600 focus:outline-none" />
          )}
        </label>
      ))}
      <div className="sticky bottom-20 flex items-center gap-3 rounded-xl bg-white/90 py-2 backdrop-blur sm:bottom-4">
        <button disabled={pending} className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
          {pending ? "Đang lưu…" : "Lưu thay đổi"}
        </button>
        <Notice state={state} />
      </div>
    </form>
  );
}

/** Thu nhỏ ảnh trên trình duyệt (tối đa 1600px, JPEG) để tải nhanh và không vượt giới hạn. */
export async function shrink(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml") return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1_500_000) return file;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob: Blob = await new Promise((r) => canvas.toBlob((b) => r(b!), "image/jpeg", 0.85));
  return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
}

export function ImageUploader({ id }: { id: string }) {
  const [state, action, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    const file = fd.get("file");
    if (file instanceof File && file.size > 0) fd.set("file", await shrink(file));
    return uploadImage(prev, fd);
  }, null);
  return (
    <form action={action} className="space-y-2 rounded-xl border border-dashed border-stone-300 p-3">
      <input type="hidden" name="id" value={id} />
      <input type="file" name="file" accept="image/*" required className="block w-full text-sm" />
      <label className="flex items-center gap-2 text-sm text-stone-600">
        <input type="checkbox" name="first" value="1" /> Đặt làm ảnh chính
      </label>
      <button disabled={pending} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
        {pending ? "Đang tải lên…" : "Thêm ảnh"}
      </button>
      <Notice state={state} />
    </form>
  );
}
