import React from 'react';
import './Header.css';
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Header = ({ wishlistCount = 0, cartCount = 0 }) => {
  return (
    <>
      <div className="scroll-container">
        <marquee>Free Shipping. Easy Exchange Available. 200/- Advance required for the confirmation</marquee>
      </div>

      <div className="header-container">
        <div className="image">
          <Link to="/">
            <img height="60px" src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg" alt="Shopping Zone" />
          </Link>
        </div>

        <div>
          <div className="menu">
            <Link to="/"><h3>HOME</h3></Link>
            <Link to="/shop"><h3>SHOP</h3></Link>
            <Link to="/category"><h3>CATEGORY</h3></Link>
          </div>
        </div>

        <div className="icons">
          <FiSearch style={{ cursor: 'pointer' }} title="Search" />

          <Link to="/profile" style={{ color: 'inherit', textDecoration: 'none' }} title="Profile">
            <FiUser />
          </Link>

          <Link to="/wishlist" style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }} title="Wishlist">
            <FiHeart />
            <span style={{ fontSize: '13px', fontWeight: 'bold' }}>({wishlistCount})</span>
          </Link>

          <Link to="/orders" style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }} title="My Orders">
            <FiShoppingBag />
            <span style={{ fontSize: '13px', fontWeight: 'bold' }}>({cartCount})</span>
          </Link>

          <Link style={{ color: 'white' }} to="/add-product" title="Add Product">
            <FiPlus />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
