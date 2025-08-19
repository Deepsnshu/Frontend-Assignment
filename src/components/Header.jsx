'use client';

import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext'; // Import CartContext

const Header = () => {
  const { cartItems } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Calculate total items in cart
  const totalItemsInCart = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  return (
    <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center rounded-lg m-4 relative">
      <div className="text-2xl font-bold text-blue-600">MyStore</div>
      <nav>
        <ul className="flex space-x-6 items-center">
          <li>
            <a
              href="/"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/products/1"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Product 1
            </a>
          </li>
          <li>
            <a
              href="/products/2"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Product 2
            </a>
          </li>
          <li className="relative">
            {/* Cart Icon */}
            <div
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              {/* Badge */}
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalItemsInCart}
              </span>
            </div>

            {/* Cart Dropdown */}
            {isCartOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50">
                <h3 className="font-semibold text-gray-700 mb-2">Cart</h3>
                {cartItems.length === 0 ? (
                  <p className="text-gray-500 text-sm">Your cart is empty</p>
                ) : (
                  <ul className="space-y-2 max-h-60 overflow-y-auto">
                    {cartItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex justify-between items-center border-b pb-2"
                      >
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-gray-500">
                            {item.color} / {item.size}
                          </p>
                          <p className="text-xs text-gray-500">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-blue-600">
                          ${item.price * item.quantity}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
                {cartItems.length > 0 && (
                  <div className="mt-3">
                    <a
                      href="/cart"
                      className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                    >
                      View Cart
                    </a>
                  </div>
                )}
              </div>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;