import { NewBadge }
  from "./NewBadge";
import { image, name, price }
  from "./product";

// Khai type của props ở dưới dòng này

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
