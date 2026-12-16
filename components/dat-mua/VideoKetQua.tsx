"use client";

import { useState } from "react";
import { videoEmbed, type OrderVideo } from "@/lib/content/dat-mua";

/**
 * Video kết quả: chỉ hiện ảnh bìa + nút Play, bấm mới tải video (trang mở nhanh trên điện thoại 3G/4G).
 */
export default function VideoKetQua({ video, poster }: { video: OrderVideo; poster: string }) {
  const [playing, setPlaying] = useState(false);
  const embed = videoEmbed(video.url);
  const doc = video.khung === "doc";
  // Ảnh bìa YouTube: video dọc (Shorts) dùng ảnh dọc oardefault, video ngang dùng maxresdefault (nét).
  // hqdefault (480x360) chỉ để dự phòng vì phóng to bị mờ.
  const ytBia = embed?.kind === "youtube"
    ? [doc ? "oardefault" : "maxresdefault", "hq720", "hqdefault"].map((n) => `https://i.ytimg.com/vi/${embed.id}/${n}.jpg`)
    : [];
  const [biaIdx, setBiaIdx] = useState(0);
  const cover = ytBia.length ? ytBia[Math.min(biaIdx, ytBia.length - 1)] : poster;

  return (
    <figure className="overflow-hidden rounded-3xl bg-stone-900 ring-1 ring-stone-200/70">
      <div className={`relative mx-auto w-full ${!embed ? "aspect-[4/3] sm:aspect-[4/5] sm:max-w-[440px]" : doc ? "aspect-[9/16] max-h-[78vh] max-w-[440px]" : "aspect-video"}`}>
        {embed && playing ? (
          <iframe
            src={embed.src}
            title={video.tieuDe}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => embed && setPlaying(true)}
            disabled={!embed}
            className="group absolute inset-0 flex h-full w-full items-center justify-center"
            aria-label={embed ? `Xem video: ${video.tieuDe}` : "Video đang cập nhật"}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-90"
              onError={() => setBiaIdx((i) => i + 1)}
              // YouTube trả ảnh xám 120x90 khi không có cỡ đó: coi như lỗi, chuyển cỡ khác.
              onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120 && biaIdx < ytBia.length - 1) setBiaIdx((i) => i + 1); }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
            <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Kết quả thực tế
            </span>
            {embed && <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-2xl transition group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 fill-red-600" aria-hidden>
                <path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.3-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>}
            <span className="absolute inset-x-0 bottom-0 p-4 text-left text-white">
              <span className="block text-lg font-bold leading-snug">{video.tieuDe}</span>
              {embed ? (
                video.moTa && <span className="mt-1 block text-sm text-white/85">{video.moTa}</span>
              ) : (
                <span className="mt-1 block text-sm text-white/85">Video đang cập nhật. Nhắn Zalo để xem hình ảnh thực tế.</span>
              )}
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
