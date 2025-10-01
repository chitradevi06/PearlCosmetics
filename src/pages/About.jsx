import { Link } from "react-router-dom";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-text">
          <h1>About Pearl Cosmetics</h1>
          <p className="lede">
            At Pearl, we blend science with elegance to create premium skincare
            and beauty products. Our mission is to deliver safe, effective,
            and beautifully packaged items that help you shine every day.
          </p>

          <ul className="highlights">
            <li><strong>Premium ingredients</strong> — gentle & effective</li>
            <li><strong>Cruelty-free</strong> — ethically made</li>
            <li><strong>Sustainably packaged</strong> — mindful choices</li>
          </ul>

          <Link to="/" className="cta-btn">Explore Products</Link>
        </div>

        <div className="about-image">
          {/* Put a nice lifestyle / product image in public/about-hero.png */}
          <img src="/logo.png" alt="Pearl product lineup" />
        </div>
      </div>

      <section className="about-values">
        <div className="value-card">
          <div className="icon">
             {/* Natural & Safe (Leaf Icon) */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40" fill="#ec4899">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 4.42 7 13 7 13s7-8.58 7-13c0-3.87-3.13-7-7-7z"/>
      </svg>
          </div>
          <h3>Natural & Safe</h3>
          <p>Formulated with skin-friendly ingredients and tested for safety.</p>
        </div>

        <div className="value-card">
          <div className="icon">
            {/* Premium Quality (Diamond Icon) */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40" fill="#ec4899">
        <path d="M12 2L1 9l11 13L23 9 12 2zm0 2.3L19.6 9H4.4L12 4.3zm0 15.4L3.7 10h16.6L12 19.7z"/>
      </svg>

          </div>
          <h3>Premium Quality</h3>
          <p>Luxury textures, effective results, elegant packaging.</p>
        </div>

        <div className="value-card">
          <div className="icon">
            {/* Sustainable (Globe Icon) */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40" fill="#ec4899">
        <path d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2zm0 18c-1.73 0-3.29-.55-4.56-1.48l6.67-8.69 2.77 3.7C16.36 15.28 14.33 20 12 20zM4 12c0-1.73.55-3.29 1.48-4.56l3.7 2.77-4.84 6.32C4.55 15.29 4 13.73 4 12z"/>
      </svg>
          </div>
          <h3>Sustainable</h3>
          <p>Eco-conscious materials and cruelty-free practices.</p>
        </div>
      </section>

      <section className="about-vision">
        <h2>Our Promise</h2>
        <p>
          We aim to make beauty effortless and sustainable. Every Pearl product
          goes through rigorous quality checks and thoughtful design.
        </p>
        <div className="vision-grid">
          <div>
            <h4>Research-backed</h4>
            <p>Scientifically formulated with proven actives.</p>
          </div>
          <div>
            <h4>Customer First</h4>
            <p>Clear policies, easy returns, and helpful support.</p>
          </div>
          <div>
            <h4>Made with Care</h4>
            <p>Ethical sourcing and small-batch attention to detail.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
