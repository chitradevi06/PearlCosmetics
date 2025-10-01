import ProductCard from "../components/ProductCard";
import "./BeautyProducts.css";

export default function BeautyProducts() {
  return (
    <div className="products-page">
      <h2>Our Beauty Products</h2>
      <p className="intro">
        Explore our exclusive collection crafted with love and luxury.
      </p>

      <section className="products-grid">
        <ProductCard 
          title="Eternal Bloom Perfume" 
          price="25.50" 
          discount="-35%" 
          img="/perfume.jpg" 
        />
        <ProductCard 
          title="Serenity Skin Cream" 
          price="30.00" 
          discount="-35%" 
          img="/facecream.jpg" 
        />
        <ProductCard 
          title="Blush Velvet Lipstick" 
          price="15.00" 
          discount="-10%" 
          img="/lipstick1.png" 
        />
        <ProductCard 
          title="Pearl Dew Face Serum" 
          price="40.00" 
          discount="-25%" 
          img="/serum.png" 
        />
        <ProductCard 
          title="Silk Touch Body Lotion" 
          price="22.00" 
          discount="-30%" 
          img="/bodylotion.png" 
        />
      </section>
    </div>
  );
}
