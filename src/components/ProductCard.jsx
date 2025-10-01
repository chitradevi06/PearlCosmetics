import "./ProductCard.css";

export default function ProductCard({ title, price, discount, img }) {
  return (
    <div className="product-card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p className="price">${price}</p>
      <p className="discount">{discount}</p>
    </div>
  );
}
