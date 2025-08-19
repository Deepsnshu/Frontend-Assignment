"use client";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function CartPage() {
  const { cartItems, setCartItems } = useContext(CartContext);

  // Remove item from cart
  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
  };

  // Update quantity
  const updateQuantity = (index, newQty) => {
    if (newQty <= 0) return; // no negative qty
    const updated = [...cartItems];
    updated[index].quantity = newQty;
    setCartItems(updated);
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center border rounded-lg p-4 shadow-sm"
            >
              <div>
                <h2 className="font-semibold text-gray-800">{item.name}</h2>
                <p className="text-sm text-gray-500">
                  {item.color} / {item.size}
                </p>
                <p className="text-sm text-blue-600 font-medium">
                  ${item.price} each
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Quantity Controls */}
                <button
                  onClick={() => updateQuantity(idx, item.quantity - 1)}
                  className="px-2 py-1 border rounded-lg"
                >
                  -
                </button>
                <span className="font-medium">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(idx, item.quantity + 1)}
                  className="px-2 py-1 border rounded-lg"
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-4">
                {/* Total per item */}
                <p className="font-semibold text-gray-800">
                  ${item.price * item.quantity}
                </p>
                {/* Remove button */}
                <button
                  onClick={() => removeItem(idx)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Cart Summary */}
          <div className="flex justify-between items-center border-t pt-4 mt-6">
            <h2 className="text-lg font-bold">Total:</h2>
            <p className="text-xl font-semibold text-blue-600">
              ${totalPrice.toFixed(2)}
            </p>
          </div>

          {/* Checkout Button */}
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-6">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}