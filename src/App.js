import React, {userEffect} from "react";
import ProductList from "./components/ProductList";
import productsData from "./data/products";
import "./App.css";

function App() {
  const [products, setProducts] = React.useState(productsData);
  const [cart, setCart] = React.useState([]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>E-Commerce Store</h1>
      <h2>Total Items in Cart: {cart.length}</h2>

      {/* 2. Pass the state data (products) and the function (callback) as props */}
      <ProductList products={products} />
    </div>
  );
}

export default App;
