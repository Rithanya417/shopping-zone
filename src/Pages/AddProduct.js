import React ,{useState} from 'react';
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import './AddProduct.css'
import axios from 'axios'
const AddProduct =()=>
{
    const[Product,setProduct]=useState({
        name:sessionStorage.getItem("name")||"",
        category:sessionStorage.getItem("category")||"",
        price:sessionStorage.getItem("price")||"",
        discountedPrice:sessionStorage.getItem(" discountedPrice")||"",
        offerPercentage:sessionStorage.getItem("offerPercentage")||"",
        ratings:sessionStorage.getItem("ratings")||"",
        ratingUsers:sessionStorage.getItem("ratingUsers")||"",
        image:sessionStorage.getItem("image")||"",
        description:sessionStorage.getItem(" description")||"",
        stock:sessionStorage.getItem("shortdescription")||"",
    })
    const handleChange=(e)=>
    {
        setProduct({...Product,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name,e.target.value)
        console.log(Product)
    }
    const handleSubmit=()=>{
        axios.post('http://localhost:5000/addPProducts',Product)
    }
    return(
        <>
        <div className="textfield">
           <TextField onChange={handleChange} name="name" value={Product.name} label="Product-Name"/> 
           <TextField  onChange={handleChange} name="category" value={Product.category} label="Category"/> 
           <TextField  onChange={handleChange} name="price" value={Product.price} label="Price"/> 
           <TextField  onChange={handleChange} name="discountedPrice" value={Product.discountedPrice} label="Discouted Price"/> 
           <TextField  onChange={handleChange} name="offerPercentage" value={Product.offerPercentage}label="OfferPercentage"/> 
        </div>
        <div className="textfield">
            <TextField onChange={handleChange} name="ratings" value={Product.ratings} label="Ratings"/> 
            <TextField onChange={handleChange} name="ratingUsers" value={Product.ratingUsers}label="RatingUsers"/> 
            <TextField onChange={handleChange} name="image" value={Product.image}label="Image"/> 
            <TextField onChange={handleChange} name="description" value={Product.description} label="Description"/> 
            <TextField onChange={handleChange} name="stock" value={Product.stock} label="Stock"/> 
        </div>
        <center>
        <Button variant="contained"style={{backgroundColor:"blue"}} onClick={handleSubmit}/>ADD PRODUCT</center>
        </>
    )
}
export default AddProduct;