import { NewBadge }
  from "./NewBadge";
import { image, name, price }
  from "./product";

// Props của thẻ: tên, giá, ảnh
type ProductCardProps = {
  name: string;
  price: number;
  image: string;
};

// Thẻ sản phẩm đang bán
export function ProductCard() {
  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p className="price">{price} đ</p>
      <NewBadge />
    </article>
  );
}
