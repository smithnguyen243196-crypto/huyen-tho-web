/* eslint-disable @next/next/no-img-element */
import css from "./man-chinh-hang.module.css";

/**
 * Màn hình chào "chính hãng AgriPlus" khi vừa quét mã, theo mẫu "Tô màu logo" của verify-agriplus.vercel.app.
 * Chỉ dùng CSS và tự ẩn sau khoảng 3 giây, nên máy yếu hay chưa tải xong JS vẫn vào được trang.
 * Mã QR in giống nhau trên mọi chai nên màn này không kiểm tra được hàng giả; đừng ghi là "đã xác minh".
 */
export default function ManChinhHang({ logo }: { logo: string }) {
  return (
    <div className={css.man} aria-hidden="true">
      <div className={css.trong}>
        <div className={css.the}>
          <div className={css.logo}>
            <img src={logo} alt="" className={css.mo} />
            <img src={logo} alt="" className={css.mau} />
          </div>
          <span className={css.dau}>
            <svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </span>
        </div>
        <div className={css.thanh}><span /></div>
        <p className={css.so} />
        <ol className={css.buoc}>
          <li>Đọc mã QR sản phẩm</li>
          <li>Tải thông tin sản phẩm</li>
          <li>Sản phẩm chính hãng AgriPlus</li>
        </ol>
      </div>
    </div>
  );
}
