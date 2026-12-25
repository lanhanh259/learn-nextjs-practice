import { NewBadge }
  from "./NewBadge";

// Props của thẻ: tên, giá, ảnh
type ProductCardProps = {
  name: string;
  price: number;
  image: string;
};

// Thẻ sản phẩm đang bán
export function ProductCard({
  name,
  price,
  image,
}: ProductCardProps) {
  // Tạo state ở dưới dòng này

  // Hàm chạy khi bấm nút
  function handleClick() {
    alert(
      "Đã thêm " + name + " vào giỏ"
    );
  }

  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p className="price">{price} đ</p>
      <NewBadge />
      <button onClick={handleClick}>
        Thêm vào giỏ
      </button>
    </article>
  );
}
