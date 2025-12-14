import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products }) {
  React.useEffect(() => {
    console.log(products);
  }, [products]);

  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
