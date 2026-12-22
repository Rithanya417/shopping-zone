
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "./ProductsData";
import "./Pages.css";

function Category({
  wishlist = [],
  toggleWishlist,
  addToCart,
  placeOrder
}) {
  const [params, setParams] = useSearchParams();

  const selectedCategory = params.get("type") || "All";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const categories = [
    {
      name: "Women",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
    },
    {
      name: "Men",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700"
    },
    {
      name: "Accessories",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700"
    }
  ];

  const selectCategory = (name) => {
    setParams(name === "All" ? {} : { type: name });
  };

  let filteredProducts = products
    .filter(product =>
      selectedCategory === "All" ||
      product.category === selectedCategory
    )
    .filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const isLiked = (product) =>
    wishlist.some(item => item.id === product.id);

  return (
    <div className="category-page">

      <section className="category-hero">
        <span>CURATED WITH PURPOSE</span>
        <h1>Explore Collections</h1>
        <p>Find the pieces that define your style.</p>
      </section>

      <section className="category-container">

        <h2 className="category-title">Shop Collections</h2>

        <div className="category-cards">

          {categories.map(item => (

            <div
              className={`category-select-card ${
                selectedCategory === item.name ? "active" : ""
              }`}
              key={item.name}
              onClick={() => selectCategory(item.name)}
            >

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <span>EXPLORE →</span>
              </div>

            </div>

          ))}

        </div>

        <div className="category-toolbar">

          <div>
            <h2>
              {selectedCategory === "All"
                ? "All Collections"
                : selectedCategory}
            </h2>

            <p>{filteredProducts.length} products found</p>
          </div>

          <div className="category-filters">

            <input
              type="search"
              placeholder="Search in collection..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

          </div>

        </div>

        {filteredProducts.length > 0 ? (

          <div className="aure-product-grid">

            {filteredProducts.map(product => (

              <div className="aure-product-card" key={product.id}>

                <div className="aure-product-image">

                  <img src={product.image} alt={product.title} />

                  <button
                    className={`aure-heart ${
                      isLiked(product) ? "active" : ""
                    }`}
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
            <p>Try another category or search term.</p>
            <button onClick={() => {
              setSearch("");
              selectCategory("All");
            }}>
              VIEW ALL PRODUCTS
            </button>
          </div>

        )}

      </section>

    </div>
  );
}

export default Category;
