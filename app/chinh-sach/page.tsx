import type { Metadata } from "next";
import { ZALO_PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = { title: "Chính sách bảo mật, giao hàng và đổi trả" };

/** Bản tóm tắt để khách đọc khi đặt hàng. Anh Smith cần bổ sung tên công ty, địa chỉ, mã số thuế. */
export default function ChinhSachPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 text-stone-700">
      <h1 className="text-2xl font-extrabold text-stone-900">Chính sách bảo mật, giao hàng và đổi trả</h1>

      <h2 className="mt-8 text-lg font-bold text-stone-900">1. Thông tin Huyên Thọ thu nhận</h2>
      <p className="mt-2">Khi bà con đặt hàng trên web, Huyên Thọ nhận họ tên, số điện thoại, địa chỉ giao hàng và ghi chú bà con nhập.</p>

      <h2 className="mt-6 text-lg font-bold text-stone-900">2. Dùng thông tin để làm gì</h2>
      <p className="mt-2">Chỉ để gọi xác nhận đơn, tư vấn cách dùng sản phẩm và giao hàng. Huyên Thọ không bán hay chia sẻ thông tin này cho bên khác, trừ đơn vị vận chuyển cần địa chỉ và số điện thoại để giao hàng.</p>
      <p className="mt-2">Đơn đặt hàng được chuyển tới nhân viên Huyên Thọ qua ứng dụng nhắn tin Telegram (máy chủ đặt ở nước ngoài). Trang web có thể dùng công cụ đo lường quảng cáo của Facebook (Meta Pixel) để biết quảng cáo nào hiệu quả.</p>

      <h2 className="mt-6 text-lg font-bold text-stone-900">3. Xoá hoặc sửa thông tin</h2>
      <p className="mt-2">Bà con gọi hoặc nhắn Zalo {ZALO_PHONE_DISPLAY} để xem, sửa hoặc yêu cầu xoá thông tin của mình.</p>

      <h2 className="mt-6 text-lg font-bold text-stone-900">4. Giao hàng và thanh toán</h2>
      <p className="mt-2">Huyên Thọ gọi xác nhận trước khi giao. Bà con nhận hàng, kiểm tra đúng sản phẩm rồi mới thanh toán tiền mặt cho người giao (COD). Phí giao hàng ghi rõ trên trang đặt hàng trước khi bà con gửi đơn.</p>

      <h2 className="mt-6 text-lg font-bold text-stone-900">5. Đổi trả</h2>
      <p className="mt-2">Hàng giao sai sản phẩm, sai số lượng, chai bể hoặc rò rỉ: bà con từ chối nhận hoặc báo lại trong vòng 3 ngày kể từ khi nhận để được đổi hàng miễn phí.</p>

      <h2 className="mt-6 text-lg font-bold text-stone-900">6. Khiếu nại</h2>
      <p className="mt-2">Mọi phản ánh xin gọi hoặc nhắn Zalo {ZALO_PHONE_DISPLAY}. Huyên Thọ trả lời trong 24 giờ làm việc.</p>
    </main>
  );
}
