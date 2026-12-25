import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { App } from "./App";

afterEach(cleanup);

test("tên cửa hàng là Cửa hàng nhỏ", () => {
  const { container } = render(<App />);
  // Bỏ khoảng trắng thừa: "Cửa hàng  nhỏ " vẫn là "Cửa hàng nhỏ".
  // normalize: chữ có dấu gõ bằng bộ gõ nào cũng so được như nhau
  const title = container.querySelector("h1")?.textContent
    .normalize("NFC").replace(/\s+/g, " ").trim();
  expect(title, "chữ trong <h1> phải là Cửa hàng nhỏ").toBe("Cửa hàng nhỏ");
});
