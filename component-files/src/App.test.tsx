import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { App } from "./App";

// Thay hai thẻ bằng bản giả, để biết App có dùng đúng component không.
// Chép JSX của thẻ khách hàng vào App thì không có bản giả này
vi.mock("./ProductCard", () => ({
  ProductCard: () => <div>thẻ sản phẩm</div>,
}));
vi.mock("./CustomerCard", () => ({
  CustomerCard: () => <div>thẻ khách hàng</div>,
}));

afterEach(cleanup);

test("App dùng <CustomerCard /> ngay dưới <ProductCard />", () => {
  const { container } = render(<App />);
  const cards = [...container.querySelectorAll("main > div")];
  expect(
    cards.map((card) => card.textContent),
    "trong <main> phải có <ProductCard />, rồi tới <CustomerCard />",
  ).toEqual(["thẻ sản phẩm", "thẻ khách hàng"]);
});
