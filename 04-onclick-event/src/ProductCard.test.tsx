import { cleanup, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { ProductCard } from "./ProductCard";

// Thay hộp thông báo bằng bản giả, để đọc được chữ trong hộp
const alertBox = vi.fn();
beforeEach(() => vi.stubGlobal("alert", alertBox));
afterEach(() => {
  cleanup();
  alertBox.mockReset();
  vi.unstubAllGlobals();
});

// Chữ của các hộp thông báo đã hiện, theo thứ tự
function messages() {
  return alertBox.mock.calls.map((call) => String(call[0]));
}

// Vẽ một thẻ, trả về thẻ ngoài cùng và nút Thêm vào giỏ
function renderCard(name = "Giày vải") {
  const { container } = render(
    <ProductCard name={name} price={250000} image="/giay-vai.svg" />,
  );
  const card = container.lastElementChild as HTMLElement;
  return { card, button: addButton(card) };
}

function addButton(card: HTMLElement) {
  return within(card).queryByRole("button", { name: "Thêm vào giỏ" });
}

// Bấm nút như người dùng; chưa có nút thì báo lỗi dễ hiểu
async function click(button: HTMLElement | null) {
  expect(button, "trong thẻ chưa có <button> ghi Thêm vào giỏ").toBeTruthy();
  if (button) await userEvent.setup().click(button);
}

test("thẻ có nút Thêm vào giỏ dưới nhãn Mới, các phần cũ còn đủ", () => {
  const { card, button } = renderCard();
  expect(button, "trong thẻ chưa có <button> ghi Thêm vào giỏ").toBeTruthy();
  expect(card.classList.contains("product-card"), "giữ thẻ ngoài <article className=\"product-card\">")
    .toBe(true);
  expect(card.textContent, "giữ tên, giá, nhãn Mới trên thẻ")
    .toMatch(/Giày vải[\s\S]*250000 đ[\s\S]*Mới/);
  expect(
    button?.parentElement === card && button.previousElementSibling?.textContent === "Mới",
    "đặt <button> ngay dưới <NewBadge />, bên trong <article>",
  ).toBe(true);
});

test("chưa bấm nút: chưa có thông báo", async () => {
  const { card, button } = renderCard();
  expect(button, "trong thẻ chưa có <button> ghi Thêm vào giỏ").toBeTruthy();
  if (!button) return;
  expect(
    messages(),
    "thông báo hiện khi chưa bấm: viết onClick={handleClick}, không có ()",
  ).toEqual([]);

  const user = userEvent.setup();
  const title = card.querySelector("h2") ?? card;
  await user.hover(button);
  expect(messages(), "mới rê chuột vào nút đã hiện thông báo: dùng onClick").toEqual([]);
  await user.click(title);
  expect(messages(), "bấm vào tên sản phẩm cũng hiện thông báo: đặt onClick ở <button>").toEqual([]);
  // Nhấn giữ trên nút rồi kéo ra ngoài mới thả, và ngược lại: chưa phải một cú bấm
  await user.pointer([{ keys: "[MouseLeft>]", target: button }, { target: title }, { keys: "[/MouseLeft]" }]);
  await user.pointer([{ keys: "[MouseLeft>]", target: title }, { target: button }, { keys: "[/MouseLeft]" }]);
  expect(messages(), "chưa bấm trọn một cú đã hiện thông báo: dùng onClick").toEqual([]);
});

test("bấm một lần: hiện một thông báo", async () => {
  const { button } = renderCard();
  alertBox.mockClear();
  await click(button);
  expect(messages().length, "bấm nút chưa hiện đúng một thông báo: gọi alert trong hàm gắn vào onClick")
    .toBe(1);
  expect(messages()[0], "thông báo phải có chữ vào giỏ").toContain("vào giỏ");
});

test("thông báo ghi đúng tên sản phẩm", async () => {
  const { button } = renderCard();
  alertBox.mockClear();
  await click(button);
  expect(messages(), "thông báo phải là: Đã thêm Giày vải vào giỏ")
    .toEqual(["Đã thêm Giày vải vào giỏ"]);
});

test("hai thẻ: bấm thẻ nào thì báo tên thẻ đó", async () => {
  const first = renderCard("Mũ len");
  const second = renderCard("Áo khoác");
  alertBox.mockClear();
  await click(second.button);
  await click(first.button);
  expect(messages(), "mỗi thẻ phải báo tên lấy từ prop name của nó").toEqual([
    "Đã thêm Áo khoác vào giỏ",
    "Đã thêm Mũ len vào giỏ",
  ]);
});
