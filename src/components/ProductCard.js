import React from "react";

function ProductCard({ product }) {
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

  React.useEffect(() => {
    console.log("Product:", product);
  }, [product]);

  return (
    <div style={cardStyle}>
      <h3>{name}</h3>
      <p>Price: ₹{price.toFixed(2)}</p>
      <p>Stock: {stock}</p>
    </div>
  );
}

export default ProductCard;
