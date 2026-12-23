import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Pages.css";

const products = [
  {
    id: 101,
    title: "Oversized Wool Coat",
    price: 895,
    category: "Women",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800"
  },
  {
    id: 102,
    title: "Double-Faced Jacket",
    price: 695,
    category: "Men",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800"
  },
  {
    id: 103,
    title: "Silk Relaxed Shirt",
    price: 325,
    category: "Women",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800"
  },
  {
    id: 104,
    title: "Lightweight Knit",
    price: 295,
    category: "Men",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800"
  }
];

const categories = [
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800"
  },
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800"
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800"
  },
  {
    name: "New Arrivals",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
  }
];

function Home({
  wishlist = [],
  toggleWishlist,
  addToCart,
  placeOrder
}) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [customProducts, setCustomProducts] = useState([]);

  useEffect(() => {
    const loadProducts = () => {
      const savedProducts =
        JSON.parse(localStorage.getItem("customProducts")) || [];

      setCustomProducts(savedProducts);
    };

    loadProducts();

    window.addEventListener("storage", loadProducts);

    return () => {
      window.removeEventListener("storage", loadProducts);
    };
  }, []);

  const allProducts = [
    ...customProducts.map((item) => ({
      ...item,
      title: item.name,
      rating: item.ratings || "4.5",
      price: Number(item.discountedPrice || item.price),
      image: item.image
    })),
    ...products
  ];

  const isWishlisted = (product) =>
    wishlist.some((item) => item.id === product.id);

  const handleWishlist = (product) => {
    if (toggleWishlist) {
      toggleWishlist(product);
    }
  };

  const handleCart = (product) => {
    if (addToCart) {
      addToCart(product);
    }
  };

  const handleOrder = (product) => {
    if (placeOrder) {
      placeOrder(product);
    }
  };

  const filteredProducts =
    activeCategory === "All"
      ? allProducts
      : allProducts.filter(
          (product) => product.category === activeCategory
        );

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Welcome to the AURELIEN world!");
    setEmail("");
  };

  return (
    <main className="aure-home">

      <section className="aure-hero">
        <div className="aure-hero-content">
          <p className="aure-season">SPRING / SUMMER 2026</p>

          <h1>
            Timeless Design.
            <br />
            Modern Essence.
          </h1>

          <p className="aure-hero-description">
            Discover effortless pieces
            <br />
            crafted for a life well-lived.
          </p>

          <div className="aure-hero-buttons">
            <button onClick={() => navigate("/category")}>
              SHOP WOMEN
            </button>

            <button onClick={() => navigate("/shop")}>
              SHOP MEN
            </button>
          </div>
        </div>
      </section>

      <section className="aure-intro">
        <span>THE ART OF EVERYDAY ELEGANCE</span>
        <h2>Less, But Better.</h2>
        <p>
          Thoughtfully designed essentials.
          Exceptional quality. Timeless style.
        </p>
      </section>

      <section className="aure-section" id="collections">
        <div className="aure-section-heading">
          <div>
            <h2>Shop by Category</h2>
            <p>Explore our carefully curated collections.</p>
          </div>

          <button onClick={() => navigate("/category")}>
            VIEW ALL →
          </button>
        </div>

        <div className="aure-category-grid">
          {categories.map((category) => (
            <div
              className="aure-category-card"
              key={category.name}
              onClick={() => navigate("/category")}
            >
              <img src={category.image} alt={category.name} />

              <div className="aure-category-overlay">
                <h3>{category.name}</h3>
                <span>EXPLORE COLLECTION →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="aure-section aure-products">
        <div className="aure-section-heading">
          <div>
            <h2>Discover Our Collection</h2>
            <p>Modern classics made for everyday living.</p>
          </div>

          <button onClick={() => navigate("/shop")}>
            SHOP ALL →
          </button>
        </div>

        <div className="aure-filters">
          {["All", "Women", "Men", "Accessories"].map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "selected" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="aure-product-grid">
          {filteredProducts.map((product) => (
            <article
              className="aure-product-card"
              key={product.id}
            >
              <div className="aure-product-image">
                <img
                  src={product.image}
                  alt={product.title}
                />

                <span className="aure-product-tag">
                  {product.stock ? product.stock : "NEW"}
                </span>

                <button
                  className={`aure-heart ${
                    isWishlisted(product) ? "active" : ""
                  }`}
                  onClick={() => handleWishlist(product)}
                  aria-label="Add to wishlist"
                >
                  {isWishlisted(product) ? "♥" : "♡"}
                </button>
              </div>

              <div className="aure-product-info">
                <div className="aure-product-top">
                  <h3>{product.title}</h3>
                  <span>★ {product.rating}</span>
                </div>

                <p>
                  ${Number(product.price).toFixed(2)}
                </p>

                <div className="aure-product-actions">
                  <button
                    className="aure-add-cart"
                    onClick={() => handleCart(product)}
                  >
                    ADD TO BAG
                  </button>

                  <button
                    className="aure-buy-now"
                    onClick={() => handleOrder(product)}
                  >
                    BUY NOW
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="aure-story">
        <div className="aure-story-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
            alt="Aurelien fashion collection"
          />
        </div>

        <div className="aure-story-content">
          <span>OUR PHILOSOPHY</span>

          <h2>
            Elegance Is
            <br />
            In The Details.
          </h2>

          <p>
            We believe true luxury lies in simplicity.
            Every design reflects thoughtful craftsmanship,
            premium quality and timeless elegance.
          </p>

          <button onClick={() => navigate("/shop")}>
            DISCOVER MORE →
          </button>
        </div>
      </section>

      <section className="aure-benefits">
        <div>
          <span>♧</span>
          <h4>Complimentary Shipping</h4>
          <p>On orders over $250</p>
        </div>

        <div>
          <span>↻</span>
          <h4>Easy Returns</h4>
          <p>14-day return policy</p>
        </div>

        <div>
          <span>♙</span>
          <h4>Secure Payments</h4>
          <p>Safe and protected</p>
        </div>

        <div>
          <span>♡</span>
          <h4>Personal Shopping</h4>
          <p>Style advice, just for you</p>
        </div>
      </section>

      <section className="aure-newsletter">
        <span>STAY INSPIRED</span>

        <h2>Join The Aurelien World</h2>

        <p>
          Be the first to discover new collections
          and exclusive updates.
        </p>

        <form onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            SUBSCRIBE →
          </button>
        </form>
      </section>

      <footer className="aure-footer">
        <h2>AURELIEN</h2>

        <p>Timeless fashion. Modern elegance.</p>

        <div className="aure-footer-links">
          <a href="/shop">Shop</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/orders">My Orders</a>
          <a href="/profile">My Account</a>
        </div>

        <div className="aure-copyright">
          © 2026 AURELIEN. ALL RIGHTS RESERVED.
        </div>
      </footer>

    </main>
  );
}

export default Home;