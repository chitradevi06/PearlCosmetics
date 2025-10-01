import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";  
import Login from "./pages/Login"; 
import Terms from "./pages/Terms";       
import Privacy from "./pages/Privacy";   
import About from "./pages/About";
import BeautyProducts from "./pages/BeautyProducts";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";           
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route 
          path="/" 
          element={
            <>
              <Hero />
              <section className="products">
                <ProductCard 
                  title="Eternal Bloom" 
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
            </>
          } 
        />

        {/* Beauty Products Page */}
        <Route path="/products" element={<BeautyProducts />} />

        <Route path="/contact" element={<Contact />} />


         {/* About Page */}
        <Route path="/about" element={<About />} /> 

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Footer Pages */}
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>

      {/* ✅ Footer always visible */}
      <Footer />
    </Router>
  );
}

export default App;
