import React from "react";

type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  item: Item;
  updateQuantity: (id: number, newQuantity: number) => void;
};

function CartItem({ item, updateQuantity }: Props) {
  return (
    <li style={{ marginBottom: "10px" }}>
      {item.name} - {item.price.toLocaleString()}đ x {item.quantity}
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => updateQuantity(item.id, item.quantity + 1)}
      >
        ➕
      </button>
      <button
        style={{ marginLeft: "5px" }}
        onClick={() =>
          item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)
        }
      >
        ➖
      </button>
    </li>
  );
}

export default CartItem;
