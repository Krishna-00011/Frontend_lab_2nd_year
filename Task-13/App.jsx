import React from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {

  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      title: "Premium Headphones",
      category: "Audio",
      description: "Experience crystal clear sound with premium wireless headphones.",
      price: "₹2,499"
    },

    {
      id: 2,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      title: "Smart Watch",
      category: "Wearable",
      description: "Track your fitness, monitor activities and stay connected.",
      price: "₹3,999"
    },

    {
      id: 3,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
      title: "Digital Camera",
      category: "Photography",
      description: "Capture beautiful moments with stunning image quality.",
      price: "₹8,999"
    },

    {
      id: 4,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      title: "Running Shoes",
      category: "Fashion",
      description: "Comfortable and stylish shoes designed for everyday adventures.",
      price: "₹1,999"
    },

    {
      id: 5,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600",
      title: "Smart Watch Pro",
      category: "Technology",
      description: "A modern smartwatch with a stylish design and smart features.",
      price: "₹5,499"
    },

    {
      id: 6,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
      title: "Wireless Earbuds",
      category: "Audio",
      description: "Enjoy your favourite music with compact wireless earbuds.",
      price: "₹1,499"
    }
  ];

  return (

    <div className="app">

      {/* Navbar */}

      <nav className="navbar">

        <div className="brand">
          Shop<span>Sphere.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-btn">
          Explore Shop
        </button>

      </nav>

      {/* Hero Section */}

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            ✨ DISCOVER SOMETHING NEW
          </span>

          <h1>
            Upgrade Your <br />
            <span>Everyday Life.</span>
          </h1>

          <p>
            Discover premium products, modern technology
            and everyday essentials in one place.
          </p>

          <a href="#products" className="hero-btn">
            Explore Collection →
          </a>

        </div>

        <div className="hero-decoration">
          <div className="circle"></div>
          <div className="floating-text">NEW<br />COLLECTION</div>
          ✦
        </div>

      </section>

      {/* Products Section */}

      <section className="products-section" id="products">

        <div className="section-heading">

          <div>
            <span className="small-heading">
              OUR COLLECTION
            </span>

            <h2>Featured Products<span>.</span></h2>

            <p>
              Carefully selected products for your lifestyle.
            </p>
          </div>

          <div className="product-count">
            {products.length} PRODUCTS
          </div>

        </div>

        {/* Reusable Product Cards */}

        <div className="product-grid">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              category={product.category}
              description={product.description}
              price={product.price}
            />

          ))}

        </div>

      </section>

      {/* About Section */}

      <section className="about" id="about">

        <h2>One Store. Endless Possibilities.</h2>

        <p>
          ShopSphere brings together style, innovation and
          quality to make your shopping experience better.
        </p>

      </section>

      {/* Footer */}

      <footer>
        <h3>ShopSphere<span>.</span></h3>

        <p>Designed with ❤️ using React Components & Props.</p>

        <p>© 2026 ShopSphere. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;