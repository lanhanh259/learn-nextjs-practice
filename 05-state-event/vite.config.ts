import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Test chạy trong jsdom: một trình duyệt giả, không cần mở cửa sổ
  test: { environment: "jsdom" },
});
