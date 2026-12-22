import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ProductCard } from "./ProductCard";
// Chữ của file ProductCard.tsx, để kiểm cách viết
import source from "./ProductCard.tsx?raw";

// Bộ chấm thay dữ liệu sản phẩm bằng một sản phẩm khác.
// Thẻ đọc từ biến bằng {} thì hiện "Quần jean"; gõ cứng "Áo thun trắng" thì không đạt.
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

// Vẽ thẻ vào trình duyệt giả, trả về thẻ ngoài cùng
function renderCard() {
  const { container } = render(<ProductCard />);
  return container.firstElementChild;
}

test("thẻ ngoài cùng là <article> có class product-card", () => {
  const card = renderCard();
  expect(card?.tagName, "thẻ ngoài cùng phải là <article>").toBe("ARTICLE");
  expect(card?.className, "thiếu className=\"product-card\"").toBe("product-card");
  // React vẫn chạy được class=, nhưng JSX phải viết className=
  expect(source, "JSX viết className=, không viết class=").not.toMatch(/\bclass=/);
});

test("ảnh <img> lấy src từ image, alt từ name", () => {
  const img = renderCard()?.querySelector("img");
  expect(img, "trong thẻ chưa có <img />").toBeTruthy();
  expect(img?.getAttribute("src"), "src phải là {image}").toBe("/quan-jean.svg");
  expect(img?.getAttribute("alt"), "alt phải là {name}").toBe("Quần jean");
});

test("tên nằm trong <h2>, lấy từ biến name", () => {
  const h2 = renderCard()?.querySelector("h2");
  expect(h2, "trong thẻ chưa có <h2>").toBeTruthy();
  expect(h2?.textContent, "<h2> phải hiện tên lấy từ {name}").toBe("Quần jean");
});

test("giá nằm trong <p> có class price, dạng 300000 đ", () => {
  const p = renderCard()?.querySelector("p.price");
  expect(p, "trong thẻ chưa có <p className=\"price\">").toBeTruthy();
  expect(p?.textContent, "giá phải là {price} rồi tới chữ đ").toBe("300000 đ");
});

test("có nhãn Mới của component NewBadge bên trong thẻ", () => {
  const badge = renderCard()?.querySelector("[data-testid=new-badge]");
  expect(badge, "trong thẻ chưa có <NewBadge /> (tự gõ <span> thì chưa đạt)").toBeTruthy();
});
