import { cleanup, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, expect, test, vi } from "vitest";

// Tìm file CustomerCard.tsx. Lúc đầu chưa có file này:
// import thẳng thì bộ chấm hỏng, không báo được còn thiếu gì
const files = import.meta.glob<Record<string, ComponentType>>("./CustomerCard.tsx");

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

test("CustomerCard.tsx mở component CustomerCard: tên khách và Khách quen", async () => {
  const load = files["./CustomerCard.tsx"];
  expect(load, "chưa có file src/CustomerCard.tsx").toBeTruthy();
  const CustomerCard = (await load?.())?.["CustomerCard"];
  expect(CustomerCard, "file chưa có export function CustomerCard()").toBeTruthy();
  if (!CustomerCard) return;

  const wroteClass = writesClass(() => render(<CustomerCard />));
  expect(wroteClass, "JSX viết className=, không viết class=").toBe(false);
  const card = document.body.firstElementChild?.firstElementChild;
  expect(card?.matches("article.product-card"), "thẻ gốc phải là <article className=\"product-card\">")
    .toBe(true);
  expect(textOf(card?.querySelector("h2")), "thiếu tên khách trong <h2>")
    .toBeTruthy();
  expect(textOf(card?.querySelector("p")), "chữ trong <p> phải là Khách quen")
    .toBe("Khách quen");
});
