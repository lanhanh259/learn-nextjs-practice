import { NewBadge }
  from "./NewBadge";

// Khai type của props ở dưới dòng này

// Thẻ sản phẩm đang bán
export function ProductCard({
  name,
  price,
  image,
}) {
  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p className="price">{price} đ</p>
      <NewBadge />
    </article>
  );
}
