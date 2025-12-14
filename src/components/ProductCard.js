import React from "react";
import { IconButton } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

function ProductCard({ product, onAddToCart }) {
  const { id, name, price, stock } = product;

  const cardStyle = {
    border: "1px solid #ccc",
    padding: "15px",
    margin: "10px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
    display: "inline-block",
  };

  function handleAddToCart() {
    onAddToCart(id);
  }

  return (
    <div style={cardStyle}>
      <h3>{name}</h3>
      <p>Price: ₹{price.toFixed(2)}</p>
      <p>Stock: {stock}</p>
      <IconButton
        color="primary"
        aria-label="add to shopping cart"
        disabled={stock === 0}
        onClick={handleAddToCart}
      >
        <AddShoppingCartIcon />
      </IconButton>
    </div>
  );
}

export default ProductCard;
