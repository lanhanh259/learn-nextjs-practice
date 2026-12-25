import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ProductCard } from "./ProductCard";

afterEach(cleanup);

// Vẽ thẻ vào trình duyệt giả, trả về các thẻ ngoài cùng
function renderCard() {
  const { container } = render(<ProductCard />);
  return [...container.children];
}

// Chữ trong một thẻ, bỏ khoảng trắng thừa.
// normalize: chữ có dấu gõ bằng bộ gõ nào cũng so được như nhau
function textOf(element: Element | null | undefined) {
  return element?.textContent.normalize("NFC").replace(/\s+/g, " ").trim();
}

test("có một thẻ gốc là <article>", () => {
  const roots = renderCard();
  expect(roots.length, "component phải trả về đúng một thẻ gốc").toBe(1);
  expect(roots[0]?.tagName, "thẻ gốc phải là <article>").toBe("ARTICLE");
  expect(textOf(roots[0]), "xóa dòng <p>Chưa có thẻ sản phẩm</p>").not.toContain("Chưa có thẻ sản phẩm");
});

test("tên Áo thun trắng nằm trong <h2>, bên trong <article>", () => {
  const h2 = renderCard()[0]?.querySelector("h2");
  expect(h2, "trong thẻ gốc chưa có <h2>").toBeTruthy();
  expect(textOf(h2), "chữ trong <h2> phải là Áo thun trắng").toBe("Áo thun trắng");
});

test("giá 150000 đ nằm trong <p>, bên trong <article>", () => {
  const p = renderCard()[0]?.querySelector("p");
  expect(p, "trong thẻ gốc chưa có <p>").toBeTruthy();
  expect(textOf(p), "chữ trong <p> phải là 150000 đ").toBe("150000 đ");
});
