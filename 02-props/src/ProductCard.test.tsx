import { cleanup, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, expect, test } from "vitest";
import { ProductCard } from "./ProductCard";
// Chữ của file ProductCard.tsx, để kiểm cách viết
import source from "./ProductCard.tsx?raw";

afterEach(cleanup);

// Phần nằm giữa { } của type ProductCardProps
function propsType() {
  const found = source.match(
    /type\s+ProductCardProps\s*=\s*\{([^}]*)\}/,
  );
  return found?.[1] ?? "";
}

// Vẽ thẻ với một sản phẩm bài chưa dùng tới.
// Thẻ đọc từ props thì hiện "Giày vải";
// gõ cứng hay đọc product.ts thì không đạt.
function renderCard() {
  const props = {
    name: "Giày vải",
    price: 250000,
    image: "/giay-vai.svg",
  };
  // Ép kiểu: file test không báo đỏ khi thẻ chưa nhận props
  const Card = ProductCard as ComponentType<typeof props>;
  const { container } = render(<Card {...props} />);
  return container.firstElementChild;
}

test("khai type ProductCardProps: name, price, image", () => {
  const body = propsType();
  expect(body, "chưa có type ProductCardProps = { ... }").not.toBe("");
  expect(body, "type thiếu name: string").toMatch(/\bname\s*:\s*string\b/);
  expect(body, "type thiếu price: number").toMatch(/\bprice\s*:\s*number\b/);
  expect(body, "type thiếu image: string").toMatch(/\bimage\s*:\s*string\b/);
});

test("ProductCard nhận props kiểu ProductCardProps", () => {
  expect(
    source,
    "viết function ProductCard({ name, price, image }: ProductCardProps)",
  ).toMatch(
    /function\s+ProductCard\s*\(\s*(\{[^}]*\}|\w+)\s*:\s*ProductCardProps\s*\)/,
  );
});

test("tên trong <h2> lấy từ prop name", () => {
  const h2 = renderCard()?.querySelector("h2");
  expect(h2, "trong thẻ chưa có <h2>").toBeTruthy();
  expect(h2?.textContent, "<h2> phải hiện tên lấy từ prop name")
    .toBe("Giày vải");
});

test("giá trong <p class=price> lấy từ prop price", () => {
  const p = renderCard()?.querySelector("p.price");
  expect(p, "trong thẻ chưa có <p className=\"price\">").toBeTruthy();
  expect(p?.textContent, "giá phải là {price} rồi tới chữ đ")
    .toBe("250000 đ");
});

test("ảnh lấy src từ prop image, alt từ prop name", () => {
  const img = renderCard()?.querySelector("img");
  expect(img, "trong thẻ chưa có <img />").toBeTruthy();
  expect(img?.getAttribute("src"), "src phải lấy từ prop image")
    .toBe("/giay-vai.svg");
  expect(img?.getAttribute("alt"), "alt phải lấy từ prop name")
    .toBe("Giày vải");
});
