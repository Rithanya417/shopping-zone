
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "./ProductsData";
import "./Pages.css";

function Shop({
  wishlist = [],
  toggleWishlist,
  addToCart,
  placeOrder
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [sort, setSort] = useState("default");

  const filteredProducts = products
    .filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter(product =>
      category === "All" || product.category === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "name") return a.title.localeCompare(b.title);
      return 0;
    });

  const updateSearch = (value) => {
    setSearch(value);
    setSearchParams(params => {
      if (value) params.set("search", value);
      else params.delete("search");
      return params;
    });
  };

  const updateCategory = (value) => {
    setCategory(value);
    setSearchParams(params => {
      if (value === "All") params.delete("category");
      else params.set("category", value);
      return params;
    });
  };

  const isLiked = (product) =>
    wishlist.some(item => item.id === product.id);

  return (
    <div className="shop-page">

      <div className="shop-banner">
        <span>THE AURELIEN COLLECTION</span>
        <h1>Discover Your Style</h1>
        <p>Timeless pieces. Exceptional quality.</p>
      </div>

      <div className="shop-container">

        <div className="shop-heading">
          <div>
            <h2>Our Collection</h2>
            <p>{filteredProducts.length} products available</p>
          </div>
        </div>

        <div className="shop-controls">

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={e => updateSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={e => updateCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Accessories">Accessories</option>
          </select>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

        </div>

        {filteredProducts.length > 0 ? (

          <div className="aure-product-grid">

            {filteredProducts.map(product => (

              <div className="aure-product-card" key={product.id}>

                <div className="aure-product-image">

                  <img src={product.image} alt={product.title} />

                  <button
                    className={`aure-heart ${isLiked(product) ? "active" : ""}`}
                    onClick={() => toggleWishlist?.(product)}
                  >
                    {isLiked(product) ? "♥" : "♡"}
                  </button>

                </div>

                <div className="aure-product-info">

                  <div className="aure-product-top">
                    <h3>{product.title}</h3>
                    <span>★ {product.rating}</span>
                  </div>

                  <p>${product.price.toFixed(2)}</p>

                  <div className="aure-product-actions">

                    <button
                      className="aure-add-cart"
                      onClick={() => addToCart?.(product)}
                    >
                      ADD TO BAG
                    </button>

                    <button
                      className="aure-buy-now"
                      onClick={() => placeOrder?.(product)}
                    >
                      BUY NOW
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="shop-empty">
            <h2>No Products Found</h2>
            <p>Try another search or category.</p>
            <button onClick={() => {
              setSearch("");
              updateCategory("All");
            }}>
              CLEAR FILTERS
            </button>
          </div>

        )}

      </div>

    </div>
  );
}

export default Shop;
