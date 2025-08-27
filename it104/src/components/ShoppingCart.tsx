import React, { useMemo, useState } from "react";
import CartItem from "./CartItem.tsx";

type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

function ShoppingCart() {
  const [cartItems, setCartItems] = useState<Item[]>([
    { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
    { id: 2, name: "Sản phẩm B", price: 200000, quantity: 1 },
    { id: 3, name: "Sản phẩm C", price: 150000, quantity: 3 },
  ]);

  const totalPrice = useMemo(() => {
    console.log("🔄 Tính lại tổng giá trị đơn hàng...");
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  const updateQuantity = (id: number, newQuantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <div>
      <h2>🛒 Giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} updateQuantity={updateQuantity} />
        ))}
      </ul>
      <h3>
        Tổng cộng:{" "}
        <span style={{ color: "red" }}>{totalPrice.toLocaleString()}đ</span>
      </h3>
    </div>
  );
}

export default ShoppingCart;
