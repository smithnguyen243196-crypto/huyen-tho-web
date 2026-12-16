/**
 * Gửi tin về Telegram qua bot (Bot API sendMessage).
 * Biến môi trường: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID (nhiều người nhận thì ngăn cách bằng dấu phẩy).
 */
export function coTelegram(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function guiTelegram(html: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chats = (process.env.TELEGRAM_CHAT_ID ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!token || !chats.length) throw new Error("Chưa đặt TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID trên Vercel.");
  const results = await Promise.all(
    chats.map(async (chat_id) => {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id, text: html, parse_mode: "HTML", disable_web_page_preview: true }),
        cache: "no-store",
      });
      if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`Telegram báo lỗi ${res.status}: ${body.slice(0, 200)}`);
      }
    })
  );
  void results;
}
