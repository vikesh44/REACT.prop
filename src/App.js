import React, { userEffect } from "react";
import ProductList from "./components/ProductList";
import productsData from "./data/products";
import "./App.css";
import { Box } from "@mui/material";

function App() {
  const [products, setProducts] = React.useState(productsData);
  const [cart, setCart] = React.useState([]);
  const [cartCost, setCartCost] = React.useState(0);

  const handleAddToCart = (productId) => {
    const product = products.find((p) => p.id === productId);
    if (product && product.stock > 0) {
      setCart((prevCart) => [...prevCart, product]);
      setCartCost((prevCost) => prevCost + product.price);

      setProducts((prevProds) =>
        prevProds.map((p) =>
          p.id === productId ? { ...p, stock: p.stock - 1 } : p
        )
      );
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>E-Commerce Store</h1>
      <p>
        Total Items in Cart: <Box component="span" fontWeight="bold">{cart.length}</Box>
      </p>
      <p>
        Total Cart Cost: <Box component="span" fontWeight="bold">₹{cartCost.toFixed(2)}</Box>
      </p>

      {/* 2. Pass the state data (products) and the function (callback) as props */}
      <ProductList products={products} onAddToCart={handleAddToCart} />
    </div>
  );
}

export default App;
