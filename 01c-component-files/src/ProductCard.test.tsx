import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ProductCard } from "./ProductCard";

// Bộ chấm thay dữ liệu sản phẩm bằng một sản phẩm khác,
// để biết thẻ còn lấy tên, giá, ảnh từ biến không.
vi.mock("./product", () => ({
  name: "Quần jean",
  price: 300000,
  image: "/quan-jean.svg",
}));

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

// Vẽ thẻ và nghe lời React nhắc. Không dò chữ trong file, nên comment không bị tính.
// <h2 class="ten"> → React báo "Invalid DOM property" → true
function writesClass(draw: () => void) {
  const errors = vi.spyOn(console, "error");
  draw();
  const found = errors.mock.calls.some(
    ([message, prop]) => String(message).startsWith("Invalid DOM property") && prop === "class",
  );
  errors.mockRestore();
  return found;
}

test("thẻ sản phẩm có <NewBadge />, các phần cũ còn đủ", () => {
  const wroteClass = writesClass(() => render(<ProductCard />));
  expect(wroteClass, "JSX viết className=, không viết class=").toBe(false);
  const card = document.querySelector("article.product-card");
  expect(card, "giữ thẻ ngoài <article className=\"product-card\">").toBeTruthy();
  expect(card?.querySelector("img")?.getAttribute("src"), "giữ ảnh, src là {image}")
    .toBe("/quan-jean.svg");
  expect(textOf(card?.querySelector("h2")), "giữ tên {name} trong <h2>")
    .toBe("Quần jean");
  expect(textOf(card?.querySelector("p.price")), "giữ giá {price} đ")
    .toBe("300000 đ");
  expect(
    card?.querySelectorAll("[data-testid=new-badge]").length,
    "trong thẻ phải có một <NewBadge /> (tự gõ <span> thì chưa đạt)",
  ).toBe(1);
});
