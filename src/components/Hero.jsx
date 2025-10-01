import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Cosmetics that <br/> Everyone loves!</h1>
        <p>
          We have Huge collection for cosmetics in our Paris Branch. Our Products are always Quality products.
        </p>
        <button className="explore-btn">Explore Products</button>
      </div>
      <div className="hero-image">
        <img src="\theMain.png" alt="Cosmetics" />
      </div>
    </section>
  );
}
