import { loginAction } from "../actions";

export default async function DangNhapPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; error?: string }>;
}) {
  const { from, error } = await searchParams;

  return (
    <main className="mx-auto flex max-w-sm flex-1 flex-col justify-center px-4 py-16">
      <h1 className="mb-2 text-xl font-semibold text-stone-900">
        Khu vực nội bộ
      </h1>
      <p className="mb-6 text-sm text-stone-600">
        Nhập mật khẩu dùng chung của công ty để xem quy trình theo từng công ty phân phối.
      </p>
      {error && (
        <p className="mb-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">
          Sai mật khẩu, vui lòng thử lại.
        </p>
      )}
      <form action={loginAction} className="space-y-3">
        <input type="hidden" name="from" value={from && from !== "/noi-bo" ? from : "/noi-bo/quan-tri"} />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu nội bộ"
          required
          autoFocus
          className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
        />
        <button
          type="submit"
          className="w-full rounded-md bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Đăng nhập
        </button>
      </form>
    </main>
  );
}
