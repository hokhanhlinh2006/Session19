import React from "react";
import ShoppingCart from "./components/ShoppingCart.tsx";
import RandomQuote from "./components/RandomQuote.tsx";
function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Ứng dụng tính tổng đơn hàng</h1>
      <ShoppingCart />
      <RandomQuote />
    </div>
  );
}

export default App;
