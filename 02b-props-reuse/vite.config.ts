import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Cổng 5173 đang bận thì báo lỗi, không tự đổi sang cổng khác (tránh xem nhầm project cũ)
  server: { strictPort: true },
  // Test chạy trong jsdom: một trình duyệt giả, không cần mở cửa sổ
  test: { environment: "jsdom" },
});
