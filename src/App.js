
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Category from "./Pages/Category";
import AddProduct from "./Pages/AddProduct";
import Wishlist from "./Pages/Wishlist";
import Order from "./Pages/Order";
import Profile from "./Pages/Profile";

function App() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  const [orders, setOrders] = useState([
    {
      id: "OD10928374",
      date: "18 Dec 2026",
      title: "Royal Gold Foil Luxury Card (100 Pack)",
      price: 599,
      status: "Delivered",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    }
  ]);

  const toggleWishlist = (product) => {
    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (exists) {
      setWishlist(
        wishlist.filter((item) => item.id !== product.id)
      );
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find(
        (item) => item.id === product.id
      );

      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });

    alert(`${product.title || product.name} added to Cart!`);
  };

  const placeOrder = (product) => {
    const newOrder = {
      id: "OD" + Math.floor(
        10000000 + Math.random() * 90000000
      ),
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }),
      title: product.title || product.name,
      price: product.price,
      status: "Order Confirmed",
      image: product.image
    };

    setOrders((prevOrders) => [
      newOrder,
      ...prevOrders
    ]);

    alert(
      `Order placed for ${product.title || product.name}!`
    );
  };

  return (
    <>
      <Header
        wishlistCount={wishlist.length}
        cartCount={cart.reduce(
          (total, item) => total + (item.quantity || 1), 0
        )}
        ordersCount={orders.length}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
              placeOrder={placeOrder}
            />
          }
        />

        <Route
          path="/shop"
          element={
            <Shop
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
              placeOrder={placeOrder}
            />
          }
        />

        <Route
          path="/category"
          element={
            <Category
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
              placeOrder={placeOrder}
            />
          }
        />

        <Route
          path="/add-product"
          element={<AddProduct />}
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/orders"
          element={<Order orders={orders} />}
        />

        <Route
          path="/profile"
          element={
            <Profile
              ordersCount={orders.length}
              wishlistCount={wishlist.length}
            />
          }
        />

      </Routes>
    </>
  );
}

export default App;
