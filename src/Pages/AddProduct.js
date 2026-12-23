import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: '',
    category: 'Accessories',
    price: '',
    discountedPrice: '',
    offerPercentage: '',
    ratings: '4.5',
    ratingUsers: '120',
    image: '',
    description: '',
    stock: 'In Stock',
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...product,
      id: Date.now(),
      price: Number(product.price),
      discountedPrice: Number(product.discountedPrice) || Number(product.price),
    };

    const existing = JSON.parse(localStorage.getItem('customProducts')) || [];
    localStorage.setItem('customProducts', JSON.stringify([newProduct, ...existing]));

    alert('Product Added Successfully!');
    navigate('/');
  };

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', my: 5, px: 2 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight="bold" mb={3} textAlign="center">
          Add New Product
        </Typography>

        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField required onChange={handleChange} name="name" value={product.name} label="Product Name" />
            <TextField select onChange={handleChange} name="category" value={product.category} label="Category">
              <MenuItem value="Accessories">Accessories</MenuItem>
              <MenuItem value="Men">Men</MenuItem>
              <MenuItem value="Women">Women</MenuItem>
            </TextField>
            <TextField required type="number" onChange={handleChange} name="price" value={product.price} label="Price" />
            <TextField type="number" onChange={handleChange} name="discountedPrice" value={product.discountedPrice} label="Discounted Price" />
            <TextField onChange={handleChange} name="offerPercentage" value={product.offerPercentage} label="Offer %" />
            <TextField onChange={handleChange} name="stock" value={product.stock} label="Stock" />
            <TextField onChange={handleChange} name="ratings" value={product.ratings} label="Ratings" />
            <TextField onChange={handleChange} name="ratingUsers" value={product.ratingUsers} label="Rating Users" />
            <TextField required onChange={handleChange} name="image" value={product.image} label="Image URL" sx={{ gridColumn: '1 / -1' }} />
            <TextField onChange={handleChange} name="description" value={product.description} label="Description" sx={{ gridColumn: '1 / -1' }} />
          </Box>

          <Box textAlign="center" mt={3}>
            <Button type="submit" variant="contained" style={{ backgroundColor: 'blue' }}>
              ADD PRODUCT
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddProduct;
