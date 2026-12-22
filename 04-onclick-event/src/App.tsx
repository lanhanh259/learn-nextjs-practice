import { ProductCard }
  from "./ProductCard";

// Vẽ cả trang của cửa hàng:
// tiêu đề, rồi các thẻ sản phẩm
export function App() {
  return (
    <main>
      <h1>Cửa hàng nhỏ</h1>
      <ProductCard
        name="Áo thun trắng"
        price={150000}
        image="/ao-thun.svg"
      />
      <ProductCard
        name="Quần jean"
        price={300000}
        image="/quan-jean.svg"
      />
      <ProductCard
        name="Mũ lưỡi trai"
        price={90000}
        image="/mu.svg"
      />
    </main>
  );
}
