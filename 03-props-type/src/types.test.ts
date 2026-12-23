import { execSync } from "node:child_process";
import { expect, test } from "vitest";
import app from "./App.tsx?raw";
import card from "./ProductCard.tsx?raw";

// Chạy TypeScript (tsc) để kiểm kiểu cả project,
// giống các gạch đỏ VS Code đang hiện
function typeErrors() {
  try {
    execSync("npx --no-install tsc --noEmit --pretty false", {
      stdio: "pipe",
    });
    return "";
  } catch (error) {
    const { stdout, stderr } = error as { stdout: Buffer; stderr: Buffer };
    return `${stdout}${stderr}`.trim();
  }
}

// Bỏ comment: chữ "any" nằm trong lời ghi chú không tính
function code(file: string) {
  return file.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
}

test("tsc: không còn lỗi kiểu", { timeout: 30000 }, () => {
  expect(
    app + card,
    "đừng tắt kiểm kiểu bằng @ts-ignore hay @ts-nocheck: sửa đúng chỗ sai",
  ).not.toMatch(/@ts-(ignore|nocheck|expect-error)/);
  expect(code(app + card), "đừng dùng any: khai đúng kiểu string, number")
    .not.toMatch(/\bany\b/);
  const errors = typeErrors();
  expect(errors, `còn lỗi kiểu:\n${errors}\n`).toBe("");
});
