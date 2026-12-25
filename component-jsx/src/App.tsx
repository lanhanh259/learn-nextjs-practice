import { ProductCard }
  from "./ProductCard";

// Vẽ cả trang của cửa hàng:
// tiêu đề, rồi một thẻ sản phẩm
export function App() {
  return (
    <main>
      <h1>Cửa hàng nhỏ</h1>
      <ProductCard />
    </main>
  );
}
