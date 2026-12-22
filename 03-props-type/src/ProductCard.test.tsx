import { cleanup, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, expect, test } from "vitest";
import { ProductCard } from "./ProductCard";
// Chữ của file ProductCard.tsx, để kiểm cách viết
import file from "./ProductCard.tsx?raw";

// Bỏ comment: code viết trong comment không được tính
const source = file.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");

afterEach(cleanup);

// Phần nằm giữa { } của type ProductCardProps
function propsType() {
  const found = source.match(
    /type\s+ProductCardProps\s*=\s*\{([^}]*)\}/,
  );
  return found?.[1] ?? "";
}

// Một dòng trong type: đúng tên, đúng một kiểu.
// "number | string" hay "any" không được tính
function field(name: string, kind: string) {
  return new RegExp(`\\b${name}\\s*:\\s*${kind}\\s*([;,]|\\n|$)`);
}

test("khai type ProductCardProps: name, price, image", () => {
  const body = propsType();
  expect(body, "chưa có type ProductCardProps = { ... }").not.toBe("");
  expect(body, "type thiếu name: string").toMatch(field("name", "string"));
  expect(body, "type thiếu price: number (chỉ number)")
    .toMatch(field("price", "number"));
  expect(body, "type thiếu image: string").toMatch(field("image", "string"));
});

test("ProductCard nhận props kiểu ProductCardProps", () => {
  expect(
    source,
    "gắn kiểu vào tham số: }: ProductCardProps) {",
  ).toMatch(
    /function\s+ProductCard\s*\(\s*(\{[^}]*\}|\w+)\s*:\s*ProductCardProps\s*\)/,
  );
  // Thẻ vẫn phải hiện đúng sản phẩm được truyền vào
  const Card = ProductCard as unknown as ComponentType<Record<string, unknown>>;
  const { container } = render(
    <Card name="Giày vải" price={250000} image="/giay-vai.svg" />,
  );
  expect(container.querySelector("h2")?.textContent, "thẻ phải giữ <h2>{name}</h2>")
    .toBe("Giày vải");
  expect(container.querySelector("p.price")?.textContent, "giữ dòng giá {price} đ")
    .toBe("250000 đ");
  expect(container.querySelector("img")?.getAttribute("src"), "giữ ảnh src={image}")
    .toBe("/giay-vai.svg");
});
