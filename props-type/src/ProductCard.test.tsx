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

// Chữ trong một thẻ, bỏ khoảng trắng thừa.
// normalize: chữ có dấu gõ bằng bộ gõ nào cũng so được như nhau
function textOf(element: Element | null | undefined) {
  return element?.textContent.normalize("NFC").replace(/\s+/g, " ").trim();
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
  const Card = ProductCard as unknown as ComponentType<typeof props>;
  const { container } = render(<Card {...props} />);
  return container.firstElementChild;
}

// Thẻ phải hiện đúng sản phẩm được truyền vào
function expectProduct(want: typeof shoes) {
  const card = renderCard(want);
  expect(card?.classList.contains("product-card"), "giữ thẻ ngoài <article className=\"product-card\">")
    .toBe(true);
  expect(textOf(card?.querySelector("h2")), "<h2> phải hiện tên lấy từ prop name")
    .toBe(want.name);
  expect(textOf(card?.querySelector("p.price")), "giá phải là {price} rồi tới chữ đ")
    .toBe(`${want.price} đ`);
  const img = card?.querySelector("img");
  expect(img?.getAttribute("src"), "ảnh phải lấy src từ prop image")
    .toBe(want.image);
  expect(img?.getAttribute("alt"), "ảnh phải lấy alt từ prop name")
    .toBe(want.name);
  expect(card?.querySelector("[data-testid=new-badge]"), "giữ <NewBadge /> trong thẻ")
    .toBeTruthy();
}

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
  samples.forEach(expectProduct);
});
