import { cleanup, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { ProductCard } from "./ProductCard";
// Chữ của file ProductCard.tsx, để kiểm cách viết
import file from "./ProductCard.tsx?raw";

// Bỏ comment: code viết trong comment không được tính
const source = file.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");

// Thay NewBadge bằng nhãn giả để biết thẻ có dùng component không.
// <NewBadge /> → "Nhãn giả"; tự gõ <span> thì không có "Nhãn giả"
vi.mock("./NewBadge", () => ({
  NewBadge: () => <span data-testid="new-badge">Nhãn giả</span>,
}));

afterEach(cleanup);

// Phần nằm giữa { } của type ProductCardProps
function propsType() {
  const found = source.match(
    /type\s+ProductCardProps\s*=\s*\{([^}]*)\}/,
  );
  return found?.[1] ?? "";
}

// Hai sản phẩm để thử. Sản phẩm thứ hai không có trong bài:
// gõ cứng "Giày vải" thì thẻ thứ hai hiện sai
const shoes = {
  name: "Giày vải",
  price: 250000,
  image: "/giay-vai.svg",
};
const hat = { name: "Nón len", price: 70000, image: "/non-len.svg" };
const samples = [shoes, hat];

// Vẽ thẻ với một sản phẩm, trả về thẻ ngoài cùng
function renderCard(props: typeof shoes) {
  cleanup();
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
  for (const product of samples) {
    const card = renderCard(product);
    const h2 = card?.querySelector("h2");
    expect(h2, "trong thẻ chưa có <h2>").toBeTruthy();
    expect(h2?.textContent, "<h2> phải hiện tên lấy từ prop name")
      .toBe(product.name);
    expect(card?.classList.contains("product-card"), "giữ thẻ ngoài <article className=\"product-card\">")
      .toBe(true);
    expect(card?.querySelector("[data-testid=new-badge]"), "giữ <NewBadge /> trong thẻ")
      .toBeTruthy();
  }
});

test("giá trong <p class=price> lấy từ prop price", () => {
  for (const product of samples) {
    const p = renderCard(product)?.querySelector("p.price");
    expect(p, "trong thẻ chưa có <p className=\"price\">").toBeTruthy();
    expect(p?.textContent, "giá phải là {price} rồi tới chữ đ")
      .toBe(`${product.price} đ`);
  }
});

test("ảnh lấy src từ prop image, alt từ prop name", () => {
  for (const product of samples) {
    const img = renderCard(product)?.querySelector("img");
    expect(img, "trong thẻ chưa có <img />").toBeTruthy();
    expect(img?.getAttribute("src"), "src phải lấy từ prop image")
      .toBe(product.image);
    expect(img?.getAttribute("alt"), "alt phải lấy từ prop name")
      .toBe(product.name);
  }
});
