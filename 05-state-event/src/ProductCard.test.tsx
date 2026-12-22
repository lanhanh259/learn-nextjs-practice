import { cleanup, render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import { ProductCard } from "./ProductCard";
// Chữ của file ProductCard.tsx, để kiểm cách viết
import source from "./ProductCard.tsx?raw";

afterEach(cleanup);

// Vẽ một thẻ, trả về các phần bộ chấm cần bấm và đọc
function renderCard() {
  const { container } = render(
    <ProductCard name="Giày vải" price={250000} image="/giay-vai.svg" />,
  );
  const card = container.lastElementChild;
  if (!(card instanceof HTMLElement)) {
    throw new Error("ProductCard chưa trả về thẻ nào");
  }
  return parts(card);
}

// Tìm nút -, nút + và số lượng trong một thẻ
function parts(card: HTMLElement) {
  const box = card.querySelector(".quantity");
  expect(box, "trong thẻ chưa có <div className=\"quantity\">").toBeTruthy();
  // Chỉ tìm nút bên trong div.quantity
  const scope = within(box as HTMLElement);
  return {
    minus: scope.queryByRole("button", { name: "-" }),
    plus: scope.queryByRole("button", { name: "+" }),
    count: () => box?.querySelector("span")?.textContent,
  };
}

// Bấm nút như người dùng; chưa có nút thì báo lỗi dễ hiểu
async function click(button: HTMLElement | null, label: string) {
  expect(button, `trong div.quantity chưa có nút ${label}`).toBeTruthy();
  if (button) await userEvent.setup().click(button);
}

test("tạo state bằng useState(1), import từ react", () => {
  expect(source, "thiếu dòng import { useState } from \"react\"")
    // Nhận cả React.useState và import React, { useState }
    .toMatch(/import\s+(?:\w+\s*,\s*)?\{[^}]*\buseState\b[^}]*\}\s*from\s*["']react["']|\bReact\.useState\b/);
  expect(source, "số lượng bắt đầu từ 1: viết useState(1)")
    .toMatch(/useState\(\s*1\s*\)/);
});

test("lúc đầu: hai nút - và +, số lượng là 1", async () => {
  const { minus, plus, count } = renderCard();
  expect(source, "trong JSX viết className, không viết class")
    .not.toMatch(/\sclass=/);
  expect(document.body.textContent, "thẻ mất nhãn Mới: giữ dòng <NewBadge />")
    .toContain("Mới");
  expect(minus, "trong <div className=\"quantity\"> chưa có nút -").toBeTruthy();
  expect(plus, "trong <div className=\"quantity\"> chưa có nút +").toBeTruthy();
  expect(count(), "<span> trong div.quantity phải hiện số lượng 1")
    .toBe("1");
  // Nút của bài 4 vẫn phải chạy
  const alertBox = vi.fn();
  vi.stubGlobal("alert", alertBox);
  const add = within(document.body)
    .queryByRole("button", { name: "Thêm vào giỏ" });
  expect(add, "thẻ mất nút Thêm vào giỏ của bài 4").toBeTruthy();
  if (add) await userEvent.setup().click(add);
  expect(alertBox.mock.calls, "nút Thêm vào giỏ phải giữ onClick={handleClick}")
    .toEqual([["Đã thêm Giày vải vào giỏ"]]);
  vi.unstubAllGlobals();
});

test("bấm + hai lần: số lượng là 3", async () => {
  const { plus, count } = renderCard();
  await click(plus, "+");
  expect(
    count(),
    "bấm + một lần phải hiện 2. Số lượng phải là state, đổi bằng hàm set",
  ).toBe("2");
  await click(plus, "+");
  expect(count(), "bấm + hai lần phải hiện 3").toBe("3");
});

test("hai thẻ: mỗi thẻ đếm số của mình", async () => {
  const { container } = render(
    <>
      <ProductCard name="Giày vải" price={250000} image="/giay-vai.svg" />
      <ProductCard name="Mũ len" price={80000} image="/mu-len.svg" />
    </>,
  );
  const [first, second] = [...container.children]
    .filter((el) => el instanceof HTMLElement);
  expect(second, "chưa vẽ được hai thẻ").toBeTruthy();
  if (!first || !second) return;
  const a = parts(first);
  const b = parts(second);
  await click(a.plus, "+");
  await click(a.plus, "+");
  expect(a.count(), "thẻ 1 bấm + hai lần phải hiện 3").toBe("3");
  expect(
    b.count(),
    "thẻ 2 chưa bấm phải vẫn là 1. Tạo state bằng useState bên trong ProductCard",
  ).toBe("1");
  await click(b.plus, "+");
  expect(b.count(), "thẻ 2 bấm + một lần phải hiện 2, không cộng dồn với thẻ 1")
    .toBe("2");
  expect(a.count(), "thẻ 1 phải giữ 3 khi bấm thẻ 2").toBe("3");
});

test("bấm + rồi -: số lượng về 1", async () => {
  const { minus, plus, count } = renderCard();
  await click(plus, "+");
  await click(plus, "+");
  await click(minus, "-");
  expect(count(), "bấm + hai lần rồi - một lần phải hiện 2").toBe("2");
  await click(minus, "-");
  expect(count(), "bấm - thêm một lần phải hiện 1").toBe("1");
});

test("số lượng là 1 thì bấm -: vẫn là 1", async () => {
  const { minus, plus, count } = renderCard();
  await click(plus, "+");
  expect(count(), "bấm + một lần phải hiện 2").toBe("2");
  await click(minus, "-");
  expect(count(), "bấm + rồi - phải về 1").toBe("1");
  await click(minus, "-");
  expect(count(), "số lượng không giảm dưới 1: chỉ set khi quantity > 1")
    .toBe("1");
  // Che số trên màn hình thì state vẫn xuống dưới 1
  await click(plus, "+");
  expect(
    count(),
    "bấm - ở 1 rồi bấm + phải hiện 2: state không được xuống dưới 1",
  ).toBe("2");
});
