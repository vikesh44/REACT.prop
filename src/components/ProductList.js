import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  React.useEffect(() => {
    console.log(products);
  }, [products]);

  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductList;
