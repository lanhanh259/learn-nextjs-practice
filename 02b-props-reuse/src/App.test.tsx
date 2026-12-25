import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { App } from "./App";
import { ProductCard } from "./ProductCard";

// Bộ chấm thay ProductCard bằng bản giả: bản giả ghi lại
// props mà App truyền vào, để kiểm App dùng thẻ thế nào.
vi.mock("./ProductCard", () => ({
  ProductCard: vi.fn(() => null),
}));

afterEach(() => {
  cleanup();
  vi.mocked(ProductCard).mockClear();
});

// Vẽ App, trả về props của từng thẻ theo thứ tự trên trang
function cardProps() {
  render(<App />);
  const calls = vi.mocked(ProductCard).mock.calls;
  return calls.map(([props]) => props as Props);
}

type Props = Record<string, unknown>;
type Product = { name: string; price: number; image: string };

const products: Product[] = [
  { name: "Áo thun trắng", price: 150000, image: "/ao-thun.svg" },
  { name: "Quần jean", price: 300000, image: "/quan-jean.svg" },
  { name: "Mũ lưỡi trai", price: 90000, image: "/mu.svg" },
];

// Chữ có dấu gõ bằng bộ gõ nào cũng so được như nhau, thừa dấu cách hai đầu vẫn đạt.
// " Quần jean " → "Quần jean"; giá trị không phải chữ thì giữ nguyên
function clean(value: unknown) {
  return typeof value === "string" ? value.normalize("NFC").trim() : value;
}

// So props của một thẻ với sản phẩm cần có
function expectCard(props: Props | undefined, want: Product, n: number) {
  expect(props, `App chưa dùng <ProductCard /> thứ ${n}`).toBeTruthy();
  expect(clean(props?.name), `thẻ ${n}: name phải là "${want.name}"`)
    .toBe(want.name);
  expect(props?.price, `thẻ ${n}: thiếu prop price`).toBeDefined();
  expect(typeof props?.price, `thẻ ${n}: price phải là số, viết price={${want.price}}`)
    .toBe("number");
  expect(props?.price, `thẻ ${n}: price phải là ${want.price}`)
    .toBe(want.price);
  expect(props?.image, `thẻ ${n}: image phải là "${want.image}"`)
    .toBe(want.image);
}

test("thẻ thứ hai là Quần jean, thẻ thứ nhất vẫn là Áo thun trắng", () => {
  const cards = cardProps();
  expectCard(cards[0], products[0]!, 1);
  expectCard(cards[1], products[1]!, 2);
});

test("đúng ba thẻ: áo thun, quần jean, mũ lưỡi trai", () => {
  const cards = cardProps();
  expect(cards.length, "App phải dùng <ProductCard /> đúng ba lần").toBe(3);
  products.forEach((want, i) => expectCard(cards[i], want, i + 1));
});
